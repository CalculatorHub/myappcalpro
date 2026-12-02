import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface LegalViewProps {
  mode: 'privacy' | 'terms' | 'not-found';
  onBackHome: () => void;
}

export const LegalView: React.FC<LegalViewProps> = ({ mode, onBackHome }) => {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#38BDF8] hover:underline cursor-pointer focus-visible:outline-2 focus-visible:outline-[#06B6D4]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to CalHub FinCalc</span>
      </button>

      {mode === 'not-found' ? (
        <div className="aurora-card mt-8 p-8 space-y-4">
          <p className="eyebrow">404</p>
          <h1 className="heading-2 font-semibold text-[#F8FAFC]">Page Not Found</h1>
          <p className="text-sm leading-relaxed text-[#94A3B8]">
            The requested view does not exist. Return to the main calculator suite to continue your
            computations.
          </p>
        </div>
      ) : mode === 'privacy' ? (
        <div className="aurora-card mt-8 p-8 space-y-5">
          <h1 className="heading-2 font-semibold text-[#F8FAFC]">Privacy Policy</h1>
          <p className="text-sm leading-relaxed text-[#94A3B8]">
            CalHub FinCalc Pro runs every calculator in your browser. The salary figures, loan
            principals and tax inputs you type are not sent to a server unless you explicitly save
            them to your account.
          </p>
          <p className="text-sm leading-relaxed text-[#94A3B8]">
            Without an account, pinned calculators, recently opened tools and saved calculation
            summaries are stored only in your browser&apos;s localStorage. You can clear them at any
            time from the Saved Computations panel.
          </p>
          <p className="text-sm leading-relaxed text-[#94A3B8]">
            If you create an account, your name, email, password hash and the financial records you
            save are stored in the app&apos;s SQLite database so they are available on your next visit.
            Passwords are stored as salted scrypt hashes, session tokens stay in memory and expire,
            and the app does not load third party analytics or advertising trackers.
          </p>
        </div>
      ) : (
        <div className="aurora-card mt-8 p-8 space-y-5">
          <h1 className="heading-2 font-semibold text-[#F8FAFC]">Terms of Use</h1>
          <p className="text-sm leading-relaxed text-[#94A3B8]">
            CalHub FinCalc Pro is provided strictly as an educational resource for Indian finance
            learners and CA students. Tax outputs reflect configurable slab estimates and are not
            professional chartered accountancy, audit, or legal tax advice.
          </p>
          <p className="text-sm leading-relaxed text-[#94A3B8]">
            Before submitting statutory income tax returns or signing credit agreements, always
            confirm final liabilities against Income Tax Department rules and lender schedules.
          </p>
        </div>
      )}
    </section>
  );
};
