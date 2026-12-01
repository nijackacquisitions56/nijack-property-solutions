import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const App = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const [formOpen, setFormOpen] = useState(false);
  useEffect(() => {
    if (!formOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setFormOpen(false); };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prevOverflow; };
  }, [formOpen]);
  const [openFaq, setOpenFaq] = useState(null);
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle | submitting | error
  const [formData, setFormData] = useState({
    fullName: '', phone: '', email: '', propertyAddress: '',
    smsConsentTransactional: false,
  });

  const faqs = [
    { q: 'DO I NEED TO MAKE REPAIRS?', a: 'No. We review houses in as-is condition, so there is no need to clean, fix, or update the property before reaching out.' },
    { q: 'HOW IS MY PURCHASE OFFER DETERMINED?', a: 'We consider the property’s condition, relevant comparable sales, location, title circumstances, current investor demand, and the costs required to complete the transaction. We do not present a price simply to obtain a signature; the proposed number must have a realistic path to closing.' },
    { q: 'DO I NEED TO CLEAN OUT THE PROPERTY?', a: 'In many situations, no. We understand some properties are overwhelming, and we work to keep the process as simple as possible.' },
    { q: 'WHAT IF I STILL OWE MONEY ON THE PROPERTY?', a: 'That does not automatically stop the process. We can review the situation and discuss possible next steps based on the property and payoff amount.' },
    { q: 'HOW FAST CAN THE PROCESS MOVE?', a: 'Some situations can move quickly depending on title, property details, and seller timeline. The sooner we receive your information, the sooner we can review it.' },
    { q: 'ARE THERE COMMISSIONS?', a: 'No. Because Tekton is not acting as your real estate agent, there are no agent commissions or Tekton service fees. Any normal closing-related charges, lien payoffs, taxes, or prorations are handled through the appropriate local title company, closing professional, or real estate attorney and reviewed as part of the transaction.' },
    { q: 'WHEN IS PROOF OF FUNDS PROVIDED?', a: 'Proof of funds is provided within 72 hours after the purchase agreement becomes effective. It may be supplied by Tekton Property Solutions LLC, a purchasing partner, or an assignee involved in the transaction. If valid proof of funds is not provided within that period, the seller may terminate the agreement according to its terms.' },
    { q: 'IS THIS A LEGITIMATE PROCESS?', a: 'Tekton Property Solutions LLC reviews properties throughout Northeast Ohio and may work with purchasing partners depending on the property and circumstances. Tekton is not acting as your licensed real estate agent or broker. If we move forward with your property, the transaction is handled through an appropriate licensed local title company, closing professional, or real estate attorney for the property location.' },
  ];




  const isCompleteAddress = (addr) => {
    if (!addr || addr.trim().length < 10) return false;
    const hasStreetNumber = /\d/.test(addr);
    const hasZip = /\d{5}/.test(addr);
    const hasState = /\b[A-Za-z]{2}\b/.test(addr);
    const wordCount = addr.trim().split(/\s+/).length;
    return hasStreetNumber && wordCount >= 3 && (hasZip || hasState);
  };

  const isValidEmail = (email) => {
    const val = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(val)) return false;
    const validTLDs = ['com','net','org','edu','gov','mil','int','io','co','us','biz','info','mobi','name','pro','aero','coop','museum','travel','jobs','tel','cat','post','xxx','app','dev','ai','tech','online','site','website','store','shop','blog','news','media','agency','cloud','digital','email','finance','group','health','home','house','live','local','plus','real','realty','solutions','services','support','systems','team','today','top','work','world','zone','in','uk','ca','au','de','fr','es','it','nl','br','mx','jp','cn','ru','kr','se','no','dk','fi','pl','pt','nz','za','sg','hk','ae','sa','il','ng','gh','ke','tz','ug'];
    const tld = val.split('.').pop();
    return validTLDs.includes(tld);
  };









  return (
    <div style={{ fontFamily: "'Georgia', serif", background: '#f9f7f4', color: '#1a1a1a', minHeight: '100vh' }}>

      {/* 1. NAV */}
      <nav style={{ background: '#ffffff', borderBottom: '4px solid #C9A84C', position: 'sticky', top: 0, zIndex: 50 }}>
        <style>{`
          .nav-container { max-width: 1400px; margin: 0 auto; padding: 12px 4px; display: flex; justify-content: space-between; align-items: center; gap: 14px; }
          .brand-group { display: flex; align-items: center; gap: 4px; transform: translate(-30px, 8px); }
          .logo-img { height: 108px; width: auto; object-fit: contain; transform: scale(1.12); transform-origin: center; margin-right: -30px; flex-shrink: 0; }
          .logo-text-wrapper { display: flex; flex-direction: column; justify-content: center; }
          .line-tekton { color: #8B0000; font-weight: 900; font-size: 28px; text-transform: uppercase; line-height: 0.95; letter-spacing: 0.5px; }
          .line-solutions { color: #143A9B; font-size: 12px; letter-spacing: 2.5px; text-transform: uppercase; font-weight: 800; line-height: 1.1; margin: 4px 0 2px; }
          .line-relief { color: #A38430; font-size: 10px; letter-spacing: 3px; text-transform: uppercase; font-weight: 700; line-height: 1.0; font-style: italic; }
          .cta-btn { background: #8B0000; color: #fff; padding: 14px 28px; border-radius: 999px; font-weight: 900; font-size: 15px; text-decoration: none; border: 2px solid #C9A84C; letter-spacing: 1px; text-transform: uppercase; white-space: nowrap; }
          .cta-btn-short { display: none; }
          .cta-btn-full { display: inline; }

          /* Keep the primary CTA visible on shorter desktop/laptop screens. */
          @media (min-width: 769px) and (max-height: 800px) {
            .hero-section { padding: 42px 20px 185px !important; }
            .hero-location-row { margin-bottom: 12px !important; }
            .hero-title { font-size: clamp(34px, 4.6vw, 52px) !important; }
.hero-benefits { margin-bottom: 18px !important; }
            .hero-cta-row { margin-bottom: 22px !important; }
            .closing-box { margin-top: 22px !important; }
          }

          @media (max-width: 768px) {
            .hero-section { padding: 24px 14px 0px !important; }
            .hero-location-row { margin-bottom: 6px !important; }
            .hero-title { font-size: clamp(36px, 9vw, 38px) !important; line-height: 1.02 !important; margin-bottom: 0 !important; }
.hero-benefits { font-size: 14px !important; line-height: 1.45 !important; margin-bottom: 10px !important; }
            .hero-cta-row { margin-bottom: 6px !important; }
            .hero-cta-row > a { padding: 12px 22px !important; font-size: 13px !important; letter-spacing: 1.5px !important; }
            .closing-box { margin: 4px auto 0 !important; padding: 12px 14px !important; border-radius: 14px !important; }
            .closing-box > p:nth-child(1) { font-size: 11px !important; margin-bottom: 5px !important; }
            .closing-box > p:nth-child(2) { font-size: 13px !important; line-height: 1.45 !important; margin-bottom: 7px !important; }
            .closing-box > p:nth-child(3) { font-size: 15px !important; }
            .trust-signals { margin-top: 0 !important; padding: 4px 14px 36px !important; }
            .trust-signals > div > div { padding-top: 8px !important; padding-bottom: 10px !important; }
            .quick-benefits { margin-top: 18px !important; }
            .nav-container { padding: 6px 4px; gap: 4px; }
            .brand-group { gap: 3px; }
            .logo-img { height: 84px; transform: scale(1.08); margin-right: -28px; }
            .line-tekton { font-size: 22px; line-height: 0.95; }
            .line-solutions { font-size: 10px; letter-spacing: 0.3px; margin: 1px 0; line-height: 1.0; white-space: nowrap; }
            .line-relief { font-size: 9px; letter-spacing: 1px; line-height: 1.0; }
            .cta-btn { padding: 10px 16px; font-size: 12px; letter-spacing: 0.5px; }
            .cta-btn-full { display: none; }
            .cta-btn-short { display: inline; }
            .form-input { font-size: 13px !important; padding: 10px !important; }
            .pref-btn { padding: 8px 6px !important; font-size: 11px !important; }
            .contact-pref-title { font-size: 15px !important; }
            .contact-pref-sub { font-size: 13px !important; }
            .contact-pref-helper { font-size: 12px !important; }
            .pref-grid-2 { grid-template-columns: repeat(2, 1fr) !important; }
            .step-btn { font-size: 14px !important; padding: 12px !important; }
            .submit-btn { font-size: 14px !important; padding: 14px !important; }
            .form-section { padding: 20px 20px 40px !important; }
            .cta-section-btn { font-size: 14px !important; padding: 14px 24px !important; }
          }
        `}</style>
        <div className="nav-container">
          <div className="brand-group">
            <img src="/New TPS Business LOG 7_30_26.png" alt="Tekton Logo" className="logo-img" onError={e => { e.target.style.display = 'none'; }} />
            <div className="logo-text-wrapper">
              <div className="line-tekton">TEKTON</div>
              <div className="line-solutions">PROPERTY SOLUTIONS LLC</div>
              <div className="line-relief">RELIEF THAT DELIVERS.</div>
            </div>
          </div>
          <a href="#property-form" onClick={(e) => { e.preventDefault(); setFormOpen(true); }} className="cta-btn"><span className="cta-btn-full">Get My Property Review</span><span className="cta-btn-short">Start Here</span></a>
        </div>
      </nav>

      {/* 2. HERO */}
      <section className="hero-section" style={{ position: 'relative', color: '#fff', padding: '88px 20px 90px', borderBottom: '8px solid #C9A84C', textAlign: 'center', backgroundImage: 'url(https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1600&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.88) 0%, rgba(80,10,10,0.78) 100%)' }} />
        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div className="hero-location-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 20 }}>
            <div style={{ height: 1, width: 60, background: '#C9A84C', opacity: 0.7 }} />
          <p
  style={{
    color: '#C9A84C',
    fontWeight: 700,
    letterSpacing: 4,
    fontSize: 13,
    textTransform: 'uppercase',
    margin: 0,
    fontStyle: 'italic'
  }}
>
  Northeast Ohio
</p>
            <div style={{ height: 1, width: 60, background: '#C9A84C', opacity: 0.7 }} />
          </div>
          <h1 className="hero-title" style={{ fontSize: 'clamp(30px, 5vw, 56px)', fontWeight: 900, textTransform: 'uppercase', lineHeight: 1.05, marginBottom: 8, letterSpacing: -1 }}>
            SELL YOUR PROPERTY <span style={{ color: '#C9A84C' }}>AS-IS</span><br />ON <span style={{ color: '#C9A84C' }}>YOUR</span> TIMELINE
          </h1>
         <p className="hero-benefits" style={{ fontSize: 19, fontWeight: 600, maxWidth: 680, margin: '0 auto 28px', lineHeight: 1.6, textTransform: 'uppercase', letterSpacing: 1 }}>No Repairs • No Agent Commissions • No Obligation</p>
          <div className="hero-cta-row" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16, marginBottom: 4 }}>
            
            <a href="#property-form" onClick={(e) => { e.preventDefault(); setFormOpen(true); }} style={{ background: '#C9A84C', color: '#0d0d0d', padding: '14px 32px', borderRadius: 999, fontWeight: 900, fontSize: 15, textDecoration: 'none', textTransform: 'uppercase', letterSpacing: 2 }}>Get My Property Review</a>
          </div>
          </div>
      </section>

      {/* 3. TRUST SIGNALS */}
      <section
  className="trust-signals"
  style={{
    background: '#8B0000',
    padding: '28px 20px 52px',
    marginTop: '0',
    position: 'relative',
    zIndex: 3
  }}
>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
          {[{ icon: '🏛', label: 'Licensed Local Title & Closing Professionals' },{ icon: '✦', label: 'No Agent Commissions or Tekton Service Fees' },{ icon: '📅', label: 'Flexible Closing Timeline' },{ icon: '🏠', label: 'As-Is — No Repairs' }].map((t, i) => (
            <div key={i} style={{ padding: '15px 24px', textAlign: 'center', flex: '1 1 200px', minWidth: '160px' }}>
              <div style={{ color: '#C9A84C', fontSize: 24, marginBottom: 8 }}>{t.icon}</div>
              <div style={{ color: '#fff', fontSize: 12, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', lineHeight: 1.4 }}>{t.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. QUICK BENEFITS */}
      <section className="quick-benefits" style={{ maxWidth: 1000, margin: '24px auto 0', padding: '0 20px 20px', position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
{[
  {
    title: 'No Repairs Needed',
    desc: 'Sell your property as-is without cleaning, fixing, or updating it first.'
  },
  {
    title: 'No Agent Commissions',
    desc: 'No agent commissions or Tekton service fees. Just a direct review of your property.'
  },
  {
    title: 'Flexible Closing',
    desc: 'We work with different timelines and aim to find a solution that fits your situation.'
  }
].map((b) => (
            <div key={b.title} style={{ background: '#fff', borderRadius: 16, boxShadow: '0 4px 24px rgba(10,22,40,0.12)', padding: '24px 20px', borderTop: '4px solid #8B0000' }}>
              <p style={{ color: '#0d0d0d', fontWeight: 900, fontSize: 16, textTransform: 'uppercase', marginBottom: 8, letterSpacing: 1 }}>{b.title}</p>
              <p style={{ color: '#555', fontSize: 15, lineHeight: 1.6, margin: 0 }}>{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. HONEST OFFERS / VALUES */}
      <section style={{ padding: '64px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 1050, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', maxWidth: 820, margin: '0 auto 42px' }}>
            <p style={{ color: '#8B0000', fontWeight: 900, letterSpacing: 3, fontSize: 12, textTransform: 'uppercase', margin: '0 0 12px', fontStyle: 'italic' }}>
              A More Thoughtful Approach
            </p>
            <h2 style={{ color: '#0d0d0d', fontWeight: 900, textTransform: 'uppercase', fontSize: 'clamp(27px,5vw,46px)', lineHeight: 1.1, margin: '0 0 20px', letterSpacing: -0.5 }}>
              Honest Offers. Realistic Paths to Closing.
            </h2>
            <p style={{ color: '#444', fontSize: 17, lineHeight: 1.8, margin: '0 auto 24px', fontWeight: 600 }}>
              At Tekton Property Solutions LLC, we believe homeowners deserve honest answers—not unrealistic promises. Every property is carefully reviewed before an offer is presented because our goal is not simply to sign a contract. Our goal is to help create a transaction with a realistic path to closing.
            </p>
            <div style={{ background: '#f8f6f2', borderLeft: '6px solid #C9A84C', borderRadius: 14, padding: '22px 26px', maxWidth: 720, margin: '0 auto' }}>
              <p style={{ color: '#0d0d0d', fontWeight: 900, fontSize: 'clamp(17px,3vw,23px)', lineHeight: 1.5, margin: 0, fontStyle: 'italic' }}>
                “We would rather lose a deal than make a promise we cannot keep.”
              </p>
            </div>
          </div>

          <div style={{ background: '#0d0d0d', borderRadius: 28, padding: '38px 28px', border: '2px solid #C9A84C' }}>
            <h3 style={{ color: '#C9A84C', textAlign: 'center', fontWeight: 900, textTransform: 'uppercase', fontSize: 'clamp(21px,4vw,32px)', letterSpacing: 1.5, margin: '0 0 28px' }}>
              Why Homeowners Choose Tekton
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 14 }}>
              {[
                'Honest property evaluations',
                'No-pressure conversations',
                'Clear communication',
                'As-is property purchases',
                'Flexible closing timelines',
                'Closings handled through qualified local closing professionals',
                'Transparent wholesaler disclosures',
                'Respect for your decision',
                'If we are not the right solution, we will tell you'
              ].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, background: '#1a1a1a', border: '1px solid rgba(201,168,76,0.35)', borderRadius: 12, padding: '16px' }}>
                  <span style={{ color: '#C9A84C', fontWeight: 900, fontSize: 18, lineHeight: 1 }}>✓</span>
                  <span style={{ color: '#fff', fontSize: 14, lineHeight: 1.5, fontWeight: 700 }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="closing-box" style={{ background: '#0d0d0d', border: '2px solid #C9A84C', borderRadius: 20, padding: '26px 24px', maxWidth: 760, margin: '28px auto 0', textAlign: 'center' }}>
            <p style={{ fontSize: 12, fontWeight: 900, color: '#C9A84C', textTransform: 'uppercase', letterSpacing: 2, margin: '0 0 8px' }}>Secure Closing Process</p>
            <p style={{ color: '#fff', fontSize: 15, fontWeight: 600, margin: '0 0 10px', lineHeight: 1.65 }}>We work with licensed local title companies, closing professionals, and real estate attorneys. If we move forward with your property, your transaction will be handled through the appropriate closing professional for your property's location.</p>
            <p style={{ fontSize: 18, fontWeight: 900, color: '#C9A84C', margin: 0, letterSpacing: 0.5 }}>Your sale proceeds are handled through the appropriate local title company, closing professional, or real estate attorney—not directly by Tekton.</p>
          </div>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <a
              href="#property-form" onClick={(e) => { e.preventDefault(); setFormOpen(true); }}
              style={{
                display: 'inline-block',
                background: '#8B0000',
                color: '#fff',
                border: '2px solid #C9A84C',
                borderRadius: 999,
                padding: '15px 30px',
                fontWeight: 900,
                fontSize: 14,
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: 1.5
              }}
            >
              Get My Property Review
            </a>
          </div>
        </div>
      </section>

      {/* 6. PROPERTY REVIEW FORM - pop-up only: not on the page until a Start Here / Get My Property Review button is clicked */}
      {formOpen && (
      <div onClick={(e) => { if (e.target === e.currentTarget) setFormOpen(false); }} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', zIndex: 100, overflowY: 'auto', padding: '24px 16px', boxSizing: 'border-box' }}>
        <div id="property-form" style={{ maxWidth: 860, margin: '0 auto', position: 'relative' }}>
          <div style={{ background: '#fff', borderRadius: 32, boxShadow: '0 8px 48px rgba(10,22,40,0.14)', border: '1px solid #e8e0d0', overflow: 'hidden', position: 'relative' }}>
            <button type="button" aria-label="Close form" onClick={() => setFormOpen(false)} style={{ position: 'absolute', top: 12, right: 14, zIndex: 2, background: 'transparent', border: 'none', fontSize: 30, lineHeight: 1, fontWeight: 900, color: '#0d0d0d', cursor: 'pointer', padding: 4 }}>×</button>
            <div style={{ background: '#C9A84C', padding: '32px 24px', textAlign: 'center' }}>
              <h2 style={{ color: '#0d0d0d', fontWeight: 900, textTransform: 'uppercase', fontSize: 'clamp(18px,4vw,26px)', letterSpacing: 2, margin: '0 0 8px' }}>Start Your Property Review</h2>
              <p style={{ color: '#0d0d0d', fontWeight: 700, fontSize: 14, margin: 0 }}>
                {submitStatus === 'success' ? "We'll begin reviewing your information shortly." : 'Most sellers finish in about 5-7 minutes.'}
              </p>
            </div>


            <form action="https://formspree.io/f/xeaqzler" method="POST">
<input type="hidden" name="_subject" value="New Property Inquiry — Tekton Property Solutions" />
{/* CONTACT INFORMATION */}
<input type="hidden" name="Full Name" value={formData.fullName} />
<input type="hidden" name="Phone Number" value={formData.phone || 'Not provided'} />
<input type="hidden" name="Email Address" value={formData.email} />
<input type="hidden" name="Property Address" value={formData.propertyAddress} />


<input type="hidden" name="SMS Consent" value={formData.smsConsentTransactional ? 'Yes — consented to transactional SMS' : 'No'} />

              {submitStatus === 'success' ? (
                <div style={{ padding: '30px 28px 44px', textAlign: 'center' }}>
                  <div style={{ width: 76, height: 76, borderRadius: '50%', background: '#C9A84C', color: '#0d0d0d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 900, margin: '0 auto 22px' }}>✓</div>
                  <h3 style={{ color: '#0d0d0d', fontSize: 'clamp(26px,5vw,38px)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: 1, margin: '0 0 14px' }}>Thank You!</h3>
                  <p style={{ color: '#444', fontSize: 17, lineHeight: 1.7, fontWeight: 700, maxWidth: 620, margin: '0 auto 12px' }}>
                    We've received your property review request.
                  </p>
                  <p style={{ color: '#666', fontSize: 15, lineHeight: 1.7, maxWidth: 620, margin: '0 auto 24px' }}>
                    We'll carefully review the information you submitted and prepare a preliminary property review. You'll receive a confirmation email shortly, and we'll follow up using your preferred contact method if we need any additional information.
                  </p>
                  <div style={{ background: '#f8f6f2', border: '1px solid #e0d8c8', borderRadius: 14, padding: '16px 18px', maxWidth: 560, margin: '0 auto' }}>
                    <p style={{ color: '#555', fontSize: 13, lineHeight: 1.6, fontWeight: 700, margin: 0 }}>
                      Have photos or additional information you'd like us to consider? Simply reply to your confirmation email and we'll include it as part of your property review.
                    </p>
                  </div>
                  <p style={{ color: '#777', fontSize: 13, lineHeight: 1.7, maxWidth: 620, margin: '20px auto 0', fontWeight: 600 }}>
                    There is no obligation to accept an offer. Our goal is simply to provide an honest property review and help you understand your options.
                  </p>
                </div>
              ) : (
                <div style={{ padding: '40px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                    <p style={{ color: '#555', fontSize: 14, textAlign: 'center', margin: '0 0 8px', fontWeight: 600 }}>No obligation. No pressure. Just explore your options.</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                      <input type="text" required placeholder="FULL NAME" className="form-input" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} style={{ background: '#f5f5f3', border: 'none', borderBottom: '2px solid #8B0000', padding: '14px', fontSize: 15, fontWeight: 700 }} />
                      <input type="tel" placeholder="PHONE NUMBER (OPTIONAL)" className="form-input" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} style={{ background: '#f5f5f3', border: 'none', borderBottom: '2px solid #8B0000', padding: '14px', fontSize: 15, fontWeight: 700 }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
                      <input type="email" required placeholder="EMAIL ADDRESS" className="form-input" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} style={{ background: '#f5f5f3', border: 'none', borderBottom: '2px solid #8B0000', padding: '14px', fontSize: 15, fontWeight: 700 }} />
                      <input type="text" required placeholder="FULL ADDRESS" className="form-input" value={formData.propertyAddress} onChange={(e) => setFormData({ ...formData, propertyAddress: e.target.value })} style={{ background: '#f5f5f3', border: 'none', borderBottom: '2px solid #8B0000', padding: '14px', fontSize: 15, fontWeight: 700 }} />
                    </div>
                    {/* SMS CONSENT */}
                    <div style={{ background: '#f8f6f2', border: '1px solid #e0d8c8', borderRadius: 12, padding: '16px 20px', marginTop: 4 }}>
                      <p style={{ fontSize: 12, fontWeight: 900, color: '#0d0d0d', textTransform: 'uppercase', letterSpacing: 1, margin: '0 0 12px' }}>Text Message Consent</p>

                      <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'pointer', marginBottom: 12 }}>
                        <input
                          type="checkbox"
                          checked={formData.smsConsentTransactional}
                          onChange={(e) => setFormData({ ...formData, smsConsentTransactional: e.target.checked })}
                          style={{ marginTop: 3, width: 18, height: 18, accentColor: '#8B0000', flexShrink: 0 }}
                        />
                        <span style={{ fontSize: 13, color: '#555', lineHeight: 1.6, fontWeight: 600 }}>
                          I agree to receive text messages from Tekton Property Solutions LLC regarding my property inquiry, offer, appointment scheduling, and transaction updates. Message frequency varies. Message &amp; data rates may apply. Reply <strong>STOP</strong> to opt out or <strong>HELP</strong> for assistance. Consent is not a condition of any purchase or sale.
                        </span>
                      </label>

                      <p style={{ fontSize: 11, color: '#666', margin: '8px 0 4px', fontStyle: 'italic', fontWeight: 600 }}>
                        Text message consent is optional. If you do not consent to text messages, we may contact you by email or phone.
                      </p>

                      <p style={{ fontSize: 11, color: '#888', margin: '4px 0 0', textAlign: 'center' }}>
                        <Link to="/privacy-policy" style={{ color: '#8B0000', textDecoration: 'underline', fontWeight: 700 }}>Privacy Policy</Link>
                        {' | '}
                        <Link to="/sms-terms" style={{ color: '#8B0000', textDecoration: 'underline', fontWeight: 700 }}>SMS Terms &amp; Conditions</Link>
                      </p>
                    </div>

                    {/* Inline validation error */}
                    {errors.step1 && (
                      <div style={{ background: '#fff0f0', border: '2px solid #8B0000', borderRadius: 10, padding: '12px 16px', textAlign: 'center' }}>
                        <p style={{ color: '#8B0000', fontWeight: 900, fontSize: 14, margin: 0 }}>{errors.step1}</p>
                      </div>
                    )}

                    <button type="button" onClick={async () => {
                      if (!formData.fullName || !formData.email || !formData.propertyAddress) {
                        setErrors({ step1: 'Please fill out your name, email, and property address before submitting.' });
                        return;
                      }
                      if (!isCompleteAddress(formData.propertyAddress)) {
                        setErrors({ step1: 'Please enter a complete property address including street number, city, state, and zip code. Example: 1234 Main St, Columbus, OH 43215' });
                        return;
                      }
                      if (!isValidEmail(formData.email)) {
                        setErrors({ step1: 'Please enter a valid email address. Example: name@email.com' });
                        return;
                      }
                      setErrors({});
                      setSubmitStatus('submitting');
                      const form = document.querySelector('form');
                      const data = new FormData(form);
                      try {
                        const response = await fetch(form.action, {
                          method: 'POST',
                          body: data,
                          headers: { 'Accept': 'application/json' }
                        });
                        if (response.ok) {
                          setSubmitStatus('success');
                          setErrors({});
                          setTimeout(() => {
                            document.getElementById('property-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }, 50);
                        } else {
                          setSubmitStatus('error');
                          setErrors({ step1: 'There was a problem submitting your request. Please try again.' });
                        }
                      } catch (err) {
                        setSubmitStatus('error');
                        setErrors({ step1: 'There was a problem submitting your request. Please try again.' });
                      }
                    }} disabled={submitStatus === 'submitting'} className='submit-btn' style={{ width: '100%', background: submitStatus === 'submitting' ? '#aaa' : '#8B0000', color: '#fff', padding: '18px', borderRadius: 999, fontWeight: 900, fontSize: 18, border: 'none', cursor: submitStatus === 'submitting' ? 'not-allowed' : 'pointer', textTransform: 'uppercase', letterSpacing: 1 }}>
                      {submitStatus === 'submitting' ? 'Submitting...' : 'Submit My Property →'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
      )}

      {/* HOW IT WORKS */}
      <section style={{ padding: '60px 20px', background: '#0d0d0d', textAlign: 'center' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <p style={{ color: '#C9A84C', fontWeight: 700, letterSpacing: 4, fontSize: 12, textTransform: 'uppercase', marginBottom: 12, fontStyle: 'italic' }}>Our Simple Process</p>
          <h2 style={{ color: '#fff', fontWeight: 900, textTransform: 'uppercase', fontSize: 'clamp(28px,5vw,52px)', marginBottom: 48, letterSpacing: -1 }}>How It Works</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px,1fr))', gap: 24 }}>
            {[{n:'1',t:'SHARE INFO',d:'Tell us about the property and your situation through the form above.'},{n:'2',t:'REVIEW OPTIONS',d:'We review the details, property condition, and your timeline to see if a solution makes sense.'},{n:'3',t:'CLOSE SAFELY',d:'If the property fits our buying criteria and the numbers work, we discuss the next steps with you and coordinate the appropriate closing process.'}].map(s => (
              <div key={s.n} style={{ background: '#1a1a1a', borderRadius: 24, padding: '36px 24px', border: '1px solid rgba(201,168,76,0.3)', borderBottom: '6px solid #C9A84C' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#C9A84C', color: '#0d0d0d', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 28, margin: '0 auto 20px' }}>{s.n}</div>
                <h3 style={{ color: '#fff', fontWeight: 900, textTransform: 'uppercase', fontSize: 18, letterSpacing: 2, marginBottom: 12 }}>{s.t}</h3>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, lineHeight: 1.7, margin: 0 }}>{s.d}</p>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 34 }}>
            <a
              href="#property-form" onClick={(e) => { e.preventDefault(); setFormOpen(true); }}
              style={{
                display: 'inline-block',
                background: '#C9A84C',
                color: '#0d0d0d',
                border: '2px solid #fff',
                borderRadius: 999,
                padding: '15px 30px',
                fontWeight: 900,
                fontSize: 14,
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: 1.5
              }}
            >
              Get My Property Review
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: '60px 20px', background: '#f9f7f4' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{ color: '#0d0d0d', fontWeight: 900, textTransform: 'uppercase', fontSize: 'clamp(24px,4vw,40px)', textAlign: 'center', marginBottom: 40, borderBottom: '4px solid #C9A84C', paddingBottom: 16 }}>Frequently Asked Questions</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {faqs.map((faq, i) => (
              <div key={i} style={{ background: '#fff', borderRadius: 16, border: '1px solid #e8e0d0', overflow: 'hidden' }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ width: '100%', background: 'none', border: 'none', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', textAlign: 'left' }}>
                  <span style={{ color: '#0d0d0d', fontWeight: 900, fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>{faq.q}</span>
                  <span style={{ color: '#8B0000', fontSize: 22, fontWeight: 900, marginLeft: 12, flexShrink: 0 }}>{openFaq === i ? '−' : '+'}</span>
                </button>
                {openFaq === i && <div style={{ padding: '0 24px 20px', color: '#555', fontSize: 15, lineHeight: 1.7, fontWeight: 600 }}>{faq.a}</div>}
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <a
              href="#property-form" onClick={(e) => { e.preventDefault(); setFormOpen(true); }}
              style={{
                display: 'inline-block',
                background: '#8B0000',
                color: '#fff',
                border: '2px solid #C9A84C',
                borderRadius: 999,
                padding: '15px 30px',
                fontWeight: 900,
                fontSize: 14,
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: 1.5
              }}
            >
              Get My Property Review
            </a>
          </div>
        </div>
      </section>

      {/* PRIVACY POLICY */}
      <section id="privacy-policy" style={{ padding: '60px 20px', background: '#fff' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ background: '#f8f6f2', borderRadius: 32, padding: '48px 40px', border: '2px solid #e8e0d0' }}>
            <h2 style={{ color: '#0d0d0d', fontWeight: 900, textTransform: 'uppercase', textAlign: 'center', fontSize: 'clamp(22px,4vw,36px)', marginBottom: 32 }}>Your Trust Is Our Priority</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, fontSize: 15, lineHeight: 1.8, color: '#444', fontWeight: 600 }}>
              <p style={{ margin: 0 }}>Tekton Property Solutions LLC values your privacy. Tekton reviews properties throughout Northeast Ohio and may work with purchasing partners depending on the property and circumstances. Tekton is not acting as your licensed real estate agent or broker.</p>
              <p style={{ margin: 0 }}>We may enter into purchase agreements at below-market value and assign them to third-party buyers for a profit.</p>
              <div style={{ background: '#fff', padding: '20px 24px', borderRadius: 12, borderLeft: '6px solid #C9A84C', fontSize: 14, fontStyle: 'italic' }}>Any required disclosures or transaction documents will be provided as applicable based on the property location and transaction. You have the right to seek legal or professional advice before signing any agreement.</div>
              <p style={{ margin: 0 }}>Your information is collected solely to review your property and discuss possible options. We do not sell your personal information to third parties.</p>
              <div style={{ background: '#fff', border: '1px solid #e0d8c8', borderRadius: 12, padding: '20px 24px', marginTop: 8 }}>
                <p style={{ margin: '0 0 10px', fontWeight: 900, color: '#0d0d0d', textTransform: 'uppercase', fontSize: 13, letterSpacing: 1 }}>SMS &amp; Text Message Policy</p>
                <p style={{ margin: '0 0 10px' }}>By providing your phone number and checking the SMS consent box on our contact form, you agree to receive text messages from Tekton Property Solutions LLC regarding your property inquiry.</p>
                <p style={{ margin: '0 0 10px' }}><strong>Message frequency may vary.</strong> Message and data rates may apply.</p>
                <p style={{ margin: '0 0 10px' }}>Text <strong>STOP</strong> to unsubscribe at any time. Text <strong>HELP</strong> for help.</p>
                <p style={{ margin: 0 }}>SMS consent is never required as a condition of any purchase, sale, or service. Mobile phone numbers and SMS consent information will not be sold, rented, shared, or transferred to third parties or affiliates for marketing or promotional purposes.</p>
              </div>
              <p style={{ margin: 0, overflowWrap: 'break-word', wordBreak: 'break-word' }}>
                <strong>Business Address:</strong> 6545 Market Ave N, Ste 100, Canton, OH 44721<br />
                <strong>Contact:</strong> <a href="mailto:nicole@tektonpropertysolutions.com" style={{ color: '#8B0000', fontWeight: 700, textDecoration: 'underline' }}>nicole@tektonpropertysolutions.com</a>
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <a
              href="#property-form" onClick={(e) => { e.preventDefault(); setFormOpen(true); }}
              style={{
                display: 'inline-block',
                background: '#8B0000',
                color: '#fff',
                border: '2px solid #C9A84C',
                borderRadius: 999,
                padding: '15px 30px',
                fontWeight: 900,
                fontSize: 14,
                textDecoration: 'none',
                textTransform: 'uppercase',
                letterSpacing: 1.5
              }}
            >
              Get My Property Review
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#0d0d0d', color: '#fff', padding: '80px 20px', textAlign: 'center', borderTop: '8px solid #C9A84C' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <p style={{ color: '#C9A84C', fontWeight: 700, letterSpacing: 4, textTransform: 'uppercase', fontSize: 13, marginBottom: 16 }}>READY TO MOVE FORWARD?</p>
          <h2 style={{ fontWeight: 900, textTransform: 'uppercase', fontSize: 'clamp(28px,6vw,64px)', lineHeight: 1.1, marginBottom: 24, letterSpacing: -1 }}>Start With Your<br />Property Details</h2>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.85)', marginBottom: 32, fontWeight: 600 }}>No obligation. No pressure. Just see what your options look like.</p>
          <a href="#property-form" onClick={(e) => { e.preventDefault(); setFormOpen(true); }} className="cta-section-btn" style={{ background: '#C9A84C', color: '#0d0d0d', padding: '20px 48px', borderRadius: 999, fontWeight: 900, textTransform: 'uppercase', letterSpacing: 3, fontSize: 18, textDecoration: 'none', display: 'inline-block' }}>Get My Property Review</a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: '#fff', padding: '48px 20px', borderTop: '6px solid #0d0d0d', textAlign: 'center' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <img src="/New TPS Business LOG 7_30_26.png" alt="Tekton Emblem" style={{ height: 60, width: 'auto', objectFit: 'contain', marginBottom: 16 }} onError={e => e.target.style.display = 'none'} />
          <p
  style={{
    color: '#666',
    fontWeight: 700,
    fontSize: 14,
    textTransform: 'uppercase',
    letterSpacing: 3,
    marginBottom: 6
  }}
>
  Northeast Ohio
</p>
          <p style={{ color: '#888', fontSize: 13, marginBottom: 6 }}>6545 Market Ave N, Ste 100, Canton, OH 44721</p>
          <p style={{ color: '#888', fontSize: 13, marginBottom: 20, overflowWrap: 'break-word', wordBreak: 'break-word' }}><a href="mailto:nicole@tektonpropertysolutions.com" style={{ color: '#8B0000', textDecoration: 'underline', fontWeight: 700, display: 'inline' }}>nicole@tektonpropertysolutions.com</a></p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 20, flexWrap: 'wrap', marginBottom: 20 }}>
            <Link to="/privacy-policy" style={{ color: '#8B0000', fontWeight: 900, textDecoration: 'underline', textTransform: 'uppercase', letterSpacing: 2, fontSize: 13 }}>Privacy Policy</Link>
            <span style={{ color: '#ccc', fontSize: 13 }}>|</span>
            <Link to="/sms-terms" style={{ color: '#8B0000', fontWeight: 900, textDecoration: 'underline', textTransform: 'uppercase', letterSpacing: 2, fontSize: 13 }}>SMS Terms &amp; Conditions</Link>
            <span style={{ color: '#ccc', fontSize: 13 }}>|</span>
            <Link to="/privacy-policy" style={{ color: '#8B0000', fontWeight: 900, textDecoration: 'underline', textTransform: 'uppercase', letterSpacing: 2, fontSize: 13 }}>Disclosure</Link>
          </div>
          <p style={{ color: '#aaa', fontSize: 12, marginTop: 20, fontStyle: 'italic' }}>© {new Date().getFullYear()} Tekton Property Solutions LLC. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
};
export default App;
