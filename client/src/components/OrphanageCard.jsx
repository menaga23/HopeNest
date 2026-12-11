import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, Heart, Phone, Mail } from 'lucide-react';

const OrphanageCard = ({ orphanage }) => {
  const { _id, name, city, district, state, address, photos, images, needs, capacity, currentChildren, currentChildrenCount, contact, phone, email } = orphanage;
  const mainPhoto = (photos && photos.length > 0) 
    ? photos[0] 
    : (images && images.length > 0) 
      ? images[0] 
      : 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600';

  const childrenCount = currentChildren ?? currentChildrenCount ?? 0;
  const contactPhone = contact?.phone || phone || '';
  const totalCapacity = capacity || 50;

  // Get high priority needs
  const urgentNeeds = needs ? needs.filter(n => n.priority === 'high' || n.priority === 'High') : [];

  const locationBadge = district && state 
    ? `${district}, ${state}` 
    : city && state 
      ? `${city}, ${state}` 
      : city || 'India';

  return (
    <div className="bg-hn-white dark:bg-hn-dark rounded-3xl border border-hn-secondary/30 dark:border-hn-dark/30 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      
      {/* Top Image Frame */}
      <div className="relative h-48 overflow-hidden group">
        <img
          src={mainPhoto}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4 bg-hn-primary/95 text-hn-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1 max-w-[85%] truncate">
          <MapPin className="w-3 h-3 shrink-0" /> <span className="truncate">{locationBadge}</span>
        </div>
      </div>

      {/* Main Details */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <h3 className="font-serif text-xl font-bold text-hn-dark dark:text-hn-white line-clamp-1">
            {name}
          </h3>
          <p className="text-xs text-hn-dark/60 dark:text-hn-secondary/60 line-clamp-2 leading-relaxed">
            {orphanage.description}
          </p>

          <div className="space-y-1 text-[11px] text-hn-dark/60 dark:text-hn-secondary/60 bg-hn-secondary/20 dark:bg-hn-dark/40 p-2.5 rounded-xl border border-hn-secondary/20">
            <p className="flex items-center gap-1 text-hn-dark dark:text-hn-white font-medium truncate">
              <span className="font-semibold text-hn-primary">📍 District:</span> {district || city} {state ? `(${state})` : ''}
            </p>
            <p className="truncate text-hn-dark/50 dark:text-hn-secondary/50">
              <span className="font-semibold">Addr:</span> {address}
            </p>
          </div>

          {/* Children Capacity Bar */}
          <div className="space-y-1 pt-1">
            <div className="flex justify-between text-xs font-medium text-hn-dark/70 dark:text-hn-secondary/70">
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-hn-primary" /> Capacity
              </span>
              <span>{childrenCount} / {totalCapacity} kids</span>
            </div>
            <div className="w-full h-2 bg-hn-secondary/40 dark:bg-hn-dark/50 rounded-full overflow-hidden">
              <div 
                className="h-full bg-hn-accent rounded-full transition-all duration-300"
                style={{ width: `${Math.min((childrenCount / totalCapacity) * 100, 100)}%` }}
              />
            </div>
          </div>

          {/* Urgent Needs Badges */}
          {urgentNeeds.length > 0 && (
            <div className="pt-2">
              <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider block mb-1">
                🚨 Urgent Needs:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {urgentNeeds.map((need, idx) => (
                  <span 
                    key={idx} 
                    className="text-[10px] font-semibold text-red-600 bg-red-50 dark:bg-red-950/20 border border-red-200/30 dark:border-red-900/30 py-0.5 px-2 rounded-md"
                  >
                    {need.item} {need.quantity ? `(${need.quantity})` : ''}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Action Button Links */}
        <div className="pt-5 mt-4 border-t border-hn-secondary/20 flex items-center gap-2">
          <Link
            to={`/children?orphanageId=${_id}`}
            className="flex-1 text-center text-xs font-bold text-hn-primary bg-hn-primary/10 hover:bg-hn-primary/20 dark:bg-hn-primary/20 dark:hover:bg-hn-primary/30 py-2.5 rounded-full transition-colors flex items-center justify-center gap-1"
          >
            Meet Kids
          </Link>
          <Link
            to={`/donate?orphanageId=${_id}`}
            className="flex-1 text-center text-xs font-semibold text-hn-white bg-hn-primary hover:bg-hn-primary/95 py-2.5 rounded-full transition-colors flex items-center justify-center gap-1 shadow-sm"
          >
            Help Now <Heart className="w-3.5 h-3.5 fill-current" />
          </Link>
          {contactPhone ? (
            <a
              href={`tel:${contactPhone}`}
              className="p-2.5 border border-hn-secondary/40 dark:border-hn-dark/40 hover:bg-hn-secondary/30 dark:hover:bg-hn-dark/30 rounded-full text-hn-dark dark:text-hn-secondary transition-colors shrink-0"
              title="Call Orphanage"
            >
              <Phone className="w-3.5 h-3.5" />
            </a>
          ) : (
            <span
              className="p-2.5 border border-hn-secondary/40 dark:border-hn-dark/40 rounded-full text-hn-dark/40 dark:text-hn-secondary/40 cursor-not-allowed shrink-0"
              title="Phone not provided"
            >
              <Phone className="w-3.5 h-3.5" />
            </span>
          )}
        </div>
      </div>

    </div>
  );
};

export default OrphanageCard;
