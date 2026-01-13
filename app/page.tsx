"use client";
import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="bg-black text-white min-h-screen">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-800/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-lg border-b border-red-900/30">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">😡</div>
            <span className="text-2xl font-black tracking-tighter">$ANGRY</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-bold">
            <a href="#about" className="hover:text-red-500 transition">ABOUT</a>
            <a href="#tokenomics" className="hover:text-red-500 transition">TOKENOMICS</a>
            <a href="#ragemap" className="hover:text-red-500 transition">RAGEMAP</a>
            <a href="#ai" className="hover:text-red-500 transition">AI GENERATOR</a>
            <a href="#contact" className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-full transition">BUY NOW</a>
          </div>

          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black border-t border-red-900/30">
            <div className="flex flex-col gap-4 p-6">
              <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500 transition">ABOUT</a>
              <a href="#tokenomics" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500 transition">TOKENOMICS</a>
              <a href="#ragemap" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500 transition">RAGEMAP</a>
              <a href="#ai" onClick={() => setMobileMenuOpen(false)} className="hover:text-red-500 transition">AI GENERATOR</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="px-6 py-2 bg-red-600 hover:bg-red-700 rounded-full transition text-center">BUY NOW</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-32 pb-20">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="inline-block px-4 py-2 bg-red-600/20 border border-red-600 rounded-full">
                <span className="text-red-500 text-sm font-bold tracking-wider">PURE RAGE TOKEN</span>
              </div>

              <h1 className="text-7xl md:text-8xl lg:text-9xl font-black leading-none">
                <span className="block bg-gradient-to-r from-white via-red-500 to-red-600 bg-clip-text text-transparent">
                  $ANGRY
                </span>
              </h1>

              <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-lg">
                A culture-driven memecoin powered by rage, memes, and an AI image generator. Born from anger, fueled by chaos.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#ai"
                  className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-lg rounded-full transition text-center shadow-lg shadow-red-600/50 hover:shadow-red-600/70 hover:scale-105"
                >
                  MAKE IT ANGRY →
                </a>
                <a
                  href="#about"
                  className="px-8 py-4 border-2 border-red-600 text-red-500 hover:bg-red-600/10 font-bold text-lg rounded-full transition text-center"
                >
                  LEARN MORE
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 lg:gap-8 pt-8 border-t border-red-900/30">
                <div>
                  <div className="text-3xl lg:text-4xl font-black text-red-500 mb-1">1B</div>
                  <div className="text-xs lg:text-sm text-gray-500 uppercase tracking-wider">Supply</div>
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-black text-red-500 mb-1">0%</div>
                  <div className="text-xs lg:text-sm text-gray-500 uppercase tracking-wider">Tax</div>
                </div>
                <div>
                  <div className="text-3xl lg:text-4xl font-black text-red-500 mb-1">100%</div>
                  <div className="text-xs lg:text-sm text-gray-500 uppercase tracking-wider">Locked</div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-md lg:max-w-lg">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-600/30 via-red-800/20 to-orange-600/30 rounded-3xl blur-3xl animate-pulse"></div>
                
                {/* Image container */}
                <div className="relative">
                  <img
                    src="/angry-mascot.png"
                    alt="Angry mascot"
                    className="relative w-full h-auto drop-shadow-2xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section id="about" className="py-32 px-6 border-t border-red-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-red-600 tracking-wider">THE STORY</span>
            <h2 className="text-5xl md:text-6xl font-black mt-4 mb-6">
              Born From <span className="text-red-500">Rage</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              $ANGRY was created as a reaction to boring tokens, fake hype, and soulless projects.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Pure Rage", desc: "Anger is fuel. Emotion becomes momentum." },
              { num: "02", title: "Internet Culture", desc: "Built for memes, chaos, and virality." },
              { num: "03", title: "AI Expression", desc: "Turn images into rage instantly." }
            ].map((item) => (
              <div key={item.num} className="bg-gradient-to-br from-red-950/50 to-black border border-red-900/30 rounded-2xl p-8 hover:border-red-600/50 transition">
                <div className="text-5xl font-black text-red-600 mb-4">{item.num}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tokenomics */}
      <section id="tokenomics" className="py-32 px-6 bg-red-950/20 border-y border-red-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-sm font-bold text-red-600 tracking-wider">TOKENOMICS</span>
            <h2 className="text-5xl md:text-6xl font-black mt-4">
              Simple. Transparent. <span className="text-red-500">Angry.</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "TOTAL SUPPLY", value: "1,000,000,000" },
              { label: "BUY / SELL TAX", value: "0%" },
              { label: "LIQUIDITY", value: "Locked 💯" },
              { label: "OWNERSHIP", value: "Renounced" }
            ].map((item) => (
              <div key={item.label} className="bg-black border border-red-900/30 rounded-2xl p-8 hover:border-red-600/50 transition">
                <div className="text-sm text-red-600 font-bold mb-4">{item.label}</div>
                <div className="text-4xl font-black">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Generator */}
      <section id="ai" className="py-32 px-6 border-b border-red-900/30">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-sm font-bold text-red-600 tracking-wider">AI GENERATOR</span>
          <h2 className="text-5xl md:text-6xl font-black mt-4 mb-6">
            Turn Anything Into <span className="text-red-500">Rage</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Upload an image and let $ANGRY do the rest.
          </p>

          <div className="bg-gradient-to-br from-red-950/50 to-black border-2 border-red-900/30 rounded-3xl p-12 relative overflow-hidden">
            {/* Animated glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-600/10 to-transparent animate-pulse"></div>
            
            <div className="relative border-2 border-dashed border-red-600/30 rounded-2xl p-16">
              <div className="text-7xl mb-6 opacity-50">😡</div>
              <p className="text-3xl font-black text-red-500 mb-4">COMING SOON</p>
              <p className="text-gray-400 mb-2">AI-Powered Rage Generator</p>
              <p className="text-sm text-gray-600">Transform any image into pure, unfiltered anger</p>
            </div>
            
            <div className="mt-8 inline-block px-8 py-4 bg-red-600/20 border border-red-600 text-red-500 font-bold rounded-full">
              LAUNCHING SOON
            </div>
          </div>
        </div>
      </section>

      {/* Ragemap */}
      <section id="ragemap" className="py-32 px-6 bg-red-950/20 border-b border-red-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <span className="text-sm font-bold text-red-600 tracking-wider">THE RAGE PATH</span>
            <h2 className="text-5xl md:text-6xl font-black mt-4 mb-6">RAGEMAP</h2>
            <p className="text-xl text-gray-400">No roadmap. Just rage.</p>
          </div>

          <div className="space-y-12">
            {[
              { phase: "1", title: "Lore Release", desc: "Drop origin story, unleash memes, build mystique" },
              { phase: "2", title: "Organic Attention", desc: "Strategic raids, deploy meme artillery, create intrigue" },
              { phase: "3", title: "Community Build", desc: "Assemble rage squad, daily engagement, lock in culture" },
              { phase: "4", title: "Fair Launch", desc: "Token goes live, no presale, community first" },
              { phase: "5", title: "Full Raid Mode", desc: "Coordinated raids, flood timelines, convert believers" },
              { phase: "6", title: "Maintain Momentum", desc: "Consistent content, meme competitions, hold the line" },
              { phase: "7", title: "Strategic Marketing", desc: "Partner with influencers, viral campaigns, dominate narrative" }
            ].map((item) => (
              <div key={item.phase} className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center text-2xl font-black">
                  {item.phase}
                </div>
                <div className="flex-1 bg-black border border-red-900/30 rounded-2xl p-6 hover:border-red-600/50 transition">
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8">
            <p className="text-2xl font-black mb-2">This isn't a promise. It's a declaration of war.</p>
            <p className="text-red-100">Join the rage or watch from the sidelines.</p>
          </div>
        </div>
      </section>

      {/* Community / Contact */}
      <section id="contact" className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            Join The <span className="text-red-500">Rage</span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Follow $ANGRY and be part of the chaos.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <a
              href="https://x.com/angry_onsol"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-700 rounded-full font-bold transition shadow-lg shadow-red-600/50"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              X (Twitter)
            </a>

            <a
              href="https://t.me/angryon_sol"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-8 py-4 bg-red-600 hover:bg-red-700 rounded-full font-bold transition shadow-lg shadow-red-600/50"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              Telegram
            </a>
          </div>

          <div className="border-t border-red-900/30 pt-12">
            <p className="text-sm text-red-600 font-bold mb-4">CONTRACT ADDRESS</p>
            <div className="bg-black border border-red-900/30 rounded-2xl p-6 inline-block">
              <p className="text-3xl font-black text-red-500 mb-2">COMING SOON</p>
              <p className="text-gray-500">Fair launch incoming. Stay tuned.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-red-900/30 py-12 text-center text-gray-600">
        <p className="text-sm">© 2025 $ANGRY • Built with pure rage</p>
      </footer>
    </main>
  );
}