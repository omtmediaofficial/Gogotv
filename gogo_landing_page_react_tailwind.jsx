import React from "react";

// Tailwind is assumed available in Bolt.new / Next.js template.
// Replace "/gogo-logo.png" with your uploaded logo path (transparent PNG/SVG recommended).
// Replace checkout links in the CTAs.

export default function GogoLanding() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white selection:bg-lime-400/40">
      {/* ---------- Top Gradient Glow ---------- */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-lime-500/20 blur-[120px]" />
      </div>

      {/* ---------- Navbar ---------- */}
      <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/55 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/gogo-logo.png" alt="GOGO" className="h-8 w-auto" />
            <span className="hidden sm:inline text-sm text-white/70">SMART TV STICK</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm text-white/70">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
          </nav>
          <div className="flex items-center gap-3">
            <a href="#pricing" className="rounded-xl bg-lime-500 px-4 py-2 font-medium text-black hover:bg-lime-400 transition">Get GOGO</a>
          </div>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="relative">
        {/* Cinematic backdrop */}
        <div className="absolute inset-0 -z-10">
          <div className="h-full w-full bg-[radial-gradient(50%_70%_at_50%_0%,rgba(132,204,22,0.15),transparent_60%)]" />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:pt-24 sm:pb-16">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="space-y-6">
              <h1 className="text-4xl/tight sm:text-5xl/tight font-extrabold">
                Complete Entertainment, <span className="text-lime-400">No Hassle</span>.
              </h1>
              <p className="text-lg text-white/70 max-w-xl">
                GOGO Smart TV Stick — plug in, power up, and stream. Pre‑installed with elite movie apps, ready out of the box. No jailbreaking. Powered by Google TV.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <a href="#pricing" className="rounded-2xl bg-lime-500 px-6 py-3 text-black font-semibold hover:bg-lime-400 transition shadow-lg shadow-lime-500/20">Get GOGO Stick</a>
                <a href="#pricing" className="rounded-2xl border border-white/15 px-6 py-3 font-semibold hover:border-white/30 transition">See Bundle Deal</a>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-sm text-white/60">
                <span className="inline-flex items-center gap-2"><ShieldIcon/> 30‑Day Guarantee</span>
                <span className="inline-flex items-center gap-2"><BadgeIcon/> 1‑Year Warranty</span>
                <span className="inline-flex items-center gap-2"><ZapIcon/> 4K‑ready performance</span>
              </div>
            </div>
            <div className="relative">
              <div className="relative mx-auto max-w-md">
                <div className="rounded-3xl bg-white/5 ring-1 ring-white/10 backdrop-blur-xl p-6 shadow-2xl shadow-lime-500/10">
                  <DeviceCard/>
                </div>
                <div className="absolute -bottom-6 -right-6 hidden sm:block rounded-2xl bg-lime-500/20 px-4 py-2 text-black font-semibold">
                  ⚡ Ready out of the box
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Trust strip ---------- */}
      <section aria-label="Powered by and works with" className="border-y border-white/5 bg-neutral-900/30">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex flex-wrap items-center justify-center gap-6 opacity-80">
            <TrustPill label="Powered by Google TV" />
            <TrustPill label="Use any TV/Live TV service you like" />
            <TrustPill label="10K+ Free Movies & TV" />
            <TrustPill label="USB & Play Store Apps" />
          </div>
        </div>
      </section>

      {/* ---------- Features ---------- */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">Everything you want on your TV — instantly</h2>
          <p className="mt-3 text-white/70">Pre‑installed movie apps, Play Store access, and support for your preferred Live TV service. Plug in and go.</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Feature icon={<RocketIcon/>} title="No jailbreaking required" desc="Secure, simple setup. Just plug into HDMI and connect Wi‑Fi."/>
          <Feature icon={<FilmIcon/>} title="10K+ New Movies" desc="Start watching immediately with premium free movie apps pre‑installed."/>
          <Feature icon={<TvIcon/>} title="Works with your services" desc="Use any streaming or IPTV provider you prefer, including Live TV."/>
          <Feature icon={<GameIcon/>} title="Mini‑computer power" desc="Download apps & games from Play Store. USB drive supported."/>
          <Feature icon={<ZapIcon/>} title="Fast & smooth in 4K" desc="Optimized for snappy navigation and crisp playback."/>
          <Feature icon={<ShieldIcon/>} title="30‑Day Guarantee + 1‑Year Warranty" desc="Buy with confidence. Love it or return it."/>
        </div>
      </section>

      {/* ---------- Pricing ---------- */}
      <section id="pricing" className="mx-auto max-w-7xl px-4 pb-16 sm:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold">Choose your GOGO</h2>
          <p className="mt-3 text-white/70">Pick the stand‑alone Stick, or get the full bundle with 1‑year Live TV.</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Stick Plan */}
          <div className="relative rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 backdrop-blur-xl">
            <div className="absolute -top-3 left-6 rounded-full bg-neutral-900 px-3 py-1 text-xs uppercase tracking-wide text-white/70 ring-1 ring-white/10">Better than Firestick</div>
            <div className="flex items-baseline gap-3">
              <h3 className="text-2xl font-bold">GOGO Stick</h3>
            </div>
            <p className="mt-2 text-sm text-white/70">Pre‑installed NEW MOVIES app. Ready to go out of the box.</p>
            <div className="mt-4 flex items-end gap-3">
              <span className="text-white/50 line-through text-2xl">$59</span>
              <span className="text-5xl font-extrabold text-lime-400">$49</span>
            </div>
            <ul className="mt-6 space-y-2 text-sm">
              <li className="flex items-center gap-2"><Check/> No jailbreaking required</li>
              <li className="flex items-center gap-2"><Check/> 10K+ NEW Movies</li>
              <li className="flex items-center gap-2"><Check/> Ready to go out of box</li>
            </ul>
            <a href="#checkout-stick" className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-lime-500 px-5 py-3 font-semibold text-black hover:bg-lime-400 transition">Get GOGO Stick — $49</a>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-white/60">
              <span className="inline-flex items-center gap-1"><ShieldIcon/> 30‑Day Guarantee</span>
              <span className="inline-flex items-center gap-1"><BadgeIcon/> 1‑Year Warranty</span>
            </div>
          </div>

          {/* Bundle Plan */}
          <div className="relative rounded-3xl border border-lime-400/30 bg-gradient-to-b from-lime-500/15 to-white/5 p-6 sm:p-8 backdrop-blur-xl ring-1 ring-lime-400/20">
            <div className="absolute -top-3 left-6 rounded-full bg-lime-500 px-3 py-1 text-xs font-semibold text-black shadow">Best Value</div>
            <div className="flex items-baseline gap-3">
              <h3 className="text-2xl font-bold">Complete Entertainment Bundle</h3>
            </div>
            <p className="mt-2 text-sm text-white/80">Everything included for the ultimate plug‑and‑play TV experience.</p>
            <div className="mt-4">
              <span className="text-5xl font-extrabold text-lime-400">$99</span>
            </div>
            <ul className="mt-6 space-y-2 text-sm">
              <li className="flex items-center gap-2"><Check/> GOGO Stick Device</li>
              <li className="flex items-center gap-2"><Check/> 1 Year Live TV Service</li>
              <li className="flex items-center gap-2"><Check/> 3,000+ USA Live Channels 🇺🇸</li>
              <li className="flex items-center gap-2"><Check/> 10K+ NEW Movies</li>
            </ul>
            <a href="#checkout-bundle" className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-lime-500 px-5 py-3 font-semibold text-black hover:bg-lime-400 transition">Get Bundle — $99</a>
            <div className="mt-3 text-xs text-white/60">Everything Included • Complete Package</div>
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="mx-auto max-w-5xl px-4 pb-20">
        <h2 className="text-3xl font-bold text-center">Questions & Answers</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <FAQ q="Do I need to jailbreak the device?" a="No. GOGO Stick works out of the box with pre‑installed apps. Just connect and enjoy." />
          <FAQ q="Can I use my preferred Live TV service?" a="Yes. You can use any streaming/Live TV service you like. The Bundle includes 1‑year Live TV." />
          <FAQ q="Is it fast enough for 4K?" a="Yes. The experience is optimized for smooth navigation and playback in 4K‑ready quality." />
          <FAQ q="What about apps & storage?" a="Download apps and games from the Play Store, and plug in a USB drive for media." />
          <FAQ q="What is your guarantee?" a="30‑Day money‑back guarantee and 1‑Year hardware warranty on the device." />
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-white/60 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src="/gogo-logo.png" alt="GOGO" className="h-6 w-auto" />
            <span>© {new Date().getFullYear()} GOGO</span>
          </div>
          <div className="flex gap-6">
            <a href="#pricing" className="hover:text-white">Pricing</a>
            <a href="#faq" className="hover:text-white">FAQ</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>

      {/* ----------- Analytics placeholders ----------- */}
      {/* GA4, Meta Pixel, LinkedIn Insight tags go here */}
    </div>
  );
}

// ---------- UI Components ---------- //
function TrustPill({ label }: { label: string }) {
  return (
    <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
      {label}
    </div>
  );
}

function Feature({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-5 hover:bg-white/[0.07] transition">
      <div className="mb-3 text-lime-400">{icon}</div>
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="mt-1 text-sm text-white/70">{desc}</p>
    </div>
  );
}

function DeviceCard() {
  return (
    <div className="space-y-4">
      <div className="h-36 rounded-2xl bg-gradient-to-br from-neutral-800 to-neutral-900 ring-1 ring-white/10 flex items-center justify-center">
        <span className="text-white/60 text-sm">Device Render / Product Photo</span>
      </div>
      <ul className="space-y-2 text-sm text-white/80">
        <li className="flex items-center gap-2"><Check/> Pre‑installed Movie Apps</li>
        <li className="flex items-center gap-2"><Check/> Play Store: Apps & Games</li>
        <li className="flex items-center gap-2"><Check/> USB Drive Support</li>
        <li className="flex items-center gap-2"><Check/> Use any Streaming/IPTV service</li>
      </ul>
    </div>
  );
}

function FAQ({ q, a }: { q: string; a: string }) {
  return (
    <details className="group rounded-2xl border border-white/10 bg-white/5 p-5 open:bg-white/[0.07]">
      <summary className="cursor-pointer list-none font-semibold flex items-center justify-between">
        {q}
        <span className="ml-4 text-white/40 group-open:rotate-45 transition"><PlusIcon/></span>
      </summary>
      <p className="mt-3 text-sm text-white/70">{a}</p>
    </details>
  );
}

// ---------- Icons (lucide-like minimal inline) ---------- //
function Check(){return(<svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-lime-400"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)}
function ShieldIcon(){return(<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 3l7 4v5c0 5-3.5 9-7 9s-7-4-7-9V7l7-4z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)}
function BadgeIcon(){return(<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 17l-5 3 1-5-4-4 5-.7L12 1l3 8.3 5 .7-4 4 1 5-5-3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)}
function ZapIcon(){return(<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)}
function RocketIcon(){return(<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 16l4-1 9-9a4 4 0 10-5-5L3 10l-1 4 2 2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M15 5l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)}
function FilmIcon(){return(<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4" stroke="currentColor" strokeWidth="2"/></svg>)}
function TvIcon(){return(<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M8 6l4-4 4 4" stroke="currentColor" strokeWidth="2"/></svg>)}
function GameIcon(){return(<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><rect x="3" y="9" width="18" height="8" rx="4" stroke="currentColor" strokeWidth="2"/><path d="M8 13h2M6 11v4M16.5 13h.01M19 11h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>)}
function PlusIcon(){return(<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>)}
