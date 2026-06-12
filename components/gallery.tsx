"use client";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4" style={{color:"var(--color-heading)"}}>Gallery</h2>
          <div className="w-24 h-1 mx-auto" style={{background:"#e11d48"}} />
        </div>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          
    <div key={0} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border group relative shadow-lg" style={{borderColor:"var(--color-border)"}}>
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295805/launchfolio/user-pic/ubxxws7hakbe2sjslisu.jpg" alt="I love birds" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-lg font-medium">I love birds</p>
      </div>
    </div>\n
    <div key={1} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border group relative shadow-lg" style={{borderColor:"var(--color-border)"}}>
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295814/launchfolio/user-pic/r5suqcgiywu9fr2m8c9f.jpg" alt="My Pookie" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-lg font-medium">My Pookie</p>
      </div>
    </div>\n
    <div key={2} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border group relative shadow-lg" style={{borderColor:"var(--color-border)"}}>
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295821/launchfolio/user-pic/ub8o9ck4lzmlhxrxpq9a.jpg" alt="My Mini" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-lg font-medium">My Mini</p>
      </div>
    </div>\n
    <div key={3} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border group relative shadow-lg" style={{borderColor:"var(--color-border)"}}>
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295830/launchfolio/user-pic/lwozibsv6lnizcwqpdvo.jpg" alt="The Jhony" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-lg font-medium">The Jhony</p>
      </div>
    </div>\n
    <div key={4} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border group relative shadow-lg" style={{borderColor:"var(--color-border)"}}>
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295842/launchfolio/user-pic/ihvb1pgxmjq4ifuv2yjs.jpg" alt="I love tree" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-lg font-medium">I love tree</p>
      </div>
    </div>\n
    <div key={5} className="break-inside-avoid mb-6 rounded-2xl overflow-hidden border group relative shadow-lg" style={{borderColor:"var(--color-border)"}}>
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295847/launchfolio/user-pic/gsza8g7kdk2ou6u1na9b.jpg" alt="My tree" className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105" />
      
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <p className="text-white text-lg font-medium">My tree</p>
      </div>
    </div>
        </div>
      </div>
    </section>
  );
}