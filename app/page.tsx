export default function Home() {
  const faqs = [
    {
      q: 'How does the payment profiler work?',
      a: 'Upload your invoice CSV or connect via API. Our algorithms analyze payment timing, frequency, and patterns to score each client and recommend optimal terms.'
    },
    {
      q: 'What data do I need to get started?',
      a: 'Just a CSV export from your invoicing tool with invoice dates, due dates, paid dates, and amounts. We support QuickBooks, FreshBooks, and Wave exports out of the box.'
    },
    {
      q: 'Is my client data secure?',
      a: 'Yes. All data is encrypted at rest and in transit. We never share your client data with third parties and you can delete everything at any time.'
    }
  ]

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Invoice Intelligence
        </span>
        <h1 className="text-4xl font-bold text-white leading-tight mb-4">
          Profile Client Payment Patterns<br />
          <span className="text-[#58a6ff]">to Optimize Your Terms</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Stop guessing net-30 vs net-60. Analyze your invoice history and get per-client recommendations for payment terms, credit limits, and collection strategies.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Profiling — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">No credit card required for 7-day trial</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-20">
        {[
          { icon: '📊', title: 'Payment Scoring', desc: 'Each client gets a reliability score based on historical behavior.' },
          { icon: '📋', title: 'Term Recommendations', desc: 'Get net-days and deposit % suggestions tailored per client.' },
          { icon: '🔔', title: 'Collection Alerts', desc: 'Know which clients need follow-up before invoices go overdue.' }
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">{f.icon}</div>
            <h3 className="text-white font-semibold text-sm mb-1">{f.title}</h3>
            <p className="text-[#8b949e] text-xs leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</p>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited client profiles',
              'CSV upload + API integration',
              'Payment behavior scoring',
              'Per-client term recommendations',
              'Collection strategy playbooks',
              'Email alerts for at-risk invoices'
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Free
          </a>
          <p className="text-[#8b949e] text-xs mt-3">7-day free trial · Cancel anytime</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs border-t border-[#30363d] pt-8">
        © {new Date().getFullYear()} Invoice Payment Behavior Profiler · All rights reserved
      </footer>
    </main>
  )
}
