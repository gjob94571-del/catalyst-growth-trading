"use client";

import { useState } from 'react';
import {
  TrendingUp,
  Users,
  Clock,
  Star,
  MessageCircle,
  CheckCircle,
  BookOpen,
  BarChart2,
  Layers,
  Shield,
  Brain,
  UserCheck,
  ChevronDown,
  ChevronUp,
  Play,
  Send,
} from 'lucide-react';

const NAV_LINKS = ['Home', 'Program', 'About', 'Testimonials', 'FAQ'];

const STATS = [
  { icon: Users, value: '+450', label: 'STUDENTS\nTRAINED' },
  { icon: Clock, value: '+37,000', label: 'HOURS OF\nCONTENT' },
  { icon: Star, value: '+98%', label: 'SATISFACTION\nRATE' },
  { icon: MessageCircle, value: '24/7', label: 'TELEGRAM\nSUPPORT' },
];

const WHY_ITEMS = [
  {
    icon: UserCheck,
    title: 'EXPERIENCED\nMENTOR',
    desc: 'Several years of experience in the markets with proven results.',
  },
  {
    icon: Layers,
    title: 'CLEAR METHOD',
    desc: 'A simple, effective approach applicable to all levels.',
  },
  {
    icon: Users,
    title: 'ACTIVE COMMUNITY',
    desc: 'Join a private group of motivated and supportive traders.',
  },
  {
    icon: MessageCircle,
    title: '24/7 SUPPORT',
    desc: 'Daily support on Telegram, always here for you.',
  },
];

const PROGRAM_MODULES = [
  {
    num: '01.',
    icon: BookOpen,
    title: 'Trading Basics',
    desc: 'Understand the markets, orders, leverage and exchange mechanisms.',
  },
  {
    num: '02.',
    icon: BarChart2,
    title: 'Technical Analysis',
    desc: 'Learn to read charts like a professional and identify the best zones.',
  },
  {
    num: '03.',
    icon: TrendingUp,
    title: 'Trading Strategies',
    desc: 'Simple, profitable and adapted strategies to all conditions.',
  },
  {
    num: '04.',
    icon: Shield,
    title: 'Risk Management',
    desc: 'Protect your capital and manage risk like the best traders.',
  },
  {
    num: '05.',
    icon: Brain,
    title: 'Trader Psychology',
    desc: 'Master your mind, discipline and emotions in the long run.',
  },
  {
    num: '06.',
    icon: UserCheck,
    title: 'Mentorship & Follow-up',
    desc: 'Direct access to the mentor, trade analysis and personalized support.',
  },
];

const ANALYSES = [
  {
    img: 'https://images.pexels.com/photos/6770610/pexels-photo-6770610.jpeg?auto=compress&cs=tinysrgb&w=400',
    title: 'BTC/USDT – Analysis',
    desc: 'Complete analysis + trading plan with risk management.',
  },
  {
    img: 'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=400',
    title: 'ETH/USDT – Analysis',
    desc: 'Key zone mapping and optimal entry strategy.',
  },
  {
    img: 'https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg?auto=compress&cs=tinysrgb&w=400',
    title: 'SOL/USDT – Analysis',
    desc: 'Market structure and identified price targets.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Yanis B.',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=60',
    stars: 5,
    text: 'I finally understood trading thanks to this program. The explanations are clear and the follow-up is incredible!',
    duration: 'Student for 2 months.',
  },
  {
    name: 'Nassim K.',
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=60',
    stars: 5,
    text: 'The mentor is always available and the analyses are of high quality. Today I trade with confidence.',
    duration: 'Student for 3 months',
  },
  {
    name: 'Mehdi L.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=60',
    stars: 5,
    text: 'A serious and honest training. The strategies are simple but extremely effective!',
    duration: 'Student for 1 month',
  },
];

const OVERVIEW_IMGS = [
  'https://images.pexels.com/photos/7567529/pexels-photo-7567529.jpeg?auto=compress&cs=tinysrgb&w=300',
  'https://images.pexels.com/photos/6770610/pexels-photo-6770610.jpeg?auto=compress&cs=tinysrgb&w=300',
  'https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg?auto=compress&cs=tinysrgb&w=300',
  'https://images.pexels.com/photos/7567443/pexels-photo-7567443.jpeg?auto=compress&cs=tinysrgb&w=300',
];

const FAQS = [
  { q: 'How do I access the training?', a: 'After payment, you receive an instant link to access all training materials and the private Telegram group.' },
  { q: 'How do I make the payment?', a: 'Payment is made via USDT (TRC20 network). Send exactly 100 USDT to the provided wallet address.' },
  { q: 'Do I need experience?', a: 'No prior experience needed. The program starts from the very basics and progressively builds your skills.' },
  { q: 'How long do I have access?', a: 'You get lifetime access to all training materials and future updates included.' },
  { q: 'Is there a personalized follow-up?', a: 'Yes, you get direct access to the mentor for personalized trade reviews and one-on-one support.' },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-purple-500 text-purple-500" />
      ))}
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-700">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-3 text-left text-sm text-white hover:text-purple-400 transition-colors"
      >
        <span>{q}</span>
        {open ? <ChevronUp size={16} className="text-purple-400 flex-shrink-0" /> : <ChevronDown size={16} className="text-gray-400 flex-shrink-0" />}
      </button>
      {open && <p className="pb-3 text-xs text-gray-400 leading-relaxed">{a}</p>}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/95 backdrop-blur border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-600 rounded flex items-center justify-center">
              <TrendingUp size={18} className="text-white" />
            </div>
            <div className="leading-tight">
              <div className="text-xs font-bold text-white tracking-wider">CATALYST</div>
              <div className="text-[9px] text-gray-400 tracking-widest">GROWTH TRADING</div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-gray-300 hover:text-white transition-colors">
                {l}
              </a>
            ))}
          </div>
          <a
            href="https://t.me/HRCATALYSTGROWTH"
target="_blank"
rel="noopener noreferrer"
            className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            <Send size={14} />
            Join via Telegram
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="pt-16 relative overflow-hidden min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7567529/pexels-photo-7567529.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt="Trading setup"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <div className="inline-block text-xs font-semibold tracking-widest text-gray-400 border border-gray-700 px-3 py-1 rounded mb-6">
                PREMIUM TRAINING & MENTORSHIP
              </div>
              <h1 className="text-5xl md:text-6xl font-black leading-tight mb-2">
                MASTER LEVERAGE
                <br />
                <span className="text-purple-500">TRADING</span>
              </h1>
              <p className="text-xl font-semibold text-white mb-3">Become a trader. Not a spectator.</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md">
                Join a complete training program and mentorship to take your trading skills to the next level in the crypto markets.
              </p>
              <div className="flex flex-wrap gap-4 mb-8">
                {['PRIVATE MENTORSHIP', 'PRO STRATEGIES', 'REAL RESULTS'].map((b) => (
                  <div key={b} className="flex items-center gap-1.5 text-xs font-semibold text-gray-300">
                    <CheckCircle size={14} className="text-purple-500" />
                    {b}
                  </div>
                ))}
              </div>

              <div className="mb-6">
                <div className="text-xs font-semibold text-gray-400 tracking-widest mb-1">UNIQUE PRICE</div>
                <div className="text-5xl font-black text-white">100 USDT</div>
                <div className="text-xs text-gray-500 mt-1">PAYMENT IN CRYPTO USDT (TRC20)</div>
              </div>

              <a
                href="https://t.me/HRCATALYSTGROWTH"
target="_blank"
rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-4 rounded-xl transition-all hover:scale-105 mb-2"
              >
                <Send size={16} />
                Join via Telegram
              </a>
              <div className="text-xs text-gray-500">Instant access after payment</div>
            </div>

            {/* Right — trading setup image */}
            <div className="hidden lg:block relative">
              <div className="relative rounded-2xl overflow-hidden border border-purple-500/20 shadow-2xl shadow-purple-500/10">
                <img
                  src="https://images.pexels.com/photos/6770610/pexels-photo-6770610.jpeg?auto=compress&cs=tinysrgb&w=700"
                  alt="Trading monitors"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/60 to-transparent" />
                {/* Neon glow overlay */}
                <div className="absolute inset-0 bg-purple-500/5" />
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 border border-gray-800 rounded-xl p-6 bg-[#111118]/60 backdrop-blur">
            {STATS.map(({ icon: Icon, value, label }) => (
              <div key={value} className="text-center">
                <Icon size={22} className="text-purple-500 mx-auto mb-2" />
                <div className="text-2xl font-black text-white">{value}</div>
                <div className="text-[10px] text-gray-400 tracking-wider whitespace-pre-line mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE + PROGRAM */}
      <section id="program" className="bg-[#0d0d14]">
        <div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-gray-800">

          {/* Why choose */}
          <div className="pb-12 lg:pb-0 lg:pr-12">
            <h2 className="text-xl font-bold tracking-widest text-center mb-10">WHY CHOOSE CATALYST GROWTH TRADING?</h2>
            <div className="grid grid-cols-2 gap-8">
              {WHY_ITEMS.map(({ icon: Icon, title, desc }) => (
                <div key={title} className="text-center">
                  <div className="w-12 h-12 bg-purple-600/20 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Icon size={22} className="text-purple-400" />
                  </div>
                  <div className="text-xs font-bold tracking-wider text-white whitespace-pre-line mb-2">{title}</div>
                  <p className="text-xs text-gray-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Program */}
          <div className="pt-12 lg:pt-0 lg:pl-12">
            <h2 className="text-xl font-bold tracking-widest text-center mb-10">A COMPLETE & PRACTICAL PROGRAM</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {PROGRAM_MODULES.map(({ num, icon: Icon, title, desc }) => (
                <div key={title} className="bg-[#111118] border border-gray-800 rounded-xl p-4 hover:border-purple-500/40 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-7 h-7 bg-purple-600/20 rounded flex items-center justify-center flex-shrink-0">
                      <Icon size={14} className="text-purple-400" />
                    </div>
                    <span className="text-xs font-bold text-purple-400">{num}</span>
                    <span className="text-xs font-bold text-white">{title}</span>
                  </div>
                  <p className="text-[11px] text-gray-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REAL MARKET ANALYSES + TESTIMONIALS */}
      <section id="testimonials" className="bg-[#0a0a0f]">
        <div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-0 divide-y lg:divide-y-0 lg:divide-x divide-gray-800">

          {/* Analyses */}
          <div className="pb-12 lg:pb-0 lg:pr-12">
            <h2 className="text-xl font-bold tracking-widest text-center mb-8">REAL MARKET ANALYSES</h2>
            <div className="grid grid-cols-3 gap-3">
              {ANALYSES.map(({ img, title, desc }) => (
                <div key={title}>
                  <div className="rounded-xl overflow-hidden border border-gray-800 mb-2">
                    <img src={img} alt={title} className="w-full h-28 object-cover" />
                  </div>
                  <div className="text-xs font-bold text-white mb-1">{title}</div>
                  <p className="text-[10px] text-gray-400 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials */}
          <div className="pt-12 lg:pt-0 lg:pl-12">
            <h2 className="text-xl font-bold tracking-widest text-center mb-8">WHAT OUR STUDENTS SAY</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {TESTIMONIALS.map(({ name, avatar, stars, text, duration }) => (
                <div key={name} className="bg-[#111118] border border-gray-800 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <img src={avatar} alt={name} className="w-8 h-8 rounded-full object-cover" />
                    <span className="text-xs font-bold text-white">{name}</span>
                  </div>
                  <Stars count={stars} />
                  <p className="text-[11px] text-gray-300 leading-relaxed mt-2 mb-3">{text}</p>
                  <p className="text-[10px] text-gray-500 italic">{duration}</p>
                </div>
              ))}
            </div>
            {/* Exchange logos */}
            <div className="flex flex-wrap items-center justify-center gap-6 border-t border-gray-800 pt-6">
              {['BINANCE', 'BYBIT', 'TRADINGVIEW', 'KUCOIN'].map((brand) => (
                <span key={brand} className="text-xs font-bold text-gray-500 tracking-widest">{brand}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRESENTATION VIDEO + TRAINING OVERVIEW + FAQ + PAYMENT */}
      <section className="bg-[#0d0d14] border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-4 gap-8">

          {/* Video */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-center mb-4">PRESENTATION VIDEO</h3>
            <div className="relative rounded-xl overflow-hidden border border-gray-800 bg-black">
              <img
                src="https://images.pexels.com/photos/7567529/pexels-photo-7567529.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Video thumbnail"
                className="w-full h-44 object-cover opacity-70"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-12 h-12 bg-purple-600/80 rounded-full flex items-center justify-center backdrop-blur cursor-pointer hover:bg-purple-600 transition-colors">
                  <Play size={20} className="text-white ml-1" fill="white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 px-3 py-1.5 flex items-center gap-2">
                <Play size={10} className="text-white" />
                <span className="text-[10px] text-gray-300">0:00 / 1:26</span>
              </div>
            </div>
          </div>

          {/* Training Overview */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-center mb-4">TRAINING OVERVIEW</h3>
            <div className="grid grid-cols-2 gap-2">
              {OVERVIEW_IMGS.map((src, i) => (
                <div key={i} className="rounded-lg overflow-hidden border border-gray-800">
                  <img src={src} alt={`Overview ${i + 1}`} className="w-full h-20 object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div id="faq">
            <h3 className="text-sm font-bold tracking-widest text-center mb-4">FAQ</h3>
            <div>
              {FAQS.map(({ q, a }) => (
                <FaqItem key={q} q={q} a={a} />
              ))}
            </div>
          </div>

          {/* Payment */}
          <div id="join">
            <h3 className="text-sm font-bold tracking-widest text-center mb-4">SECURE PAYMENT IN USDT</h3>
            <div className="bg-[#111118] border border-gray-800 rounded-xl p-5 text-center">
              <div className="w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3 border-2 border-green-500/40">
                <span className="text-green-400 font-black text-xl">T</span>
              </div>
              <div className="text-3xl font-black text-white mb-1">100 USDT</div>
              <div className="text-xs text-green-400 font-semibold mb-4">TRC20 Network</div>
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Simple, fast and secure. Once the payment is made, you get instant access to the training and private Telegram group.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="relative overflow-hidden bg-[#0a0a0f] border-t border-gray-800">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.pexels.com/photos/6770610/pexels-photo-6770610.jpeg?auto=compress&cs=tinysrgb&w=1400"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0a0a0f]/80" />
        </div>
        <div className="relative max-w-3xl mx-auto px-4 py-20 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-3">
            YOUR FUTURE STARTS NOW.
          </h2>
          <p className="text-gray-400 mb-8">Learn, apply and become the best version of yourself.</p>
          <a
            href="https://t.me/HRCATALYSTGROWTH"
target="_blank"
rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold px-10 py-4 rounded-xl transition-all hover:scale-105 text-lg"
          >
            <Send size={18} />
            Join via Telegram
          </a>
        </div>
      </section>

    </div>
  );
}
