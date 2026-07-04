import { useMemo, useState } from 'react';

type ThemeMode = 'light' | 'dark';

const sidebarItems = ['Dashboard', 'Billing', 'Products', 'Expenses', 'Reports', 'Settings'];

const dashboardCards = [
  { label: "Today's Sales", value: '$1,280', detail: '+18% from yesterday' },
  { label: "Today's Revenue", value: '$2,415', detail: '42 bills completed' },
  { label: "Today's Expenses", value: '$380', detail: '4 expense entries' },
  { label: 'Net Profit', value: '$1,975', detail: 'Margin 48.5%' },
];

const topProducts = [
  ['Tea', '120 sold'],
  ['Burger', '88 sold'],
  ['Samosa', '74 sold'],
  ['Fresh Juice', '63 sold'],
];

function App() {
  const [theme, setTheme] = useState<ThemeMode>('light');

  const shellClass = useMemo(
    () =>
      theme === 'dark'
        ? 'min-h-screen bg-slate-950 text-slate-100'
        : 'min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-slate-100 text-slate-900',
    [theme],
  );

  return (
    <div className={shellClass}>
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col lg:flex-row">
        <aside className="border-b border-white/60 bg-slate-950/95 px-6 py-6 text-white shadow-soft lg:min-h-screen lg:w-80 lg:border-b-0 lg:border-r lg:border-white/10">
          <div className="mb-10 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-500 text-lg font-bold text-white shadow-lg shadow-brand-500/30">
              SB
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-brand-200">Smart Billing</p>
              <h1 className="text-xl font-semibold">PMS Dashboard</h1>
            </div>
          </div>

          <nav className="space-y-2">
            {sidebarItems.map((item, index) => (
              <button
                key={item}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition ${
                  index === 0 ? 'bg-brand-500 text-white' : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{item}</span>
                {index === 0 ? <span className="text-xs uppercase tracking-widest">Live</span> : null}
              </button>
            ))}
          </nav>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <p className="text-sm text-slate-300">Mode</p>
            <div className="mt-3 flex gap-2">
              <button
                className={`flex-1 rounded-2xl px-4 py-3 text-sm font-medium transition ${theme === 'light' ? 'bg-brand-500 text-white' : 'bg-white/10 text-slate-200'}`}
                onClick={() => setTheme('light')}
              >
                Light
              </button>
              <button
                className={`flex-1 rounded-2xl px-4 py-3 text-sm font-medium transition ${theme === 'dark' ? 'bg-brand-500 text-white' : 'bg-white/10 text-slate-200'}`}
                onClick={() => setTheme('dark')}
              >
                Dark
              </button>
            </div>
          </div>
        </aside>

        <main className="flex-1 px-4 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
          <section className="rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-soft backdrop-blur-xl sm:p-6">
            <header className="flex flex-col gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-brand-700">Operations at a glance</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-900">Billing, inventory, expenses, and profit in one place</h2>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
                  Built for busy food businesses that need fast billing, low-friction inventory tracking, and clear daily profit visibility.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-slate-900/20">
                  Start Billing
                </button>
                <button className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700">
                  Download Report
                </button>
              </div>
            </header>

            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {dashboardCards.map((card) => (
                <article key={card.label} className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white to-amber-50 p-5">
                  <p className="text-sm font-medium text-slate-500">{card.label}</p>
                  <h3 className="mt-3 text-3xl font-semibold text-slate-900">{card.value}</h3>
                  <p className="mt-2 text-sm text-slate-600">{card.detail}</p>
                </article>
              ))}
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
              <article className="rounded-3xl border border-slate-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-brand-700">Revenue trend</p>
                    <h3 className="mt-1 text-xl font-semibold text-slate-900">Sales activity this week</h3>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">+12.8%</span>
                </div>

                <div className="mt-6 flex h-72 items-end gap-3 rounded-3xl bg-slate-50 p-4">
                  {[28, 42, 36, 64, 52, 74, 58].map((height, index) => (
                    <div key={index} className="flex flex-1 flex-col items-center gap-3">
                      <div className="w-full rounded-t-3xl bg-gradient-to-t from-brand-500 to-brand-300" style={{ height: `${height}%` }} />
                      <span className="text-xs text-slate-500">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</span>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-3xl border border-slate-200 bg-slate-900 p-5 text-white">
                <p className="text-sm uppercase tracking-[0.25em] text-brand-200">Top products</p>
                <h3 className="mt-2 text-xl font-semibold">Best sellers today</h3>
                <div className="mt-5 space-y-3">
                  {topProducts.map(([name, count], index) => (
                    <div key={name} className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
                      <div>
                        <p className="font-medium">{name}</p>
                        <p className="text-sm text-slate-300">Rank #{index + 1}</p>
                      </div>
                      <span className="rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">{count}</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>

            <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
              <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <div className="border-b border-slate-200 px-5 py-4">
                  <h3 className="text-lg font-semibold text-slate-900">Recent bills</h3>
                </div>
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-5 py-4 font-medium">Bill No</th>
                      <th className="px-5 py-4 font-medium">Customer Type</th>
                      <th className="px-5 py-4 font-medium">Payment</th>
                      <th className="px-5 py-4 font-medium">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {[
                      ['B-1042', 'Walk-in', 'UPI', '$18.40'],
                      ['B-1043', 'Table 4', 'Cash', '$42.10'],
                      ['B-1044', 'Delivery', 'Card', '$31.25'],
                    ].map((row) => (
                      <tr key={row[0]}>
                        <td className="px-5 py-4 font-medium text-slate-900">{row[0]}</td>
                        <td className="px-5 py-4">{row[1]}</td>
                        <td className="px-5 py-4">{row[2]}</td>
                        <td className="px-5 py-4 font-semibold text-slate-900">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </article>

              <article className="rounded-3xl border border-slate-200 bg-white p-5">
                <h3 className="text-lg font-semibold text-slate-900">Low stock alerts</h3>
                <div className="mt-4 space-y-3">
                  {[
                    ['Milk', '8 left'],
                    ['Burger Buns', '12 left'],
                    ['Tea Powder', '4 left'],
                  ].map(([name, stock]) => (
                    <div key={name} className="rounded-2xl bg-rose-50 px-4 py-3">
                      <div className="flex items-center justify-between gap-3">
                        <p className="font-medium text-slate-900">{name}</p>
                        <span className="rounded-full bg-rose-600 px-3 py-1 text-xs font-semibold text-white">{stock}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
