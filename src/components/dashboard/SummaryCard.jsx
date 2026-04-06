import React from 'react';

export default function SummaryCard({ label, value, subtext, accent }) {
  return (
    <div className="rounded-2xl border border-white/70 bg-white/90 p-5 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className={`mb-4 inline-flex rounded-full bg-gradient-to-r ${accent} px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white`}>
        {label}
      </div>
      <p className="text-3xl font-extrabold text-default-black">{value}</p>
      <p className="mt-2 text-sm text-gray-02">{subtext}</p>
    </div>
  );
}
