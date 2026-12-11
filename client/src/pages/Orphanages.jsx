import React, { useEffect, useState, useRef } from 'react';
import API from '../utils/api';
import OrphanageCard from '../components/OrphanageCard';
import { Search, MapPin, SlidersHorizontal, Info, ShieldCheck, Building2, ExternalLink } from 'lucide-react';
import L from 'leaflet';
import { PAN_INDIA_ORPHANAGES } from '../data/panIndiaOrphanages';

// Setup standard Leaflet Icon assets manually to avoid package path mismatches
const customIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34]
});

const Orphanages = () => {
  const [orphanages, setOrphanages] = useState([]);
  const [filteredOrphanages, setFilteredOrphanages] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filters State
  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterNeed, setFilterNeed] = useState('');
  const [filterCapacity, setFilterCapacity] = useState('');

  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerLayerRef = useRef(null);

  // 1. Fetch Approved Orphanages
  useEffect(() => {
    const fetchOrphanages = async () => {
      try {
        const response = await API.get('/orphanages');
        if (response.data && response.data.length > 0) {
          setOrphanages(response.data);
          setFilteredOrphanages(response.data);
        } else {
          setOrphanages(PAN_INDIA_ORPHANAGES);
          setFilteredOrphanages(PAN_INDIA_ORPHANAGES);
        }
      } catch (error) {
        console.error("Failed to load orphanages data, using fallback:", error);
        setOrphanages(PAN_INDIA_ORPHANAGES);
        setFilteredOrphanages(PAN_INDIA_ORPHANAGES);
      } finally {
        setLoading(false);
      }
    };
    fetchOrphanages();
  }, []);

  // Compute unique States
  const availableStates = Array.from(new Set(orphanages.map(o => o.state).filter(Boolean))).sort();

  // Compute available Districts based on selected state
  const availableDistricts = Array.from(
    new Set(
      orphanages
        .filter(o => !selectedState || o.state === selectedState)
        .map(o => o.district)
        .filter(Boolean)
    )
  ).sort();

  // 2. Initialize Leaflet Map
  useEffect(() => {
    if (!loading && !mapInstanceRef.current && mapContainerRef.current) {
      // Default center: India center geocoordinates
      mapInstanceRef.current = L.map(mapContainerRef.current).setView([21.7679, 78.8718], 5);
      
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://openstreetmap.org">OpenStreetMap</a> contributors'
      }).addTo(mapInstanceRef.current);

      markerLayerRef.current = L.layerGroup().addTo(mapInstanceRef.current);
    }

    // Map Clean up
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markerLayerRef.current = null;
      }
    };
  }, [loading]);

  // 3. Apply filters & Update map markers
  useEffect(() => {
    let result = orphanages;

    // Filter by State
    if (selectedState) {
      result = result.filter(o => o.state === selectedState);
    }

    // Filter by District
    if (selectedDistrict) {
      result = result.filter(o => o.district === selectedDistrict);
    }

    // Search query (matches name, city, district, state, address, zipCode)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(o => 
        (o.name && o.name.toLowerCase().includes(q)) ||
        (o.city && o.city.toLowerCase().includes(q)) ||
        (o.district && o.district.toLowerCase().includes(q)) ||
        (o.state && o.state.toLowerCase().includes(q)) ||
        (o.address && o.address.toLowerCase().includes(q)) ||
        (o.zipCode && o.zipCode.includes(q))
      );
    }

    // Filter by requested items
    if (filterNeed) {
      result = result.filter(o => 
        o.needs && o.needs.some(n => n.item.toLowerCase().includes(filterNeed.toLowerCase()))
      );
    }

    // Filter by capacity
    if (filterCapacity) {
      result = result.filter(o => o.capacity >= parseInt(filterCapacity));
    }

    setFilteredOrphanages(result);

    // Update map markers
    if (mapInstanceRef.current && markerLayerRef.current) {
      markerLayerRef.current.clearLayers();

      const validCoords = result.filter(o => o.location && o.location.lat && o.location.lng);

      validCoords.forEach(o => {
        const marker = L.marker([o.location.lat, o.location.lng], { icon: customIcon });
        
        // Custom HTML popup inside Leaflet
        marker.bindPopup(`
          <div style="font-family: 'Poppins', sans-serif; padding: 4px; max-width: 220px;">
            <span style="font-size: 9px; font-weight: 700; color: #FF6B35; text-transform: uppercase;">📍 ${o.district || o.city}, ${o.state}</span>
            <h4 style="margin: 2px 0 4px; font-weight: 700; color: #3E2723; font-size: 13px;">${o.name}</h4>
            <p style="margin: 0 0 6px; color: #666; font-size: 11px;">${o.address}</p>
            <p style="margin: 0 0 8px; font-size: 11px; font-weight: 600; color: #4CAF50;">
              👥 ${o.currentChildren || 0} / ${o.capacity || 0} Children
            </p>
            <a href="/donate?orphanageId=${o._id}" 
               style="display: block; text-align: center; background-color: #FF6B35; color: white; padding: 6px 12px; text-decoration: none; border-radius: 12px; font-weight: 600; font-size: 11px;">
              Support This Home
            </a>
          </div>
        `);
        markerLayerRef.current.addLayer(marker);
      });

      // Fit bounds to markers
      if (validCoords.length > 0) {
        const bounds = L.latLngBounds(validCoords.map(o => [o.location.lat, o.location.lng]));
        mapInstanceRef.current.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
      }
    }
  }, [selectedState, selectedDistrict, searchQuery, filterNeed, filterCapacity, orphanages]);

  const clearAllFilters = () => {
    setSelectedState('');
    setSelectedDistrict('');
    setSearchQuery('');
    setFilterNeed('');
    setFilterCapacity('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-hn-secondary via-hn-white to-hn-secondary/30 dark:from-hn-dark/30 dark:via-hn-dark dark:to-hn-dark/60 pb-20 transition-colors duration-300">
      
      {/* Page Header */}
      <section className="bg-hn-dark text-hn-white py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-hn-primary/20 text-hn-primary border border-hn-primary/30 rounded-full text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" /> Pan-India Verified Registry
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold tracking-tight">
            Child Care Homes Across India
          </h1>
          <p className="text-sm text-hn-secondary/70 max-w-2xl mx-auto leading-relaxed">
            Discover registered Child Care Institutions (CCIs), Specialized Adoption Agencies (SAAs), and open shelters across Indian States and Districts.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-8">
        
        {/* Government Regulatory Reference Card */}
        <div className="bg-hn-white dark:bg-hn-dark rounded-3xl p-5 border border-hn-primary/20 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-2xl bg-hn-accent/10 text-hn-accent shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-sm font-bold text-hn-dark dark:text-hn-white">
                Official Ministry of Women & Child Development (CARA & TrackChild) Registry
              </h4>
              <p className="text-xs text-hn-dark/60 dark:text-hn-secondary/60 mt-0.5 max-w-3xl leading-relaxed">
                All 9,500+ Child Care Institutions in India are registered under the Juvenile Justice (Care and Protection of Children) Act, 2015. HopeNest indexes verified institutions with direct phone lines and supply ledgers.
              </p>
            </div>
          </div>
          <a
            href="https://cara.wcd.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-hn-primary hover:underline shrink-0 bg-hn-primary/10 px-3.5 py-2 rounded-xl"
          >
            CARA Official Portal <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Interactive Map Wrapper */}
        <div className="bg-hn-white dark:bg-hn-dark rounded-3xl p-4 shadow-md border border-hn-secondary/30 dark:border-hn-dark/30 relative">
          <div className="flex items-center justify-between mb-3 px-2 text-xs font-semibold text-hn-dark/60 dark:text-hn-secondary/60">
            <span className="flex items-center gap-1.5">
              <Info className="w-4 h-4 text-hn-primary" /> Click pins to view district homes, child occupancy, and direct donation routes.
            </span>
            <span className="font-bold text-hn-primary">
              {filteredOrphanages.length} Pins Plotted
            </span>
          </div>
          <div className="h-96 w-full relative z-10 overflow-hidden rounded-2xl">
            {loading ? (
              <div className="absolute inset-0 skeleton-loading flex items-center justify-center">
                <span className="text-sm font-semibold text-hn-dark/40 dark:text-white/40">Initializing Map canvas...</span>
              </div>
            ) : (
              <div ref={mapContainerRef} className="w-full h-full" id="map-container" />
            )}
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-hn-white dark:bg-hn-dark rounded-3xl p-6 shadow-sm border border-hn-secondary/30 dark:border-hn-dark/30 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-hn-secondary/15 pb-4">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-hn-primary" />
              <h3 className="font-serif text-lg font-bold text-hn-dark dark:text-hn-white">
                Filter by State, District, and Needs
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-3 py-1 bg-hn-primary/10 text-hn-primary rounded-full">
                Showing {filteredOrphanages.length} of {orphanages.length} Institutions
              </span>
              {(selectedState || selectedDistrict || searchQuery || filterNeed || filterCapacity) && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs font-medium text-red-500 hover:underline"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {/* 1. State Selector */}
            <div>
              <label className="text-[10px] font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase block mb-1">
                State / UT
              </label>
              <select
                value={selectedState}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  setSelectedDistrict(''); // reset district when state changes
                }}
                className="w-full px-3 py-2 bg-hn-secondary/20 dark:bg-hn-dark/30 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-xl text-xs font-medium focus:outline-none focus:border-hn-primary text-hn-dark dark:text-hn-white"
              >
                <option value="">All States ({availableStates.length})</option>
                {availableStates.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>

            {/* 2. District Selector */}
            <div>
              <label className="text-[10px] font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase block mb-1">
                District / Region
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="w-full px-3 py-2 bg-hn-secondary/20 dark:bg-hn-dark/30 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-xl text-xs font-medium focus:outline-none focus:border-hn-primary text-hn-dark dark:text-hn-white"
              >
                <option value="">All Districts ({availableDistricts.length})</option>
                {availableDistricts.map(dist => (
                  <option key={dist} value={dist}>{dist}</option>
                ))}
              </select>
            </div>

            {/* 3. Search by Name, City, or Pincode */}
            <div>
              <label className="text-[10px] font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase block mb-1">
                Keyword / Pincode
              </label>
              <div className="relative flex items-center">
                <Search className="absolute left-3 w-3.5 h-3.5 text-hn-dark/40 dark:text-hn-secondary/40" />
                <input
                  type="text"
                  placeholder="e.g. Pune, Andheri, 400093..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 bg-hn-secondary/20 dark:bg-hn-dark/30 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-xl text-xs focus:outline-none focus:border-hn-primary text-hn-dark dark:text-hn-white"
                />
              </div>
            </div>

            {/* 4. Filter by Needed Items */}
            <div>
              <label className="text-[10px] font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase block mb-1">
                Specific Need
              </label>
              <input
                type="text"
                placeholder="e.g. Rice, Blankets, Books"
                value={filterNeed}
                onChange={(e) => setFilterNeed(e.target.value)}
                className="w-full px-3 py-2 bg-hn-secondary/20 dark:bg-hn-dark/30 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-xl text-xs focus:outline-none focus:border-hn-primary text-hn-dark dark:text-hn-white"
              />
            </div>

            {/* 5. Filter by Capacity Limit */}
            <div>
              <label className="text-[10px] font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase block mb-1">
                Child Capacity
              </label>
              <select
                value={filterCapacity}
                onChange={(e) => setFilterCapacity(e.target.value)}
                className="w-full px-3 py-2 bg-hn-secondary/20 dark:bg-hn-dark/30 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-xl text-xs font-medium focus:outline-none focus:border-hn-primary text-hn-dark/70 dark:text-hn-secondary/70"
              >
                <option value="">Any Capacity</option>
                <option value="50">50+ Children</option>
                <option value="100">100+ Children</option>
                <option value="150">150+ Children</option>
              </select>
            </div>
          </div>
        </div>

        {/* Card Grid List */}
        <div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(n => (
                <div key={n} className="h-96 skeleton-loading rounded-3xl" />
              ))}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredOrphanages.map(orph => (
                  <OrphanageCard key={orph._id} orphanage={orph} />
                ))}
              </div>

              {filteredOrphanages.length === 0 && (
                <div className="text-center py-20 bg-hn-white dark:bg-hn-dark rounded-3xl border border-dashed border-hn-secondary/50 dark:border-hn-dark/40 space-y-3">
                  <span className="text-sm font-semibold text-hn-dark/60 dark:text-white/60 block">
                    No matching orphanages found for your district / search criteria.
                  </span>
                  <p className="text-xs text-hn-dark/50 dark:text-hn-secondary/50 max-w-md mx-auto">
                    Try choosing "All States" or clearing your district selection to discover nearby care homes.
                  </p>
                  <button
                    onClick={clearAllFilters}
                    className="mt-2 px-4 py-2 bg-hn-primary text-white text-xs font-semibold rounded-full shadow-sm hover:bg-hn-primary/95 transition-all"
                  >
                    View All Indian Centers
                  </button>
                </div>
              )}
            </>
          )}
        </div>

      </div>
    </div>
  );
};

export default Orphanages;
