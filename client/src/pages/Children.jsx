import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import API from '../utils/api';
import ChildCard from '../components/ChildCard';
import { SlidersHorizontal, Heart, ShieldAlert, X, Info, Search, MapPin } from 'lucide-react';
import { PAN_INDIA_CHILDREN } from '../data/panIndiaChildren';
import { PAN_INDIA_ORPHANAGES } from '../data/panIndiaOrphanages';

const Children = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlOrphanage = searchParams.get('orphanageId') || '';

  const [childrenList, setChildrenList] = useState([]);
  const [orphanages, setOrphanages] = useState([]);
  const [filteredChildren, setFilteredChildren] = useState([]);
  const [selectedChild, setSelectedChild] = useState(null);
  const [loading, setLoading] = useState(true);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [ageRange, setAgeRange] = useState('');
  const [filterGender, setFilterGender] = useState('');
  const [filterOrphanage, setFilterOrphanage] = useState(urlOrphanage);
  const [filterSponsor, setFilterSponsor] = useState('');
  const [filterAdoption, setFilterAdoption] = useState('');

  // Sync with URL params
  useEffect(() => {
    const oId = searchParams.get('orphanageId');
    if (oId) {
      setFilterOrphanage(oId);
    }
  }, [searchParams]);

  // 1. Fetch children and orphanages
  useEffect(() => {
    const loadData = async () => {
      try {
        const [childRes, orphanageRes] = await Promise.all([
          API.get('/children'),
          API.get('/orphanages')
        ]);
        const list = childRes.data && childRes.data.length > 0 ? childRes.data : PAN_INDIA_CHILDREN;
        setChildrenList(list);
        setFilteredChildren(list);
        
        const orphs = orphanageRes.data && orphanageRes.data.length > 0 ? orphanageRes.data : PAN_INDIA_ORPHANAGES;
        setOrphanages(orphs);
      } catch (error) {
        console.error("Failed to load children catalogue data, using fallback:", error);
        setChildrenList(PAN_INDIA_CHILDREN);
        setFilteredChildren(PAN_INDIA_CHILDREN);
        setOrphanages(PAN_INDIA_ORPHANAGES);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // 2. Apply Filters
  useEffect(() => {
    let result = childrenList;

    // Search query (matches child name, story, hobbies, or orphanage name)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => {
        const childName = (c.firstName || c.name || '').toLowerCase();
        const storyText = (c.story || '').toLowerCase();
        const orphanageName = (c.orphanageId?.name || '').toLowerCase();
        const city = (c.orphanageId?.city || '').toLowerCase();
        const state = (c.orphanageId?.state || '').toLowerCase();
        const hobbies = (c.hobbies || []).join(' ').toLowerCase();

        return childName.includes(q) || 
               storyText.includes(q) || 
               orphanageName.includes(q) ||
               city.includes(q) ||
               state.includes(q) ||
               hobbies.includes(q);
      });
    }

    if (ageRange) {
      if (ageRange === 'under-5') {
        result = result.filter(c => c.age < 5);
      } else if (ageRange === '5-9') {
        result = result.filter(c => c.age >= 5 && c.age <= 9);
      } else if (ageRange === '10-plus') {
        result = result.filter(c => c.age >= 10);
      }
    }

    if (filterGender) {
      result = result.filter(c => c.gender === filterGender);
    }

    if (filterOrphanage) {
      result = result.filter(c => {
        const oId = c.orphanageId?._id || c.orphanageId;
        return oId === filterOrphanage;
      });
    }

    if (filterSponsor) {
      result = result.filter(c => c.sponsorStatus === filterSponsor);
    }

    if (filterAdoption) {
      result = result.filter(c => c.adoptionStatus === filterAdoption);
    }

    setFilteredChildren(result);
  }, [searchQuery, ageRange, filterGender, filterOrphanage, filterSponsor, filterAdoption, childrenList]);

  const selectedOrphanage = orphanages.find(o => o._id === filterOrphanage);

  const clearAllFilters = () => {
    setSearchQuery('');
    setAgeRange('');
    setFilterGender('');
    setFilterOrphanage('');
    setFilterSponsor('');
    setFilterAdoption('');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-hn-secondary via-hn-white to-hn-secondary/30 dark:from-hn-dark/30 dark:via-hn-dark dark:to-hn-dark/60 pb-20 transition-colors duration-300">
      
      {/* Header Banner */}
      <section className="bg-hn-primary text-hn-white py-12 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-2">
          <span className="bg-hn-white/20 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider inline-block">
            Support Our Hearts
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold mt-1 leading-tight">
            Meet the Children
          </h1>
          <p className="text-sm text-hn-white/90 max-w-xl mx-auto leading-relaxed">
            Browse authentic profiles of children from verified homes across India to support monthly education, health care, or submit adoption inquiries.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-8">
        
        {/* Filters Controls Panel */}
        <div className="bg-hn-white dark:bg-hn-dark rounded-3xl p-6 shadow-sm border border-hn-secondary/30 dark:border-hn-dark/30 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-hn-secondary/10 pb-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-hn-primary" />
              <h3 className="font-serif text-lg font-bold text-hn-dark dark:text-hn-white">Filter Profiles</h3>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold px-3 py-1 bg-hn-primary/10 text-hn-primary rounded-full">
                Showing {filteredChildren.length} of {childrenList.length} Children
              </span>
              {(searchQuery || ageRange || filterGender || filterOrphanage || filterSponsor || filterAdoption) && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs font-medium text-red-500 hover:underline"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {/* Search by Name / Interests */}
            <div className="lg:col-span-2">
              <label className="text-[10px] font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase block mb-1">
                Search Child / Interests
              </label>
              <div className="relative flex items-center">
                <Search className="absolute left-3 w-3.5 h-3.5 text-hn-dark/40 dark:text-hn-secondary/40" />
                <input
                  type="text"
                  placeholder="e.g. Aarav, Diya, Drawing..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 bg-hn-secondary/20 dark:bg-hn-dark/30 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-xl text-xs focus:outline-none focus:border-hn-primary text-hn-dark dark:text-hn-white"
                />
              </div>
            </div>

            {/* Age Range Select */}
            <div>
              <label className="text-[10px] font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase block mb-1">
                Age Group
              </label>
              <select
                value={ageRange}
                onChange={(e) => setAgeRange(e.target.value)}
                className="w-full px-3 py-2 bg-hn-secondary/20 dark:bg-hn-dark/30 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-xl text-xs focus:outline-none focus:border-hn-primary text-hn-dark dark:text-hn-white"
              >
                <option value="">All Ages</option>
                <option value="under-5">Toddlers (&lt; 5 yrs)</option>
                <option value="5-9">Kids (5 - 9 yrs)</option>
                <option value="10-plus">Teens (10+ yrs)</option>
              </select>
            </div>

            {/* Gender Filter */}
            <div>
              <label className="text-[10px] font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase block mb-1">
                Gender
              </label>
              <select
                value={filterGender}
                onChange={(e) => setFilterGender(e.target.value)}
                className="w-full px-3 py-2 bg-hn-secondary/20 dark:bg-hn-dark/30 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-xl text-xs focus:outline-none focus:border-hn-primary text-hn-dark dark:text-hn-white"
              >
                <option value="">All Genders</option>
                <option value="male">Boys</option>
                <option value="female">Girls</option>
              </select>
            </div>

            {/* Orphanage Home Select */}
            <div>
              <label className="text-[10px] font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase block mb-1">
                Orphanage Home
              </label>
              <select
                value={filterOrphanage}
                onChange={(e) => {
                  const val = e.target.value;
                  setFilterOrphanage(val);
                  if (val) {
                    setSearchParams({ orphanageId: val });
                  } else {
                    setSearchParams({});
                  }
                }}
                className="w-full px-3 py-2 bg-hn-secondary/20 dark:bg-hn-dark/30 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-xl text-xs focus:outline-none focus:border-hn-primary text-hn-dark dark:text-hn-white"
              >
                <option value="">All Care Homes ({orphanages.length})</option>
                {orphanages.map(o => {
                  const count = childrenList.filter(c => (c.orphanageId?._id || c.orphanageId) === o._id).length;
                  return (
                    <option key={o._id} value={o._id}>
                      {o.name} {count > 0 ? `(${count})` : ''}
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Sponsorship status select */}
            <div>
              <label className="text-[10px] font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase block mb-1">
                Sponsorship
              </label>
              <select
                value={filterSponsor}
                onChange={(e) => setFilterSponsor(e.target.value)}
                className="w-full px-3 py-2 bg-hn-secondary/20 dark:bg-hn-dark/30 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-xl text-xs focus:outline-none focus:border-hn-primary text-hn-dark dark:text-hn-white"
              >
                <option value="">Any Status</option>
                <option value="available">Needs Sponsor</option>
                <option value="sponsored">Already Sponsored</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Orphanage Filter Banner */}
        {selectedOrphanage && (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 bg-hn-white dark:bg-hn-dark border border-hn-primary/30 rounded-2xl shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-hn-primary/10 text-hn-primary flex items-center justify-center font-bold text-lg shrink-0">
                🏠
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-hn-primary">Active Orphanage Filter</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    {filteredChildren.length} Children Found
                  </span>
                </div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-hn-dark dark:text-white">
                  {selectedOrphanage.name}
                </h3>
                <p className="text-xs text-hn-dark/60 dark:text-hn-secondary/60">
                  📍 {selectedOrphanage.district || selectedOrphanage.city}, {selectedOrphanage.state}
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                setFilterOrphanage('');
                setSearchParams({});
              }}
              className="text-xs font-bold px-3.5 py-1.5 bg-hn-secondary/30 hover:bg-hn-secondary/50 dark:bg-hn-dark/40 dark:hover:bg-hn-dark/60 rounded-xl text-hn-dark dark:text-hn-white transition-colors flex items-center gap-1.5 shrink-0"
            >
              <X className="w-3.5 h-3.5" /> Show All Homes
            </button>
          </div>
        )}

        {/* Profiles Grid */}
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
                {filteredChildren.map(c => (
                  <ChildCard key={c._id} child={c} onSelect={setSelectedChild} />
                ))}
              </div>

              {filteredChildren.length === 0 && (
                <div className="text-center py-20 bg-hn-white dark:bg-hn-dark rounded-3xl border border-dashed border-hn-secondary/50 dark:border-hn-dark/40 space-y-3">
                  <ShieldAlert className="w-12 h-12 text-hn-primary/40 mx-auto" />
                  <span className="text-sm font-semibold text-hn-dark/60 dark:text-white/60 block">
                    No matching children profiles found
                  </span>
                  <p className="text-xs text-hn-dark/50 dark:text-hn-secondary/50 max-w-sm mx-auto">
                    Try clearing your search query or choosing "All Care Homes" to view more children.
                  </p>
                  <button
                    onClick={clearAllFilters}
                    className="mt-2 px-4 py-2 bg-hn-primary text-white text-xs font-semibold rounded-full shadow-sm hover:bg-hn-primary/95 transition-all"
                  >
                    View All Children
                  </button>
                </div>
              )}
            </>
          )}
        </div>

      </div>

      {/* 4. MODAL DETAIL POPUP */}
      {selectedChild && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-hn-dark/65 backdrop-blur-sm transition-opacity duration-300">
          <div className="bg-hn-white dark:bg-hn-dark w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-hn-secondary/40 dark:border-hn-dark/40 relative animate-fade-in">
            
            {/* Close button */}
            <button
              onClick={() => setSelectedChild(null)}
              className="absolute top-4 right-4 z-10 p-2.5 bg-black/40 hover:bg-black/60 text-white rounded-full transition-colors focus:outline-none backdrop-blur-sm"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Top Child Large Photo */}
            <div className="relative h-64 sm:h-80 overflow-hidden bg-hn-secondary/20">
              <img
                src={selectedChild.photo}
                alt={selectedChild.firstName || selectedChild.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-6">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-hn-primary bg-white/95 px-3 py-0.5 rounded-full shadow-sm">
                      {selectedChild.age} yrs • {selectedChild.gender}
                    </span>
                    {selectedChild.sponsorStatus === 'available' ? (
                      <span className="text-xs font-bold text-white bg-hn-primary px-3 py-0.5 rounded-full shadow-sm">
                        Needs Sponsor
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-white bg-emerald-600 px-3 py-0.5 rounded-full shadow-sm">
                        Sponsored
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-3xl font-bold text-white">
                    {selectedChild.firstName || selectedChild.name}
                  </h3>
                  <p className="text-xs font-medium text-white/90 mt-1 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-hn-primary" />
                    <span>{selectedChild.orphanageId?.name}</span>
                    {selectedChild.orphanageId?.district && (
                      <span>({selectedChild.orphanageId?.district}, {selectedChild.orphanageId?.state})</span>
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 space-y-5">
              
              {/* Story */}
              <div>
                <span className="text-xs font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase tracking-wider block mb-2">
                  Story & Background
                </span>
                <p className="text-sm text-hn-dark/80 dark:text-hn-secondary/90 leading-relaxed font-sans">
                  {selectedChild.story}
                </p>
              </div>

              {/* Hobbies list */}
              {selectedChild.hobbies && selectedChild.hobbies.length > 0 && (
                <div>
                  <span className="text-xs font-bold text-hn-dark/60 dark:text-hn-secondary/60 uppercase tracking-wider block mb-2">
                    Favorite Activities & Hobbies
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedChild.hobbies.map((h, i) => (
                      <span 
                        key={i}
                        className="text-xs font-medium px-3 py-1 bg-hn-secondary/40 dark:bg-hn-dark/50 text-hn-dark/80 dark:text-hn-secondary/80 rounded-lg border border-hn-secondary/30"
                      >
                        ✨ {h}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Health status */}
              {selectedChild.healthStatus && (
                <div className="text-xs text-hn-dark/70 dark:text-hn-secondary/70">
                  <span className="font-semibold text-hn-dark dark:text-white">Medical Health:</span> {selectedChild.healthStatus}
                </div>
              )}

              {/* Action Pathways */}
              <div className="pt-5 border-t border-hn-secondary/20 flex flex-col sm:flex-row gap-3">
                {selectedChild.sponsorStatus === 'available' ? (
                  <button
                    onClick={() => {
                      setSelectedChild(null);
                      navigate(`/sponsor?childId=${selectedChild._id}`);
                    }}
                    className="flex-1 py-3 bg-hn-accent hover:bg-hn-accent/95 text-hn-white text-sm font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    Sponsor Monthly <Heart className="w-4 h-4 fill-current" />
                  </button>
                ) : (
                  <div className="flex-1 py-3 bg-hn-secondary/40 dark:bg-hn-dark/50 border border-hn-secondary/20 dark:border-hn-dark/20 text-hn-dark/50 dark:text-hn-secondary/50 text-center rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5">
                    Child is currently sponsored
                  </div>
                )}

                {selectedChild.adoptionStatus === 'available' ? (
                  <button
                    onClick={() => {
                      setSelectedChild(null);
                      navigate(`/adoption?childId=${selectedChild._id}`);
                    }}
                    className="flex-1 py-3 bg-hn-primary hover:bg-hn-primary/95 text-hn-white text-sm font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-1.5"
                  >
                    Inquire Adoption <Info className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="flex-1 py-3 bg-hn-secondary/40 dark:bg-hn-dark/50 border border-hn-secondary/20 dark:border-hn-dark/20 text-hn-dark/50 dark:text-hn-secondary/50 text-center rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5">
                    {selectedChild.adoptionStatus === 'inquired' ? 'Inquiry in Review' : 'Adoption Process Active'}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Children;
