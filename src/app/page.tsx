import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import {
  ArrowRight,
  Heart,
  ShieldCheck,
  Users,
  Utensils,
  MapPin,
  CheckCircle2,
  Quote,
  Globe,
  Handshake,
  ClipboardList,
  Truck,
  Home,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// ─── Static data ──────────────────────────────────────────────────────────────

const stats = [
  { value: '148+', label: 'Individuals Returned Safely', accent: 'stat-card-navy', icon: Users },
  { value: '924', label: 'Transit Meals Provided', accent: 'stat-card-gold', icon: Utensils },
  { value: '$12,450', label: 'Repatriation Funds Raised', accent: 'stat-card-crimson', icon: Heart },
  { value: '3', label: 'Active Cases in Pipeline', accent: 'stat-card-green', icon: ClipboardList },
];

const steps = [
  {
    number: '01',
    title: 'Register for Assistance',
    description: 'Individuals register securely online. Our AI triage system reviews vulnerability factors and prioritises urgent cases.',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'Case Verification',
    description: 'Trained case managers verify travel credentials, coordinate with consulates, and assess needs.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Donor Sponsorship',
    description: 'Donors directly fund specific journeys — transport, meals, or travel documents — with full transparency.',
    icon: Heart,
  },
  {
    number: '04',
    title: 'Safe Journey Home',
    description: 'Sponsored individuals make their journey safely. HomeBridge supports reintegration on arrival.',
    icon: Home,
  },
];

const values = [
  { title: 'Human Dignity Above All', description: 'Every person deserves to return home safely, regardless of circumstances.' },
  { title: 'Voluntary Participation', description: 'We only assist those who have made a free and informed decision to return.' },
  { title: 'Compassion Without Discrimination', description: 'Aid is based on humanitarian urgency, never political affiliation.' },
  { title: 'Radical Transparency', description: 'Every dollar is tracked. Donors see exactly where their money goes.' },
  { title: 'Responsible Technology', description: 'AI assists — but humans make every decision affecting a person\'s journey.' },
  { title: 'Community Partnership', description: 'We work with local NGOs, faith groups, and governments as equals.' },
];

const testimonials = [
  {
    quote: "HomeBridge helped my family get home to Zimbabwe safely. My children were terrified at the border — the case manager called us every step of the way. We arrived with dignity.",
    name: 'Chipo M.',
    location: 'Returned to Bulawayo from Johannesburg',
    imagePlaceholder: 'CM',
  },
  {
    quote: "I sponsored a family's transport through the platform. The dashboard showed me exactly when they crossed into Zimbabwe. It felt real and meaningful — not just a transaction.",
    name: 'James K.',
    location: 'Donor, Cape Town',
    imagePlaceholder: 'JK',
  },
  {
    quote: "As a case manager, the AI triage system means I can focus on the highest-risk cases first. We've helped over 40 families in three months from our Musina hub alone.",
    name: 'Tendai N.',
    location: 'Case Manager, Limpopo Hub',
    imagePlaceholder: 'TN',
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[oklch(0.985_0.002_240)]">
      <Navbar />

      {/* ═══════════════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════════════ */}
      <section className="relative min-h-[600px] md:min-h-[700px] flex items-center overflow-hidden">
        {/* Background image */}
        <Image
          src="/hero-families.jpg"
          alt="Families being welcomed at a HomeBridge assistance centre"
          fill
          className="object-cover object-center"
          priority
          fetchPriority="high"
        />
        {/* Navy gradient overlay */}
        <div className="absolute inset-0 hero-overlay" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-2xl space-y-6">
            {/* Pilot badge */}
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/25 rounded-full px-4 py-1.5">
              <span className="w-2 h-2 rounded-full bg-[oklch(0.72_0.16_80)] animate-pulse" />
              <span className="text-white text-xs font-bold uppercase tracking-widest">
                Active Pilot: South Africa → Zimbabwe
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-[1.05] tracking-tight">
              Building Bridges
              <br />
              <span className="text-[oklch(0.72_0.16_80)]">Home with Dignity</span>
            </h1>

            <p className="text-lg text-white/85 leading-relaxed max-w-xl font-medium">
              HomeBridge connects displaced individuals who choose to return home with donors,
              volunteers, and service providers — ensuring no one makes that journey alone.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/register">
                <Button className="bg-[oklch(0.45_0.20_22)] hover:bg-[oklch(0.40_0.20_22)] text-white font-bold text-sm px-7 py-3 h-auto rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
                  Request Assistance
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/donate">
                <Button className="bg-[oklch(0.45_0.20_22)] hover:bg-[oklch(0.38_0.22_22)] text-white font-black text-sm px-7 py-3 h-auto rounded-xl shadow-lg hover:shadow-2xl transition-all flex items-center gap-2 ring-2 ring-white/30 hover:ring-white/50">
                  <Heart className="w-4 h-4 fill-white/30" />
                  Donate Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          STATS STRIP
      ═══════════════════════════════════════════════ */}
      <section className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className={`bg-white rounded-xl p-5 border border-gray-200 ${stat.accent} shadow-sm hover:shadow-md transition-shadow`}>
                <Icon className="w-5 h-5 text-[oklch(0.35_0.14_248)] mb-2" />
                <div className="text-2xl font-black text-[oklch(0.15_0.06_248)]">{stat.value}</div>
                <div className="text-xs text-[oklch(0.50_0.04_240)] font-semibold mt-0.5 leading-tight">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          MISSION STATEMENT
      ═══════════════════════════════════════════════ */}
      <section className="py-20 bg-[oklch(0.985_0.002_240)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            {/* Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <Image
                src="/donate-community.jpg"
                alt="A HomeBridge volunteer helping a family at a bus station"
                fill
                className="object-cover"
                loading="lazy"
              />
              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 bg-white rounded-xl shadow-lg px-4 py-3 border border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-[oklch(0.25_0.06_248)]">Beitbridge Border Hub Active</span>
                </div>
                <div className="text-[10px] text-[oklch(0.50_0.04_240)] mt-0.5">84 meals distributed today</div>
              </div>
            </div>

            {/* Text */}
            <div className="space-y-6">
              <div className="inline-block bg-[oklch(0.35_0.14_248)]/10 border border-[oklch(0.35_0.14_248)]/20 rounded-full px-4 py-1.5">
                <span className="text-[oklch(0.35_0.14_248)] text-xs font-bold uppercase tracking-widest">Our Mission</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-black text-[oklch(0.15_0.06_248)] leading-tight">
                No person should journey home
                <span className="text-patriotic"> hungry, stranded, or alone.</span>
              </h2>

              <p className="text-base text-[oklch(0.35_0.08_240)] leading-relaxed">
                Around the world, much attention is placed on migration into destination countries.
                Far less support exists for those who decide to return. Many returnees lack
                transportation, food, shelter, or travel documents — and face dangerous journeys
                with children and elderly family members.
              </p>

              <p className="text-base text-[oklch(0.35_0.08_240)] leading-relaxed">
                HomeBridge was created to fill this gap. We focus exclusively on voluntary return
                — connecting individuals with the practical resources they need to make the journey
                safely, with dignity intact.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link href="/register">
                  <Button className="bg-[oklch(0.35_0.14_248)] hover:bg-[oklch(0.30_0.14_248)] text-white font-bold rounded-xl px-6 py-3 h-auto">
                    Seek Assistance
                  </Button>
                </Link>
                <Link href="/donate">
                  <Button variant="outline" className="border-[oklch(0.35_0.14_248)] text-[oklch(0.35_0.14_248)] hover:bg-[oklch(0.35_0.14_248)] hover:text-white font-bold rounded-xl px-6 py-3 h-auto transition-all">
                    Support Our Work
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          HOW IT WORKS
      ═══════════════════════════════════════════════ */}
      <section className="py-20 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-block bg-[oklch(0.45_0.20_22)]/10 border border-[oklch(0.45_0.20_22)]/20 rounded-full px-4 py-1.5 mb-4">
              <span className="text-[oklch(0.45_0.20_22)] text-xs font-bold uppercase tracking-widest">How It Works</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-[oklch(0.15_0.06_248)] leading-tight">
              A transparent process — from registration to homecoming
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div key={step.number} className="relative group">
                  {/* Connector line */}
                  {idx < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-7 left-[calc(100%-0px)] w-full h-px bg-gradient-to-r from-gray-300 to-transparent z-0" />
                  )}

                  <div className="relative z-10 bg-[oklch(0.985_0.002_240)] rounded-2xl p-6 border border-gray-200 hover:border-[oklch(0.35_0.14_248)]/40 hover:shadow-lg transition-all duration-300 h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[oklch(0.35_0.14_248)] shadow-md group-hover:bg-[oklch(0.45_0.20_22)] transition-colors duration-300">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-3xl font-black text-gray-100 select-none">{step.number}</span>
                    </div>
                    <h3 className="text-base font-bold text-[oklch(0.15_0.06_248)] mb-2">{step.title}</h3>
                    <p className="text-sm text-[oklch(0.45_0.06_240)] leading-relaxed">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          PILOT CORRIDOR — VISUAL MAP CARD
      ═══════════════════════════════════════════════ */}
      <section className="py-20 bg-[oklch(0.985_0.002_240)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            {/* Text */}
            <div className="space-y-6 order-2 md:order-1">
              <div className="inline-block bg-[oklch(0.72_0.16_80)]/10 border border-[oklch(0.72_0.16_80)]/30 rounded-full px-4 py-1.5">
                <span className="text-[oklch(0.55_0.12_80)] text-xs font-bold uppercase tracking-widest">Active Pilot Corridor</span>
              </div>

              <h2 className="text-3xl md:text-4xl font-black text-[oklch(0.15_0.06_248)] leading-tight">
                South Africa to Zimbabwe — our first corridor
              </h2>

              <p className="text-base text-[oklch(0.35_0.08_240)] leading-relaxed">
                HomeBridge launched its pilot focused on Zimbabwean nationals voluntarily returning
                from South Africa. By concentrating on a single migration corridor, we build
                operational expertise, trusted consulate relationships, and a scalable model before
                expanding globally.
              </p>

              <div className="space-y-3">
                {[
                  { icon: MapPin, text: 'Registration hubs in Johannesburg, Pretoria, Durban, Cape Town, and Musina' },
                  { icon: Truck, text: 'Sponsored transport through Beitbridge border post' },
                  { icon: Home, text: 'Reintegration support in Harare, Bulawayo, Gweru, and Masvingo' },
                  { icon: Handshake, text: 'Verified consulate coordination for emergency travel documents' },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[oklch(0.35_0.14_248)]/10 mt-0.5">
                        <Icon className="w-3.5 h-3.5 text-[oklch(0.35_0.14_248)]" />
                      </div>
                      <p className="text-sm text-[oklch(0.35_0.08_240)] leading-relaxed">{item.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Corridor visual card */}
            <div className="order-1 md:order-2 bg-[oklch(0.22_0.06_248)] rounded-2xl p-6 shadow-2xl text-white space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-[oklch(0.72_0.16_80)] text-xs font-bold uppercase tracking-widest">
                  Pilot Corridor Status
                </span>
                <span className="flex items-center gap-1.5 bg-emerald-500/20 border border-emerald-500/40 rounded-full px-3 py-0.5 text-emerald-400 text-[10px] font-bold uppercase">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Live
                </span>
              </div>

              {/* Route visual */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-white/10 rounded-xl p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/20 border border-blue-400/30">
                    <MapPin className="w-4 h-4 text-blue-300" />
                  </div>
                  <div>
                    <div className="text-xs text-white/60 font-semibold uppercase tracking-wide">Origin</div>
                    <div className="text-base font-bold text-white">South Africa</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 px-4">
                  <div className="flex-1 h-px border-t-2 border-dashed border-white/20" />
                  <div className="text-xs text-[oklch(0.72_0.16_80)] font-bold px-2">via Beitbridge</div>
                  <div className="flex-1 h-px border-t-2 border-dashed border-white/20" />
                </div>

                <div className="flex items-center gap-3 bg-white/10 rounded-xl p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-yellow-500/20 border border-yellow-400/30">
                    <Home className="w-4 h-4 text-yellow-300" />
                  </div>
                  <div>
                    <div className="text-xs text-white/60 font-semibold uppercase tracking-wide">Destination</div>
                    <div className="text-base font-bold text-white">Zimbabwe</div>
                  </div>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
                {[
                  { value: '148', label: 'Safe Returns' },
                  { value: '4', label: 'Active Hubs' },
                  { value: '12', label: 'Cases This Week' },
                  { value: '100%', label: 'Verified Cases' },
                ].map((m) => (
                  <div key={m.label} className="bg-white/5 rounded-xl p-3">
                    <div className="text-xl font-black text-[oklch(0.72_0.16_80)]">{m.value}</div>
                    <div className="text-[10px] text-white/50 font-semibold uppercase tracking-wide mt-0.5">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════════════ */}
      <section className="py-20 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-[oklch(0.15_0.06_248)] leading-tight">
              Stories of dignity and hope
            </h2>
            <p className="text-[oklch(0.45_0.06_240)] mt-3 text-base">Hear from those who have experienced the HomeBridge journey.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-[oklch(0.985_0.002_240)] rounded-2xl p-6 border border-gray-200 hover:border-[oklch(0.35_0.14_248)]/30 hover:shadow-lg transition-all duration-300 flex flex-col gap-4">
                <Quote className="w-7 h-7 text-[oklch(0.35_0.14_248)]/30" />
                <p className="text-[oklch(0.25_0.06_248)] text-sm leading-relaxed font-medium flex-1 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-gray-100">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[oklch(0.35_0.14_248)] text-white text-xs font-black">
                    {t.imagePlaceholder}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[oklch(0.15_0.06_248)]">{t.name}</div>
                    <div className="text-[11px] text-[oklch(0.50_0.04_240)]">{t.location}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          CORE VALUES
      ═══════════════════════════════════════════════ */}
      <section className="py-20 bg-[oklch(0.985_0.002_240)]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-[oklch(0.15_0.06_248)] leading-tight">
              Our Core Values
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-[oklch(0.35_0.14_248)]/30 hover:shadow-md transition-all duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-4 h-4 text-[oklch(0.35_0.14_248)] shrink-0" />
                  <h3 className="text-sm font-bold text-[oklch(0.15_0.06_248)]">{v.title}</h3>
                </div>
                <p className="text-sm text-[oklch(0.45_0.06_240)] leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          HOMECOMING IMAGE + CTA
      ═══════════════════════════════════════════════ */}
      <section className="py-20 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-black text-[oklch(0.15_0.06_248)] leading-tight">
                Every journey home is a
                <span className="text-patriotic"> new beginning.</span>
              </h2>
              <p className="text-base text-[oklch(0.35_0.08_240)] leading-relaxed">
                HomeBridge's vision extends beyond transport. We partner with local organisations to
                help returnees reconnect with family, find employment, access healthcare, and rebuild
                their lives with dignity.
              </p>
              <p className="text-base text-[oklch(0.35_0.08_240)] leading-relaxed">
                Your sponsorship makes this possible. A single donation can cover one family's bus
                ticket, three days of meals, or an emergency travel certificate.
              </p>
              <Link href="/donate">
                <Button className="bg-[oklch(0.45_0.20_22)] hover:bg-[oklch(0.40_0.20_22)] text-white font-bold rounded-xl px-7 py-3 h-auto text-sm shadow-lg hover:shadow-xl transition-all flex items-center gap-2">
                  Sponsor a Journey Today
                  <Heart className="w-4 h-4 fill-white/20" />
                </Button>
              </Link>
            </div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
              <Image
                src="/reintegration.jpg"
                alt="A family reunited at their home in Zimbabwe after a safe return"
                fill
                className="object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════════ */}
      <footer className="bg-[oklch(0.22_0.06_248)] text-white py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[oklch(0.45_0.20_22)] shadow">
                  <span className="text-white font-black text-xs">HB</span>
                </div>
                <span className="text-white font-black text-lg">HomeBridge</span>
              </div>
              <p className="text-[oklch(0.70_0.03_240)] text-sm leading-relaxed max-w-xs">
                A nonprofit humanitarian platform providing safe, dignified voluntary return assistance across Southern Africa.
              </p>
              <div className="text-[oklch(0.72_0.16_80)] text-xs font-semibold">
                🌍 Pilot: South Africa → Zimbabwe
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-3">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider">Navigate</h4>
              {[
                { href: '/', label: 'Mission' },
                { href: '/register', label: 'Request Assistance' },
                { href: '/donate', label: 'Sponsor a Journey' },
                { href: '/admin', label: 'Admin Portal' },
              ].map((l) => (
                <Link key={l.href} href={l.href} className="block text-[oklch(0.70_0.03_240)] hover:text-white text-sm transition-colors">
                  {l.label}
                </Link>
              ))}
            </div>

            {/* Supported By */}
            <div className="space-y-3">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider">Powered By</h4>
              <div className="space-y-1 text-sm text-[oklch(0.70_0.03_240)]">
                <p>Supabase (Database & Auth)</p>
                <p>Google Gemini AI (Triage)</p>
                <p>Stripe (Payments)</p>
                <p>Twilio (SMS & WhatsApp)</p>
                <p>Resend (Email)</p>
                <p>Vercel (Hosting)</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[oklch(0.55_0.03_240)]">
            <p>© 2026 HomeBridge. Registered Non-Profit Organisation. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <p>Built with compassion, transparency, and responsible technology.</p>
              <Link
                href="/admin"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 text-[oklch(0.60_0.03_240)] hover:text-white hover:border-white/25 transition-all duration-200 font-semibold"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.72_0.16_80)]" />
                Staff Login
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
