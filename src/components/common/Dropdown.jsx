import React, { useEffect, useRef, useState } from 'react';

export default function Dropdown({ value, onChange, options, label, compact = false, minWidthClass = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const activeOption = options.find((option) => option.value === value) || options[0];

  return (
    <div ref={containerRef} className={`relative ${minWidthClass}`}>
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className={`flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 px-4 py-3.5 text-left text-sm font-semibold text-default-black shadow-sm transition duration-200 hover:border-primary/40 hover:shadow-md focus:outline-none focus:ring-4 focus:ring-primary/15 ${compact ? 'min-h-[54px]' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="min-w-0 flex-1 truncate">{activeOption?.label ?? label}</span>
        <svg viewBox="0 0 20 20" className={`h-4 w-4 flex-shrink-0 text-gray-400 transition ${isOpen ? 'rotate-180 text-primary' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 7.5L10 12.5L15 7.5" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute left-0 right-0 z-[80] mt-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_20px_45px_rgba(15,23,42,0.18)]">
          <div className="max-h-64 overflow-auto p-2" role="listbox">
            {options.map((option) => {
              const selected = option.value === value;

              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(option.value);
                    setIsOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${selected ? 'bg-primary text-white shadow-sm' : 'hover:bg-slate-50'}`}
                >
                  <span className="min-w-0 flex-1 text-sm font-semibold leading-5">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
