import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Edit, 
  Eye, 
  Trash2, 
  Calendar,
  Users,
  TrendingDown,
  X,
  Save,
  CreditCard
} from 'lucide-react';

interface Loan {
  id: number;
  borrowerName: string;
  principalAmount: number;
  interestRate: number;
  date: string;
  interestReceived: number;
  sourceDepositor: string;
  lastPaymentDate?: string;
  status: 'active' | 'paid' | 'overdue';
}

interface LoanFormData {
  borrowerName: string;
  principalAmount: string;
  interestRate: string;
  date: string;
  sourceDepositor: string;
}

const LoansScreen: React.FC = () => {
  const [loans] = useState<Loan[]>([
    {
      id: 1,
      borrowerName: 'Kumar',
      principalAmount: 600000,
      interestRate: 14,
      date: '2024-01-01',
      interestReceived: 30000,
      sourceDepositor: 'Dhandapani',
      lastPaymentDate: '2024-03-10',
      status: 'active'
    },
    {
      id: 2,
      borrowerName: 'Kumar',
      principalAmount: 400000,
      interestRate: 14,
      date: '2024-01-01',
      interestReceived: 20000,
      sourceDepositor: 'Prasad',
      lastPaymentDate: '2024-02-02',
      status: 'active'
    },
    {
      id: 3,
      borrowerName: 'Rajesh',
      principalAmount: 500000,
      interestRate: 12,
      date: '2024-03-15',
      interestReceived: 15000,
      sourceDepositor: 'Dhandapani',
      lastPaymentDate: '2024-04-15',
      status: 'active'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingLoan, setEditingLoan] = useState<Loan | null>(null);
  const [formData, setFormData] = useState<LoanFormData>({
    borrowerName: '',
    principalAmount: '',
    interestRate: '',
    date: '',
    sourceDepositor: ''
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const filteredLoans = loans.filter(loan =>
    loan.borrowerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    loan.sourceDepositor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalLoans = loans.reduce((sum, loan) => sum + loan.principalAmount, 0);
  const totalInterestReceived = loans.reduce((sum, loan) => sum + loan.interestReceived, 0);

  const handleAddLoan = () => {
    setEditingLoan(null);
    setFormData({
      borrowerName: '',
      principalAmount: '',
      interestRate: '',
      date: new Date().toISOString().split('T')[0],
      sourceDepositor: ''
    });
    setShowModal(true);
  };

  const handleEditLoan = (loan: Loan) => {
    setEditingLoan(loan);
    setFormData({
      borrowerName: loan.borrowerName,
      principalAmount: loan.principalAmount.toString(),
      interestRate: loan.interestRate.toString(),
      date: loan.date,
      sourceDepositor: loan.sourceDepositor
    });
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, this would make API call
    console.log('Saving loan:', formData);
    setShowModal(false);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return { bg: '#dcfce7', color: '#166534' };
      case 'paid':
        return { bg: '#dbeafe', color: '#1e40af' };
      case 'overdue':
        return { bg: '#fee2e2', color: '#dc2626' };
      default:
        return { bg: '#f3f4f6', color: '#374151' };
    }
  };

  return (
    <div>
      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card loans">
          <div className="summary-content">
            <h3>Total Loans Given</h3>
            <p>{formatCurrency(totalLoans)}</p>
          </div>
          <div className="summary-icon">
            <TrendingDown size={24} />
          </div>
        </div>

        <div className="summary-card interest-received">
          <div className="summary-content">
            <h3>Total Interest Received</h3>
            <p>{formatCurrency(totalInterestReceived)}</p>
          </div>
          <div className="summary-icon">
            <Calendar size={24} />
          </div>
        </div>
      </div>

      {/* Search and Actions */}
      <div className="search-filters">
        <div className="search-row">
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Search Loans</label>
            <div style={{ position: 'relative' }}>
              <Search size={20} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input
                type="text"
                className="form-input"
                placeholder="Search by borrower or source..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>
          </div>
          <button className="btn btn-primary" onClick={handleAddLoan}>
            <Plus size={16} />
            Add Loan
          </button>
          <Link to="/reports" className="btn btn-outline">
            <Eye size={16} />
            View Reports
          </Link>
        </div>
      </div>

      {/* Loans Table */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">All Loans ({filteredLoans.length})</h3>
        </div>
        <div className="card-content" style={{ padding: 0 }}>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Borrower</th>
                  <th>Principal Amount</th>
                  <th>Interest Rate</th>
                  <th>Source Depositor</th>
                  <th>Date</th>
                  <th>Interest Received</th>
                  <th>Last Payment</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredLoans.map((loan) => {
                  const statusStyle = getStatusColor(loan.status);
                  return (
                    <tr key={loan.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Users size={16} />
                          <div>
                            <div style={{ fontWeight: '600' }}>{loan.borrowerName}</div>
                            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>ID: {loan.id}</div>
                          </div>
                        </div>
                      </td>
                      <td className="amount-debit" style={{ fontWeight: '600' }}>
                        {formatCurrency(loan.principalAmount)}
                      </td>
                      <td>
                        <span style={{ 
                          background: '#fef3c7', 
                          color: '#92400e', 
                          padding: '0.25rem 0.5rem', 
                          borderRadius: '0.25rem',
                          fontSize: '0.75rem',
                          fontWeight: '600'
                        }}>
                          {loan.interestRate}%
                        </span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <CreditCard size={14} />
                          <span style={{ fontWeight: '500' }}>{loan.sourceDepositor}</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Calendar size={14} />
                          {loan.date}
                        </div>
                      </td>
                      <td className="amount-credit" style={{ fontWeight: '600' }}>
                        {formatCurrency(loan.interestReceived)}
                      </td>
                      <td>
                        {loan.lastPaymentDate ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Calendar size={14} />
                            {loan.lastPaymentDate}
                          </div>
                        ) : (
                          <span style={{ color: '#64748b' }}>-</span>
                        )}
                      </td>
                      <td>
                        <span style={{ 
                          background: statusStyle.bg, 
                          color: statusStyle.color, 
                          padding: '0.25rem 0.5rem', 
                          borderRadius: '0.25rem',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          textTransform: 'capitalize'
                        }}>
                          {loan.status}
                        </span>
                      </td>
                      <td>
                        <div className="action-buttons">
                          <Link 
                            to={`/ledger/loan/${loan.id}`}
                            className="btn btn-outline btn-sm"
                            title="View Ledger"
                          >
                            <Eye size={14} />
                          </Link>
                          <button 
                            className="btn btn-outline btn-sm"
                            onClick={() => handleEditLoan(loan)}
                            title="Edit Loan"
                          >
                            <Edit size={14} />
                          </button>
                          <button 
                            className="btn btn-danger btn-sm"
                            title="Delete Loan"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3 className="modal-title">
                {editingLoan ? 'Edit Loan' : 'Add New Loan'}
              </h3>
              <button 
                className="modal-close"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-content">
                <div className="form-group">
                  <label className="form-label" htmlFor="borrowerName">
                    Borrower Name
                  </label>
                  <input
                    type="text"
                    id="borrowerName"
                    name="borrowerName"
                    className="form-input"
                    value={formData.borrowerName}
                    onChange={handleFormChange}
                    placeholder="Enter borrower name"
                    required
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="principalAmount">
                      Principal Amount (₹)
                    </label>
                    <input
                      type="number"
                      id="principalAmount"
                      name="principalAmount"
                      className="form-input"
                      value={formData.principalAmount}
                      onChange={handleFormChange}
                      placeholder="0"
                      min="0"
                      step="1000"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="interestRate">
                      Interest Rate (%)
                    </label>
                    <input
                      type="number"
                      id="interestRate"
                      name="interestRate"
                      className="form-input"
                      value={formData.interestRate}
                      onChange={handleFormChange}
                      placeholder="0"
                      min="0"
                      max="50"
                      step="0.1"
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="sourceDepositor">
                      Source Depositor
                    </label>
                    <select
                      id="sourceDepositor"
                      name="sourceDepositor"
                      className="form-select"
                      value={formData.sourceDepositor}
                      onChange={handleFormChange}
                      required
                    >
                      <option value="">Select depositor</option>
                      <option value="Dhandapani">Dhandapani</option>
                      <option value="Prasad">Prasad</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="date">
                      Loan Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      className="form-input"
                      value={formData.date}
                      onChange={handleFormChange}
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  <Save size={16} />
                  {editingLoan ? 'Update' : 'Save'} Loan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoansScreen;