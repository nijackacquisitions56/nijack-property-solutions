import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const TermsOfService = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div style={{ fontFamily: "'Georgia', serif", background: '#f9f7f4', color: '#1a1a1a', minHeight: '100vh' }}>

      {/* NAV */}
      <nav style={{ background: '#fff', borderBottom: '4px solid #C9A84C', padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none' }}>
          <img src="/tekton-emblem.png" alt="Tekton Logo" style={{ height: 48, width: 'auto', objectFit: 'contain' }} onError={e => e.target.style.display = 'none'} />
          <div>
            <div style={{ color: '#8B0000', fontWeight: 900, fontSize: 20, textTransform: 'uppercase', lineHeight: 1 }}>TEKTON</div>
            <div style={{ color: '#555', fontSize: 9, letterSpacing: 2, textTransform: 'uppercase', fontWeight: 800 }}>PROPERTY SOLUTIONS LLC</div>
          </div>
        </Link>
        <Link to="/" style={{ background: '#8B0000', color: '#fff', padding: '10px 22px', borderRadius: 999, fontWeight: 900, fontSize: 13, textDecoration: 'none', border: '2px solid #C9A84C', textTransform: 'uppercase', letterSpacing: 1 }}>
          ← Back to Home
        </Link>
      </nav>

      {/* CONTENT */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ background: '#fff', borderRadius: 24, padding: '48px 40px', border: '2px solid #e8e0d0', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>

          <h1 style={{ color: '#0d0d0d', fontWeight: 900, textTransform: 'uppercase', fontSize: 'clamp(24px,4vw,38px)', marginBottom: 8, textAlign: 'center' }}>Terms of Service</h1>
          <p style={{ color: '#888', fontSize: 13, textAlign: 'center', marginBottom: 40, fontStyle: 'italic' }}>Tekton Property Solutions LLC &nbsp;|&nbsp; Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

          <div style={{ background: '#f8f6f2', border: '2px solid #C9A84C', borderRadius: 14, padding: '20px 24px', marginBottom: 36, fontSize: 14, lineHeight: 1.8, color: '#444', fontWeight: 600 }}>
            <p style={{ margin: '0 0 6px', fontWeight: 900, color: '#0d0d0d', textTransform: 'uppercase', fontSize: 13, letterSpacing: 1 }}>Overview</p>
            <p style={{ margin: 0 }}>These Terms of Service govern your use of the Tekton Property Solutions LLC website at tektonpropertysolutions.com. By accessing or using this website, you agree to these terms. If you do not agree with these terms, please do not use this website.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28, fontSize: 15, lineHeight: 1.9, color: '#444', fontWeight: 600 }}>

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>1. Who We Are</h2>
              <p style={{ margin: 0 }}>Tekton Property Solutions LLC is a real estate solutions company based in Ohio. We help property owners explore options for selling residential and other real estate directly, often in as-is condition. We are not licensed real estate agents. We operate in Ohio.</p>
              <p style={{ margin: '10px 0 0', wordBreak: 'break-word' }}>
                <strong>Business Address:</strong> 6545 Market Ave N, Ste 100, Canton, OH 44721<br />
                <strong>Email:</strong> <a href="mailto:nicole@tektonpropertysolutions.com" style={{ color: '#8B0000', textDecoration: 'underline' }}>Email Nicole</a>
              </p>
            </section>

            <div style={{ borderTop: '1px solid #e8e0d0' }} />

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>2. Use of This Website</h2>
              <p style={{ margin: 0 }}>You may use this website for lawful purposes only. By using this website, you agree that:</p>
              <ul style={{ margin: '10px 0 0', paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 6 }}>
                <li>You are at least 18 years old</li>
                <li>Any information you provide to us is accurate and complete</li>
                <li>You will not use this website to send spam, harmful code, or automated inquiries</li>
                <li>You will not attempt to interfere with the operation or security of this website</li>
              </ul>
            </section>

            <div style={{ borderTop: '1px solid #e8e0d0' }} />

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>3. Our Services</h2>
              <p style={{ margin: 0 }}>Through this website, you may submit an inquiry asking us to review your property. Submitting an inquiry does not obligate you to sell your property, and it does not obligate us to make an offer. Any offer we present is based on the information available to us at the time and is not binding on either party. A purchase only becomes binding when both parties sign a written purchase agreement. If a transaction moves forward, it is handled through an appropriate licensed local title company, closing professional, or real estate attorney.</p>
            </section>

            <div style={{ borderTop: '1px solid #e8e0d0' }} />

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>4. Ohio Wholesaler Disclosure</h2>
              <p style={{ margin: 0 }}>In compliance with <strong>Ohio Revised Code § 5301.95 (Ohio SB 155)</strong>, Tekton Property Solutions LLC discloses that we are real estate wholesalers — not licensed real estate agents or brokers — acting on our own behalf.</p>
              <p style={{ margin: '10px 0 0' }}>We may enter into purchase agreements at below-market value and assign those contracts to third-party buyers for a profit. A written Wholesaler Disclosure Statement will be provided to you and must be signed before any contract is binding.</p>
              <div style={{ background: '#f8f6f2', padding: '16px 20px', borderRadius: 10, borderLeft: '5px solid #C9A84C', marginTop: 12, fontSize: 14, fontStyle: 'italic' }}>
                You have the right to seek independent legal or professional advice before signing any agreement. There is no obligation to sell.
              </div>
            </section>

            <div style={{ borderTop: '1px solid #e8e0d0' }} />

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>5. Not Professional Advice</h2>
              <p style={{ margin: 0 }}>The content on this website is provided for general information only. It is not legal, tax, financial, or real estate advice. We are not lawyers, tax professionals, or licensed real estate agents. You should consult your own attorney, tax professional, or licensed agent about your specific situation before making decisions about your property.</p>
            </section>

            <div style={{ borderTop: '1px solid #e8e0d0' }} />

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>6. Communications &amp; Text Messages</h2>
              <p style={{ margin: 0 }}>When you provide your contact information, you agree that we may contact you about your inquiry by phone, email, or text message, as described in our <Link to="/privacy-policy" style={{ color: '#8B0000', textDecoration: 'underline' }}>Privacy Policy</Link>. Text messaging is governed by our <Link to="/sms-terms" style={{ color: '#8B0000', textDecoration: 'underline' }}>SMS Terms &amp; Conditions</Link>.</p>
              <p style={{ margin: '10px 0 0' }}>SMS consent is not required as a condition of any purchase, sale, or service.</p>
            </section>

            <div style={{ borderTop: '1px solid #e8e0d0' }} />

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>7. Intellectual Property</h2>
              <p style={{ margin: 0 }}>All content on this website, including text, logos, graphics, and images, belongs to Tekton Property Solutions LLC or is used with permission. You may not copy, reproduce, or use any content from this website for commercial purposes without our written permission.</p>
            </section>

            <div style={{ borderTop: '1px solid #e8e0d0' }} />

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>8. Third-Party Links &amp; Services</h2>
              <p style={{ margin: 0 }}>This website may link to or use third-party websites and services, such as form processing and scheduling tools. We are not responsible for the content, policies, or practices of third-party websites or services, and your use of them is subject to their own terms and policies.</p>
            </section>

            <div style={{ borderTop: '1px solid #e8e0d0' }} />

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>9. Disclaimer of Warranties</h2>
              <p style={{ margin: 0 }}>This website is provided "as is" and "as available," without warranties of any kind, express or implied. We do not guarantee that the website will be uninterrupted or error-free, or that any property review or offer will result in a purchase.</p>
            </section>

            <div style={{ borderTop: '1px solid #e8e0d0' }} />

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>10. Limitation of Liability</h2>
              <p style={{ margin: 0 }}>To the fullest extent permitted by Ohio law, Tekton Property Solutions LLC will not be liable for any indirect, incidental, or consequential damages arising from your use of this website or reliance on its content. Nothing in these terms limits any liability that cannot be limited under applicable law.</p>
            </section>

            <div style={{ borderTop: '1px solid #e8e0d0' }} />

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>11. Governing Law</h2>
              <p style={{ margin: 0 }}>These Terms of Service are governed by the laws of the State of Ohio, without regard to its conflict-of-law rules. Any dispute relating to this website or these terms will be resolved in the state or federal courts located in Ohio.</p>
            </section>

            <div style={{ borderTop: '1px solid #e8e0d0' }} />

            <section>
              <h2 style={{ color: '#8B0000', fontWeight: 900, textTransform: 'uppercase', fontSize: 16, letterSpacing: 1, marginBottom: 10 }}>12. Changes to These Terms</h2>
              <p style={{ margin: 0 }}>We may update these Terms of Service from time to time. Changes will be reflected on this page with an updated date. Continued use of our website constitutes acceptance of any updates.</p>
            </section>

          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 32, display: 'flex', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
          <Link to="/privacy-policy" style={{ color: '#8B0000', fontWeight: 900, textDecoration: 'underline', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>Privacy Policy</Link>
          <Link to="/sms-terms" style={{ color: '#8B0000', fontWeight: 900, textDecoration: 'underline', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>SMS Terms &amp; Conditions</Link>
          <Link to="/" style={{ color: '#8B0000', fontWeight: 900, textDecoration: 'underline', fontSize: 13, textTransform: 'uppercase', letterSpacing: 1 }}>Back to Home</Link>
        </div>
        <p style={{ color: '#aaa', fontSize: 12, textAlign: 'center', marginTop: 20, fontStyle: 'italic' }}>© {new Date().getFullYear()} Tekton Property Solutions LLC. All rights reserved.</p>
      </div>
    </div>
  );
};

export default TermsOfService;
