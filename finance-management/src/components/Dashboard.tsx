import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Percent, 
  Plus, 
  Eye, 
  Calendar,
  Users
} from 'lucide-react';

const Dashboard: React.FC = () => {
  // Mock data for demonstration
  const summaryData = {
    totalDeposits: 3600000,
    totalLoans: 2100000,
    interestPaid: 87000,
    interestReceived: 30000,
    pendingCollection: 1500000,
    monthlyInterestDue: 42000
  };

  const recentDeposits = [
    { id: 1, name: 'Dhandapani', amount: 2000000, date: '2024-04-14', rate: 14 },
    { id: 2, name: 'Prasad', amount: 600000, date: '2024-01-01', rate: 14 },
  ];

  const recentLoans = [
    { id: 1, name: 'Kumar', amount: 1000000, date: '2024-01-01', rate: 14 },
    { id: 2, name: 'Rajesh', amount: 500000, date: '2024-03-15', rate: 12 },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div>
      {/* Summary Cards */}
      <div className="summary-grid">
        <div className="summary-card deposits">
          <div className="summary-content">
            <h3>Total Deposits</h3>
            <p>{formatCurrency(summaryData.totalDeposits)}</p>
          </div>
          <div className="summary-icon">
            <TrendingUp size={24} />
          </div>
        </div>

        <div className="summary-card loans">
          <div className="summary-content">
            <h3>Total Loans Given</h3>
            <p>{formatCurrency(summaryData.totalLoans)}</p>
          </div>
          <div className="summary-icon">
            <TrendingDown size={24} />
          </div>
        </div>

        <div className="summary-card interest-paid">
          <div className="summary-content">
            <h3>Interest Paid</h3>
            <p>{formatCurrency(summaryData.interestPaid)}</p>
          </div>
          <div className="summary-icon">
            <DollarSign size={24} />
          </div>
        </div>

        <div className="summary-card interest-received">
          <div className="summary-content">
            <h3>Interest Received</h3>
            <p>{formatCurrency(summaryData.interestReceived)}</p>
          </div>
          <div className="summary-icon">
            <Percent size={24} />
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="summary-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Outstanding Collections</h3>
          </div>
          <div className="card-content">
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#3b82f6', marginBottom: '0.5rem' }}>
              {formatCurrency(summaryData.pendingCollection)}
            </div>
            <p style={{ color: '#64748b' }}>Amount to collect from borrowers</p>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Monthly Interest Due</h3>
          </div>
          <div className="card-content">
            <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ef4444', marginBottom: '0.5rem' }}>
              {formatCurrency(summaryData.monthlyInterestDue)}
            </div>
            <p style={{ color: '#64748b' }}>Interest payments due this month</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mb-6">
        <div className="card-header">
          <h3 className="card-title">Quick Actions</h3>
        </div>
        <div className="card-content">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <Link to="/deposits" className="btn btn-success">
              <Plus size={16} />
              Add New Deposit
            </Link>
            <Link to="/loans" className="btn btn-primary">
              <Plus size={16} />
              Add New Loan
            </Link>
            <Link to="/reports" className="btn btn-secondary">
              <Eye size={16} />
              View Reports
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Recent Deposits */}
        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="card-title">Recent Deposits</h3>
              <Link to="/deposits" className="btn btn-outline btn-sm">
                <Eye size={14} />
                View All
              </Link>
            </div>
          </div>
          <div className="card-content">
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Depositor</th>
                    <th>Amount</th>
                    <th>Rate</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentDeposits.map((deposit) => (
                    <tr key={deposit.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Users size={16} />
                          {deposit.name}
                        </div>
                      </td>
                      <td className="amount-credit">{formatCurrency(deposit.amount)}</td>
                      <td>{deposit.rate}%</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Calendar size={14} />
                          {deposit.date}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Recent Loans */}
        <div className="card">
          <div className="card-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 className="card-title">Recent Loans</h3>
              <Link to="/loans" className="btn btn-outline btn-sm">
                <Eye size={14} />
                View All
              </Link>
            </div>
          </div>
          <div className="card-content">
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Borrower</th>
                    <th>Amount</th>
                    <th>Rate</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentLoans.map((loan) => (
                    <tr key={loan.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Users size={16} />
                          {loan.name}
                        </div>
                      </td>
                      <td className="amount-debit">{formatCurrency(loan.amount)}</td>
                      <td>{loan.rate}%</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <Calendar size={14} />
                          {loan.date}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;