export default function Footer() {
  const shopLinks = ['New Arrivals', 'Best Sellers', 'Lighting', 'Furniture'];
  const supportLinks = ['Shipping', 'Returns', 'Care Guide', 'Sustainability'];
  const companyLinks = ['About Us', 'Journal', 'Careers', 'Privacy Policy'];

  return (
    <footer style={{ background: '#0e0e0b', borderTop: '1px solid #2a2a26', padding: '90px 80px 40px' }} className="footer-wrap">
      <div
        style={{ maxWidth: 1440, margin: '0 auto', display: 'grid', gap: 40, gridTemplateColumns: '2fr 1fr 1fr 1fr' }}
        className="footer-grid"
      >
        <div>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#abcfb8', marginBottom: 18 }}>LuminaDecor</div>
          <p style={{ fontSize: 15, lineHeight: 1.6, color: '#c1c8c2', maxWidth: 300, margin: '0 0 24px' }}>
            Crafting the next generation of premium interior experiences. Sustainable materials meet high-end precision.
          </p>
          <div style={{ display: 'flex', gap: 12 }}>
            {(['share', 'public'] as const).map((icon) => (
              <a key={icon} href="#" aria-label={icon} className="footer-icon">
                <span className="ms" style={{ fontSize: 20 }}>{icon}</span>
              </a>
            ))}
          </div>
        </div>

        {[{ title: 'Shop', links: shopLinks }, { title: 'Support', links: supportLinks }, { title: 'Company', links: companyLinks }].map((col) => (
          <div key={col.title}>
            <h4 style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: '#e5e2dc', margin: '0 0 20px' }}>
              {col.title}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {col.links.map((link) => (
                <a key={link} href="#" className="footer-link">{link}</a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{ maxWidth: 1440, margin: '56px auto 0', paddingTop: 28, borderTop: '1px solid #2a2a26', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}
        className="footer-bar"
      >
        <span style={{ fontSize: 12, letterSpacing: '.04em', color: '#8b928c' }}>© 2026 LuminaDecor. Elevated Living.</span>
        <div style={{ display: 'flex', gap: 28 }}>
          {['Terms', 'Privacy', 'Cookies'].map((l) => (
            <a key={l} href="#" className="footer-meta">{l}</a>
          ))}
        </div>
      </div>

      <style>{`
        .footer-link { font-size: 15px; color: #c1c8c2; text-decoration: none; transition: color .2s; }
        .footer-link:hover { color: #e5e2dc; }
        .footer-meta { font-size: 12px; color: #8b928c; text-decoration: none; transition: color .2s; }
        .footer-meta:hover { color: #e5e2dc; }
        .footer-icon { width: 40px; height: 40px; border-radius: 9999px; border: 1px solid #424843; display: flex; align-items: center; justify-content: center; color: #e5e2dc; text-decoration: none; transition: border-color .2s, color .2s; }
        .footer-icon:hover { border-color: #abcfb8; color: #abcfb8; }
        @media (max-width: 767px) {
          .footer-wrap { padding: 64px 20px 36px !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .footer-bar { flex-direction: column !important; align-items: flex-start !important; }
        }
        @media (min-width: 768px) and (max-width: 1023px) {
          .footer-wrap { padding: 90px 40px 40px !important; }
          .footer-grid { grid-template-columns: 1fr 1fr 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
