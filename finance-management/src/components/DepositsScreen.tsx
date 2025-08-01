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
  TrendingUp,
  X,
  Save
} from 'lucide-react';

interface Deposit {
  id: number;
  depositorName: string;
  principalAmount: number;
  interestRate: number;
  date: string;
  interestPaid: number;
  lastInterestDate?: string;
  status: 'active' | 'closed';
}

interface DepositFormData {
  depositorName: string;
  principalAmount: string;
  interestRate: string;
  date: string;
}

const DepositsScreen: React.FC = () => {
  const [deposits] = useState<Deposit[]>([
    {
      id: 1,
      depositorName: 'Dhandapani',
      principalAmount: 1000000,
      interestRate: 14,
      date: '2024-01-01',
      interestPaid: 58000,
      lastInterestDate: '2024-04-08',
      status: 'active'
    },
    {
      id: 2,
      depositorName: 'Dhandapani',
      principalAmount: 2000000,
      interestRate: 14,
      date: '2024-04-14',
      interestPaid: 29000,
      lastInterestDate: '2024-04-14',
      status: 'active'
    },
    {
      id: 3,
      depositorName: 'Prasad',
      principalAmount: 600000,
      interestRate: 14,
      date: '2024-01-01',
      interestPaid: 58000,
      lastInterestDate: '2024-04-08',
      status: 'active'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingDeposit, setEditingDeposit] = useState<Deposit | null>(null);
  const [formData, setFormData] = useState<DepositFormData>({
    depositorName: '',
    principalAmount: '',
    interestRate: '',
    date: ''
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const filteredDeposits = deposits.filter(deposit =>
    deposit.depositorName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalDeposits = deposits.reduce((sum, deposit) => sum + deposit.principalAmount, 0);
  const totalInterestPaid = deposits.reduce((sum, deposit) => sum + deposit.interestPaid, 0);

  const handleAddDeposit = () => {
    setEditingDeposit(null);
    setFormData({
      depositorName: '',
      principalAmount: '',
      interestRate: '',
      date: new Date().toISOString().split('T')[0]
    });
    setShowModal(true);
  };

  const handleEditDeposit = (deposit: Deposit) => {
    setEditingDeposit(deposit);
    setFormData({
      depositorName: deposit.depositorName,
      principalAmount: deposit.principalAmount.toString(),
      interestRate: deposit.interestRate.toString(),
      date: deposit.date
    });
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, this would make API call
    console.log('Saving deposit:', formData);
    setShowModal(false);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div>
      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card deposits">
          <div className="summary-content">
            <h3>Total Deposits</h3>
            <p>{formatCurrency(totalDeposits)}</p>
          </div>
          <div className="summary-icon">
            <TrendingUp size={24} />
          </div>
        </div>

        <div className="summary-card interest-paid">
          <div className="summary-content">
            <h3>Total Interest Paid</h3>
            <p>{formatCurrency(totalInterestPaid)}</p>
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
            <label className="form-label">Search Depositors</label>
            <div style={{ position: 'relative' }}>
              <Search size={20} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input
                type="text"
                className="form-input"
                placeholder="Search by depositor name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
            </div>
          </div>
          <button className="btn btn-primary" onClick={handleAddDeposit}>
            <Plus size={16} />
            Add Deposit
          </button>
          <Link to="/reports" className="btn btn-outline">
            <Eye size={16} />
            View Reports
          </Link>
        </div>
      </div>

      {/* Deposits Table */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">All Deposits ({filteredDeposits.length})</h3>
        </div>
        <div className="card-content" style={{ padding: 0 }}>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Depositor</th>
                  <th>Principal Amount</th>
                  <th>Interest Rate</th>
                  <th>Date</th>
                  <th>Interest Paid</th>
                  <th>Last Payment</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDeposits.map((deposit) => (
                  <tr key={deposit.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Users size={16} />
                        <div>
                          <div style={{ fontWeight: '600' }}>{deposit.depositorName}</div>
                          <div style={{ fontSize: '0.75rem', color: '#64748b' }}>ID: {deposit.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="amount-credit" style={{ fontWeight: '600' }}>
                      {formatCurrency(deposit.principalAmount)}
                    </td>
                    <td>
                      <span style={{ 
                        background: '#dbeafe', 
                        color: '#1e40af', 
                        padding: '0.25rem 0.5rem', 
                        borderRadius: '0.25rem',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}>
                        {deposit.interestRate}%
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar size={14} />
                        {deposit.date}
                      </div>
                    </td>
                    <td className="amount-debit" style={{ fontWeight: '600' }}>
                      {formatCurrency(deposit.interestPaid)}
                    </td>
                    <td>
                      {deposit.lastInterestDate ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Calendar size={14} />
                          {deposit.lastInterestDate}
                        </div>
                      ) : (
                        <span style={{ color: '#64748b' }}>-</span>
                      )}
                    </td>
                    <td>
                      <span style={{ 
                        background: deposit.status === 'active' ? '#dcfce7' : '#fee2e2', 
                        color: deposit.status === 'active' ? '#166534' : '#dc2626', 
                        padding: '0.25rem 0.5rem', 
                        borderRadius: '0.25rem',
                        fontSize: '0.75rem',
                        fontWeight: '600'
                      }}>
                        {deposit.status === 'active' ? 'Active' : 'Closed'}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <Link 
                          to={`/ledger/deposit/${deposit.id}`}
                          className="btn btn-outline btn-sm"
                          title="View Ledger"
                        >
                          <Eye size={14} />
                        </Link>
                        <button 
                          className="btn btn-outline btn-sm"
                          onClick={() => handleEditDeposit(deposit)}
                          title="Edit Deposit"
                        >
                          <Edit size={14} />
                        </button>
                        <button 
                          className="btn btn-danger btn-sm"
                          title="Delete Deposit"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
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
                {editingDeposit ? 'Edit Deposit' : 'Add New Deposit'}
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
                  <label className="form-label" htmlFor="depositorName">
                    Depositor Name
                  </label>
                  <input
                    type="text"
                    id="depositorName"
                    name="depositorName"
                    className="form-input"
                    value={formData.depositorName}
                    onChange={handleFormChange}
                    placeholder="Enter depositor name"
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

                <div className="form-group">
                  <label className="form-label" htmlFor="date">
                    Deposit Date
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
                  {editingDeposit ? 'Update' : 'Save'} Deposit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default DepositsScreen;