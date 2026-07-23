import Marquee from './Marquee';

const shopLinks = ['New Arrivals', 'Best Sellers', 'Lighting', 'Furniture'];
const supportLinks = ['Shipping', 'Returns', 'Care Guide', 'Sustainability'];
const companyLinks = ['About Us', 'Journal', 'Careers', 'Privacy Policy'];

export default function HomeFooter() {
  return (
    <footer className="bg-ink">
      <div className="font-home-display border-y border-hairline py-8 text-4xl font-black uppercase tracking-tight text-paper/90 md:text-6xl">
        <Marquee text="LuminaDecor" separator="✦" />
      </div>

      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <p className="font-home-body max-w-xs text-sm leading-relaxed text-muted">
              Crafting the next generation of premium interior experiences. Sustainable materials meet high-end precision.
            </p>
            <div className="mt-6 flex gap-3">
              {(['share', 'public'] as const).map((icon) => (
                <a
                  key={icon}
                  href="#"
                  aria-label={icon}
                  className="flex h-10 w-10 items-center justify-center border border-hairline text-paper no-underline transition-colors hover:border-paper"
                >
                  <span className="ms text-lg">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {[{ title: 'Shop', links: shopLinks }, { title: 'Support', links: supportLinks }, { title: 'Company', links: companyLinks }].map((col) => (
            <div key={col.title}>
              <h4 className="font-home-body text-[11px] font-semibold uppercase tracking-[0.2em] text-paper">{col.title}</h4>
              <div className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <a key={link} href="#" className="font-home-body text-sm text-muted no-underline transition-colors hover:text-paper">
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center">
          <span className="font-home-body text-[11px] uppercase tracking-[0.15em] text-muted">© 2026 LuminaDecor. Elevated Living.</span>
          <div className="flex gap-8">
            {['Terms', 'Privacy', 'Cookies'].map((l) => (
              <a key={l} href="#" className="font-home-body text-[11px] uppercase tracking-[0.15em] text-muted no-underline transition-colors hover:text-paper">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
