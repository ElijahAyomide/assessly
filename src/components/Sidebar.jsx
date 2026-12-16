import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import Modal from './Modal';
import { NavLink } from 'react-router-dom';
import {
  LayoutGrid, GraduationCap, FileText, ClipboardList,
  CreditCard, Settings as SettingsIcon, ChevronLeft, Copy, Check,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { to: '/students', label: 'Students', icon: GraduationCap },
  { to: '/question-bank', label: 'Question Bank', icon: FileText },
  { to: '/results', label: 'Results', icon: ClipboardList },
  { to: '/license', label: 'License', icon: CreditCard },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
];

const ACCOUNT = { bank: 'Opay', number: '8145686089', name: 'Omosanyin Elijah Ayomide' };

function MealModal({ onClose }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(ACCOUNT.number); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* the number is shown, they can type it */ }
  };
  const row = { display: 'flex', justifyContent: 'space-between', gap: '1em', padding: '0.7em 0', borderBottom: '1px solid #ECEEF8', fontSize: '1em' };
  return (
    <Modal title="Buy Elijah a meal" onClose={onClose} width={440}>
      <p className="confirm-text" style={{ marginBottom: '1em' }}>
        Assessly is free to use. If it has helped your school and you would like to say thank you, you can send a small gift by bank transfer. It is completely optional.
      </p>
      <div style={{ background: '#F6F7FD', borderRadius: '0.8em', padding: '0.4em 1em' }}>
        <div style={row}><span style={{ color: '#5B6478' }}>Bank</span><b>{ACCOUNT.bank}</b></div>
        <div style={row}><span style={{ color: '#5B6478' }}>Account number</span><b style={{ letterSpacing: '0.04em' }}>{ACCOUNT.number}</b></div>
        <div style={{ ...row, borderBottom: 'none' }}><span style={{ color: '#5B6478' }}>Account name</span><b style={{ textAlign: 'right' }}>{ACCOUNT.name}</b></div>
      </div>
      <div className="confirm-actions">
        <button className="btn-ghost" onClick={onClose}>Close</button>
        <button className="btn-primary" onClick={copy}>{copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy account number'}</button>
      </div>
      <p className="field-hint" style={{ textAlign: 'center', marginTop: '0.8em' }}>Thank you for your support!</p>
    </Modal>
  );
}

export default function Sidebar({ open = false, onToggleCollapse, onNavigate }) {
  const [meal, setMeal] = useState(false);

  return (
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand">
        <img src="/images/assessly-logo-white.png" alt="" className="sidebar-logo" />
        <span className="sidebar-brand-name">Assessly</span>
        <button type="button" className="sidebar-collapse-btn" onClick={onToggleCollapse} aria-label="Collapse or expand sidebar"><ChevronLeft size={16} /></button>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-upgrade">
        <div className="sidebar-upgrade-title">Buy Elijah a meal</div>
        <p>Assessly is free. If it helps your school, you can say thank you with a small gift.</p>
        <button type="button" onClick={() => setMeal(true)}>Send a gift</button>
      </div>
      {meal && createPortal(<MealModal onClose={() => setMeal(false)} />, document.body)}
    </aside>
  );
}
