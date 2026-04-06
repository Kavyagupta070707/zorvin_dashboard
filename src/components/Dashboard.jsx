import React, { useEffect, useMemo, useState } from 'react';
import { Card } from './Cards';
import Dropdown from './common/Dropdown';
import { baseTransactions, emptyForm, sortOptions, startingBalance } from './dashboard/constants';
import { compareDates, formatDate, formatMoney, formatMonthLabel, getMonthKey } from './dashboard/formatters';
import ProgressRow from './dashboard/ProgressRow';
import SummaryCard from './dashboard/SummaryCard';
import TrendChart from './dashboard/TrendChart';

export default function Dashboard({ role }) {
  const [transactions, setTransactions] = useState(baseTransactions);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (role !== 'admin') {
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
    }
  }, [role]);

  const categoryOptions = useMemo(() => {
    const values = new Set(transactions.map((transaction) => transaction.category));
    return ['all', ...values];
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return transactions
      .filter((transaction) => {
        const matchesSearch =
          normalizedSearch.length === 0 ||
          [transaction.label, transaction.category, transaction.note, transaction.type]
            .join(' ')
            .toLowerCase()
            .includes(normalizedSearch);
        const matchesCategory = categoryFilter === 'all' || transaction.category === categoryFilter;
        const matchesType = typeFilter === 'all' || transaction.type === typeFilter;

        return matchesSearch && matchesCategory && matchesType;
      })
      .sort((left, right) => {
        if (sortBy === 'latest') {
          return new Date(right.date).getTime() - new Date(left.date).getTime();
        }

        if (sortBy === 'oldest') {
          return new Date(left.date).getTime() - new Date(right.date).getTime();
        }

        if (sortBy === 'amount-high') {
          return right.amount - left.amount;
        }

        if (sortBy === 'amount-low') {
          return left.amount - right.amount;
        }

        return 0;
      });
  }, [transactions, search, categoryFilter, typeFilter, sortBy]);

  const expenseBreakdown = useMemo(() => {
    const totals = new Map();

    transactions
      .filter((transaction) => transaction.type === 'expense')
      .forEach((transaction) => {
        const current = totals.get(transaction.category) || { category: transaction.category, total: 0, icon: transaction.icon };
        totals.set(transaction.category, {
          ...current,
          total: current.total + transaction.amount,
        });
      });

    return [...totals.values()].sort((left, right) => right.total - left.total);
  }, [transactions]);

  const monthlySeries = useMemo(() => {
    const monthlyMap = new Map();

    transactions
      .slice()
      .sort(compareDates)
      .forEach((transaction) => {
        const monthKey = getMonthKey(transaction.date);
        const current = monthlyMap.get(monthKey) || { income: 0, expense: 0 };

        monthlyMap.set(monthKey, {
          income: current.income + (transaction.type === 'income' ? transaction.amount : 0),
          expense: current.expense + (transaction.type === 'expense' ? transaction.amount : 0),
        });
      });

    let runningBalance = startingBalance;

    return [...monthlyMap.entries()]
      .sort(([left], [right]) => left.localeCompare(right))
      .map(([monthKey, value]) => {
        runningBalance += value.income - value.expense;

        return {
          monthKey,
          monthLabel: formatMonthLabel(monthKey),
          balance: runningBalance,
          income: value.income,
          expense: value.expense,
        };
      });
  }, [transactions]);

  const summary = useMemo(() => {
    const income = transactions.filter((transaction) => transaction.type === 'income').reduce((total, transaction) => total + transaction.amount, 0);
    const expenses = transactions.filter((transaction) => transaction.type === 'expense').reduce((total, transaction) => total + transaction.amount, 0);
    const balance = startingBalance + income - expenses;

    return { income, expenses, balance };
  }, [transactions]);

  const highestCategory = expenseBreakdown[0] || null;

  const latestMonth = monthlySeries.at(-1) || null;
  const previousMonth = monthlySeries.at(-2) || null;
  const monthlyComparison = latestMonth && previousMonth
    ? {
        current: latestMonth.expense,
        previous: previousMonth.expense,
        delta: latestMonth.expense - previousMonth.expense,
        percentage: previousMonth.expense === 0 ? 0 : ((latestMonth.expense - previousMonth.expense) / previousMonth.expense) * 100,
      }
    : null;

  const totalSpending = expenseBreakdown.reduce((total, item) => total + item.total, 0);

  const handleOpenCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const handleOpenEdit = (transaction) => {
    setEditingId(transaction.id);
    setForm({
      label: transaction.label,
      category: transaction.category,
      type: transaction.type,
      amount: String(transaction.amount),
      date: transaction.date,
      icon: transaction.icon,
      note: transaction.note,
    });
    setShowForm(true);
  };

  const handleDelete = (transactionId) => {
    setTransactions((currentTransactions) => currentTransactions.filter((transaction) => transaction.id !== transactionId));
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextAmount = Number(form.amount);

    if (!form.label.trim() || !form.category.trim() || !form.date || Number.isNaN(nextAmount) || nextAmount <= 0) {
      return;
    }

    const nextTransaction = {
      id: editingId ?? Date.now(),
      label: form.label.trim(),
      category: form.category.trim(),
      type: form.type,
      amount: nextAmount,
      date: form.date,
      icon: form.icon.trim() || '🧾',
      note: form.note.trim(),
    };

    setTransactions((currentTransactions) => {
      if (editingId) {
        return currentTransactions.map((transaction) => (transaction.id === editingId ? nextTransaction : transaction));
      }

      return [nextTransaction, ...currentTransactions];
    });

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const clearFilters = () => {
    setSearch('');
    setCategoryFilter('all');
    setTypeFilter('all');
    setSortBy('latest');

    if (role !== 'admin') {
      setShowForm(false);
      setEditingId(null);
      setForm(emptyForm);
    }
  };

  const displayTransactions = filteredTransactions;

  return (
    <main className="flex-1 overflow-auto">
      <div className="mx-auto max-w-7xl space-y-6 p-4 sm:p-6 lg:p-8">
        <section className="grid gap-4 md:grid-cols-3">
          <SummaryCard
            label="Total balance"
            value={formatMoney(summary.balance)}
            subtext={`Starting from ${formatMoney(startingBalance)}`}
            accent="from-teal-500 to-emerald-500"
          />
          <SummaryCard
            label="Income"
            value={formatMoney(summary.income)}
            subtext="Incoming cash flow from salary, consulting, and investments"
            accent="from-sky-500 to-cyan-500"
          />
          <SummaryCard
            label="Expenses"
            value={formatMoney(summary.expenses)}
            subtext="Tracked against food, travel, rent, utilities, and more"
            accent="from-rose-500 to-orange-500"
          />
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.4fr_0.9fr]">
          <Card title="Balance trend" className="h-full">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-sm text-gray-03">
              <p>Monthly balance is derived from the current transaction ledger.</p>
              <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">{monthlySeries.length} months</span>
            </div>
            <TrendChart series={monthlySeries} />
          </Card>

          <div className="space-y-6">
            <Card title="Insights">
              <div className="space-y-4">
                <div className="rounded-2xl bg-gray-06 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gray-03">Highest spending category</p>
                  <p className="mt-2 text-lg font-bold text-default-black">
                    {highestCategory ? highestCategory.category : 'No spending data'}
                  </p>
                  <p className="text-sm text-gray-02">
                    {highestCategory ? `${formatMoney(highestCategory.total)} spent in this category.` : 'Add an expense to generate category insights.'}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-06 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gray-03">Monthly comparison</p>
                  {monthlyComparison ? (
                    <>
                      <p className="mt-2 text-lg font-bold text-default-black">
                        {monthlyComparison.percentage >= 0 ? 'Up' : 'Down'} {Math.abs(monthlyComparison.percentage).toFixed(1)}% vs previous month
                      </p>
                      <p className="text-sm text-gray-02">
                        {formatMoney(monthlyComparison.current)} this month versus {formatMoney(monthlyComparison.previous)} last month.
                      </p>
                    </>
                  ) : (
                    <p className="mt-2 text-sm text-gray-02">Add more months of data to compare spending patterns.</p>
                  )}
                </div>

                <div className="rounded-2xl bg-gray-06 p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gray-03">Cash flow snapshot</p>
                  <p className="mt-2 text-lg font-bold text-default-black">
                    {summary.income >= summary.expenses ? 'Positive month' : 'Overspent month'}
                  </p>
                  <p className="text-sm text-gray-02">
                    Net cash flow is {formatMoney(Math.abs(summary.income - summary.expenses))} {summary.income >= summary.expenses ? 'in the black' : 'in the red'}.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.5fr_0.9fr]">
          <Card
            title="Transactions"
            action={
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-gray-06 px-3 py-1 text-xs font-semibold text-gray-03">
                  {displayTransactions.length} shown
                </span>
                {role === 'admin' && (
                  <button
                    type="button"
                    onClick={handleOpenCreate}
                    className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary/90"
                  >
                    Add transaction
                  </button>
                )}
              </div>
            }
          >
            <div className="space-y-4">
              <div className="grid gap-3 lg:grid-cols-[1.5fr_0.9fr_0.9fr_0.8fr]">
                <label className="flex items-center gap-3 rounded-2xl border border-gray-05 bg-gray-06 px-4 py-3">
                  <span className="text-gray-03">Search</span>
                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Name, category, note..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-gray-03"
                  />
                </label>

                <Dropdown
                  value={typeFilter}
                  onChange={setTypeFilter}
                  options={[
                    { value: 'all', label: 'All types' },
                    { value: 'income', label: 'Income' },
                    { value: 'expense', label: 'Expense' },
                  ]}
                  label="All types"
                  compact
                />

                <Dropdown
                  value={categoryFilter}
                  onChange={setCategoryFilter}
                  options={[
                    { value: 'all', label: 'All categories' },
                    ...categoryOptions
                      .filter((option) => option !== 'all')
                      .map((option) => ({ value: option, label: option })),
                  ]}
                  label="All categories"
                  compact
                />

                <Dropdown
                  value={sortBy}
                  onChange={setSortBy}
                  options={sortOptions.map((option) => ({
                    value: option.value,
                    label: option.label,
                  }))}
                  label="Sort by"
                  compact
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-gray-03">
                  {role === 'admin'
                    ? 'Admin mode is active. Use the actions on each row to edit or remove a transaction.'
                    : 'Viewer mode is active. Transaction data is visible but read-only.'}
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-full border border-gray-05 bg-white px-4 py-2 text-sm font-semibold text-secondary transition hover:border-primary hover:text-primary"
                >
                  Clear filters
                </button>
              </div>

              {role === 'admin' && showForm && (
                <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-dashed border-primary/30 bg-primary/5 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-default-black">{editingId ? 'Edit transaction' : 'Add transaction'}</p>
                      <p className="text-xs text-gray-03">Changes update the live dashboard immediately.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setShowForm(false);
                        setEditingId(null);
                        setForm(emptyForm);
                      }}
                      className="rounded-full border border-gray-05 bg-white px-3 py-2 text-xs font-semibold text-secondary"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    <input
                      value={form.label}
                      onChange={(event) => setForm((currentForm) => ({ ...currentForm, label: event.target.value }))}
                      placeholder="Transaction label"
                      className="rounded-2xl border border-gray-05 bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                    />
                    <input
                      value={form.category}
                      onChange={(event) => setForm((currentForm) => ({ ...currentForm, category: event.target.value }))}
                      placeholder="Category"
                      className="rounded-2xl border border-gray-05 bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                    />
                    <Dropdown
                      value={form.type}
                      onChange={(value) => setForm((currentForm) => ({ ...currentForm, type: value }))}
                      options={[
                        { value: 'expense', label: 'Expense' },
                        { value: 'income', label: 'Income' },
                      ]}
                      label="Select type"
                      compact
                    />
                    <input
                      value={form.amount}
                      onChange={(event) => setForm((currentForm) => ({ ...currentForm, amount: event.target.value }))}
                      placeholder="Amount"
                      inputMode="decimal"
                      className="rounded-2xl border border-gray-05 bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                    />
                    <input
                      value={form.date}
                      onChange={(event) => setForm((currentForm) => ({ ...currentForm, date: event.target.value }))}
                      type="date"
                      className="rounded-2xl border border-gray-05 bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                    />
                    <input
                      value={form.icon}
                      onChange={(event) => setForm((currentForm) => ({ ...currentForm, icon: event.target.value }))}
                      placeholder="Icon"
                      className="rounded-2xl border border-gray-05 bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                    />
                  </div>

                  <textarea
                    value={form.note}
                    onChange={(event) => setForm((currentForm) => ({ ...currentForm, note: event.target.value }))}
                    placeholder="Optional note"
                    rows="3"
                    className="w-full rounded-2xl border border-gray-05 bg-white px-4 py-3 text-sm outline-none focus:border-primary"
                  />

                  <div className="flex items-center justify-end gap-3">
                    <button
                      type="submit"
                      className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary/90"
                    >
                      {editingId ? 'Save changes' : 'Save transaction'}
                    </button>
                  </div>
                </form>
              )}

              {displayTransactions.length === 0 ? (
                <div className="rounded-3xl border border-dashed border-gray-04 bg-gray-06/50 p-10 text-center">
                  <p className="text-lg font-semibold text-default-black">No matching transactions</p>
                  <p className="mt-2 text-sm text-gray-03">Try a different filter, search term, or clear the current filters.</p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="hidden grid-cols-[1.2fr_1fr_0.9fr_0.8fr_0.8fr_auto] gap-3 rounded-2xl bg-gray-06 px-4 py-3 text-xs font-semibold uppercase tracking-[0.24em] text-gray-03 lg:grid">
                    <span>Transaction</span>
                    <span>Date</span>
                    <span>Category</span>
                    <span>Type</span>
                    <span>Amount</span>
                    <span className="text-right">Actions</span>
                  </div>

                  {displayTransactions.map((transaction) => (
                    <div key={transaction.id} className="rounded-2xl border border-gray-05 bg-white px-4 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr_0.9fr_0.8fr_0.8fr_auto] lg:items-center">
                        <div className="flex items-center gap-4">
                          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gray-06 text-2xl">
                            <span>{transaction.icon}</span>
                          </div>
                          <div>
                            <p className="font-semibold text-default-black">{transaction.label}</p>
                            <p className="text-sm text-gray-03">{transaction.note || 'No additional note'}</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-secondary lg:hidden">Date</p>
                          <p className="text-sm text-gray-02">{formatDate(transaction.date)}</p>
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-secondary lg:hidden">Category</p>
                          <span className="inline-flex rounded-full bg-gray-06 px-3 py-1 text-xs font-semibold text-secondary">
                            {transaction.category}
                          </span>
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-secondary lg:hidden">Type</p>
                          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${transaction.type === 'income' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                            {transaction.type}
                          </span>
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-secondary lg:hidden">Amount</p>
                          <p className={`text-base font-bold ${transaction.type === 'income' ? 'text-special-green' : 'text-special-red'}`}>
                            {transaction.type === 'expense' ? '-' : '+'}{formatMoney(transaction.amount)}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                          {role === 'admin' ? (
                            <>
                              <button
                                type="button"
                                onClick={() => handleOpenEdit(transaction)}
                                className="rounded-full border border-gray-05 px-3 py-2 text-xs font-semibold text-secondary transition hover:border-primary hover:text-primary"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(transaction.id)}
                                className="rounded-full border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 transition hover:border-rose-400 hover:bg-rose-50"
                              >
                                Delete
                              </button>
                            </>
                          ) : (
                            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gray-03">Viewer</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>

          <Card title="Spending breakdown">
            <div className="space-y-4">
              <div className="rounded-2xl bg-gray-06 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gray-03">Expense total</p>
                <p className="mt-2 text-2xl font-bold text-default-black">{formatMoney(totalSpending)}</p>
                <p className="text-sm text-gray-02">Grouped by category from the current transaction ledger.</p>
              </div>

              {expenseBreakdown.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-gray-04 bg-gray-06/40 p-8 text-center text-sm text-gray-03">
                  No expense data is available yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {expenseBreakdown.map((item) => (
                    <ProgressRow
                      key={item.category}
                      label={item.category}
                      value={item.total}
                      percentage={totalSpending === 0 ? 0 : Math.round((item.total / totalSpending) * 100)}
                      color="bg-gradient-to-r from-primary to-emerald-400"
                    />
                  ))}
                </div>
              )}
            </div>
          </Card>
        </section>
      </div>
    </main>
  );
}
