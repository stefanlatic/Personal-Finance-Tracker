import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = ['Dashboard', 'Transactions', 'Budgets', 'Reports'];

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-700 bg-slate-900 shadow-lg">
      <div className="mx-auto flex min-h-[88px] max-w-7xl items-center justify-between px-8 lg:px-12">

        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-2xl">
            💰
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight text-white">
              FinanceFlow
            </h1>

            <p className="text-sm text-slate-400">
              Personal Finance Tracker
            </p>
          </div>
        </div>

        {/* Desktop nav */}
        <div className="hidden items-center gap-10 md:flex">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="text-lg font-medium text-slate-300 transition duration-200 hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <button className="hidden rounded-2xl bg-emerald-500 px-6 py-3 text-lg font-semibold text-slate-900 shadow-md transition hover:scale-105 hover:bg-emerald-400 md:block">
          + Add Expense
        </button>

        {/* Mobile */}
        <button
          className="text-3xl text-white md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          isOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="space-y-5 bg-slate-900 px-8 py-6">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="block text-lg text-slate-300"
            >
              {link}
            </a>
          ))}

          <button className="w-full rounded-2xl bg-emerald-500 p-10 py-3 text-lg font-semibold text-slate-900">
            + Add Expense
          </button>
        </div>
      </div>
    </nav>
  );
}