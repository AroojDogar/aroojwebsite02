import React from 'react';

// ================= CUSTOM INLINE ROYAL GOLD SVG ICONS =================
const MapPinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 text-[#C5A059]">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25s-7.5-4.108-7.5-11.25a7.5 7.5 0 1115 0z" />
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-4 h-4 text-zinc-400">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const StarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5 text-[#C5A059]">
    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
  </svg>
);

export default function SafarNama() {
  const categories = [
    'MUGHAL ARCHITECTURE',
    'ROYAL DURBAR TRAILS',
    'HISTORICAL WALKS',
    'ARCHAEOLOGY RESEARCH',
    'SACRED HERITAGE',
    'ANCIENT FORT EXPLORATION'
  ];

  const destinations = [
    {
      num: '01',
      title: 'The Walled City Heritage Walk',
      location: 'Lahore, Pakistan',
      duration: '4 Hours',
      rating: '4.9',
      price: '$45',
      image: '/lahore.jpg',
      desc: 'Step back in time to explore majestic Mughal structures. Guided access to Delhi Gate, Shahi Hammam, and hidden historic alleys.'
    },
    {
      num: '02',
      title: 'Sufi Mysticism & Clay Pottery',
      location: 'Uch Sharif, Bahawalpur',
      duration: '1 Day',
      rating: '4.8',
      price: '$85',
      image: '/sufii 2d.webp',      desc: 'Immerse in deep spiritual legacy. Witness blue-tiled ancient monuments, join raw clay pottery circles, and attend evening Qawwali.'
    },
    {
      num: '03',
      title: 'Gandhara Civilization Trail',
      location: 'Taxila Ruins, Rawalpindi',
      duration: '6 Hours',
      rating: '4.7',
      price: '$60',
      image: '/taxila.webp',
      desc: 'Unravel ancient Buddhist history. Traverse through monastic ruins, stupas, and legendary stone carvings at the Taxila Museum.'
    },
    {
      num: '04',
      title: 'Generational Craft Masterclass',
      location: 'Multan Old Bazaar',
      duration: '3 Hours',
      rating: '5.0',
      price: '$35',
    image: '/masterclass.jpg',
      desc: 'Sit with master artisans to learn Camel-skin painting and blue tile pottery making methods passed down for generations.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#FCFBF9] text-zinc-800 font-sans selection:bg-[#0A3A2F] selection:text-[#FCFBF9] antialiased overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex flex-col justify-between p-6 md:p-16 border-b border-zinc-200/80 bg-[#F5F2EB] overflow-hidden">
        {/* Large Decorative Royal Background Text */}
        <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none z-0 opacity-[0.03]">
          <h1 className="text-[15rem] md:text-[26rem] font-black tracking-tighter text-[#0A3A2F] font-serif">DURBAR</h1>
        </div>

        {/* Top Navbar Header */}
        <div className="relative z-10 flex justify-between items-center text-[10px] md:text-xs tracking-[0.2em] text-zinc-500 font-medium">
          <div className="text-[#0A3A2F] font-bold">SAFARNAMA HERITAGE</div>
          <div className="flex items-center gap-2 text-zinc-600">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] animate-pulse"></span>
            PRESERVING ROYAL MUGHAL TRADITIONS
          </div>
        </div>

        {/* Main Hero Content Block */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-12 items-center my-auto pt-12">
          <div className="md:col-span-8 space-y-6">
            <p className="text-[#C5A059] font-serif italic text-lg md:text-xl tracking-wide">Premium Cultural Expeditions</p>
            <h1 className="text-5xl md:text-8xl font-light tracking-tight text-[#0A3A2F] uppercase leading-none font-serif">
              Dastaan-e-<br />
              <span className="italic font-normal text-[#C5A059]">Safar</span>
            </h1>
            <div className="h-[2px] w-16 bg-[#C5A059] my-4"></div>
            <p className="text-zinc-600 text-sm md:text-base max-w-xl leading-relaxed font-light">
              We connect conscious travelers with elite local historians, royal descendants, and generational keepers of folklore. Unfolding authentic stories of the soil.
            </p>
          </div>

          {/* Stats Side Panel Column */}
          <div className="md:col-span-4 border-l-0 md:border-l border-zinc-300 md:pl-12 space-y-8 flex flex-row md:flex-col justify-between md:justify-start gap-4">
            <div>
              <div className="text-3xl md:text-5xl font-light text-[#0A3A2F] font-serif">90%</div>
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">Direct Artisan Pay</div>
            </div>
            <div>
              <div className="text-3xl md:text-5xl font-light text-[#C5A059] font-serif">30+</div>
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">Monitored Monuments</div>
            </div>
            <div>
              <div className="text-3xl md:text-5xl font-light text-[#0A3A2F] font-serif">100%</div>
              <div className="text-[10px] uppercase tracking-widest text-zinc-500 mt-1">Ethical Preservation</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SPLIT LAYOUT: CORE EXPERTISE & CATEGORIES vs TRAILS */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-0 border-b border-zinc-200">
        
        {/* Left Grid: Core Concepts & Categories */}
        <div className="md:col-span-5 p-6 md:p-16 border-b md:border-b-0 md:border-r border-zinc-200 space-y-12 bg-[#F5F2EB]">
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#C5A059]">The Collective</h3>
            <div className="space-y-1">
              <h4 className="text-xl font-normal text-[#0A3A2F] font-serif tracking-wide">SafarNama Guild</h4>
              <p className="text-sm text-zinc-600 font-light">In alliance with Pakistan Archaeological Council</p>
              <p className="text-xs text-[#C5A059] font-medium mt-1">Elite • Curated • Micro-Tours</p>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#0A3A2F]">Expedition Focus</h3>
            <div className="flex flex-wrap gap-2 pt-2">
              {categories.map((cat, index) => (
                <span 
                  key={index} 
                  className="px-3 py-1.5 bg-white border border-zinc-200 text-[10px] text-[#0A3A2F] font-semibold tracking-wider uppercase shadow-sm"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Grid: Available Trails with Images */}
        <div className="md:col-span-7 p-6 md:p-16 space-y-10 bg-white">
          <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#0A3A2F]">Curated Heritage Walks</h3>
          
          <div className="space-y-12 relative border-l border-zinc-200/60 pl-6 ml-2">
            {destinations.map((dest, index) => (
              <div key={index} className="relative group flex flex-col sm:flex-row gap-6 items-start">
                {/* Visual Connector Dot */}
                <div className="absolute -left-[31px] top-2 w-2.5 h-2.5 rounded-full border-2 border-white bg-zinc-300 group-hover:bg-[#0A3A2F] transition-colors duration-300" />
                
                {/* Embedded Image Block */}
                <div className="w-full sm:w-36 h-28 bg-[#F5F2EB] border border-zinc-200 overflow-hidden flex-shrink-0 shadow-sm">
                  <img 
                    src={dest.image} 
                    alt={dest.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale contrast-115 group-hover:grayscale-0"
                  />
                </div>

                {/* Content Details Block */}
                <div className="space-y-2 flex-grow">
                  {/* Card Header Info */}
                  <div className="flex flex-wrap justify-between items-center gap-2 text-xs text-zinc-400">
                    <span className="font-serif italic font-semibold text-[#C5A059] text-sm mr-1">{dest.num} |</span>
                    <span className="flex items-center gap-1 text-zinc-600 font-medium"><MapPinIcon /> {dest.location}</span>
                    <span className="flex items-center gap-1"><ClockIcon /> {dest.duration}</span>
                    <span className="flex items-center gap-1 font-semibold text-zinc-700"><StarIcon /> {dest.rating}</span>
                  </div>

                  {/* Trail Title */}
                  <h4 className="text-base md:text-lg font-normal text-[#0A3A2F] font-serif tracking-wide group-hover:text-[#C5A059] transition-colors">
                    {dest.title}
                  </h4>

                  {/* Description */}
                  <p className="text-xs text-zinc-500 max-w-xl leading-relaxed font-light">
                    {dest.desc}
                  </p>

                  {/* Booking Call to Action details */}
                  <div className="pt-1 text-xs text-zinc-400 font-medium">
                    Exclusive Ticket: <span className="text-[#0A3A2F] font-serif font-bold text-sm">{dest.price}</span> / Attendee
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* 3. FOOTER / CONTACT SECTION */}
      <footer className="p-6 md:p-16 bg-[#F5F2EB] flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div className="space-y-2">
          <h3 className="text-2xl font-normal tracking-tight text-[#0A3A2F] font-serif">Preserve the Imperial Past.</h3>
          <p className="text-xs text-zinc-500 max-w-xs font-light leading-relaxed">Open to strategic partnerships with global cultural bodies, research institutions, and archival photographers.</p>
        </div>
        
        <div className="w-full md:w-auto">
          <a 
            href="mailto:concierge@safarnama.luxury" 
            className="inline-block w-full sm:w-auto px-6 py-3.5 bg-[#0A3A2F] hover:bg-[#072922] active:bg-[#041a16] text-center text-white text-xs font-semibold tracking-widest uppercase transition-all duration-200 shadow-md border border-[#C5A059]"
          >
            Contact Concierge: concierge@safarnama.luxury
          </a>
        </div>
      </footer>

    </div>
  );
}