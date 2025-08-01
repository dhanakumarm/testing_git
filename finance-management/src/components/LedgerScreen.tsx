import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  Plus, 
  Minus, 
  Users, 
  CreditCard,
  TrendingUp,
  TrendingDown,
  Filter
} from 'lucide-react';

interface LedgerEntry {
  id: number;
  date: string;
  description: string;
  creditAmount?: number;
  debitAmount?: number;
  balance: number;
  type: 'principal' | 'interest' | 'payment';
}

interface PersonInfo {
  name: string;
  type: 'depositor' | 'borrower';
  totalPrincipal: number;
  totalInterest: number;
  currentBalance: number;
  interestRate: number;
}

const LedgerScreen: React.FC = () => {
  const { type, personId } = useParams<{ type: string; personId: string }>();
  const [dateFilter, setDateFilter] = useState({ from: '', to: '' });

  // Mock data - in real app, this would be fetched based on type and personId
  const personInfo: PersonInfo = type === 'deposit' 
    ? {
        name: 'Dhandapani',
        type: 'depositor',
        totalPrincipal: 3000000,
        totalInterest: 87000,
        currentBalance: 3000000,
        interestRate: 14
      }
    : {
        name: 'Kumar',
        type: 'borrower',
        totalPrincipal: 1000000,
        totalInterest: 50000,
        currentBalance: 1000000,
        interestRate: 14
      };

  const ledgerEntries: LedgerEntry[] = type === 'deposit' 
    ? [
        { id: 1, date: '2024-01-01', description: 'Initial deposit with 14% interest', creditAmount: 1000000, balance: 1000000, type: 'principal' },
        { id: 2, date: '2024-02-01', description: 'Interest payment', debitAmount: 29000, balance: 1000000, type: 'interest' },
        { id: 3, date: '2024-03-01', description: 'Interest payment', debitAmount: 29000, balance: 1000000, type: 'interest' },
        { id: 4, date: '2024-04-01', description: 'Interest payment', debitAmount: 29000, balance: 1000000, type: 'interest' },
        { id: 5, date: '2024-04-14', description: 'Additional deposit with 14% interest', creditAmount: 2000000, balance: 3000000, type: 'principal' },
      ]
    : [
        { id: 1, date: '2024-01-01', description: 'Loan disbursed from Dhandapani funds', debitAmount: 600000, balance: 600000, type: 'principal' },
        { id: 2, date: '2024-01-01', description: 'Loan disbursed from Prasad funds', debitAmount: 400000, balance: 1000000, type: 'principal' },
        { id: 3, date: '2024-02-01', description: 'Interest received 14%', creditAmount: 10000, balance: 1000000, type: 'interest' },
        { id: 4, date: '2024-03-01', description: 'Interest received 14%', creditAmount: 10000, balance: 1000000, type: 'interest' },
        { id: 5, date: '2024-04-01', description: 'Interest received 14%', creditAmount: 10000, balance: 1000000, type: 'interest' },
      ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const filteredEntries = ledgerEntries.filter(entry => {
    if (dateFilter.from && entry.date < dateFilter.from) return false;
    if (dateFilter.to && entry.date > dateFilter.to) return false;
    return true;
  });

  const getTypeIcon = (entryType: string) => {
    switch (entryType) {
      case 'principal':
        return <CreditCard size={16} />;
      case 'interest':
        return <Calendar size={16} />;
      case 'payment':
        return <Users size={16} />;
      default:
        return <Calendar size={16} />;
    }
  };

  const getTypeColor = (entryType: string) => {
    switch (entryType) {
      case 'principal':
        return '#3b82f6';
      case 'interest':
        return '#10b981';
      case 'payment':
        return '#ef4444';
      default:
        return '#64748b';
    }
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <Link to={type === 'deposit' ? '/deposits' : '/loans'} className="btn btn-outline">
          <ArrowLeft size={16} />
          Back to {type === 'deposit' ? 'Deposits' : 'Loans'}
        </Link>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700' }}>
            {personInfo.name} - {type === 'deposit' ? 'Deposit' : 'Loan'} Ledger
          </h2>
          <p style={{ margin: 0, color: '#64748b' }}>
            Complete transaction history
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))' }}>
        <div className={`summary-card ${type === 'deposit' ? 'deposits' : 'loans'}`}>
          <div className="summary-content">
            <h3>Total Principal</h3>
            <p>{formatCurrency(personInfo.totalPrincipal)}</p>
          </div>
          <div className="summary-icon">
            {type === 'deposit' ? <TrendingUp size={24} /> : <TrendingDown size={24} />}
          </div>
        </div>

        <div className={`summary-card ${type === 'deposit' ? 'interest-paid' : 'interest-received'}`}>
          <div className="summary-content">
            <h3>Total Interest {type === 'deposit' ? 'Paid' : 'Received'}</h3>
            <p>{formatCurrency(personInfo.totalInterest)}</p>
          </div>
          <div className="summary-icon">
            <Calendar size={24} />
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <h3 style={{ fontSize: '0.875rem', fontWeight: '500', color: '#64748b', marginBottom: '0.5rem' }}>
              Interest Rate
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', margin: 0 }}>
              {personInfo.interestRate}%
            </p>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <h3 style={{ fontSize: '0.875rem', fontWeight: '500', color: '#64748b', marginBottom: '0.5rem' }}>
              Current Balance
            </h3>
            <p style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', margin: 0 }}>
              {formatCurrency(personInfo.currentBalance)}
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="search-filters">
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'end' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">From Date</label>
            <input
              type="date"
              className="form-input"
              value={dateFilter.from}
              onChange={(e) => setDateFilter({ ...dateFilter, from: e.target.value })}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">To Date</label>
            <input
              type="date"
              className="form-input"
              value={dateFilter.to}
              onChange={(e) => setDateFilter({ ...dateFilter, to: e.target.value })}
            />
          </div>
          <button 
            className="btn btn-outline"
            onClick={() => setDateFilter({ from: '', to: '' })}
          >
            <Filter size={16} />
            Clear Filter
          </button>
        </div>
      </div>

      {/* Ledger Table */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Transaction History ({filteredEntries.length} entries)</h3>
        </div>
        <div className="card-content" style={{ padding: 0 }}>
          <div className="ledger-table">
            <div className="ledger-header">
              <div className="ledger-row" style={{ background: '#1e293b', color: 'white' }}>
                <div><strong>#</strong></div>
                <div><strong>Date</strong></div>
                <div><strong>Description</strong></div>
                <div><strong>Credit (₹)</strong></div>
                <div><strong>Debit (₹)</strong></div>
              </div>
            </div>
            
            {filteredEntries.map((entry, index) => (
              <div key={entry.id} className="ledger-row">
                <div data-label="#" style={{ fontWeight: '600' }}>{index + 1}</div>
                <div data-label="Date" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calendar size={14} />
                  {entry.date}
                </div>
                <div data-label="Description" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ color: getTypeColor(entry.type) }}>
                    {getTypeIcon(entry.type)}
                  </span>
                  <div>
                    <div>{entry.description}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'capitalize' }}>
                      {entry.type}
                    </div>
                  </div>
                </div>
                <div data-label="Credit" className={entry.creditAmount ? 'amount-credit' : ''}>
                  {entry.creditAmount ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Plus size={14} />
                      {formatCurrency(entry.creditAmount)}
                    </div>
                  ) : '-'}
                </div>
                <div data-label="Debit" className={entry.debitAmount ? 'amount-debit' : ''}>
                  {entry.debitAmount ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Minus size={14} />
                      {formatCurrency(entry.debitAmount)}
                    </div>
                  ) : '-'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Running Balance */}
      <div className="card mt-4">
        <div className="card-header">
          <h3 className="card-title">Summary</h3>
        </div>
        <div className="card-content">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div>
              <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                Total Credits
              </h4>
              <p className="amount-credit" style={{ fontSize: '1.25rem', fontWeight: '600', margin: 0 }}>
                {formatCurrency(
                  filteredEntries.reduce((sum, entry) => sum + (entry.creditAmount || 0), 0)
                )}
              </p>
            </div>
            <div>
              <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                Total Debits
              </h4>
              <p className="amount-debit" style={{ fontSize: '1.25rem', fontWeight: '600', margin: 0 }}>
                {formatCurrency(
                  filteredEntries.reduce((sum, entry) => sum + (entry.debitAmount || 0), 0)
                )}
              </p>
            </div>
            <div>
              <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                Net Balance
              </h4>
              <p style={{ fontSize: '1.25rem', fontWeight: '600', margin: 0, color: '#1e293b' }}>
                {formatCurrency(personInfo.currentBalance)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LedgerScreen;