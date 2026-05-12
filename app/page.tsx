export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          For Shopify Stores with 50+ Variants
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Find Hidden Profit Leaks<br />in Your Product Variants
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Automatically detect unprofitable variant combinations, shipping weight mismatches, and pricing inconsistencies that silently drain your margins every day.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Fixing Leaks — $15/mo
        </a>
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          {[
            { stat: '23%', label: 'avg margin recovered' },
            { stat: '< 2 min', label: 'to connect your store' },
            { stat: '24/7', label: 'continuous monitoring' },
          ].map((item) => (
            <div key={item.stat} className="bg-[#161b22] border border-[#30363d] rounded-lg px-4 py-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{item.stat}</div>
              <div className="text-[#8b949e] mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { title: 'Variant Profitability', body: 'Flags every SKU where cost + shipping exceeds sale price before it ships.' },
            { title: 'Weight Mismatch Alerts', body: 'Catches variants with wrong shipping weights that inflate carrier costs.' },
            { title: 'Pricing Inconsistencies', body: 'Surfaces compare-at price errors and discount rules that erode margins.' },
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <h3 className="font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-xl p-8">
          <div className="text-4xl font-bold text-white mb-1">$15<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything included. Cancel anytime.</p>
          <ul className="text-sm text-left space-y-3 mb-8">
            {[
              'Unlimited variant analysis',
              'Real-time webhook sync',
              'Profit leak dashboard',
              'Email alerts on new leaks',
              'Shopify OAuth — no API keys needed',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How does it connect to my Shopify store?',
              a: 'Via Shopify OAuth — you authorize the app in one click and we handle the rest. No manual API keys or CSV uploads required.',
            },
            {
              q: 'What counts as a profit leak?',
              a: 'Any variant where the sale price minus cost of goods and estimated shipping is negative or below your target margin threshold.',
            },
            {
              q: 'Will it slow down my store?',
              a: 'No. Analysis runs entirely on our servers using Shopify webhooks. Your storefront performance is completely unaffected.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-5">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        &copy; {new Date().getFullYear()} Variant Profit Leak Detector. All rights reserved.
      </footer>
    </main>
  )
}
