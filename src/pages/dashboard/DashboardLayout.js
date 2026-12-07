import { useEffect, useRef, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  MessageSquare,
  Megaphone,
  LayoutTemplate,
  Contact,
  MoreHorizontal,
  LifeBuoy,
  Settings,
  Search,
  Bell,
  LayoutGrid,
  X,
  Send,
  ChevronLeft,
} from 'lucide-react';
import gsap from 'gsap';

const navMain = [
  { to: '/dashboard', end: true, label: 'Dashboard', icon: LayoutDashboard },
  { to: '/dashboard/messages', label: 'Messages', icon: MessageSquare },
  { to: '/dashboard/bulk-sms', label: 'Bulk SMS', icon: Megaphone },
  { to: '/dashboard/templates', label: 'Templates', icon: LayoutTemplate },
  { to: '/dashboard/contacts', label: 'Contacts', icon: Contact },
  { to: '/dashboard/more', label: 'More', icon: MoreHorizontal },
];

const navBottom = [
  { to: '/dashboard/support', label: 'Support', icon: LifeBuoy },
  { to: '/dashboard/settings', label: 'Settings', icon: Settings },
];

function DashboardLayout() {
  const [modalOpen, setModalOpen] = useState(false);
  const [smsText, setSmsText] = useState('');
  const modalRef = useRef(null);
  const toastRef = useRef(null);
  const { pathname } = useLocation();
  const isMessages = pathname.includes('/messages');

  useEffect(() => {
    document.body.classList.add('app');
    return () => document.body.classList.remove('app');
  }, []);

  useEffect(() => {
    if (!modalOpen || !modalRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      modalRef.current,
      { y: 24, opacity: 0, filter: 'blur(10px)' },
      { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.7, ease: 'power2.out', clearProps: 'filter' }
    );
  }, [modalOpen]);

  const closeModal = () => setModalOpen(false);
  const sendModal = () => {
    closeModal();
    setSmsText('');
    if (toastRef.current) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        toastRef.current.style.opacity = 1;
      } else {
        gsap.fromTo(
          toastRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, yoyo: true, repeat: 1, repeatDelay: 1.6 }
        );
      }
    }
  };

  return (
    <div className="dash-shell">
      <aside className="dash-side">
        {navMain.map((item) => (
          <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => (isActive ? 'on' : '')}>
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
        <div className="side-bottom">
          {navBottom.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'on' : '')}>
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </div>
      </aside>

      <div className="dash-main">
        <header className="dash-top">
          <div className="dash-search">
            <Search size={18} />
            <input type="search" placeholder="Search messages, contacts, or campaigns..." />
            <span className="kbd">Ctrl K</span>
          </div>
          <div className="dash-top-actions">
            <button type="button" className="btn-outline" style={{ padding: 8, borderRadius: 99, position: 'relative' }}>
              <Bell size={18} />
              <span
                style={{
                  position: 'absolute',
                  top: 6,
                  right: 6,
                  width: 8,
                  height: 8,
                  background: 'var(--blue)',
                  borderRadius: '50%',
                  border: '2px solid white',
                }}
              />
            </button>
            <button type="button" className="btn-outline" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <LayoutGrid size={16} /> Portal
            </button>
          </div>
        </header>

        <section className={`dash-content${isMessages ? ' is-messages' : ''}`}>
          <Outlet context={{ openNewSms: () => setModalOpen(true) }} />
        </section>
      </div>

      {modalOpen && (
        <div className="ov" role="presentation" onClick={(e) => e.target === e.currentTarget && closeModal()}>
          <div className="modal-card" ref={modalRef} role="dialog" aria-modal="true">
            <div className="modal-head">
              <div className="modal-head-title">
                <button type="button" onClick={closeModal} aria-label="Back">
                  <ChevronLeft size={22} color="var(--muted)" />
                </button>
                <h3 style={{ fontSize: 20, fontWeight: 700 }}>New SMS</h3>
              </div>
              <button type="button" onClick={closeModal} aria-label="Close">
                <X size={22} color="var(--muted)" />
              </button>
            </div>
            <div className="modal-body">
              <div className="field" style={{ marginTop: 0 }}>
                <label htmlFor="from-num">From</label>
                <select id="from-num">
                  <option>+1 (320) 301-8050</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="to-num">To</label>
                <input id="to-num" placeholder="+1 (555) 000-0000" />
              </div>
              <div className="field">
                <div className="field-head">
                  <label htmlFor="sms-body">Message</label>
                  <small className="s">
                    {smsText.length} / 160 · {Math.max(1, Math.ceil(smsText.length / 160))} SMS
                  </small>
                </div>
                <textarea
                  id="sms-body"
                  placeholder="Type your SMS message..."
                  value={smsText}
                  onChange={(e) => setSmsText(e.target.value)}
                />
              </div>
            </div>
            <div className="modal-acts">
              <button type="button" className="btn-outline" onClick={closeModal}>
                Cancel
              </button>
              <button type="button" className="btn-primary" onClick={sendModal} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                Send SMS <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="toast" ref={toastRef}>
        SMS sent
      </div>
    </div>
  );
}

export default DashboardLayout;