import React from 'react'

const TECH_GIANTS = ['Google','Microsoft','Amazon','Apple','Meta','Netflix','Twitter','Adobe','Salesforce','Oracle','IBM','Intel','NVIDIA','Qualcomm','Cisco']
const INDIAN_IT   = ['TCS','Infosys','Wipro','HCL Technologies','Tech Mahindra','Capgemini','Cognizant','Accenture','Deloitte','Mphasis','L&T Infotech','Mindtree']
const STARTUPS    = ['Zomato','Swiggy','Ola','Paytm','Razorpay','CRED','Freshworks','Zoho','BrowserStack','Postman','Meesho','Dream11']

const TESTIMONIALS = [
  { name: 'Arun Kumar',  role: 'Software Engineer @ Google',  text: 'GUVI HCL changed my career. I went from fresher to Google in 6 months!', init: 'AK', color: 'bg-primary-600' },
  { name: 'Priya Rajan', role: 'Associate Consultant @ TCS',  text: 'Phenomenal placement support. They helped me land a role I never imagined.', init: 'PR', color: 'bg-emerald-600' },
  { name: 'Mohan Vijay', role: 'Python Developer @ Infosys',  text: 'Smooth career transition from mechanical to IT in just 3 months.', init: 'MV', color: 'bg-blue-600' },
]

function CompanyRow({ companies, reverse }) {
  const doubled = [...companies, ...companies]
  return (
    <div className="overflow-hidden">
      <div className={`flex gap-4 ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'} whitespace-nowrap`} style={{ width: 'max-content' }}>
        {doubled.map((c, i) => (
          <div key={i} className="inline-flex items-center px-5 py-2.5 glass-card rounded-xl text-sm font-medium text-slate-600 dark:text-white/60 hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-white/15 transition-all shrink-0">
            {c}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Placements() {
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="relative overflow-hidden rounded-2xl p-10 text-center hero-gradient border border-slate-200 dark:border-white/[0.06]">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/30 dark:to-[#0f0f1a]/50" />
        <div className="relative">
          <span className="inline-block text-xs font-bold text-primary-700 dark:text-primary-400 bg-primary-100 dark:bg-primary-600/10 border border-primary-200 dark:border-primary-500/20 rounded-full px-3 py-1 mb-4">ALUMNI SUCCESS</span>
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-3">Where Do Our Students Work?</h2>
          <p className="text-slate-500 dark:text-white/50 text-sm max-w-lg mx-auto">Our graduates are hired by the world's most innovative companies. Join 3,00,000+ alumni driving change across every industry.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { value: '3,00,000+', label: 'Alumni Placed' },
          { value: '2,000+',    label: 'Hiring Companies' },
          { value: '₹12 LPA',  label: 'Avg Package' },
          { value: '94%',       label: 'Placement Rate' },
        ].map(s => (
          <div key={s.label} className="glass-card p-5 text-center">
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-slate-400 dark:text-white/40 mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        <p className="text-xs font-semibold text-slate-400 dark:text-white/40 uppercase tracking-wider">Global Tech Leaders</p>
        <CompanyRow companies={TECH_GIANTS} />
        <p className="text-xs font-semibold text-slate-400 dark:text-white/40 uppercase tracking-wider mt-4">Indian IT Powerhouses</p>
        <CompanyRow companies={INDIAN_IT} reverse />
        <p className="text-xs font-semibold text-slate-400 dark:text-white/40 uppercase tracking-wider mt-4">Product & Startup Ecosystem</p>
        <CompanyRow companies={STARTUPS} />
      </div>

      <div>
        <div className="text-center mb-6">
          <span className="inline-block text-xs font-bold text-primary-700 dark:text-primary-400 bg-primary-100 dark:bg-primary-600/10 border border-primary-200 dark:border-primary-500/20 rounded-full px-3 py-1 mb-3">STUDENT STORIES</span>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">What Our Alumni Say</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {TESTIMONIALS.map(t => (
            <div key={t.name} className="glass-card p-6">
              <div className="text-4xl text-primary-400/40 font-serif leading-none mb-3">"</div>
              <p className="text-sm text-slate-500 dark:text-white/60 leading-relaxed mb-5">{t.text}</p>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl ${t.color} flex items-center justify-center text-xs font-bold text-white shrink-0`}>{t.init}</div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.name}</p>
                  <p className="text-xs text-slate-400 dark:text-white/40">{t.role}</p>
                </div>
                <div className="ml-auto text-amber-400 text-xs">★★★★★</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="glass-card p-10 text-center">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Ready to join these companies?</h3>
        <p className="text-sm text-slate-500 dark:text-white/50 mb-6">Start your learning journey with GUVI HCL today and get placed at your dream company.</p>
        <button className="bg-primary-600 hover:bg-primary-500 text-white font-semibold px-8 py-3 rounded-xl transition-all">
          🚀 Start Learning Now
        </button>
      </div>
    </div>
  )
}
