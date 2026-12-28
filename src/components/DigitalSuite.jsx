// DigitalSuite.jsx: AI'm by VNS EN
// Blocco di richiamo al catalogo /digital-suite

const prodotti = [
  { nome: 'Site Generator', stato: 'Beta, by invitation', beta: true,
    desc: 'Made to measure, with no template: you answer the questions about your business and the site is built on what you tell us.' },
  { nome: 'Instagram landing page', stato: 'Coming soon', beta: false,
    desc: 'The page behind the link in bio, built to collect enquiries and bookings.' },
  { nome: 'AI visibility audit', stato: 'Coming soon', beta: false,
    desc: 'The report that tells you whether ChatGPT, Perplexity and Gemini find your business, and what is missing.' },
  { nome: 'VNS photo restoration', stato: 'Coming soon', beta: false,
    desc: 'Recovery of damaged analogue photographs, to the standard of a period print.' },
]

export default function DigitalSuite() {
  return (
    <section
      id="digital-suite"
      style={{
        background: '#080808',
        padding: 'clamp(64px,8vw,120px) 0',
        borderTop: '1px solid #141414',
      }}
    >
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 clamp(24px,4vw,64px)' }}>

        {/* Header sezione */}
        <div style={{ display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', marginBottom: 'clamp(40px,5vw,64px)' }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700,
            fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase',
            color: '#A0782A' }}>Digital Suite</div>
          <div style={{ height: '1px', flex: 1, background: '#141414', margin: '0 1.5rem' }} />
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '10px',
            color: '#222', letterSpacing: '0.15em' }}>01 - 04</div>
        </div>

        <h2 style={{
          fontFamily: "'Oswald', sans-serif", fontWeight: 700,
          fontSize: 'clamp(30px,4.6vw,52px)', lineHeight: 1.08,
          textTransform: 'uppercase', color: '#ffffff', marginBottom: '20px',
          maxWidth: '760px',
        }}>The tools we use, now for you</h2>

        <p style={{
          fontFamily: "'Inter', sans-serif", fontSize: 'clamp(15px,1.3vw,18px)',
          lineHeight: 1.7, color: '#AAAAAA', maxWidth: '680px',
          marginBottom: 'clamp(40px,5vw,56px)',
        }}>
          Four products with the same goal: making a business readable to whoever is looking for it,
          people and AI assistants alike. One is already testable by invitation, the others arrive soon.
        </p>

        <div className="suite-griglia" style={{
          display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
          gap: '1px', background: '#141414',
        }}>
          {prodotti.map(p => (
            <div key={p.nome} style={{
              background: '#0a0a0a',
              padding: 'clamp(28px,3vw,48px) clamp(20px,2.5vw,36px)',
            }}>
              <span style={{
                display: 'inline-block',
                fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: '10px',
                letterSpacing: '0.16em', textTransform: 'uppercase',
                padding: '5px 10px', marginBottom: '24px',
                color: p.beta ? '#080808' : '#777',
                background: p.beta ? '#A0782A' : 'transparent',
                border: p.beta ? '1px solid #A0782A' : '1px solid #262626',
              }}>{p.stato}</span>
              <h3 style={{
                fontFamily: "'Oswald', sans-serif", fontWeight: 700,
                fontSize: 'clamp(24px,2vw,32px)', lineHeight: 1.05,
                textTransform: 'uppercase', color: '#ffffff', marginBottom: '1rem',
              }}>{p.nome}</h3>
              <div style={{ width: '24px', height: '1px', background: '#1A1A1A', marginBottom: '1rem' }} />
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: 'clamp(13px,1vw,15px)',
                lineHeight: 1.7, color: '#AAAAAA',
              }}>{p.desc}</p>
            </div>
          ))}

          <div className="suite-cta" style={{
            background: '#0a0a0a',
            padding: 'clamp(28px,3vw,48px) clamp(20px,2.5vw,36px)',
            gridColumn: 'span 2',
            display: 'flex', flexDirection: 'column', justifyContent: 'center',
            alignItems: 'flex-start',
          }}>
            <p style={{
              fontFamily: "'Inter', sans-serif", fontSize: 'clamp(13px,1vw,15px)',
              lineHeight: 1.7, color: '#AAAAAA', marginBottom: '24px', maxWidth: '420px',
            }}>
              The catalogue has the real state of each tool, examples of work already done
              and how to try the one in beta.
            </p>
            <a href="/digital-suite" style={{
              display: 'inline-block',
              fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: '11px',
              letterSpacing: '0.14em', textTransform: 'uppercase',
              color: '#080808', background: '#A0782A',
              padding: '15px 30px', textDecoration: 'none', transition: 'opacity 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
            onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >Open the Digital Suite</a>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 980px) {
          .suite-griglia { grid-template-columns: 1fr 1fr !important; }
          .suite-cta { grid-column: span 2 !important; }
        }
        @media (max-width: 680px) {
          .suite-griglia { grid-template-columns: 1fr !important; }
          .suite-cta { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  )
}
