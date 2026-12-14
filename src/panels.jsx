import { useState } from 'react';
import Icon from './components/Icon.jsx';
import { clients, gallery, products, projects, services } from './data.js';

const fa = (n, digits = 0) =>
  Number(n).toLocaleString('fa-IR', { maximumFractionDigits: digits });

export const titles = {
  services: { title: 'خدمات ما', subtitle: 'از مطالعه امکان‌سنجی تا نگهداشت سالانه نیروگاه' },
  projects: { title: 'پروژه‌های اجرا شده', subtitle: 'گزیده‌ای از نیروگاه‌های خورشیدی ایران سولارز' },
  gallery: { title: 'گالری نیروگاه‌ها', subtitle: 'نگاهی نزدیک به آرایه‌ها و کارگاه‌های اجرا' },
  shop: {
    title: 'فروشگاه تجهیزات',
    subtitle: 'پنل، اینورتر، باتری و سازه با گارانتی ایران سولارز',
  },
  calculator: { title: 'محاسبه‌گر هوشمند', subtitle: 'توان پیشنهادی و بازگشت سرمایه را تخمین بزنید' },
  clients: { title: 'شرکت‌های همکار', subtitle: 'برندهایی که کنارشان نیروگاه ساختیم' },
  contact: { title: 'تماس با ما', subtitle: 'مشاوره رایگان کارشناس انرژی خورشیدی' },
  consult: {
    title: 'درخواست مشاوره رایگان',
    subtitle: 'شماره‌تان را بگذارید؛ کارشناس ما تماس می‌گیرد',
  },
  login: { title: 'ورود به پنل مشتریان', subtitle: 'پایش تولید نیروگاه و صورت‌حساب‌ها' },
};

export function Services() {
  return (
    <div className="p-grid cols-3">
      {services.map((s, i) => (
        <article className="card" key={s.title} style={{ '--i': i }}>
          <span className="card-ico">
            <Icon name={s.icon} size={22} />
          </span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
          <span className="card-num">{fa(i + 1, 0)}</span>
        </article>
      ))}
    </div>
  );
}

export function Projects() {
  return (
    <div className="p-grid cols-2">
      {projects.map((p, i) => (
        <article className="proj" key={p.title} style={{ '--i': i }}>
          <div className="proj-img">
            <img src={p.img} alt={p.title} loading="lazy" />
            <span className="proj-power">{p.power}</span>
          </div>
          <div className="proj-body">
            <h3>{p.title}</h3>
            <p>
              <Icon name="pin" size={14} />
              {p.place}
              <span className="dot">·</span>
              {p.year}
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Gallery() {
  return (
    <div className="gal">
      {gallery.map((g, i) => (
        <figure key={g.img} className={i === 0 ? 'gal-item wide' : 'gal-item'} style={{ '--i': i }}>
          <img src={g.img} alt={g.caption} loading="lazy" />
          <figcaption>{g.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Clients() {
  return (
    <>
      <div className="clients">
        {clients.map((c, i) => (
          <div className="client" key={c} style={{ '--i': i }}>
            <span className="client-mark">{c.charAt(0)}</span>
            <b>{c}</b>
            <small>{fa(4 + ((i * 3) % 9))} پروژه مشترک</small>
          </div>
        ))}
      </div>
      <p className="sheet-note">
        فهرست نمایشی است؛ نام‌ها و آمار را با اطلاعات واقعی شرکت جایگزین کنید.
      </p>
    </>
  );
}

export function Shop() {
  const [cart, setCart] = useState({});

  const add = (id) =>
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));

  const remove = (id) =>
    setCart((c) => {
      const next = { ...c };
      next[id] -= 1;
      if (next[id] <= 0) delete next[id];
      return next;
    });

  const items = products.filter((p) => cart[p.id]);
  const count = items.reduce((sum, p) => sum + cart[p.id], 0);
  const total = items.reduce((sum, p) => sum + p.price * cart[p.id], 0);

  return (
    <div className="shop">
      <div className="shop-grid">
        {products.map((p, i) => (
          <article className="prod" key={p.id} style={{ '--i': i }}>
            <span className="prod-thumb">
              <Icon name={p.icon} size={26} />
            </span>
            <div className="prod-body">
              <h3>{p.name}</h3>
              <p>{p.spec}</p>
              <div className="prod-row">
                <b>
                  {fa(p.price)} <i>تومان</i>
                </b>
                <button className="add" onClick={() => add(p.id)}>
                  <Icon name="cart" size={15} />
                  افزودن
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <aside className="cart">
        <h3>
          سبد خرید
          <span>{fa(count)}</span>
        </h3>

        {items.length === 0 ? (
          <p className="cart-empty">هنوز محصولی اضافه نکرده‌اید.</p>
        ) : (
          <ul>
            {items.map((p) => (
              <li key={p.id}>
                <span>{p.name}</span>
                <div className="qty">
                  <button onClick={() => remove(p.id)} aria-label="کم کردن">
                    −
                  </button>
                  <b>{fa(cart[p.id])}</b>
                  <button onClick={() => add(p.id)} aria-label="افزودن">
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-total">
          <span>جمع کل</span>
          <b>{fa(total)} تومان</b>
        </div>

        <button className="btn-primary" disabled={count === 0}>
          ادامه سفارش
        </button>
        <p className="sheet-note">فروشگاه نمایشی است؛ سفارش جایی ثبت نمی‌شود.</p>
      </aside>
    </div>
  );
}

const TARIFFS = [
  { label: 'خانگی', value: 3000 },
  { label: 'تجاری', value: 6000 },
  { label: 'صنعتی', value: 9000 },
];

export function Calculator() {
  const [area, setArea] = useState(80);
  const [tariff, setTariff] = useState(6000);

  const panels = Math.max(1, Math.round(area / 2));
  const fill = ((area - 10) / 590) * 100;
  const kw = panels * 0.55;
  const yearlyKwh = kw * 4.8 * 365;
  const monthlyKwh = yearlyKwh / 12;
  const yearlySave = yearlyKwh * tariff;
  const capex = kw * 22_000_000;
  const payback = capex / Math.max(yearlySave, 1);
  const co2 = (yearlyKwh * 0.7) / 1000;

  return (
    <div className="calc">
      <div className="calc-controls">
        <label className="field">
          <span className="field-head">
            مساحت سقف یا زمین
            <b>{fa(area)} متر مربع</b>
          </span>
          <input
            type="range"
            min="10"
            max="600"
            step="5"
            value={area}
            onChange={(e) => setArea(Number(e.target.value))}
            style={{
              background: `linear-gradient(to left, var(--mint) 0%, var(--sky) ${fill}%, rgba(120,205,255,0.16) ${fill}%, rgba(120,205,255,0.16) 100%)`,
            }}
          />
          <span className="field-scale">
            <i>۱۰</i>
            <i>۶۰۰</i>
          </span>
        </label>

        <div className="field">
          <span className="field-head">تعرفه برق مصرفی</span>
          <div className="seg">
            {TARIFFS.map((t) => (
              <button
                key={t.value}
                className={tariff === t.value ? 'on' : ''}
                onClick={() => setTariff(t.value)}
              >
                {t.label}
                <small>{fa(t.value)} ت</small>
              </button>
            ))}
          </div>
        </div>

        <p className="calc-assume">
          هر پنل ۵۵۰ وات و ۲ متر مربع؛ تابش میانگین ۴.۸ ساعت در روز؛ هزینه نصب ۲۲ میلیون
          تومان برای هر کیلووات.
        </p>
      </div>

      <div className="calc-results">
        <div className="res res-main">
          <span>توان پیشنهادی</span>
          <b>
            {fa(kw, 1)} <i>کیلووات</i>
          </b>
          <small>{fa(panels)} پنل خورشیدی</small>
        </div>

        <div className="res">
          <Icon name="bolt" size={18} />
          <div>
            <span>تولید ماهانه</span>
            <b>{fa(monthlyKwh)} کیلووات‌ساعت</b>
          </div>
        </div>

        <div className="res">
          <Icon name="sun" size={18} />
          <div>
            <span>صرفه‌جویی سالانه</span>
            <b>{fa(yearlySave / 1_000_000, 1)} میلیون تومان</b>
          </div>
        </div>

        <div className="res">
          <Icon name="clock" size={18} />
          <div>
            <span>بازگشت سرمایه</span>
            <b>{fa(payback, 1)} سال</b>
          </div>
        </div>

        <p className="res-foot">
          کاهش انتشار سالانه: <b>{fa(co2, 1)} تن</b> دی‌اکسید کربن · تخمین تقریبی است.
        </p>
      </div>
    </div>
  );
}

export function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <div className="contact">
      <div className="contact-info">
        <a className="info-row" href="tel:+982191002233">
          <span className="card-ico">
            <Icon name="phone" size={18} />
          </span>
          <div>
            <span>تلفن</span>
            <b>۰۲۱-۹۱۰۰۲۲۳۳</b>
          </div>
        </a>
        <a className="info-row" href="mailto:info@iransolars.example">
          <span className="card-ico">
            <Icon name="mail" size={18} />
          </span>
          <div>
            <span>ایمیل</span>
            <b>info@iransolars.example</b>
          </div>
        </a>
        <div className="info-row">
          <span className="card-ico">
            <Icon name="pin" size={18} />
          </span>
          <div>
            <span>نشانی</span>
            <b>تهران، برج آفتاب، طبقه ۹</b>
          </div>
        </div>
        <div className="info-row">
          <span className="card-ico">
            <Icon name="clock" size={18} />
          </span>
          <div>
            <span>ساعت کاری</span>
            <b>شنبه تا پنجشنبه، ۸ تا ۱۷</b>
          </div>
        </div>
      </div>

      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <label className="field">
          <span>نام و نام خانوادگی</span>
          <input className="input" name="name" required placeholder="مثلاً سارا رضایی" />
        </label>
        <label className="field">
          <span>شماره تماس</span>
          <input
            className="input"
            name="phone"
            required
            inputMode="tel"
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
          />
        </label>
        <label className="field">
          <span>پیام</span>
          <textarea
            className="input"
            name="msg"
            rows="3"
            placeholder="درباره چه نیروگاهی می‌خواهید بدانید؟"
          />
        </label>
        <button className="btn-primary" type="submit">
          <Icon name="arrow" size={18} />
          درخواست مشاوره
        </button>
        {sent && (
          <p className="ok">
            <Icon name="check" size={16} />
            درخواست ثبت شد. این نسخه نمایشی است و پیام جایی ارسال نمی‌شود.
          </p>
        )}
      </form>
    </div>
  );
}

export function Consult() {
  const [sent, setSent] = useState(false);
  const [type, setType] = useState('خانگی');

  const points = [
    'تماس کارشناس در کمتر از ۲۴ ساعت',
    'برآورد توان، هزینه و بازگشت سرمایه',
    'بازدید رایگان از محل نصب',
    'بدون تعهد خرید',
  ];

  return (
    <div className="consult">
      <ul className="consult-points">
        {points.map((p) => (
          <li key={p}>
            <span className="tick">
              <Icon name="check" size={14} />
            </span>
            {p}
          </li>
        ))}
      </ul>

      <form
        className="consult-form"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <label className="field">
          <span>نام و نام خانوادگی</span>
          <input className="input" required placeholder="مثلاً سارا رضایی" />
        </label>
        <label className="field">
          <span>شماره تماس</span>
          <input className="input" required inputMode="tel" placeholder="۰۹۱۲۳۴۵۶۷۸۹" />
        </label>
        <label className="field">
          <span>شهر</span>
          <input className="input" placeholder="تهران" />
        </label>
        <div className="field">
          <span>نوع پروژه</span>
          <div className="seg">
            {['خانگی', 'تجاری', 'صنعتی'].map((t) => (
              <button
                key={t}
                type="button"
                className={type === t ? 'on' : ''}
                onClick={() => setType(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <label className="field">
          <span>توضیح کوتاه</span>
          <textarea className="input" rows="2" placeholder="مثلاً پشت‌بام ۱۲۰ متری دارم" />
        </label>

        <button className="btn-primary" type="submit">
          <Icon name="arrow" size={18} />
          ارسال درخواست
        </button>

        {sent && (
          <p className="ok">
            <Icon name="check" size={16} />
            درخواست ثبت شد. این نسخه نمایشی است و پیام جایی ارسال نمی‌شود.
          </p>
        )}
      </form>
    </div>
  );
}

export function Login() {
  const [sent, setSent] = useState(false);

  return (
    <div className="login">
      <div className="login-art" aria-hidden="true">
        <div className="login-panel" />
        <div className="login-sun" />
      </div>

      <form
        className="login-form"
        onSubmit={(e) => {
          e.preventDefault();
          setSent(true);
        }}
      >
        <label className="field">
          <span>موبایل یا ایمیل</span>
          <input className="input" required placeholder="۰۹۱۲۳۴۵۶۷۸۹" />
        </label>
        <label className="field">
          <span>رمز عبور</span>
          <input className="input" type="password" required placeholder="••••••••" />
        </label>

        <div className="login-row">
          <label className="check">
            <input type="checkbox" /> مرا به خاطر بسپار
          </label>
          <a href="#" onClick={(e) => e.preventDefault()}>
            رمز را فراموش کردم
          </a>
        </div>

        <button className="btn-primary" type="submit">
          <Icon name="login" size={18} />
          ورود به پنل
        </button>

        {sent && (
          <p className="ok">
            <Icon name="check" size={16} />
            ورود نمایشی است و به سرور وصل نمی‌شود.
          </p>
        )}
        <p className="sheet-note">حساب ندارید؟ با شماره ۰۲۱-۹۱۰۰۲۲۳۳ تماس بگیرید.</p>
      </form>
    </div>
  );
}

export default {
  services: Services,
  projects: Projects,
  gallery: Gallery,
  shop: Shop,
  calculator: Calculator,
  clients: Clients,
  contact: Contact,
  consult: Consult,
  login: Login,
};
