import React, { useState } from 'react';
import { 
  Download, 
  Calendar, 
  Users, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Percent,
  FileText,
  PieChart,
  BarChart3,
  Filter
} from 'lucide-react';

interface ReportData {
  totalDeposits: number;
  totalLoans: number;
  totalInterestPaid: number;
  totalInterestReceived: number;
  netPosition: number;
  outstandingLoans: number;
}

interface PersonReport {
  id: number;
  name: string;
  type: 'depositor' | 'borrower';
  principalAmount: number;
  interestAmount: number;
  balance: number;
  lastTransaction: string;
}

const ReportsScreen: React.FC = () => {
  const [dateRange, setDateRange] = useState({ from: '', to: '' });
  const [selectedReport, setSelectedReport] = useState<'summary' | 'depositors' | 'borrowers'>('summary');

  // Mock data
  const reportData: ReportData = {
    totalDeposits: 3600000,
    totalLoans: 1500000,
    totalInterestPaid: 87000,
    totalInterestReceived: 65000,
    netPosition: 2100000,
    outstandingLoans: 1500000
  };

  const depositorReports: PersonReport[] = [
    { id: 1, name: 'Dhandapani', type: 'depositor', principalAmount: 3000000, interestAmount: 87000, balance: 3000000, lastTransaction: '2024-04-14' },
    { id: 2, name: 'Prasad', type: 'depositor', principalAmount: 600000, interestAmount: 58000, balance: 600000, lastTransaction: '2024-04-08' },
  ];

  const borrowerReports: PersonReport[] = [
    { id: 1, name: 'Kumar', type: 'borrower', principalAmount: 1000000, interestAmount: 50000, balance: 1000000, lastTransaction: '2024-04-01' },
    { id: 2, name: 'Rajesh', type: 'borrower', principalAmount: 500000, interestAmount: 15000, balance: 500000, lastTransaction: '2024-04-15' },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleExport = (type: 'excel' | 'pdf') => {
    // In real app, this would trigger download
    alert(`Exporting ${selectedReport} report as ${type.toUpperCase()}`);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.5rem', fontWeight: '700' }}>Financial Reports</h2>
          <p style={{ margin: 0, color: '#64748b' }}>
            Comprehensive financial analysis and reporting
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-outline" onClick={() => handleExport('excel')}>
            <Download size={16} />
            Export Excel
          </button>
          <button className="btn btn-primary" onClick={() => handleExport('pdf')}>
            <Download size={16} />
            Export PDF
          </button>
        </div>
      </div>

      {/* Date Filter */}
      <div className="search-filters">
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'end' }}>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">From Date</label>
            <input
              type="date"
              className="form-input"
              value={dateRange.from}
              onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
            />
          </div>
          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">To Date</label>
            <input
              type="date"
              className="form-input"
              value={dateRange.to}
              onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
            />
          </div>
          <button 
            className="btn btn-outline"
            onClick={() => setDateRange({ from: '', to: '' })}
          >
            <Filter size={16} />
            Clear Filter
          </button>
        </div>
      </div>

      {/* Report Tabs */}
      <div className="card mb-6">
        <div className="card-content" style={{ padding: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid #e2e8f0', marginBottom: '1rem' }}>
            <button
              className={`btn ${selectedReport === 'summary' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedReport('summary')}
              style={{ borderRadius: '0.25rem 0.25rem 0 0' }}
            >
              <BarChart3 size={16} />
              Summary Report
            </button>
            <button
              className={`btn ${selectedReport === 'depositors' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedReport('depositors')}
              style={{ borderRadius: '0.25rem 0.25rem 0 0' }}
            >
              <TrendingUp size={16} />
              Depositor Reports
            </button>
            <button
              className={`btn ${selectedReport === 'borrowers' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => setSelectedReport('borrowers')}
              style={{ borderRadius: '0.25rem 0.25rem 0 0' }}
            >
              <TrendingDown size={16} />
              Borrower Reports
            </button>
          </div>
        </div>
      </div>

      {/* Summary Report */}
      {selectedReport === 'summary' && (
        <div>
          {/* Summary Cards */}
          <div className="summary-grid">
            <div className="summary-card deposits">
              <div className="summary-content">
                <h3>Total Deposits</h3>
                <p>{formatCurrency(reportData.totalDeposits)}</p>
              </div>
              <div className="summary-icon">
                <TrendingUp size={24} />
              </div>
            </div>

            <div className="summary-card loans">
              <div className="summary-content">
                <h3>Total Loans Given</h3>
                <p>{formatCurrency(reportData.totalLoans)}</p>
              </div>
              <div className="summary-icon">
                <TrendingDown size={24} />
              </div>
            </div>

            <div className="summary-card interest-paid">
              <div className="summary-content">
                <h3>Interest Paid</h3>
                <p>{formatCurrency(reportData.totalInterestPaid)}</p>
              </div>
              <div className="summary-icon">
                <DollarSign size={24} />
              </div>
            </div>

            <div className="summary-card interest-received">
              <div className="summary-content">
                <h3>Interest Received</h3>
                <p>{formatCurrency(reportData.totalInterestReceived)}</p>
              </div>
              <div className="summary-icon">
                <Percent size={24} />
              </div>
            </div>
          </div>

          {/* Additional Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Financial Position</h3>
              </div>
              <div className="card-content">
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                    Net Position
                  </h4>
                  <p style={{ fontSize: '2rem', fontWeight: '700', color: '#3b82f6', margin: 0 }}>
                    {formatCurrency(reportData.netPosition)}
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                    Outstanding Collections
                  </h4>
                  <p style={{ fontSize: '1.5rem', fontWeight: '600', color: '#ef4444', margin: 0 }}>
                    {formatCurrency(reportData.outstandingLoans)}
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Interest Analysis</h3>
              </div>
              <div className="card-content">
                <div style={{ marginBottom: '1.5rem' }}>
                  <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                    Net Interest (Received - Paid)
                  </h4>
                  <p style={{ fontSize: '2rem', fontWeight: '700', color: reportData.totalInterestReceived - reportData.totalInterestPaid > 0 ? '#10b981' : '#ef4444', margin: 0 }}>
                    {formatCurrency(reportData.totalInterestReceived - reportData.totalInterestPaid)}
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                    Interest Margin
                  </h4>
                  <p style={{ fontSize: '1.5rem', fontWeight: '600', color: '#8b5cf6', margin: 0 }}>
                    {((reportData.totalInterestReceived - reportData.totalInterestPaid) / reportData.totalInterestPaid * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Depositor Reports */}
      {selectedReport === 'depositors' && (
        <div>
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Depositor-wise Report</h3>
            </div>
            <div className="card-content" style={{ padding: 0 }}>
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Depositor Name</th>
                      <th>Principal Amount</th>
                      <th>Interest Paid</th>
                      <th>Current Balance</th>
                      <th>Last Transaction</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {depositorReports.map((depositor) => (
                      <tr key={depositor.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Users size={16} />
                            <div>
                              <div style={{ fontWeight: '600' }}>{depositor.name}</div>
                              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>ID: {depositor.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="amount-credit" style={{ fontWeight: '600' }}>
                          {formatCurrency(depositor.principalAmount)}
                        </td>
                        <td className="amount-debit" style={{ fontWeight: '600' }}>
                          {formatCurrency(depositor.interestAmount)}
                        </td>
                        <td style={{ fontWeight: '600' }}>
                          {formatCurrency(depositor.balance)}
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Calendar size={14} />
                            {depositor.lastTransaction}
                          </div>
                        </td>
                        <td>
                          <button className="btn btn-outline btn-sm">
                            <FileText size={14} />
                            View Detail
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Summary for Depositors */}
          <div className="card mt-4">
            <div className="card-header">
              <h3 className="card-title">Depositor Summary</h3>
            </div>
            <div className="card-content">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                    Total Depositors
                  </h4>
                  <p style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>
                    {depositorReports.length}
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                    Total Principal
                  </h4>
                  <p className="amount-credit" style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>
                    {formatCurrency(depositorReports.reduce((sum, d) => sum + d.principalAmount, 0))}
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                    Total Interest Paid
                  </h4>
                  <p className="amount-debit" style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>
                    {formatCurrency(depositorReports.reduce((sum, d) => sum + d.interestAmount, 0))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Borrower Reports */}
      {selectedReport === 'borrowers' && (
        <div>
          <div className="card">
            <div className="card-header">
              <h3 className="card-title">Borrower-wise Report</h3>
            </div>
            <div className="card-content" style={{ padding: 0 }}>
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Borrower Name</th>
                      <th>Principal Amount</th>
                      <th>Interest Received</th>
                      <th>Outstanding Balance</th>
                      <th>Last Payment</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {borrowerReports.map((borrower) => (
                      <tr key={borrower.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Users size={16} />
                            <div>
                              <div style={{ fontWeight: '600' }}>{borrower.name}</div>
                              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>ID: {borrower.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="amount-debit" style={{ fontWeight: '600' }}>
                          {formatCurrency(borrower.principalAmount)}
                        </td>
                        <td className="amount-credit" style={{ fontWeight: '600' }}>
                          {formatCurrency(borrower.interestAmount)}
                        </td>
                        <td style={{ fontWeight: '600' }}>
                          {formatCurrency(borrower.balance)}
                        </td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Calendar size={14} />
                            {borrower.lastTransaction}
                          </div>
                        </td>
                        <td>
                          <button className="btn btn-outline btn-sm">
                            <FileText size={14} />
                            View Detail
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Summary for Borrowers */}
          <div className="card mt-4">
            <div className="card-header">
              <h3 className="card-title">Borrower Summary</h3>
            </div>
            <div className="card-content">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                    Total Borrowers
                  </h4>
                  <p style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>
                    {borrowerReports.length}
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                    Total Loans
                  </h4>
                  <p className="amount-debit" style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>
                    {formatCurrency(borrowerReports.reduce((sum, b) => sum + b.principalAmount, 0))}
                  </p>
                </div>
                <div>
                  <h4 style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
                    Total Interest Received
                  </h4>
                  <p className="amount-credit" style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>
                    {formatCurrency(borrowerReports.reduce((sum, b) => sum + b.interestAmount, 0))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportsScreen;