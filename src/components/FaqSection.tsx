import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, Bug, AlertTriangle, ExternalLink } from 'lucide-react';

interface FaqItem {
  id: number;
  question: string;
  answer: React.ReactNode;
}

const FAQS: FaqItem[] = [
  {
    id: 1,
    question: 'Why is VITBIT distributed as an APK instead of on the Google Play Store?',
    answer: (
      <div className="space-y-2">
        <p>
          VITBIT is developed and maintained independently by students as a dedicated campus academic client. Sideloading via direct GitHub Release APK allows us to deliver immediate zero-delay updates, avoid third-party developer store gatekeeping, preserve a 100% tracker-free experience, and respect your autonomy without commercial bloat or advertising networks.
        </p>
      </div>
    ),
  },
  {
    id: 2,
    question: "What should I check if a module or feature isn't loading?",
    answer: (
      <div className="space-y-2">
        <p>
          VITBIT queries your institution&apos;s authoritative portal directly. Feature availability depends on:
        </p>
        <ul className="list-disc pl-5 space-y-1 text-slate-600">
          <li><strong>Institutional Portal Status:</strong> If your university student portal is temporarily under scheduled maintenance or experiencing high traffic (e.g., during result announcements), sync requests may time out.</li>
          <li><strong>Network Connectivity:</strong> Ensure your mobile device has a stable internet or campus Wi-Fi connection.</li>
          <li><strong>Valid Account Access:</strong> Verify that your student portal password hasn&apos;t expired or been locked due to recent password reset policies.</li>
        </ul>
      </div>
    ),
  },
  {
    id: 3,
    question: 'How do I report a bug or suggest a feature?',
    answer: (
      <div className="space-y-2.5">
        <p>
          We welcome constructive feedback! When submitting an issue, please adhere strictly to our 4 contribution rules:
        </p>
        <ol className="list-decimal pl-5 space-y-1.5 text-slate-600">
          <li><strong>Search Existing Issues:</strong> Check the GitHub Issues tracker first to ensure your problem hasn&apos;t already been reported or solved.</li>
          <li><strong>State VITBIT Version:</strong> Specify your exact app version (e.g., v1.0.0) and Android OS version / device model.</li>
          <li><strong>Provide Clear Reproduction Steps:</strong> Clearly outline what steps lead to the error and what expected output didn&apos;t occur.</li>
          <li>
            <strong className="text-rose-700">Strict Privacy Notice:</strong> NEVER post passwords, registration numbers, session cookies, auth tokens, or unredacted screenshots displaying sensitive academic marks or personal student information.
          </li>
        </ol>
      </div>
    ),
  },
];

export const FaqSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(1);

  const toggle = (id: number) => {
    setOpenFaq((prev) => (prev === id ? null : id));
  };

  return (
    <section className="scroll-mt-24" id="faq">
      <div className="bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 lg:p-10 border border-brand-100/90 shadow-card">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 pb-4 border-b border-brand-100">
          <div>
            <span className="text-xs font-extrabold tracking-widest text-brand-600 uppercase mb-1 block">
              Got Questions?
            </span>
            <h2 className="text-3xl font-extrabold font-display text-brand-900">
              Frequently Asked Questions &amp; Support
            </h2>
          </div>
          <p className="text-sm text-slate-500 mt-2 md:mt-0 max-w-md">
            Everything you need to know about distribution, troubleshooting, and bug reporting.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4 mb-8">
          {FAQS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-brand-50/50 rounded-2xl border border-brand-100 transition-all overflow-hidden"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold font-display text-brand-900 hover:text-brand-600 transition cursor-pointer"
                >
                  <span className="text-base sm:text-lg flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-brand-500 flex-shrink-0" />
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 leading-relaxed border-t border-brand-100/60 bg-white/60">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bug Reporting Box */}
        <div className="bg-gradient-to-r from-brand-50 via-slate-50 to-indigo-50/40 rounded-2xl p-6 border border-brand-200/80 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shadow-pill flex-shrink-0">
              <Bug className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-base font-bold text-brand-900">Found an Issue or Need Assistance?</h4>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Open a ticket on GitHub Issues with detailed steps. Please remember to redact any personal academic details or student identifiers.
              </p>
            </div>
          </div>

          <a
            href="https://github.com/18-abhishek/Vitbit-Download-page/issues/new"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-pill transition-all cursor-pointer whitespace-nowrap active:scale-95"
          >
            <span>Report an Issue on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
