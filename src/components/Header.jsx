import React from 'react';
import Dropdown from './common/Dropdown';

export default function Header({ role, onRoleChange }) {
  const roleOptions = [
    { value: 'viewer', label: 'Viewer' },
    { value: 'admin', label: 'Admin' },
  ];

  return (
    <header className="relative z-40 border-b border-white/60 bg-white/80 px-4 py-4 backdrop-blur sm:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gray-03">Finance overview</p>
          <p className="mt-1 text-sm text-gray-02">Overview of balances, transactions, and insights.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-03 lg:justify-end">
          <div className="flex items-center gap-3 rounded-xl border border-gray-05 bg-white px-3 py-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-03">Role</p>
              <p className="text-sm font-semibold text-default-black">{role === 'admin' ? 'Admin' : 'Viewer'}</p>
            </div>
            <div className="z-[70]">
              <Dropdown
                value={role}
                onChange={onRoleChange}
                options={roleOptions}
                label="Role"
                minWidthClass="min-w-[142px]"
              />
            </div>
          </div>
          <span className="rounded-full bg-gray-06 px-3 py-1 font-medium text-secondary">Today</span>
          <span>April 4, 2026</span>
        </div>
      </div>
    </header>
  );
}
