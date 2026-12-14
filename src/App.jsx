import { useEffect, useState } from 'react';
import SolarScene from './components/SolarScene.jsx';
import HeroVisual from './components/HeroVisual.jsx';
import Modal from './components/Modal.jsx';
import Icon from './components/Icon.jsx';
import Panels, { titles } from './panels.jsx';
import { actions, stats, clients } from './data.js';

function useCountUp(target) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let frame;
    let start;
    const step = (t) => {
      if (start === undefined) start = t;
      const p = Math.min(1, (t - start) / 1300);
      setValue(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  return value;
}

function Stat({ value, suffix, label }) {
  const n = useCountUp(value);
  return (
    <li>
      <b>
        {n.toLocaleString('fa-IR')}
        <i>{suffix}</i>
      </b>
      <span>{label}</span>
    </li>
  );
}

export default function App() {
  const [open, setOpen] = useState(null);
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || 'dark'
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      /* ذخیره نشد، مشکلی نیست */
    }
  }, [theme]);

  const Panel = open ? Panels[open] : null;
  const close = () => setOpen(null);

  const tickerItems = [...clients, ...clients];

  return (
    <div className="stage">
      <SolarScene />

      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">
            <Icon name="sun" size={22} />
          </span>
          <span className="brand-text">
            <b>ایران سولارز</b>
            <small>نیروگاه خورشیدی هوشمند</small>
          </span>
        </div>

        <div className="topbar-side">
          <span className="live">
            <i />
            تولید زنده شبکه
          </span>
          <button
            className="pill pill-icon"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={theme === 'dark' ? 'حالت روشن' : 'حالت تیره'}
            title={theme === 'dark' ? 'حالت روشن' : 'حالت تیره'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
          </button>
          <button className="pill" onClick={() => setOpen('contact')}>
            <Icon name="phone" size={16} />
            تماس با ما
          </button>
          <button className="pill" onClick={() => setOpen('login')}>
            <Icon name="login" size={16} />
            ورود
          </button>
        </div>
      </header>

      <main className="hero">
        <section className="copy">
          <span className="badge">
            <span className="badge-dot" />
            از سال ۱۳۹۴ · ۹ استان · ۱۲۸ مگاوات
          </span>

          <h1>
            انرژی خورشید را
            <br />
            به <em>سرمایه</em> تبدیل کنید
          </h1>

          <p className="lead">
            طراحی، نصب و پایش نیروگاه خورشیدی با بازدهی بالا. همه چیز در یک صفحه —
            یکی از دکمه‌ها را بزنید.
          </p>

          <div className="cta-row">
            <button className="cta" onClick={() => setOpen('consult')}>
              <span className="cta-ico">
                <Icon name="phone" size={16} />
              </span>
              درخواست مشاوره رایگان
              <Icon name="arrow" size={17} />
            </button>
            <span className="cta-note">بدون هزینه · پاسخ در ۲۴ ساعت</span>
          </div>

          <nav className="actions" aria-label="بخش‌های سایت">
            {actions.map((a, i) => (
              <button
                key={a.id}
                className="action"
                style={{ '--c1': a.c1, '--c2': a.c2, '--i': i }}
                onClick={() => setOpen(a.id)}
              >
                <span className="action-ico">
                  <Icon name={a.icon} size={20} />
                </span>
                <span className="action-text">
                  <b>{a.label}</b>
                  <small>{a.hint}</small>
                </span>
              </button>
            ))}
          </nav>

          <ul className="stats">
            {stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </ul>
        </section>

        <HeroVisual />
      </main>

      <footer className="ticker">
        <span className="ticker-label">همکاران ما</span>
        <div className="ticker-mask">
          <div className="ticker-track">
            {tickerItems.map((c, i) => (
              <span key={i}>
                <i />
                {c}
              </span>
            ))}
          </div>
        </div>
      </footer>

      {Panel && (
        <Modal title={titles[open].title} subtitle={titles[open].subtitle} onClose={close}>
          <Panel onClose={close} />
        </Modal>
      )}
    </div>
  );
}
