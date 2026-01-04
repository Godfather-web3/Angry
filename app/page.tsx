"use client";
import Image from "next/image";
import Link from "next/link";
import AngryGenerator from "@/components/AngryGenerator";

export default function Home() {
  return (
    <main className="bg-white text-black overflow-hidden">

      {/* ================= HERO ================= */}
      <section className="pt-40 pb-32">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

          {/* TEXT */}
          <div className="fade-up">
            <h1
              className="text-6xl md:text-8xl font-extrabold tracking-tight glitch rage-pulse"
              data-text="$ANGRY"
            >
              $ANGRY
            </h1>

            <p className="mt-6 max-w-xl text-lg text-gray-600">
              A culture-driven memecoin powered by rage, memes, and an AI image generator.
            </p>

            <div className="mt-10 flex gap-4">
              <a
                href="#ai"
                className="btn-rage rounded-full bg-red-600 px-10 py-4 text-white font-semibold text-lg hover:bg-red-700 transition"
              >
                Make it angry →
              </a>

              <a
                href="#about"
                className="rounded-full border border-red-200 px-8 py-3 font-semibold text-red-600 hover:bg-red-50 transition"
              >
                About
              </a>
            </div>
          </div>

          {/* IMAGE */}
          <div className="fade-up">
            <img
              src="/angry-mascot.png"
              alt="Angry mascot"
              className="w-full max-w-md mx-auto"
            />
          </div>

        </div>
      </section>

      {/* ================= STORY ================= */}
      <section id="about" className="py-32 border-t border-red-100">
        <div className="max-w-7xl mx-auto px-6">

          <div className="max-w-2xl fade-up">
            <span className="text-sm font-semibold text-red-600 tracking-wide">
              THE STORY
            </span>

            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold">
              Born from rage.<br />Powered by culture.
            </h2>

            <p className="mt-6 text-lg text-gray-600">
              $ANGRY was created as a reaction to boring tokens, fake hype,
              and soulless projects.
            </p>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              ["01", "Pure Rage", "Anger is fuel. Emotion becomes momentum."],
              ["02", "Internet Culture", "Built for memes, chaos, and virality."],
              ["03", "AI Expression", "Turn images into rage instantly."],
            ].map(([n, title, text]) => (
              <div key={n} className="fade-up">
                <div className="text-red-600 text-3xl font-extrabold">{n}</div>
                <h3 className="mt-4 text-xl font-bold">{title}</h3>
                <p className="mt-3 text-gray-600">{text}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= TOKENOMICS ================= */}
      <section id="tokenomics" className="bg-red-50 py-32 border-t border-red-100">
        <div className="max-w-7xl mx-auto px-6">

          <div className="max-w-2xl fade-up">
            <span className="text-sm font-semibold text-red-600 tracking-wide">
              TOKENOMICS
            </span>

            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold">
              Simple. Transparent. Angry.
            </h2>
          </div>

          <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              ["TOTAL SUPPLY", "1,000,000,000"],
              ["BUY / SELL TAX", "0%"],
              ["LIQUIDITY", "Locked 💯"],
              ["OWNERSHIP", "Renounced"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="fade-up bg-white rounded-2xl p-8 border border-red-100"
              >
                <div className="text-sm font-semibold text-red-600">
                  {label}
                </div>
                <div className="mt-4 text-3xl font-extrabold">
                  {value}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ================= AI GENERATOR ================= */}
      <section id="ai" className="py-32 border-t border-red-100">
        <div className="max-w-7xl mx-auto px-6">

          <div className="max-w-2xl fade-up">
            <span className="text-sm font-semibold text-red-600 tracking-wide">
              AI GENERATOR
            </span>

            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold">
              Turn anything into rage.
            </h2>

            <p className="mt-6 text-lg text-gray-600">
              Upload an image and let $ANGRY do the rest.
            </p>
          </div>

          <div className="mt-20 max-w-3xl fade-up">
            <AngryGenerator />
          </div>

        </div>
      </section>
      
      {/* ================= RAGEMAP ================= */}
      <section id="ragemap" className="relative bg-gradient-to-b from-white via-red-50 to-white py-32 border-t border-red-100 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, #dc2626 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6">

          <div className="text-center mb-32 fade-up">
            <div className="inline-block">
              <span className="text-sm font-semibold text-red-600 tracking-wide mb-4 block">
                THE RAGE PATH
              </span>
              <h2 className="text-6xl md:text-7xl font-extrabold glitch relative" data-text="RAGEMAP">
                RAGEMAP
              </h2>
              <div className="mt-6 h-1 w-32 bg-red-600 mx-auto"></div>
            </div>
            <p className="mt-8 text-xl text-gray-700 max-w-2xl mx-auto font-medium">
              No corporate roadmap. No empty promises. Just pure, unfiltered rage executed in phases.
            </p>
          </div>

          {/* Timeline connector */}
          <div className="hidden md:block absolute left-1/2 top-64 bottom-32 w-1 bg-gradient-to-b from-red-600 via-red-500 to-red-600 transform -translate-x-1/2"></div>

          {/* PHASE 1 */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24 fade-up">
            <div className="md:text-right">
              <div className="inline-block md:float-right bg-red-600 text-white px-6 py-2 rounded-full text-sm font-bold mb-4">
                PHASE 1
              </div>
              <div className="clear-both"></div>
              <h3 className="text-4xl font-extrabold mb-6 text-red-600">Lore Release</h3>
              <div className="bg-white rounded-2xl p-8 border-2 border-red-200 shadow-lg">
                <ul className="space-y-4 text-lg text-gray-700">
                  <li className="flex items-start md:justify-end">
                    <span className="font-semibold text-red-600 mr-3">→</span>
                    <span>Drop the $ANGRY origin story across X</span>
                  </li>
                  <li className="flex items-start md:justify-end">
                    <span className="font-semibold text-red-600 mr-3">→</span>
                    <span>Unleash rage-fueled memes, GIFs, and visuals</span>
                  </li>
                  <li className="flex items-start md:justify-end">
                    <span className="font-semibold text-red-600 mr-3">→</span>
                    <span>Build mystique — zero launch talk, pure emotion</span>
                  </li>
                  <li className="flex items-start md:justify-end">
                    <span className="font-semibold text-red-600 mr-3">→</span>
                    <span>Let the culture breathe and the anger simmer</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex justify-center md:justify-start">
              <div className="relative">
                <div className="absolute -inset-4 bg-red-600 opacity-10 blur-xl rounded-full"></div>
                <img
                  src="/ragemap-1.jpg"
                  alt="Phase 1 - Lore Release"
                  className="relative rounded-3xl border-4 border-red-600 shadow-2xl w-full max-w-md"
                />
              </div>
            </div>
          </div>

          {/* PHASE 2 */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24 fade-up">
            <div className="flex justify-center md:justify-end order-2 md:order-1">
              <div className="relative">
                <div className="absolute -inset-4 bg-red-600 opacity-10 blur-xl rounded-full"></div>
                <img
                  src="/ragemap-2.jpg"
                  alt="Phase 2 - Organic Attention"
                  className="relative rounded-3xl border-4 border-red-600 shadow-2xl w-full max-w-md"
                />
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="inline-block bg-red-600 text-white px-6 py-2 rounded-full text-sm font-bold mb-4">
                PHASE 2
              </div>
              <h3 className="text-4xl font-extrabold mb-6 text-red-600">Organic Attention</h3>
              <div className="bg-white rounded-2xl p-8 border-2 border-red-200 shadow-lg">
                <ul className="space-y-4 text-lg text-gray-700">
                  <li className="flex items-start">
                    <span className="font-semibold text-red-600 mr-3">→</span>
                    <span>Strategic raids on relevant conversations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-semibold text-red-600 mr-3">→</span>
                    <span>Deploy meme artillery in high-traffic spaces</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-semibold text-red-600 mr-3">→</span>
                    <span>Create intrigue without forced promotion</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-semibold text-red-600 mr-3">→</span>
                    <span>Watch early believers find the rage</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* PHASE 3-5 COMBINED */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-start mb-24 fade-up">
            <div className="md:text-right space-y-8">
              {/* Phase 3 */}
              <div>
                <div className="inline-block md:float-right bg-red-600 text-white px-6 py-2 rounded-full text-sm font-bold mb-4">
                  PHASE 3
                </div>
                <div className="clear-both"></div>
                <h3 className="text-4xl font-extrabold mb-6 text-red-600">Community Build</h3>
                <div className="bg-white rounded-2xl p-8 border-2 border-red-200 shadow-lg">
                  <ul className="space-y-4 text-lg text-gray-700">
                    <li className="flex items-start md:justify-end">
                      <span className="font-semibold text-red-600 mr-3">→</span>
                      <span>Assemble the core rage squad</span>
                    </li>
                    <li className="flex items-start md:justify-end">
                      <span className="font-semibold text-red-600 mr-3">→</span>
                      <span>Daily meme drops and engagement</span>
                    </li>
                    <li className="flex items-start md:justify-end">
                      <span className="font-semibold text-red-600 mr-3">→</span>
                      <span>Lock in the culture, refine the message</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Phase 4 */}
              <div>
                <div className="inline-block md:float-right bg-red-700 text-white px-6 py-2 rounded-full text-sm font-bold mb-4">
                  PHASE 4
                </div>
                <div className="clear-both"></div>
                <h3 className="text-4xl font-extrabold mb-6 text-red-700">Fair Launch</h3>
                <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-8 border-2 border-red-300 shadow-lg">
                  <ul className="space-y-4 text-lg text-gray-700">
                    <li className="flex items-start md:justify-end">
                      <span className="font-semibold text-red-700 mr-3">🔥</span>
                      <span className="font-bold">Token goes live — no presale, no VC bullshit</span>
                    </li>
                    <li className="flex items-start md:justify-end">
                      <span className="font-semibold text-red-700 mr-3">🔥</span>
                      <span className="font-bold">Community gets first access</span>
                    </li>
                    <li className="flex items-start md:justify-end">
                      <span className="font-semibold text-red-700 mr-3">🔥</span>
                      <span className="font-bold">Liquidity locked, ownership renounced</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Phase 5 */}
              <div>
                <div className="inline-block md:float-right bg-red-800 text-white px-6 py-2 rounded-full text-sm font-bold mb-4">
                  PHASE 5
                </div>
                <div className="clear-both"></div>
                <h3 className="text-4xl font-extrabold mb-6 text-red-800">Full Raid Mode</h3>
                <div className="bg-white rounded-2xl p-8 border-2 border-red-400 shadow-lg">
                  <ul className="space-y-4 text-lg text-gray-700">
                    <li className="flex items-start md:justify-end">
                      <span className="font-semibold text-red-800 mr-3">→</span>
                      <span>Coordinated raids across all platforms</span>
                    </li>
                    <li className="flex items-start md:justify-end">
                      <span className="font-semibold text-red-800 mr-3">→</span>
                      <span>Flood timelines with $ANGRY energy</span>
                    </li>
                    <li className="flex items-start md:justify-end">
                      <span className="font-semibold text-red-800 mr-3">→</span>
                      <span>Convert spectators into believers</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex justify-center md:justify-start items-center h-full">
              <div className="relative">
                <div className="absolute -inset-4 bg-red-600 opacity-10 blur-xl rounded-full"></div>
                <img
                  src="/ragemap-2.jpg"
                  alt="Phase 3-5 - Community to Raid"
                  className="relative rounded-3xl border-4 border-red-600 shadow-2xl w-full max-w-md"
                />
              </div>
            </div>
          </div>

          {/* PHASE 6-7 COMBINED */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-start fade-up">
            <div className="flex justify-center md:justify-end order-2 md:order-1">
              <div className="relative">
                <div className="absolute -inset-4 bg-red-600 opacity-10 blur-xl rounded-full"></div>
                <img
                  src="/ragemap-3.jpg"
                  alt="Phase 6-7 - Sustain and Scale"
                  className="relative rounded-3xl border-4 border-red-600 shadow-2xl w-full max-w-md"
                />
              </div>
            </div>

            <div className="order-1 md:order-2 space-y-8">
              {/* Phase 6 */}
              <div>
                <div className="inline-block bg-red-600 text-white px-6 py-2 rounded-full text-sm font-bold mb-4">
                  PHASE 6
                </div>
                <h3 className="text-4xl font-extrabold mb-6 text-red-600">Maintain Momentum</h3>
                <div className="bg-white rounded-2xl p-8 border-2 border-red-200 shadow-lg">
                  <ul className="space-y-4 text-lg text-gray-700">
                    <li className="flex items-start">
                      <span className="font-semibold text-red-600 mr-3">→</span>
                      <span>Keep the rage alive with consistent content</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold text-red-600 mr-3">→</span>
                      <span>Community-driven meme competitions</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold text-red-600 mr-3">→</span>
                      <span>Hold the line against FUD and paper hands</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Phase 7 */}
              <div>
                <div className="inline-block bg-red-700 text-white px-6 py-2 rounded-full text-sm font-bold mb-4">
                  PHASE 7
                </div>
                <h3 className="text-4xl font-extrabold mb-6 text-red-700">Strategic Marketing</h3>
                <div className="bg-gradient-to-br from-red-50 to-white rounded-2xl p-8 border-2 border-red-300 shadow-lg">
                  <ul className="space-y-4 text-lg text-gray-700">
                    <li className="flex items-start">
                      <span className="font-semibold text-red-700 mr-3">→</span>
                      <span>Partner with influencers who get the rage</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold text-red-700 mr-3">→</span>
                      <span>Launch viral campaigns and challenges</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold text-red-700 mr-3">→</span>
                      <span>Scale $ANGRY to the masses</span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold text-red-700 mr-3">→</span>
                      <span className="font-bold">Dominate the memecoin narrative</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-32 text-center fade-up">
            <div className="inline-block bg-gradient-to-r from-red-600 to-red-700 text-white px-12 py-6 rounded-2xl shadow-2xl">
              <p className="text-2xl font-extrabold">
                This isn't a promise. It's a declaration of war.
              </p>
              <p className="mt-3 text-red-100 font-medium">
                Join the rage or watch from the sidelines.
              </p>
            </div>
          </div>

        </div>
      </section>
      
      {/* ================= COMMUNITY ================= */}
      <section className="bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 py-32 text-center animate-fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Join the Rage
          </h2>
          <p className="opacity-70 mb-12 text-lg">
            Follow $ANGRY and be part of the chaos.
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-16">
            <a 
              href="https://x.com/angryon_sol" 
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-700 transition px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3"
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
              className="bg-red-600 hover:bg-red-700 transition px-8 py-4 rounded-full font-bold text-lg flex items-center gap-3"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
              Telegram
            </a>
          </div>

          {/* Contract Address */}
          <div className="border-t border-gray-800 pt-12">
            <p className="text-sm font-semibold text-red-600 tracking-wide mb-3">
              CONTRACT ADDRESS
            </p>
            <div className="bg-gray-900 border border-gray-800 rounded-xl px-6 py-4 inline-block">
              <p className="text-2xl font-bold text-red-500">
                COMING SOON
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Follow $ANGRY and be part of the chaos.
              </p>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}