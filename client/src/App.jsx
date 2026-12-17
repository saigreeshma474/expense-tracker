import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000/api/expenses';
const CATEGORIES = ['Food', 'Travel', 'Bills', 'Shopping', 'Other'];

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    title: '',
    amount: '',
    category: 'Food',
    date: new Date().toISOString().split('T')[0],
  });
  const [editingId, setEditingId] = useState(null);
  const [filterCategory, setFilterCategory] = useState('All');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchExpenses = async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Failed to load expenses');
      const data = await res.json();
      setExpenses(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const payload = {
      ...form,
      amount: Number(form.amount),
    };

    try {
      const url = editingId ? `${API_URL}/${editingId}` : API_URL;
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Something went wrong');

      if (editingId) {
        setExpenses((prev) => prev.map((item) => (item._id === editingId ? data : item)));
        setEditingId(null);
      } else {
        setExpenses((prev) => [data, ...prev]);
      }

      setForm({
        title: '',
        amount: '',
        category: 'Food',
        date: new Date().toISOString().split('T')[0],
      });
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (expense) => {
    setEditingId(expense._id);
    setForm({
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: expense.date ? expense.date.split('T')[0] : new Date().toISOString().split('T')[0],
    });
    setError('');
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete expense');
      setExpenses((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const visibleExpenses =
    filterCategory === 'All'
      ? expenses
      : expenses.filter((e) => e.category === filterCategory);

  const totalSpent = visibleExpenses.reduce((sum, e) => sum + Number(e.amount), 0);

  return (
    <div className="container">
      <header className="header">
        <h1>Expense Tracker</h1>
        <div className="total-card">
          <span>Total ({filterCategory})</span>
          <strong>₹{totalSpent.toFixed(2)}</strong>
        </div>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <form className="expense-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title (e.g. Lunch)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          maxLength={100}
        />
        <input
          type="number"
          placeholder="Amount"
          step="0.01"
          min="0.01"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          required
        />
        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          required
        />
        <button type="submit" className="btn-primary">
          {editingId ? 'Update' : 'Add Expense'}
        </button>
        {editingId && (
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setEditingId(null);
              setForm({
                title: '',
                amount: '',
                category: 'Food',
                date: new Date().toISOString().split('T')[0],
              });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="filter-bar">
        <label>Filter by Category: </label>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="All">All</option>
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p className="status-text">Loading expenses...</p>
      ) : visibleExpenses.length === 0 ? (
        <p className="status-text">No expenses yet. Add one above!</p>
      ) : (
        <ul className="expense-list">
          {visibleExpenses.map((expense) => (
            <li key={expense._id} className="expense-item">
              <div className="expense-info">
                <strong>{expense.title}</strong>
                <span className="meta">
                  {expense.category} • {new Date(expense.date).toLocaleDateString()}
                </span>
              </div>
              <div className="expense-actions">
                <span className="amount">₹{Number(expense.amount).toFixed(2)}</span>
                <button className="btn-edit" onClick={() => handleEdit(expense)}>
                  Edit
                </button>
                <button className="btn-delete" onClick={() => handleDelete(expense._id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}