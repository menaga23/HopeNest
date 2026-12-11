import React from 'react';
import { Heart } from 'lucide-react';

const ChildCard = ({ child, onSelect }) => {
  const { firstName, age, gender, photo, story, sponsorStatus, adoptionStatus, orphanageId } = child;
  const displayName = firstName || child.name || 'Child';

  const getSponsorBadge = () => {
    if (sponsorStatus === 'sponsored') {
      return <span className="bg-hn-accent/90 text-hn-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">Sponsored</span>;
    }
    return <span className="bg-hn-primary/95 text-hn-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">Needs Sponsor</span>;
  };

  const getAdoptionBadge = () => {
    switch (adoptionStatus) {
      case 'adopted':
        return <span className="bg-hn-dark/80 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">Adopted</span>;
      case 'inquired':
        return <span className="bg-blue-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">Inquiry Active</span>;
      default:
        return <span className="bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">Adoptable</span>;
    }
  };

  const orphanageLocation = orphanageId?.district 
    ? `${orphanageId.district}, ${orphanageId.state || ''}` 
    : orphanageId?.city || '';

  return (
    <div 
      onClick={() => onSelect(child)}
      className="bg-hn-white dark:bg-hn-dark rounded-3xl border border-hn-secondary/30 dark:border-hn-dark/30 shadow-sm overflow-hidden flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
    >
      {/* Photo Frame */}
      <div className="relative h-64 overflow-hidden bg-hn-secondary/20">
        <img
          src={photo || 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80'}
          alt={displayName}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {getSponsorBadge()}
          {getAdoptionBadge()}
        </div>
        {orphanageLocation && (
          <div className="absolute bottom-2.5 right-2.5 bg-black/60 backdrop-blur-sm text-white text-[10px] font-medium px-2.5 py-1 rounded-md shadow">
            📍 {orphanageLocation}
          </div>
        )}
      </div>

      {/* Details Box */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center mb-1.5">
            <h3 className="font-serif text-xl font-bold text-hn-dark dark:text-hn-white">
              {displayName}
            </h3>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-hn-secondary/40 dark:bg-hn-dark/50 text-hn-dark/70 dark:text-hn-secondary/80">
              {age} yrs • {gender === 'female' ? 'Girl' : 'Boy'}
            </span>
          </div>
          
          <span className="text-[11px] font-bold text-hn-primary block mb-2 line-clamp-1">
            🏠 {orphanageId?.name || 'Child Care Home'}
          </span>

          <p className="text-xs text-hn-dark/65 dark:text-hn-secondary/70 line-clamp-3 leading-relaxed">
            {story}
          </p>
        </div>

        {/* Call to action text indicator */}
        <div className="pt-4 border-t border-hn-secondary/15 mt-4 flex items-center justify-between text-xs font-bold text-hn-primary">
          <span>Read story & details</span>
          <Heart className="w-4 h-4 fill-current group-hover:scale-110 transition-transform" />
        </div>
      </div>

    </div>
  );
};

export default ChildCard;
