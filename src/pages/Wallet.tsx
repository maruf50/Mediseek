import { useState } from 'react';
import { Wallet as WalletIcon, CreditCard, ArrowUp, ArrowDown, ClipboardList } from 'lucide-react';
import type { PaymentMethod } from '../types';
import './Wallet.css';

const MOCK_TRANSACTIONS = [
  { id: '1', title: 'Wallet Recharge', method: 'bKash', amount: 200, type: 'credit' as const, date: '10 May 2026' },
  { id: '2', title: 'Guidance Session', method: 'Session #1042', amount: -45, type: 'debit' as const, date: '9 May 2026' },
  { id: '3', title: 'Wallet Recharge', method: 'Nagad', amount: 100, type: 'credit' as const, date: '7 May 2026' },
  { id: '4', title: 'Guidance Session', method: 'Session #1038', amount: -30, type: 'debit' as const, date: '5 May 2026' },
];

function Wallet() {
  const [balance] = useState(250);
  const [selectedAmount, setSelectedAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bkash');

  const rechargePresets = [
    { amount: 50, label: 'Starter' },
    { amount: 100, label: 'Regular' },
    { amount: 200, label: 'Popular' },
    { amount: 500, label: 'Pro' },
  ];

  const finalAmount = customAmount ? parseInt(customAmount) || 0 : selectedAmount;

  return (
    <main className="wallet-page">
      {/* Balance Card */}
      <section className="balance-card">
        <span className="balance-label">Current Balance</span>
        <span className="balance-amount">
          <span className="balance-currency">৳</span>
          {balance.toLocaleString()}
        </span>
      </section>

      {/* Recharge */}
      <section className="recharge-section">
        <h2><WalletIcon size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />Recharge Wallet</h2>

        <div className="recharge-presets">
          {rechargePresets.map(preset => (
            <button
              key={preset.amount}
              className={`recharge-preset ${selectedAmount === preset.amount && !customAmount ? 'selected' : ''}`}
              onClick={() => { setSelectedAmount(preset.amount); setCustomAmount(''); }}
              id={`recharge-${preset.amount}`}
            >
              <span className="recharge-amount">৳{preset.amount}</span>
              <span className="recharge-label">{preset.label}</span>
            </button>
          ))}
        </div>

        <div className="custom-amount">
          <input
            className="input"
            type="number"
            placeholder="Custom amount (৳)"
            value={customAmount}
            onChange={e => setCustomAmount(e.target.value)}
            id="custom-amount-input"
            min="10"
          />
        </div>
      </section>

      {/* Payment Methods */}
      <section className="payment-methods">
        <h3><CreditCard size={16} style={{ verticalAlign: 'middle', marginRight: 6 }} />Payment Method</h3>
        <div className="payment-options">
          <button
            className={`payment-option ${paymentMethod === 'bkash' ? 'selected' : ''}`}
            onClick={() => setPaymentMethod('bkash')}
            id="payment-bkash"
          >
            <div className="payment-icon bkash">b</div>
            <span className="payment-name">bKash</span>
          </button>
          <button
            className={`payment-option ${paymentMethod === 'nagad' ? 'selected' : ''}`}
            onClick={() => setPaymentMethod('nagad')}
            id="payment-nagad"
          >
            <div className="payment-icon nagad">N</div>
            <span className="payment-name">Nagad</span>
          </button>
        </div>
      </section>

      {/* Recharge Button */}
      <button
        className="btn btn-primary btn-lg"
        style={{ width: '100%', marginBottom: '28px' }}
        disabled={finalAmount < 10}
        id="recharge-btn"
      >
        Recharge ৳{finalAmount} via {paymentMethod === 'bkash' ? 'bKash' : 'Nagad'}
      </button>

      {/* Transaction History */}
      <section className="transactions-section">
        <h2><ClipboardList size={18} style={{ verticalAlign: 'middle', marginRight: 6 }} />Transaction History</h2>
        {MOCK_TRANSACTIONS.map(txn => (
          <div className="transaction-item" key={txn.id}>
            <div className={`transaction-icon ${txn.type}`}>
              {txn.type === 'credit' ? <ArrowUp size={16} /> : <ArrowDown size={16} />}
            </div>
            <div className="transaction-details">
              <span className="transaction-title">{txn.title}</span>
              <span className="transaction-date">{txn.method} • {txn.date}</span>
            </div>
            <span className={`transaction-amount ${txn.type}`}>
              {txn.type === 'credit' ? '+' : ''}৳{Math.abs(txn.amount)}
            </span>
          </div>
        ))}
      </section>
    </main>
  );
}

export default Wallet;
