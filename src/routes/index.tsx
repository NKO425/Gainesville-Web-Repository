import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

// ─── Data ────────────────────────────────────────────────────────────────────

const services = [
  {
    icon: '🏠',
    title: 'Kitchen Remodeling',
    description:
      'Transform your kitchen into a culinary masterpiece. From custom cabinetry to quartz countertops, we handle everything from design to the final finishing touch.',
    features: ['Custom cabinetry', 'Countertop installation', 'Tile & flooring', 'Lighting design'],
  },
  {
    icon: '🛁',
    title: 'Bathroom Renovation',
    description:
      'Create your personal spa retreat. We specialize in luxury tile work, walk-in showers, freestanding tubs, and complete bathroom overhauls.',
    features: ['Walk-in showers', 'Freestanding tubs', 'Custom vanities', 'Heated floors'],
  },
  {
    icon: '🏗️',
    title: 'Room Additions',
    description:
      'Need more space? Our structural engineers and craftsmen design and build seamless room additions that perfectly match your existing home.',
    features: ['Structural planning', 'Permits & inspections', 'Foundation work', 'Seamless integration'],
  },
  {
    icon: '🔨',
    title: 'Roofing & Gutters',
    description:
      'Protect your home from the elements with a new roof installed by certified professionals. We work with asphalt, metal, tile, and flat roofing systems.',
    features: ['Roof replacement', 'Gutter installation', 'Storm damage repair', '25-year warranty'],
  },
  {
    icon: '🪟',
    title: 'Windows & Doors',
    description:
      'Energy-efficient windows and doors that slash your utility bills while upgrading your home\'s curb appeal and security.',
    features: ['Impact-resistant glass', 'Energy Star certified', 'Custom sizing', 'Professional sealing'],
  },
  {
    icon: '⚡',
    title: 'Electrical & Plumbing',
    description:
      'Licensed electricians and master plumbers on staff. From panel upgrades to whole-home repipes, we keep your systems safe and up to code.',
    features: ['Panel upgrades', 'Whole-home repiping', 'EV charger install', 'Smart home wiring'],
  },
]

const testimonials = [
  {
    name: 'Margaret & Tom Hendricks',
    location: 'Orlando, FL',
    rating: 5,
    project: 'Full Kitchen Remodel',
    text: 'Elite Home Services completely transformed our 1990s kitchen into something out of a magazine. The team was professional, punctual, and the quality of work exceeded our expectations. Our neighbors can\'t stop asking who did it.',
    avatar: 'M',
  },
  {
    name: 'Carlos Reyes',
    location: 'Winter Park, FL',
    rating: 5,
    project: 'Master Bathroom Renovation',
    text: 'From the initial consultation to the final walkthrough, everything was seamless. They finished 3 days ahead of schedule and the marble tile work is absolutely flawless. Worth every single penny.',
    avatar: 'C',
  },
  {
    name: 'Jennifer Whitmore',
    location: 'Kissimmee, FL',
    rating: 5,
    project: 'Room Addition + Roof Replacement',
    text: 'I was nervous about such a big project but the team put me at ease from day one. Transparent pricing, no hidden costs, and the new addition looks like it\'s always been part of the house. Absolutely love it.',
    avatar: 'J',
  },
  {
    name: 'David & Lisa Park',
    location: 'Lake Mary, FL',
    rating: 5,
    project: 'Full Home Renovation',
    text: 'We\'ve used three different contractors over the years. Elite is in a league of their own. Their project manager kept us updated daily and the craftsmanship is second to none. Our home value increased by $85K.',
    avatar: 'D',
  },
]

const team = [
  {
    name: 'Robert "Bobby" Castillo',
    role: 'Founder & Master Contractor',
    bio: '22 years in the industry. Licensed General Contractor (CGC1524891). Built Elite Home Services from a one-truck operation into Central Florida\'s premier remodeling firm.',
    avatar: 'R',
    credentials: ['CGC Licensed', '22 Years Exp.', 'NARI Certified'],
  },
  {
    name: 'Sandra Nguyen',
    role: 'Lead Interior Designer',
    bio: 'Trained at Parsons School of Design. Sandra brings a discerning eye for detail and a passion for spaces that feel both beautiful and functional.',
    avatar: 'S',
    credentials: ['NCIDQ Certified', 'Parsons Alumna', 'ASID Member'],
  },
  {
    name: 'Marcus Webb',
    role: 'Project Manager',
    bio: 'Former construction superintendent with a reputation for on-time, on-budget delivery. Marcus personally oversees every project from demo day to final inspection.',
    avatar: 'M',
    credentials: ['PMP Certified', '15 Years Exp.', 'OSHA 30'],
  },
  {
    name: 'Tanya Rodriguez',
    role: 'Client Relations Director',
    bio: 'Tanya is your single point of contact throughout your project. She ensures clear communication, answers every question, and makes sure you\'re thrilled at every milestone.',
    avatar: 'T',
    credentials: ['5-Star Rated', '500+ Clients', 'BBB Accredited'],
  },
]

const portfolio = [
  { label: 'Modern Kitchen — Winter Park', category: 'Kitchen', bg: 'from-stone-700 to-stone-900', icon: '🍳' },
  { label: 'Luxury Master Bath — Orlando', category: 'Bathroom', bg: 'from-slate-600 to-slate-900', icon: '🛁' },
  { label: 'Sunroom Addition — Lake Mary', category: 'Addition', bg: 'from-amber-700 to-amber-900', icon: '☀️' },
  { label: 'Farmhouse Kitchen — Oviedo', category: 'Kitchen', bg: 'from-teal-700 to-teal-900', icon: '🏡' },
  { label: 'Spa Bathroom — Kissimmee', category: 'Bathroom', bg: 'from-indigo-700 to-indigo-900', icon: '💆' },
  { label: 'Garage Conversion — Sanford', category: 'Addition', bg: 'from-rose-700 to-rose-900', icon: '🚗' },
]

const pricingPackages = [
  {
    name: 'Refresh',
    price: '2,500',
    period: 'starting at',
    description: 'Perfect for smaller updates and cosmetic upgrades',
    features: [
      'Single room refresh',
      'Paint & trim work',
      'Fixture replacements',
      'Basic tile work',
      'Standard materials',
      '1-year workmanship warranty',
    ],
    cta: 'Get a Quote',
    popular: false,
  },
  {
    name: 'Transform',
    price: '15,000',
    period: 'starting at',
    description: 'Our most popular package for serious renovations',
    features: [
      'Full room renovation',
      'Custom cabinetry & millwork',
      'Premium tile & flooring',
      'Plumbing & electrical',
      'Designer material selection',
      '5-year workmanship warranty',
      'Dedicated project manager',
    ],
    cta: 'Most Popular — Book Now',
    popular: true,
  },
  {
    name: 'Estate',
    price: 'Custom',
    period: 'fully custom',
    description: 'Whole-home renovations and luxury buildouts',
    features: [
      'Multi-room or whole home',
      'Architectural design services',
      'Premium & bespoke materials',
      'Full MEP coordination',
      'Interior design included',
      'Lifetime warranty on structure',
      'VIP client concierge',
    ],
    cta: 'Schedule Consultation',
    popular: false,
  },
]

const faqs = [
  {
    q: 'How long does a typical kitchen remodel take?',
    a: 'A standard kitchen remodel takes 4–8 weeks from demo to completion, depending on scope. Full gut renovations with custom cabinetry can take 10–14 weeks. We\'ll give you a detailed timeline during your free consultation and stick to it.',
  },
  {
    q: 'Do you handle permits and inspections?',
    a: 'Absolutely. We pull all required permits, coordinate all inspections, and ensure every project is 100% code-compliant. You never have to deal with the city or county — we handle it all.',
  },
  {
    q: 'What is your payment schedule?',
    a: 'We typically work on a three-payment schedule: 30% at contract signing, 40% at project midpoint, and 30% upon final walkthrough and your complete satisfaction. We never ask for full payment upfront.',
  },
  {
    q: 'Are you licensed and insured?',
    a: 'Yes. We hold a Florida General Contractor license (CGC1524891), $2M general liability insurance, and workers\' compensation for all employees and subcontractors. We\'re also BBB A+ accredited.',
  },
  {
    q: 'Do you offer design services?',
    a: 'Yes — our in-house interior designer, Sandra Nguyen, works with every Transform and Estate package client at no additional cost. We also offer design-only consultations for clients who want guidance before choosing a contractor.',
  },
  {
    q: 'What areas do you serve?',
    a: 'We serve the greater Central Florida area including Orlando, Winter Park, Kissimmee, Lake Mary, Oviedo, Sanford, Longwood, Altamonte Springs, and surrounding communities within 50 miles of our Orlando headquarters.',
  },
]

const stats = [
  { number: '500+', label: 'Projects Completed' },
  { number: '14', label: 'Years in Business' },
  { number: '98%', label: 'Client Satisfaction' },
  { number: '$0', label: 'Hidden Fees Ever' },
]

// ─── Component ────────────────────────────────────────────────────────────────

function HomePage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null)
  const [activeFilter, setActiveFilter] = useState('All')
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const categories = ['All', 'Kitchen', 'Bathroom', 'Addition']
  const filteredPortfolio =
    activeFilter === 'All' ? portfolio : portfolio.filter((p) => p.category === activeFilter)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setFormSubmitted(true)
  }

  return (
    <div className="min-h-screen">
      {/* ── Navigation ────────────────────────────────────── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 nav-scrolled"
        style={{ background: 'rgba(26,26,46,0.97)', backdropFilter: 'blur(12px)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                style={{ background: 'linear-gradient(135deg, #e8b86d, #c8860a)' }}
              >
                E
              </div>
              <div>
                <span className="text-white font-bold text-base leading-none block">Elite Home</span>
                <span className="text-xs leading-none" style={{ color: '#e8b86d' }}>
                  SERVICES
                </span>
              </div>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              {['Services', 'About', 'Portfolio', 'Pricing', 'FAQ', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium transition-colors duration-200"
                  style={{ color: 'rgba(255,255,255,0.75)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#e8b86d')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}
                >
                  {item}
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a href="tel:+14075550182" className="text-sm font-semibold" style={{ color: '#e8b86d' }}>
                (407) 555-0182
              </a>
              <a href="#contact" className="btn-gold text-sm py-2.5 px-5">
                Free Quote
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <div className={`w-6 h-0.5 bg-white mb-1.5 transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <div className={`w-6 h-0.5 bg-white transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#1a1a2e] px-4 py-4">
            {['Services', 'About', 'Portfolio', 'Pricing', 'FAQ', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block py-3 text-white/80 font-medium border-b border-white/5 text-sm"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
            <a href="#contact" className="btn-gold w-full mt-4 justify-center text-sm">
              Get Free Quote
            </a>
          </div>
        )}
      </nav>

      {/* ── Hero ──────────────────────────────────────────── */}
      <section
        id="hero"
        className="hero-bg relative flex items-center min-h-screen pt-20"
        style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)' }}
      >
        {/* Background decoration */}
        <div
          className="absolute top-1/4 right-0 w-96 h-96 opacity-10 rounded-full"
          style={{ background: 'radial-gradient(circle, #e8b86d, transparent)', transform: 'translate(30%, -30%)' }}
        />
        <div
          className="absolute bottom-0 left-0 w-64 h-64 opacity-10 rounded-full"
          style={{ background: 'radial-gradient(circle, #0f3460, transparent)', transform: 'translate(-30%, 30%)' }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10 w-full">
          <div className="max-w-3xl">
            <div className="badge mb-6">
              <span>⭐</span> Rated #1 Contractor in Central Florida
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Where{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #e8b86d 0%, #d4a045 50%, #c8860a 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Craftsmanship
              </span>
              <br />
              Meets Vision
            </h1>

            <p className="text-lg md:text-xl text-white/75 mb-8 leading-relaxed max-w-2xl">
              Central Florida's most trusted home renovation experts. From dream kitchens to full-scale renovations,
              we deliver luxury results on time and on budget — backed by our 5-year workmanship guarantee.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <a href="#contact" className="btn-gold text-base">
                Get Your Free Quote →
              </a>
              <a href="#portfolio" className="btn-outline text-base">
                View Our Work
              </a>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-6 md:gap-10">
              {[
                { icon: '🏆', text: 'BBB A+ Rated' },
                { icon: '🛡️', text: '$2M Insured' },
                { icon: '📋', text: 'CGC Licensed' },
                { icon: '⚡', text: 'Free Estimates' },
              ].map((badge) => (
                <div key={badge.text} className="flex items-center gap-2 text-white/60 text-sm">
                  <span className="text-lg">{badge.icon}</span>
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 text-xs">
          <span>Scroll to explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* ── Stats Bar ─────────────────────────────────────── */}
      <section style={{ background: '#f8f6f0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="stat-number">{stat.number}</div>
                <div className="text-sm font-medium text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ──────────────────────────────────────── */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label mb-3">What We Do</div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Premium Services,<br />Delivered Flawlessly
            </h2>
            <div className="divider-accent center" />
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Every service we offer is backed by licensed professionals, premium materials, and our
              ironclad workmanship guarantee.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.title}
                className="card-hover rounded-2xl p-8 border border-gray-100"
                style={{ background: 'linear-gradient(145deg, #ffffff, #fafafa)' }}
              >
                <div className="service-icon">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed mb-5 text-sm">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                      <span style={{ color: '#e8b86d' }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-14">
            <a href="#contact" className="btn-gold">
              Discuss Your Project →
            </a>
          </div>
        </div>
      </section>

      {/* ── About ─────────────────────────────────────────── */}
      <section
        id="about"
        className="py-24"
        style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
            <div>
              <div className="section-label mb-3" style={{ color: '#e8b86d' }}>
                Our Story
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Built on Trust,<br />Defined by Quality
              </h2>
              <div className="divider-accent" />
              <p className="text-white/70 leading-relaxed mb-6">
                Elite Home Services was founded in 2010 by Bobby Castillo with a single promise: treat every
                home like it's our own. What started as a two-person tile and flooring company has grown into
                Central Florida's most decorated full-service renovation firm.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                We've earned that trust by doing things other contractors won't — like transparent pricing,
                in-house design services, and a project management system that keeps you informed every single
                day. No surprises. No excuses. Just exceptional results.
              </p>
              <div className="flex flex-wrap gap-4">
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                  style={{ background: 'rgba(232,184,109,0.15)', color: '#e8b86d', border: '1px solid rgba(232,184,109,0.3)' }}
                >
                  🏆 Contractor of the Year 2023
                </div>
                <div
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                  style={{ background: 'rgba(232,184,109,0.15)', color: '#e8b86d', border: '1px solid rgba(232,184,109,0.3)' }}
                >
                  ⭐ 4.9/5 on Google (312 reviews)
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: '14+', label: 'Years of Excellence' },
                { value: '$0', label: 'Hidden Fees, Ever' },
                { value: '500+', label: 'Happy Families' },
                { value: '5yr', label: 'Workmanship Guarantee' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl p-6 text-center"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <div
                    className="text-3xl font-bold mb-2"
                    style={{
                      background: 'linear-gradient(135deg, #e8b86d, #c8860a)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {item.value}
                  </div>
                  <div className="text-white/60 text-sm">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Team */}
          <div className="text-center mb-12">
            <div className="section-label mb-3" style={{ color: '#e8b86d' }}>
              The Team
            </div>
            <h3 className="text-3xl md:text-4xl font-bold text-white">Meet the Experts Behind Your Dream Home</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div
                key={member.name}
                className="card-hover rounded-2xl p-6 text-center"
                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <div
                  className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-2xl font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #e8b86d, #c8860a)' }}
                >
                  {member.avatar}
                </div>
                <h4 className="font-bold text-white mb-1 text-sm leading-tight">{member.name}</h4>
                <p className="text-xs mb-3" style={{ color: '#e8b86d' }}>
                  {member.role}
                </p>
                <p className="text-white/55 text-xs leading-relaxed mb-4">{member.bio}</p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {member.credentials.map((c) => (
                    <span
                      key={c}
                      className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(232,184,109,0.15)', color: '#e8b86d' }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio ─────────────────────────────────────── */}
      <section id="portfolio" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="section-label mb-3">Our Work</div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              500+ Transformations.<br />Each One Unique.
            </h2>
            <div className="divider-accent center" />
            <p className="text-gray-500 max-w-xl mx-auto">
              Every project tells a story. Browse a selection of our recent work across Central Florida.
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex justify-center gap-3 mb-10 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
                style={
                  activeFilter === cat
                    ? { background: 'linear-gradient(135deg, #e8b86d, #c8860a)', color: '#1a1a2e' }
                    : { background: '#f3f4f6', color: '#6b7280' }
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Portfolio grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPortfolio.map((item) => (
              <div
                key={item.label}
                className="portfolio-item relative rounded-2xl overflow-hidden cursor-pointer group"
                style={{ aspectRatio: '4/3' }}
              >
                <div
                  className={`w-full h-full bg-gradient-to-br ${item.bg} flex flex-col items-center justify-center gap-3 transition-transform duration-300 group-hover:scale-105`}
                >
                  <span className="text-5xl">{item.icon}</span>
                  <span className="text-white/40 text-sm font-medium">{item.category}</span>
                </div>
                <div
                  className="portfolio-overlay absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl"
                  style={{ background: 'rgba(26,26,46,0.85)' }}
                >
                  <span className="text-white font-bold text-center px-6">{item.label}</span>
                  <span
                    className="text-xs px-3 py-1 rounded-full"
                    style={{ background: 'rgba(232,184,109,0.2)', color: '#e8b86d' }}
                  >
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#contact" className="btn-gold">
              Start Your Project →
            </a>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────── */}
      <section id="testimonials" className="py-24" style={{ background: '#f8f6f0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label mb-3">Client Stories</div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Don't Take Our Word For It
            </h2>
            <div className="divider-accent center" />
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="stars">★★★★★</span>
              <span className="text-gray-500 font-medium">4.9 average from 312 verified reviews</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t) => (
              <div key={t.name} className="testimonial-card">
                <div className="stars mb-3">{'★'.repeat(t.rating)}</div>
                <p className="text-gray-700 leading-relaxed mb-6 mt-2 text-sm">{t.text}</p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #e8b86d, #c8860a)' }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-400">
                      {t.location} · {t.project}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ───────────────────────────────────────── */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label mb-3">Investment</div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Transparent Pricing,<br />Zero Surprises
            </h2>
            <div className="divider-accent center" />
            <p className="text-gray-500 max-w-xl mx-auto">
              Every project is unique. These packages give you a starting point — your free consultation
              will provide an exact, itemized quote.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {pricingPackages.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-2xl p-8 relative ${pkg.popular ? 'pricing-popular' : 'border border-gray-200 bg-white'}`}
              >
                {pkg.popular && (
                  <div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-[#1a1a2e] whitespace-nowrap"
                    style={{ background: 'linear-gradient(135deg, #e8b86d, #c8860a)' }}
                  >
                    ⭐ Most Popular
                  </div>
                )}
                <div className={`text-xs font-semibold uppercase tracking-widest mb-1 ${pkg.popular ? 'text-white/50' : 'text-gray-400'}`}>
                  {pkg.period}
                </div>
                <div className={`text-4xl font-bold mb-1 ${pkg.popular ? 'text-white' : 'text-gray-900'}`}>
                  {pkg.price.startsWith('$') || pkg.price === 'Custom' ? pkg.price : `$${pkg.price}`}
                </div>
                <div className={`font-bold text-xl mb-2 ${pkg.popular ? 'text-white' : 'text-gray-900'}`}>
                  {pkg.name}
                </div>
                <p className={`text-sm mb-6 ${pkg.popular ? 'text-white/60' : 'text-gray-500'}`}>
                  {pkg.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((f) => (
                    <li key={f} className={`flex items-start gap-2 text-sm ${pkg.popular ? 'text-white/80' : 'text-gray-600'}`}>
                      <span style={{ color: '#e8b86d' }}>✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={`block text-center py-3 px-6 rounded-lg font-semibold text-sm transition-all duration-200 ${
                    pkg.popular
                      ? 'text-[#1a1a2e] hover:opacity-90'
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                  style={pkg.popular ? { background: 'linear-gradient(135deg, #e8b86d, #c8860a)' } : {}}
                >
                  {pkg.cta}
                </a>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 text-sm mt-8">
            All prices are starting points. Final quote provided after free in-home consultation.
            Financing available for qualified customers.
          </p>
        </div>
      </section>

      {/* ── Mid-page CTA ──────────────────────────────────── */}
      <section
        className="py-20"
        style={{ background: 'linear-gradient(135deg, #e8b86d 0%, #d4a045 50%, #c8860a 100%)' }}
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] mb-4">
            Ready to Transform Your Home?
          </h2>
          <p className="text-[#1a1a2e]/70 text-lg mb-8 max-w-xl mx-auto">
            Book your free, no-obligation consultation today. We'll visit your home, listen to your vision,
            and provide a detailed quote — all at zero cost.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="font-bold py-4 px-8 rounded-lg text-base transition-all duration-200 hover:-translate-y-1"
              style={{ background: '#1a1a2e', color: '#e8b86d', boxShadow: '0 8px 30px rgba(26,26,46,0.3)' }}
            >
              Book Free Consultation
            </a>
            <a
              href="tel:+14075550182"
              className="font-bold py-4 px-8 rounded-lg text-base border-2 border-[#1a1a2e]/30 text-[#1a1a2e] hover:border-[#1a1a2e] transition-all duration-200"
            >
              📞 Call (407) 555-0182
            </a>
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────── */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label mb-3">FAQ</div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Questions? We've Got Answers.
            </h2>
            <div className="divider-accent center" />
          </div>

          <div className="rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
            {faqs.map((faq, i) => (
              <div key={i} className="faq-item">
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-gray-50 transition-colors"
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                >
                  <span className="font-semibold text-gray-900 text-sm md:text-base">{faq.q}</span>
                  <span
                    className="flex-shrink-0 text-lg transition-transform duration-200"
                    style={{
                      color: '#e8b86d',
                      transform: activeFaq === i ? 'rotate(45deg)' : 'rotate(0)',
                    }}
                  >
                    +
                  </span>
                </button>
                {activeFaq === i && (
                  <div className="px-6 pb-5 text-gray-500 leading-relaxed text-sm">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ───────────────────────────────────────── */}
      <section id="contact" className="py-24" style={{ background: '#f8f6f0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="section-label mb-3">Get In Touch</div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Your Dream Home Starts Here
            </h2>
            <div className="divider-accent center" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Request a Free Quote</h3>
              <p className="text-gray-500 text-sm mb-6">
                We'll respond within 2 business hours. No spam, ever.
              </p>

              {formSubmitted ? (
                <div
                  className="rounded-xl p-8 text-center"
                  style={{ background: 'rgba(232,184,109,0.1)', border: '2px solid rgba(232,184,109,0.3)' }}
                >
                  <div className="text-4xl mb-3">🎉</div>
                  <h4 className="font-bold text-gray-900 text-lg mb-2">Quote Request Received!</h4>
                  <p className="text-gray-500 text-sm">
                    Thank you, {formData.name}! Our team will reach out within 2 business hours to schedule
                    your free in-home consultation.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        className="form-input"
                        placeholder="John & Jane Smith"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        className="form-input"
                        placeholder="(407) 555-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      className="form-input"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Service Needed *</label>
                    <select
                      required
                      className="form-input"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option value="">Select a service...</option>
                      <option>Kitchen Remodeling</option>
                      <option>Bathroom Renovation</option>
                      <option>Room Addition</option>
                      <option>Roofing & Gutters</option>
                      <option>Windows & Doors</option>
                      <option>Electrical & Plumbing</option>
                      <option>Multiple Services / Full Renovation</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tell Us About Your Project</label>
                    <textarea
                      rows={4}
                      className="form-input resize-none"
                      placeholder="Describe your project, timeline, and any specific requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="btn-gold w-full justify-center text-base">
                    Send Quote Request →
                  </button>
                  <p className="text-xs text-gray-400 text-center">
                    🔒 Your information is secure and never shared with third parties.
                  </p>
                </form>
              )}
            </div>

            {/* Info panel */}
            <div className="space-y-6">
              {/* Map placeholder */}
              <div className="map-placeholder">
                <span className="text-4xl">📍</span>
                <span className="font-semibold text-gray-600">Orlando, Florida</span>
                <span className="text-xs text-gray-400 text-center px-4">
                  Serving the greater Central Florida area within 50 miles
                </span>
              </div>

              {/* Contact details */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-4">Contact Information</h4>
                <div className="space-y-3">
                  {[
                    { icon: '📞', label: 'Phone', value: '(407) 555-0182', sub: 'Call or text anytime' },
                    { icon: '✉️', label: 'Email', value: 'hello@elitehomeservices.com', sub: 'We reply within 2 hours' },
                    { icon: '📍', label: 'Address', value: '4821 Orange Blossom Trail', sub: 'Orlando, FL 32839' },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-3">
                      <span className="text-xl mt-0.5">{item.icon}</span>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.value}</div>
                        <div className="text-xs text-gray-400">{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Business hours */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h4 className="font-bold text-gray-900 mb-4">Business Hours</h4>
                <div className="space-y-2">
                  {[
                    { day: 'Monday – Friday', hours: '7:00 AM – 6:00 PM' },
                    { day: 'Saturday', hours: '8:00 AM – 4:00 PM' },
                    { day: 'Sunday', hours: 'By appointment only' },
                  ].map((h) => (
                    <div key={h.day} className="flex justify-between text-sm">
                      <span className="text-gray-600">{h.day}</span>
                      <span className="font-medium text-gray-900">{h.hours}</span>
                    </div>
                  ))}
                </div>
                <div
                  className="mt-4 flex items-center gap-2 text-xs px-3 py-2 rounded-lg"
                  style={{ background: 'rgba(34,197,94,0.1)', color: '#16a34a' }}
                >
                  <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                  Emergency services available 24/7 for existing clients
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────── */}
      <footer style={{ background: '#1a1a2e' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold"
                  style={{ background: 'linear-gradient(135deg, #e8b86d, #c8860a)' }}
                >
                  E
                </div>
                <div>
                  <span className="text-white font-bold text-base leading-none block">Elite Home Services</span>
                  <span className="text-xs leading-none" style={{ color: '#e8b86d' }}>
                    CENTRAL FLORIDA
                  </span>
                </div>
              </div>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs mb-4">
                Central Florida's most trusted home renovation experts since 2010. Licensed, insured, and committed to
                your complete satisfaction.
              </p>
              <div className="flex gap-3">
                {['fb', 'ig', 'yt', 'gm'].map((s) => (
                  <div
                    key={s}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white/50 cursor-pointer hover:text-white transition-colors"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h5 className="font-semibold text-white mb-4 text-sm">Services</h5>
              <ul className="space-y-2">
                {['Kitchen Remodeling', 'Bathroom Renovation', 'Room Additions', 'Roofing & Gutters', 'Windows & Doors', 'Electrical & Plumbing'].map((s) => (
                  <li key={s}>
                    <a href="#services" className="text-white/50 text-sm hover:text-white/80 transition-colors">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-white mb-4 text-sm">Company</h5>
              <ul className="space-y-2">
                {['About Us', 'Portfolio', 'Pricing', 'FAQ', 'Contact', 'Service Areas'].map((s) => (
                  <li key={s}>
                    <a href={`#${s.toLowerCase().replace(' ', '')}`} className="text-white/50 text-sm hover:text-white/80 transition-colors">
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <h5 className="font-semibold text-white mb-3 text-sm">Certifications</h5>
                <div className="flex flex-col gap-1">
                  {['🏆 BBB A+ Accredited', '📋 CGC Licensed', '🛡️ Fully Insured', '⭐ NARI Member'].map((c) => (
                    <span key={c} className="text-white/40 text-xs">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
            style={{ borderColor: 'rgba(255,255,255,0.1)' }}
          >
            <p className="text-white/30 text-xs">
              © {new Date().getFullYear()} Elite Home Services LLC. All rights reserved. CGC1524891
            </p>
            <div className="flex gap-6">
              {['Privacy Policy', 'Terms of Service', 'Licensing'].map((l) => (
                <a key={l} href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
