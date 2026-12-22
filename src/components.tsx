import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const links = [
    ['/', 'Home'],
    ['/about', 'About'],
    ['/benefits', 'Benefits & Uses'],
    ['/systems', 'Systems'],
    ['/guide', 'How To'],
    ['/science', 'Science'],
    ['/future', 'Future'],
  ] as const

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" to="/" aria-label="Hydroponics home" onClick={() => setOpen(false)}>
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span><strong>Hydroponics</strong><small>Growing Beyond Soil</small></span>
        </Link>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span aria-hidden="true">☰</span>
        </button>
        <nav id="primary-navigation" className={open ? 'primary-nav open' : 'primary-nav'} aria-label="Primary navigation">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid content">
        <div>
          <strong className="footer-brand">Hydroponics</strong>
          <p>A practical and scientific introduction to growing plants with mineral nutrient solutions.</p>
        </div>
        <nav aria-label="Footer navigation">
          <Link to="/science">Plant science</Link>
          <Link to="/guide">Beginner guide</Link>
          <Link to="/systems">Compare systems</Link>
        </nav>
        <nav aria-label="Reference navigation">
            <Link to="/future#references">References</Link>
            <Link to="/learn#glossary">Glossary</Link>
          <Link to="/future">Sustainability</Link>
        </nav>
        <nav aria-label="Learning navigation">
          <Link to="/learn">Plant guide & glossary</Link>
          <Link to="/quiz">Knowledge quiz</Link>
        </nav>
      </div>
      <div className="footer-bottom content">
        <span>Educational resource</span>
        <span>Content for study and learning</span>
      </div>
    </footer>
  )
}

export function PageHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <header className="page-heading">
      <div className="content narrow">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{intro}</p>
      </div>
    </header>
  )
}

export function SourceLink({ href, children }: { href: string; children: React.ReactNode }) {
  return <a className="source-link" href={href} target="_blank" rel="noreferrer">Source: {children}</a>
}

export function SystemDiagram({ type, compact = false }: { type: string; compact?: boolean }) {
  const title = `${type} hydroponic system diagram`
  if (type === 'Kratky') {
    return (
      <svg className={compact ? 'system-diagram compact' : 'system-diagram'} viewBox="0 0 520 300" role="img" aria-label={title}>
        <rect x="62" y="205" width="396" height="72" rx="5" fill="#dfe8df" stroke="#174c3c" strokeWidth="3"/>
        <rect x="62" y="205" width="396" height="28" fill="#63b5a1"/>
        <path d="M220 205v-72h80v72" fill="#d6d8cb" stroke="#174c3c" strokeWidth="3"/>
        <rect x="240" y="105" width="40" height="35" fill="#7c6b4f"/>
        <path d="M260 105V57M260 78l-34-18M260 82l38-22" stroke="#174c3c" strokeWidth="7" strokeLinecap="round"/>
        <circle cx="219" cy="53" r="22" fill="#23865b"/><circle cx="302" cy="52" r="26" fill="#23865b"/>
        <path d="M238 205c-18 25-18 48-4 62M274 205c15 24 12 44 3 62M259 205v62" fill="none" stroke="#66736b" strokeWidth="5"/>
        <text x="260" y="292" textAnchor="middle">Reservoir level falls while roots gain an air space</text>
      </svg>
    )
  }
  if (type === 'DWC') {
    return (
      <svg className={compact ? 'system-diagram compact' : 'system-diagram'} viewBox="0 0 520 300" role="img" aria-label={title}>
        <rect x="70" y="180" width="380" height="98" rx="5" fill="#dfe8df" stroke="#174c3c" strokeWidth="3"/>
        <rect x="70" y="218" width="380" height="60" fill="#63b5a1"/>
        <rect x="205" y="170" width="110" height="35" fill="#d6d8cb" stroke="#174c3c" strokeWidth="3"/>
        <rect x="240" y="125" width="40" height="50" fill="#7c6b4f"/>
        <path d="M260 125V72M260 92l-34-20M260 95l38-28" stroke="#174c3c" strokeWidth="7" strokeLinecap="round"/>
        <circle cx="218" cy="65" r="25" fill="#23865b"/><circle cx="303" cy="60" r="28" fill="#23865b"/>
        <path d="M205 218c-7 28-2 46 14 60M260 218v58M315 218c8 26 2 44-13 58" stroke="#66736b" strokeWidth="5" fill="none"/>
        <rect x="38" y="72" width="88" height="70" rx="8" fill="#f7f8f5" stroke="#174c3c" strokeWidth="3"/>
        <text x="82" y="103" textAnchor="middle" fontSize="12">AIR PUMP</text>
        <circle cx="82" cy="124" r="13" fill="#174c3c"/>
        <path d="M125 108c42 28 75 92 106 115" fill="none" stroke="#174c3c" strokeWidth="4" strokeDasharray="7 5"/>
        <circle cx="230" cy="225" r="10" fill="#174c3c"/>
      </svg>
    )
  }
  if (type === 'NFT') {
    return (
      <svg className={compact ? 'system-diagram compact' : 'system-diagram'} viewBox="0 0 520 300" role="img" aria-label={title}>
        <path d="M105 105h310l-30 118H135z" fill="#dfe8df" stroke="#174c3c" strokeWidth="3"/>
        <path d="M130 196h260" stroke="#63b5a1" strokeWidth="10"/>
        {[205,260,315].map((x) => (
          <g key={x}>
            <rect x={x - 18} y="128" width="36" height="20" rx="3" fill="#d6d8cb" stroke="#174c3c"/>
            <path d={`M${x} 128V92M${x} 105l-20-12M${x} 107l22-15`} stroke="#23865b" strokeWidth="6" strokeLinecap="round"/>
            <circle cx={x - 18} cy="79" r="17" fill="#23865b"/><circle cx={x + 19} cy="78" r="18" fill="#23865b"/>
          </g>
        ))}
        <rect x="205" y="238" width="110" height="44" fill="#f7f8f5" stroke="#174c3c" strokeWidth="3"/>
        <text x="260" y="265" textAnchor="middle" fontSize="12">RESERVOIR</text>
        <rect x="38" y="110" width="58" height="58" fill="#f7f8f5" stroke="#174c3c" strokeWidth="3"/>
        <text x="67" y="137" textAnchor="middle" fontSize="11">PUMP</text>
        <path d="M96 139h28M110 139l-8-8M110 139l-8 8" stroke="#174c3c" strokeWidth="4"/>
        <path d="M385 196c38 12 45 42 36 61" fill="none" stroke="#174c3c" strokeWidth="4"/>
        <text x="260" y="188" textAnchor="middle" fontSize="11" fill="#174c3c">SHALLOW FLOW</text>
        <path d="M160 196h165" stroke="#174c3c" strokeWidth="3" strokeDasharray="8 5"/>
      </svg>
    )
  }
  if (type === 'Ebb and Flow') {
    return (
      <svg className={compact ? 'system-diagram compact' : 'system-diagram'} viewBox="0 0 520 300" role="img" aria-label={title}>
        <rect x="95" y="70" width="330" height="130" rx="5" fill="#dfe8df" stroke="#174c3c" strokeWidth="3"/>
        <rect x="95" y="145" width="330" height="55" fill="#63b5a1" opacity=".85"/>
        {[170,260,350].map((x) => (
          <g key={x}>
            <rect x={x - 23} y="110" width="46" height="38" rx="4" fill="#d6d8cb" stroke="#174c3c"/>
            <circle cx={x} cy="72" r="24" fill="#23865b"/><path d={`M${x} 72v38`} stroke="#174c3c" strokeWidth="6"/>
          </g>
        ))}
        <rect x="205" y="238" width="110" height="44" fill="#f7f8f5" stroke="#174c3c" strokeWidth="3"/>
        <text x="260" y="265" textAnchor="middle" fontSize="12">RESERVOIR</text>
        <rect x="38" y="140" width="62" height="62" fill="#f7f8f5" stroke="#174c3c" strokeWidth="3"/>
        <text x="69" y="168" textAnchor="middle" fontSize="11">PUMP</text>
        <path d="M100 171h95" stroke="#174c3c" strokeWidth="5"/><path d="M195 171l-10-8M195 171l-10 8" stroke="#174c3c" strokeWidth="4"/>
        <path d="M390 200h35v38h-110" fill="none" stroke="#174c3c" strokeWidth="4"/>
      </svg>
    )
  }
  return (
    <svg className={compact ? 'system-diagram compact' : 'system-diagram'} viewBox="0 0 520 300" role="img" aria-label={title}>
      <rect x="74" y="220" width="372" height="58" rx="5" fill="#dfe8df" stroke="#174c3c" strokeWidth="3"/>
      {[150,260,370].map((x) => (
        <g key={x}>
          <rect x={x - 30} y="176" width="60" height="44" rx="5" fill="#d6d8cb" stroke="#174c3c"/>
          <circle cx={x} cy="145" r="28" fill="#23865b"/>
          <path d={`M${x} 145v31M${x - 18} 132l-18-15M${x + 18} 132l22-18`} stroke="#174c3c" strokeWidth="6" strokeLinecap="round"/>
          <path d={`M${x} 62v114`} stroke="#174c3c" strokeWidth="3" strokeDasharray="5 5"/>
          <circle cx={x} cy="176" r="7" fill="#63b5a1"/>
        </g>
      ))}
      <path d="M150 62h220" stroke="#174c3c" strokeWidth="7"/>
      <rect x="205" y="238" width="110" height="40" fill="#63b5a1" opacity=".35"/>
      <rect x="20" y="55" width="86" height="62" fill="#f7f8f5" stroke="#174c3c" strokeWidth="3"/>
      <text x="63" y="83" textAnchor="middle" fontSize="12">PUMP</text>
      <path d="M106 86h44" stroke="#174c3c" strokeWidth="5"/>
    </svg>
  )
}

export function References() {
  const refs = [
    ['Oklahoma State University — Hydroponics', 'https://extension.okstate.edu/fact-sheets/hydroponics.html'],
    ['Penn State Extension — Hydroponic Lettuce', 'https://extension.psu.edu/hydroponic-lettuce'],
    ['University of Minnesota — Hydroponic lettuce production', 'https://extension.umn.edu/planting-and-growing-guides/hydroponic-lettuce'],
    ['USDA — Controlled Environment Agriculture', 'https://www.nifa.usda.gov/topics/controlled-environment-agriculture'],
    ['University of Massachusetts — Hydroponic nutrient solutions', 'https://extension.umass.edu/greenhouse-floriculture/fact-sheets/hydroponic-nutrient-solutions'],
  ]
  return (
    <section className="references" id="references">
      <div className="content narrow">
        <p className="eyebrow">Further reading</p>
        <h2>References</h2>
        <ol>
          {refs.map(([name, href]) => (
            <li key={href}><a href={href} target="_blank" rel="noreferrer">{name}</a></li>
          ))}
        </ol>
        <p className="fine-print">Reference lists should be checked for exact versions and current availability before final classroom use.</p>
      </div>
    </section>
  )
}
