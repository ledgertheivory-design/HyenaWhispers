export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col font-serif relative overflow-hidden">
      <div className="flex-1 flex flex-col items-center pt-24 pb-6 px-6">
        
        <h1 
          className="text-3xl md:text-5xl uppercase tracking-[0.2em] font-bold text-white mb-12 text-center"
          style={{
            textShadow: `
              0px -1px 1px rgba(255,255,255,0.3),
              0px 2px 4px rgba(0,0,0,0.9),
              0px 0px 20px rgba(184,134,11,0.8),
              0px 0px 45px rgba(184,134,11,0.4)
            `
          }}
        >
          HyenaWhispers
        </h1>

        <div className="border border-[#b8860b] p-2 mb-10 bg-black/60 shadow-2xl backdrop-blur-md">
          <div className="border border-[#b8860b]/50 p-6 text-center min-w-[250px]">
            <h2 className="text-xl md:text-3xl uppercase tracking-[0.25em] text-[#b8860b]">
              Personal Reading
            </h2>
            <p className="mt-3 text-xs text-gray-300 tracking-widest uppercase">
              Select Your Fate
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 w-full max-w-md mt-2">
          {[1, 2, 3, 4].map((num) => (
            <div 
              key={num} 
              className="group relative border border-[#b8860b]/40 bg-black/70 p-4 aspect-[2/3] flex flex-col items-center justify-center cursor-pointer hover:border-[#b8860b] shadow-[0_5px_15px_rgba(0,0,0,0.8)] transition-all duration-500"
            >
              <div className="absolute inset-2 border border-white/10 group-hover:border-[#b8860b]/50 transition-colors duration-500"></div>
              <span className="text-[#b8860b]/80 text-sm tracking-[0.2em] uppercase font-bold drop-shadow-md">
                Card {num}
              </span>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
