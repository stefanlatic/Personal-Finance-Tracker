export default function Footer() {
  return (
    <footer className="mt-20 border-t border-slate-700 bg-slate-900">
      <div className="mx-auto max-w-7xl px-8 py-12 lg:px-12">

        {/* top */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">

          {/* Brand */}
          <div className="max-w-sm">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-2xl">
                💰
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">
                  FinanceFlow
                </h2>

                <p className="text-sm text-slate-400">
                  Personal Finance Tracker
                </p>
              </div>
            </div>

            <p className="leading-7 text-slate-400">
              Track income, manage expenses, build budgets and stay on top of
              your financial goals in one clean dashboard.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-12 md:grid-cols-3">

            <div>
              <h3 className="mb-4 font-semibold text-white">
                App
              </h3>

              <ul className="space-y-3 text-slate-400">
                <li>
                  <a href="#" className="transition hover:text-white">
                    Dashboard
                  </a>
                </li>

                <li>
                  <a href="#" className="transition hover:text-white">
                    Transactions
                  </a>
                </li>

                <li>
                  <a href="#" className="transition hover:text-white">
                    Budgets
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-white">
                Resources
              </h3>

              <ul className="space-y-3 text-slate-400">
                <li>
                  <a href="#" className="transition hover:text-white">
                    Reports
                  </a>
                </li>

                <li>
                  <a href="#" className="transition hover:text-white">
                    Goals
                  </a>
                </li>

                <li>
                  <a href="#" className="transition hover:text-white">
                    Insights
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-semibold text-white">
                Account
              </h3>

              <ul className="space-y-3 text-slate-400">
                <li>
                  <a href="#" className="transition hover:text-white">
                    Profile
                  </a>
                </li>

                <li>
                  <a href="#" className="transition hover:text-white">
                    Settings
                  </a>
                </li>

                <li>
                  <a href="#" className="transition hover:text-white">
                    Help
                  </a>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* bottom */}
        <div className="mt-12 flex flex-col gap-4 border-t border-slate-700 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">

          <p>
            © 2026 FinanceFlow. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="transition hover:text-white">
              Privacy
            </a>

            <a href="#" className="transition hover:text-white">
              Terms
            </a>

            <a href="#" className="transition hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}