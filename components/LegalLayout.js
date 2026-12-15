import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const PHONE_DISPLAY = '+44 7501 809817';
const PHONE_HREF = 'tel:+447501809817';
const EMAIL = 'info@manchestercertify.co.uk';

/*
  Shared layout for legal pages (Terms, Privacy, Cookies).
  sections = [{ id, title, blocks: [ 'paragraph' | { list: [...] } ] }]
*/
export default function LegalLayout({ eyebrow, title, intro, updated, sections }) {
  return (
    <>
      <Navbar />
      <main>
        {/* Header */}
        <section className="relative bg-navy pt-36 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/60 to-navy" />
          <div className="relative z-10 max-w-content mx-auto px-6 text-center">
            <p className="text-gold text-sm font-bold tracking-[0.3em] mb-4">{eyebrow}</p>
            <h1 className="font-sans text-4xl sm:text-5xl font-extrabold text-white mb-5 leading-tight">{title}</h1>
            <p className="text-white/75 text-lg max-w-2xl mx-auto leading-relaxed mb-5">{intro}</p>
            <p className="text-white/45 text-xs font-semibold tracking-wide">LAST UPDATED: {updated.toUpperCase()}</p>
          </div>
        </section>

        {/* Body */}
        <section className="bg-white py-20">
          <div className="max-w-content mx-auto px-6 grid lg:grid-cols-[0.32fr_1fr] gap-14 items-start">
            {/* Table of contents */}
            <aside className="lg:sticky lg:top-28 border border-navy/10 rounded-xl p-6">
              <p className="text-gold-dark text-xs font-bold tracking-[0.25em] mb-4">ON THIS PAGE</p>
              <nav aria-label="Page sections">
                <ol className="space-y-2.5">
                  {sections.map((s, i) => (
                    <li key={s.id}>
                      <a href={`#${s.id}`} className="flex gap-2 text-navy/70 text-sm hover:text-gold-dark transition-colors duration-200">
                        <span className="text-gold-dark font-bold">{i + 1}.</span>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
              <div className="mt-6 pt-5 border-t border-navy/10 text-xs text-navy/60 space-y-1.5">
                <p className="font-bold text-navy">Questions?</p>
                <a href={`mailto:${EMAIL}`} className="block hover:text-gold-dark break-all">{EMAIL}</a>
                <a href={PHONE_HREF} className="block hover:text-gold-dark">{PHONE_DISPLAY}</a>
              </div>
            </aside>

            {/* Content */}
            <article className="max-w-3xl">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id} className="scroll-mt-28 mb-12">
                  <h2 className="font-sans text-2xl font-extrabold text-navy mb-4">
                    <span className="text-gold-dark mr-2">{i + 1}.</span>{s.title}
                  </h2>
                  <div className="space-y-4">
                    {s.blocks.map((b, j) =>
                      typeof b === 'string' ? (
                        <p key={j} className="text-navy/70 leading-relaxed">{b}</p>
                      ) : (
                        <ul key={j} className="space-y-2.5">
                          {b.list.map((item) => (
                            <li key={item} className="flex items-start gap-3 text-navy/70 leading-relaxed">
                              <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )
                    )}
                  </div>
                </section>
              ))}

              {/* Contact box */}
              <div className="bg-navy-dark rounded-2xl p-8 mt-4">
                <h2 className="font-sans text-xl font-extrabold text-white mb-3">Contact us</h2>
                <p className="text-white/60 text-sm leading-relaxed mb-5">
                  If you have any questions about this page, please get in touch.
                </p>
                <ul className="text-white/80 text-sm space-y-2 mb-6">
                  <li><span className="text-gold font-semibold">Manchester Certify</span>, 17 Bromwich Street, Bolton, BL2 1JF</li>
                  <li>Email: <a href={`mailto:${EMAIL}`} className="hover:text-gold underline underline-offset-4">{EMAIL}</a></li>
                  <li>Phone: <a href={PHONE_HREF} className="hover:text-gold underline underline-offset-4">{PHONE_DISPLAY}</a></li>
                </ul>
                <div className="flex flex-wrap gap-4 text-xs font-bold tracking-wide">
                  <Link href="/terms" className="text-gold hover:text-gold-light">TERMS</Link>
                  <Link href="/privacy" className="text-gold hover:text-gold-light">PRIVACY</Link>
                  <Link href="/cookies" className="text-gold hover:text-gold-light">COOKIES</Link>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
