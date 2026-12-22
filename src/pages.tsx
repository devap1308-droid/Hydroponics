import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeading, References, SourceLink, SystemDiagram } from './components'
import { plants, systems } from './data'

export function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="content hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Plant science & practical growing</p>
            <h1>Hydroponics — Growing Beyond Soil</h1>
            <p className="lead">Hydroponics is the practice of growing plants in a mineral nutrient solution, with or without an inert growing medium.</p>
            <div className="actions">
              <Link className="button primary" to="/about">Explore hydroponics</Link>
              <a className="text-link" href="#how-it-works">How it works <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <div className="hero-diagram" aria-label="Illustration of a plant supported above a nutrient reservoir">
            <svg viewBox="0 0 560 420" role="img">
              <defs>
                <linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#63b5a1"/><stop offset="1" stopColor="#3d9a80"/></linearGradient>
              </defs>
              <rect x="62" y="292" width="436" height="105" rx="8" fill="#e8eee7" stroke="#174c3c" strokeWidth="4"/>
              <rect x="62" y="342" width="436" height="55" fill="url(#water)"/>
              <rect x="205" y="268" width="150" height="58" rx="6" fill="#d6d8cb" stroke="#174c3c" strokeWidth="4"/>
              <rect x="262" y="195" width="38" height="78" rx="4" fill="#7c6b4f"/>
              <path d="M281 195V96M281 138l-72-46M281 142l77-55M281 116l-43-66M281 119l47-58" stroke="#174c3c" strokeWidth="9" strokeLinecap="round"/>
              <g fill="#23865b"><ellipse cx="203" cy="85" rx="72" ry="42"/><ellipse cx="363" cy="78" rx="68" ry="43"/><ellipse cx="234" cy="42" rx="48" ry="31"/><ellipse cx="334" cy="42" rx="50" ry="32"/></g>
              <path d="M225 292c-25 34-22 72 2 105M281 292v105M338 292c22 36 20 70-5 105" fill="none" stroke="#66736b" strokeWidth="7" strokeLinecap="round"/>
              <circle cx="281" cy="365" r="4" fill="#174c3c"/>
            </svg>
            <p className="diagram-caption">A plant is supported while its roots receive water, dissolved mineral nutrients, and — where required — aeration.</p>
          </div>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="content">
          <div className="split-heading">
            <div><p className="eyebrow">The basic process</p><h2>What changes when soil is removed?</h2></div>
            <p>Roots receive mineral nutrients through a prepared solution. The grower controls or monitors delivery, oxygen, pH, concentration, light, and the surrounding climate.</p>
          </div>
          <div className="process-line" aria-label="Hydroponic growing process">
            {[
              ['1', 'Prepare', 'Mix a crop-appropriate hydroponic nutrient solution.'],
              ['2', 'Deliver', 'Move solution to the roots through the chosen system.'],
              ['3', 'Support', 'A medium or structure holds the plant and manages root conditions.'],
              ['4', 'Monitor', 'Observe pH, EC, temperature, equipment, and plant health.'],
            ].map(([number, title, text]) => (
              <article key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="content">
          <p className="eyebrow">Explore</p><h2>Five ways to deliver a nutrient solution</h2>
          <div className="system-preview-grid">
            {systems.map((system) => (
              <Link className="system-preview" key={system.id} to={`/systems#${system.id}`}>
                <SystemDiagram type={system.shortName} compact />
                <h3>{system.name}</h3><p>{system.idea}</p><span>View system →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="content">
          <div className="use-strip">
            <div><p className="eyebrow">Benefits and uses</p><h2>Potential, with practical limits</h2></div>
            <ul>
              <li><strong>Water management:</strong> recirculating systems may collect and reuse solution, subject to design and management.</li>
              <li><strong>Space use:</strong> compact and vertical layouts can fit limited areas.</li>
              <li><strong>Production control:</strong> growers can monitor nutrient and environmental conditions.</li>
              <li><strong>Alternative root media:</strong> useful where suitable soil is unavailable or contaminated.</li>
            </ul>
          </div>
          <div className="cta-band">
            <div><p className="eyebrow">Continue learning</p><h2>Ready to plan a small system?</h2></div>
            <Link className="button light" to="/guide">Open the practical guide</Link>
          </div>
        </div>
      </section>
    </>
  )
}

export function About() {
  const media = [
    ['Coco coir', 'Made from coconut husk fibers; commonly holds water while leaving air-filled pore space.'],
    ['Expanded clay', 'Fired clay pellets provide physical support and can drain freely.'],
    ['Rockwool', 'A manufactured fiber material with high water and air-holding capacity when used correctly.'],
    ['Perlite', 'Lightweight volcanic glass particles that can improve drainage and aeration.'],
  ]
  return (
    <>
      <PageHeading eyebrow="Foundations" title="About Hydroponics" intro="Hydroponics is a way of supplying plants with mineral nutrients through water rather than through soil. The growing method still depends on light, air, support, and careful management." />
      <section className="section"><div className="content reading-grid">
        <article><p className="eyebrow">Definition</p><h2>Water, nutrients, and root support</h2>
          <p>In hydroponics, roots receive dissolved mineral elements in a nutrient solution. Some systems place roots directly in solution or a flowing stream. Others use an inert or nearly inert growing medium to hold roots, manage water, and provide air spaces.</p>
          <p>Growing media do not replace the plant's need for mineral nutrients. They mainly support roots and affect how water and air are retained and moved.</p>
        </article>
        <aside className="definition-panel"><h3>How roots absorb nutrients</h3><p>Roots take up dissolved ions through membranes and transport systems. Water also moves into roots and upward through the plant. Uptake depends on root health, solution conditions, oxygen, temperature, and crop physiology.</p></aside>
      </div></section>
      <section className="section muted"><div className="content">
        <p className="eyebrow">A brief history</p><h2>Soilless cultivation grew from plant nutrition research</h2>
        <p className="narrow-copy">Plant scientists used water culture experiments to identify which mineral elements plants require. Modern hydroponic systems later built on this work and on advances in pumps, plastics, nutrient management, controlled environments, and protected cultivation.</p>
        <SourceLink href="https://www.nature.com/articles/s41598-019-56216-1">A peer-reviewed overview of hydroponic history and practice</SourceLink>
      </div></section>
      <section className="section"><div className="content">
        <p className="eyebrow">Plant biology</p><h2>What the plant needs</h2>
        <div className="biology-grid">
          {[
            ['Light', 'Chlorophyll-containing tissues absorb light energy used during photosynthesis.'],
            ['Carbon dioxide', 'Leaves take in CO₂, which supplies carbon for sugars and other plant compounds.'],
            ['Water', 'Solution enters roots and moves through the plant, while dissolved minerals move with or are selectively taken up from the solution.'],
            ['Oxygen', 'Root cells use oxygen for cellular respiration, supporting active transport and growth.'],
            ['Mineral nutrients', 'Essential elements support structure, enzymes, metabolism, and growth.'],
          ].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div></section>
      <section className="section muted"><div className="content">
        <p className="eyebrow">Comparison</p><h2>Soil and hydroponic root environments</h2>
        <div className="table-wrap"><table><thead><tr><th>Property</th><th>Soil-based cultivation</th><th>Hydroponics</th></tr></thead><tbody>
          {[
            ['Root environment','Soil particles, pore water, air, and organisms','Water and/or inert or low-nutrient growing medium'],
            ['Nutrient supply','Soil reserves and added fertilizer','Prepared nutrient solution'],
            ['Water delivery','Rainfall or irrigation','Controlled delivery and, in many designs, recirculation'],
            ['Root support','Soil','Channels, holders, or growing media'],
            ['Management','Crop, soil, and water management','Solution, equipment, and crop management'],
          ].map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}
        </tbody></table></div>
      </div></section>
      <section className="section"><div className="content">
        <p className="eyebrow">Growing media</p><h2>Support, water, and air</h2>
        <div className="media-grid">{media.map(([name, text]) => <article key={name}><h3>{name}</h3><p>{text}</p></article>)}</div>
      </div></section>
      <References />
    </>
  )
}

export function Benefits() {
  return (
    <>
      <PageHeading eyebrow="Evaluation" title="Benefits, Uses, and Limitations" intro="Hydroponics can offer useful control over root-zone conditions and crop layouts, but real performance depends on the crop, system, climate, energy source, and operator." />
      <section className="section"><div className="content balanced-grid">
        <div><p className="eyebrow">Potential strengths</p><h2>Where hydroponics can help</h2>
          <div className="benefit-list">{[
            ['Water management','Recirculating systems can collect and reuse solution. Actual water use depends on evaporation, discharge, leaks, climate, and crop.'],
            ['Space efficiency','Compact benches and stacked layouts can make more use of limited floorspace. Vertical growing is an arrangement, not a requirement.'],
            ['Nutrient control','Growers can prepare and monitor a solution rather than relying solely on soil reserves. Monitoring does not identify every nutrient problem.'],
            ['Reduced soil dependence','Hydroponics can be useful where soil is limited, unavailable, degraded, or unsuitable.'],
            ['Controlled production','Protected facilities can regulate some variables and extend or stabilize production seasons.'],
            ['Education and research','The visible root zone and defined solution are useful for learning plant nutrition and system behavior.'],
          ].map(([title,text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
        <aside className="limit-panel"><p className="eyebrow">Limitations</p><h2>Costs and risks require planning</h2><ul>
          <li>Initial containers, pumps, lights, controls, and measuring tools add cost.</li>
          <li>Pumps, lighting, and climate control require electricity and maintenance.</li>
          <li>Solution mixing and monitoring require knowledge and consistency.</li>
          <li>Shared reservoirs can spread a root disease rapidly in active systems.</li>
          <li>Equipment failure can quickly reduce oxygen or water delivery.</li>
          <li>Nutrient production and disposal have environmental effects.</li>
        </ul></aside>
      </div></section>
      <section className="section muted"><div className="content">
        <p className="eyebrow">Applications</p><h2>Where the method is useful</h2>
        <div className="application-grid">
          {[
            ['Homes','Compact herbs and leafy greens can be grown with a simple system and adequate light.'],
            ['Schools','Students can observe roots, water, nutrients, and plant growth without a field plot.'],
            ['Urban agriculture','Growing close to a consumer site can use rooftops or enclosed spaces where feasible.'],
            ['Greenhouses','Managed sunlight and climate can support protected crop production.'],
            ['Commercial production','Large systems can produce selected crops repeatedly under controlled conditions.'],
            ['Research','Defined solutions allow controlled studies of plant nutrition and environmental variables.'],
          ].map(([title,text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div></section>
      <section className="section"><div className="content balance-note"><p className="eyebrow">Measured comparison</p><h2>Claim the result, not the headline</h2><p>Resource savings and productivity are not universal properties of hydroponics. Compare actual water, energy, nutrient, labor, and yield data for the same crop and location before drawing a conclusion.</p></div></section>
      <References />
    </>
  )
}

export function SystemsPage() {
  const [selected, setSelected] = useState(systems[0].id)
  const system = systems.find((item) => item.id === selected)!
  return (
    <>
      <PageHeading eyebrow="System types" title="How Hydroponic Systems Work" intro="Compare the mechanism, equipment, strengths, and operating risks of five common systems." />
      <section className="section"><div className="content">
        <div className="system-tabs" role="tablist" aria-label="Hydroponic systems">
          {systems.map((item) => <button type="button" role="tab" aria-selected={selected === item.id} key={item.id} onClick={() => setSelected(item.id)}>{item.shortName}</button>)}
        </div>
        <article className="system-detail" id={system.id}>
          <div><SystemDiagram type={system.shortName} /><p className="diagram-caption">Clearly labeled schematic; not a scale model.</p></div>
          <div>
            <p className="eyebrow">{system.pump}</p><h2>{system.name}</h2><p>{system.idea}</p>
            <h3>Typical components</h3><ul>{system.components.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        </article>
        <div className="system-facts">
          <article><h3>Advantages</h3><ul>{system.advantages.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article><h3>Limitations</h3><ul>{system.limitations.map((item) => <li key={item}>{item}</li>)}</ul></article>
          <article><h3>Crop examples</h3><p>{system.crops}</p><h3>Maintenance</h3><p>{system.maintenance}</p></article>
        </div>
      </div></section>
      <section className="section muted"><div className="content"><p className="eyebrow">At a glance</p><h2>System comparison</h2>
        <div className="table-wrap"><table><thead><tr><th>System</th><th>Main operating idea</th><th>Pump requirement</th><th>Main consideration</th></tr></thead><tbody>
          {systems.map((item) => <tr key={item.id}><td><strong>{item.shortName}</strong></td><td>{item.idea}</td><td>{item.pump}</td><td>{item.limitations[0]}</td></tr>)}
        </tbody></table></div>
      </div></section>
      <References />
    </>
  )
}

export function Guide() {
  const steps = [
    ['Choose a plant', 'Begin with a crop that fits the available light and selected system. Lettuce and basil are common examples for learning.'],
    ['Choose a system', 'A small passive Kratky jar or DWC reservoir can help demonstrate the method. Select for crop size, budget, space, and maintenance ability.'],
    ['Prepare equipment', 'Use a suitable reservoir, plant holder, growing medium when needed, hydroponic nutrients, light, and the pump or aeration equipment required by the system.'],
    ['Prepare the area', 'Choose a stable, clean location with light, ventilation, access to water, and safe electrical access. Protect electrical equipment from splashes.'],
    ['Prepare the solution', 'Use a nutrient product intended for hydroponics. Follow its label and crop-specific product or extension guidance. Do not use an invented universal recipe.'],
    ['Introduce seedlings', 'Support seedlings gently and avoid damaging young roots or stems. Acclimate plants if moving them from another growing method.'],
    ['Provide light and oxygen', 'Meet the crop’s light needs and ensure the selected system supplies appropriate root-zone oxygen.'],
    ['Monitor conditions', 'Check water level, pH, EC where appropriate, solution temperature, plant appearance, roots, and pump or tubing operation.'],
    ['Maintain the system', 'Inspect for leaks, blockages, algae, odors, diseased roots, or damaged equipment. Replace or adjust solution according to product and system guidance.'],
    ['Harvest and record', 'Harvest at crop maturity and keep notes on growth, observations, readings, maintenance, and problems.'],
  ]
  return (
    <>
      <PageHeading eyebrow="Beginner guide" title="Plan, Set Up, and Maintain" intro="A small system is best approached as a sequence of measurable decisions: plant, container, solution, light, monitoring, and maintenance." />
      <section className="section"><div className="content guide-layout">
        <aside className="safety-panel"><p className="eyebrow">Safety first</p><h2>Equipment and electricity</h2><ul>
          <li>Use equipment rated for the local electrical supply and keep connections out of standing water.</li>
          <li>Use drip loops and suitable splash-resistant protection where appropriate.</li>
          <li>Unplug equipment before opening or cleaning a wet system.</li>
          <li>Avoid mixing nutrient products unless the label specifically directs it.</li>
          <li>Wear eye and skin protection according to the nutrient product label.</li>
        </ul></aside>
        <div className="steps">{steps.map(([title,text], index) => <article key={title}><span>{String(index + 1).padStart(2,'0')}</span><div><h2>{title}</h2><p>{text}</p></div></article>)}</div>
      </div></section>
      <section className="section muted"><div className="content">
        <p className="eyebrow">Equipment checklist</p><h2>Materials and purpose</h2>
        <div className="table-wrap"><table><thead><tr><th>Material</th><th>Purpose</th></tr></thead><tbody>
          {[
            ['Reservoir','Holds nutrient solution'],
            ['Net pot or plant holder','Supports the plant'],
            ['Growing medium','Supports roots where required'],
            ['Hydroponic nutrients','Supply mineral elements'],
            ['Water','Dissolves and carries nutrients'],
            ['Light source','Supplies energy for photosynthesis'],
            ['Air pump and air stone','Aerate common DWC setups'],
            ['Water pump and tubing','Move solution in active systems'],
            ['pH meter or test kit','Measures hydrogen-ion activity'],
            ['EC meter','Measures overall ionic conductivity'],
          ].map((row) => <tr key={row[0]}><td><strong>{row[0]}</strong></td><td>{row[1]}</td></tr>)}
        </tbody></table></div>
      </div></section>
      <section className="section"><div className="content">
        <p className="eyebrow">Troubleshooting</p><h2>Symptoms do not prove a single cause</h2>
        <div className="table-wrap"><table><thead><tr><th>Observation</th><th>Possible causes to investigate</th></tr></thead><tbody>
          {[
            ['Yellow leaves','Nutrient imbalance, unsuitable pH, root stress, light issue, pest problem, or natural leaf ageing'],
            ['Slow growth','Insufficient light, unsuitable temperature, nutrient problems, water stress, or unhealthy roots'],
            ['Algae in reservoir','Light entering the solution and available nutrients'],
            ['Poor roots','Low oxygen, excessive solution temperature, disease, or poor water quality'],
            ['Uneven growth','Uneven light or delivery, plant differences, blocked emitter, or channel-flow differences'],
          ].map((row) => <tr key={row[0]}><td><strong>{row[0]}</strong></td><td>{row[1]}</td></tr>)}
        </tbody></table></div>
      </div></section>
      <References />
    </>
  )
}

export function Science() {
  const macronutrients = [
    ['Nitrogen (N)','Proteins, chlorophyll, and growth','Reduced growth or uniformly pale older or younger leaves, depending on crop'],
    ['Phosphorus (P)','Energy transfer and nucleic acids','Reduced growth; symptoms vary and can resemble many stresses'],
    ['Potassium (K)','Water regulation and enzyme processes','Marginal leaf discoloration or scorching in some crops'],
    ['Calcium (Ca)','Cell walls and membrane function','Tip burn or distortion, especially in rapidly growing tissue'],
    ['Magnesium (Mg)','Chlorophyll and enzyme activation','Interveinal chlorosis in some older leaves'],
    ['Sulfur (S)','Amino acids and proteins','General chlorosis that may appear in younger tissues'],
  ]
  const micronutrients = [
    ['Iron (Fe)','Chlorophyll production and electron transfer','Interveinal chlorosis in young leaves'],
    ['Manganese (Mn)','Photosynthetic reactions and enzymes','Speckling or chlorosis in young tissue'],
    ['Zinc (Zn)','Enzyme activity and growth regulation','Small or distorted leaves'],
    ['Copper (Cu)','Redox enzymes and metabolism','Wilting or dark, distorted growth'],
    ['Boron (B)','Cell walls and meristem function','Growing-point damage or distorted tissues'],
    ['Molybdenum (Mo)','Nitrogen metabolism','N-deficiency-like symptoms in some crops'],
    ['Chlorine (Cl)','Osmotic and photosynthetic processes','Deficiency symptoms are uncommon in practical hydroponic systems'],
  ]
  return (
    <>
      <PageHeading eyebrow="Plant science" title="The Science Behind Hydroponics" intro="Nutrients, pH, EC, oxygen, light, and temperature interact. No single reading identifies every cause of plant stress." />
      <section className="section"><div className="content">
        <p className="eyebrow">Essential nutrients</p><h2>Macro- and micronutrients</h2>
        <p className="narrow-copy">“Macro” and “micro” describe relative quantities, not importance. Both groups contain elements that plants need for normal function.</p>
        <h3>Macronutrients</h3>
        <div className="table-wrap"><table><thead><tr><th>Nutrient</th><th>General role</th><th>Possible deficiency effects*</th></tr></thead><tbody>{macronutrients.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>
        <h3 className="table-heading">Micronutrients</h3>
        <div className="table-wrap"><table><thead><tr><th>Nutrient</th><th>General role</th><th>Possible deficiency effects*</th></tr></thead><tbody>{micronutrients.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>
        <p className="fine-print">*Symptoms overlap with other deficiencies, pests, disease, temperature, light, and water stress. They are not a definitive diagnosis.</p>
      </div></section>
      <section className="section muted"><div className="content science-grid">
        <article><p className="eyebrow">Acidity</p><h2>pH</h2><p>pH is related to hydrogen-ion activity in solution. It affects nutrient speciation and availability. A suitable range is crop- and system-dependent; there is no universal “ideal pH.”</p>
          <div className="ph-scale" aria-label="pH scale from acid to alkaline"><span>0</span><i /><span>7</span><i /><span>14</span></div></article>
        <article><p className="eyebrow">Conductivity</p><h2>EC</h2><p>Electrical conductivity indicates how well a solution conducts electricity, primarily through dissolved ions. It is an indicator of overall ionic concentration; it does not identify individual nutrients.</p><p>Measurement units and crop guidance vary. Water quality, nutrient composition, and growth stage affect interpretation.</p></article>
      </div></section>
      <section className="section"><div className="content oxygen-grid">
        <div><p className="eyebrow">Respiration</p><h2>Root-zone oxygen</h2><p>Root cells carry out cellular respiration, using oxygen to release usable energy from carbon compounds. Low oxygen can reduce active ion uptake and root growth and may increase the risk of poor root condition.</p><p>DWC commonly uses aeration, NFT exposes roots to air around a shallow flow, and Kratky uses a developing air space as solution falls. Oxygen needs and dissolved oxygen levels depend on temperature and system design.</p></div>
        <svg className="process-diagram" viewBox="0 0 500 280" role="img" aria-label="Photosynthesis and cellular respiration relationship diagram"><rect x="24" y="35" width="452" height="210" rx="5" fill="#f7f8f5" stroke="#174c3c" strokeWidth="3"/><text x="250" y="75" textAnchor="middle" fontSize="17" fontWeight="700">Leaves absorb light</text><path d="M250 85v40" stroke="#174c3c" strokeWidth="5"/><text x="250" y="145" textAnchor="middle">CO₂ + water → sugars + O₂</text><path d="M250 155v38" stroke="#174c3c" strokeWidth="5"/><text x="250" y="212" textAnchor="middle">Sugars support growth and metabolism</text><text x="250" y="232" textAnchor="middle" fontSize="12">Roots also require O₂ for cellular respiration</text></svg>
      </div></section>
      <section className="section muted"><div className="content">
        <p className="eyebrow">Environment</p><h2>Light and climate interact</h2>
        <div className="biology-grid">
          {[
            ['Light','Intensity and duration affect photosynthesis and crop development. Requirements differ by crop and stage.'],
            ['Air temperature','Affects growth rate and tissue demand; extremes can create stress.'],
            ['Water temperature','Influences dissolved oxygen and root function.'],
            ['Humidity','Changes transpiration and can affect disease pressure.'],
            ['Air movement','Supports gas exchange and can influence temperature and leaf boundary layers.'],
            ['Carbon dioxide','Influences carbon supply during photosynthesis in enclosed production.'],
          ].map(([title,text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </div></section>
      <References />
    </>
  )
}

export function Future() {
  return (
    <>
      <PageHeading eyebrow="Sustainability & technology" title="Future and Sustainability" intro="Hydroponics can complement urban and controlled agriculture, but its environmental performance and cost depend on energy, crop selection, and responsible water and nutrient management." />
      <section className="section"><div className="content future-grid">
        {[
          ['Food security','Hydroponics may contribute to dependable local production for selected crops. It complements, rather than replaces, soil and field agriculture.'],
          ['Urban agriculture','Rooftops, warehouses, greenhouses, and other enclosed spaces can place production near users, subject to cost and logistics.'],
          ['Recirculation','Collecting and reusing solution can reduce discharge and fresh water use, but evaporation, treatment, and residual nutrients still require measurement.'],
          ['Vertical farming','Stacked layers improve space use but often increase demand for artificial lighting and climate control.'],
          ['Automation','Sensors can report pH, EC, temperature, water level, and flow. Controllers can operate pumps and alerts, but equipment still needs calibration and oversight.'],
          ['Reliability','Redundant pumps, alarms, backup power, and regular inspection can reduce—but not eliminate—equipment risk.'],
        ].map(([title,text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
      </div></section>
      <section className="section muted"><div className="content">
        <p className="eyebrow">Trade-offs</p><h2>Resource use has a system boundary</h2>
        <div className="balance-grid"><article><h3>Potential gains</h3><ul><li>Reduced or controlled irrigation discharge</li><li>Year-round protected production</li><li>Targeted nutrient and water monitoring</li><li>Efficient use of limited urban or poor-soil locations</li></ul></article><article><h3>Practical costs</h3><ul><li>Lighting and climate-control energy</li><li>Capital and maintenance costs</li><li>Nutrient and wastewater management</li><li>Equipment materials and replacement</li></ul></article></div>
      </div></section>
      <section className="section"><div className="content conclusion"><p className="eyebrow">Conclusion</p><h2>A useful method with measured trade-offs</h2><p>Hydroponics is not universally more sustainable or productive. Its success depends on crop choice, system design, energy source, water management, labor, and responsible operation.</p></div></section>
      <References />
    </>
  )
}

export function Learn() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const filteredPlants = useMemo(() => plants.filter((plant) => {
    const matchesQuery = `${plant.name} ${plant.systems} ${plant.fit}`.toLowerCase().includes(query.toLowerCase())
    const matchesFilter = filter === 'All' || plant.systems.includes(filter)
    return matchesQuery && matchesFilter
  }), [query, filter])
  const glossary = [
    ['Aeration','The process of supplying air or oxygen to a liquid or root zone.'],
    ['EC','Electrical conductivity; an indicator of overall ionic concentration in solution, not individual nutrient concentrations.'],
    ['Growing medium','Material that supports roots and influences water and air retention.'],
    ['Macronutrient','A plant nutrient needed in relatively large quantities.'],
    ['Micronutrient','A plant nutrient needed in relatively small quantities.'],
    ['NFT','Nutrient Film Technique: a shallow stream of solution flows through sloped channels.'],
    ['Nutrient solution','Water containing dissolved mineral nutrients intended for plant uptake.'],
    ['pH','A measure related to hydrogen-ion activity that affects nutrient speciation and availability.'],
    ['Reservoir','A container that holds nutrient solution.'],
    ['Root zone','The region containing roots and surrounding solution or growing medium.'],
  ]
  return (
    <>
      <PageHeading eyebrow="Study tools" title="Plant Guide and Glossary" intro="Use these searchable tools to connect crops, system types, and terminology." />
      <section className="section" id="plant-guide"><div className="content">
        <p className="eyebrow">Example crops</p><h2>Plant guide</h2>
        <div className="filter-row"><label>Search <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Plant or system" /></label><label>System<select value={filter} onChange={(event) => setFilter(event.target.value)}><option>All</option><option>Kratky</option><option>DWC</option><option>NFT</option><option>Ebb and Flow</option><option>Drip</option></select></label></div>
        <div className="plant-grid">{filteredPlants.map((plant) => <article key={plant.name}><h3>{plant.name}</h3><p className="plant-systems">{plant.systems}</p><p>{plant.fit}</p><p className="fine-print">{plant.source}</p></article>)}</div>
        {filteredPlants.length === 0 && <p>No matching plant entries.</p>}
      </div></section>
      <section className="section muted" id="glossary"><div className="content"><p className="eyebrow">Alphabetical</p><h2>Glossary</h2><dl className="glossary">{glossary.map(([term, meaning]) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}</dl></div></section>
      <References />
    </>
  )
}

export function Quiz() {
  const questions: { text: string; options: string[]; answer: string; explanation: string }[] = [
    { text: 'Which statement best describes hydroponics?', options: ['Soil is always required','Plants receive mineral nutrients in a water-based solution','Plants receive only sunlight and carbon dioxide'], answer: 'Plants receive mineral nutrients in a water-based solution', explanation: 'Growing media may support roots, but mineral nutrients come from the prepared solution.' },
    { text: 'What does EC primarily indicate?', options: ['The exact concentration of every nutrient','Overall ionic conductivity of the solution','Whether a solution has oxygen'], answer: 'Overall ionic conductivity of the solution', explanation: 'EC does not identify individual nutrient concentrations.' },
    { text: 'Which system commonly uses an air pump and air stone?', options: ['NFT','Ebb and Flow','DWC'], answer: 'DWC', explanation: 'Deep Water Culture commonly aerates the reservoir.' },
    { text: 'Why do roots need oxygen?', options: ['To make sugars through photosynthesis','For cellular respiration and active root function','To absorb light'], answer: 'For cellular respiration and active root function', explanation: 'Roots carry out cellular respiration and can be damaged by prolonged poor aeration.' },
  ]
  const [answers, setAnswers] = useState<(string | null)[]>(Array(questions.length).fill(null))
  const [revealed, setRevealed] = useState(false)
  const score = answers.reduce((total, answer, index) => total + (answer === questions[index].answer ? 1 : 0), 0)
  return (
    <>
      <PageHeading eyebrow="Self-check" title="Hydroponics Knowledge Quiz" intro="Choose one answer for each question. Explanations appear when you check the quiz." />
      <section className="section"><div className="content quiz">
        {questions.map((question, index) => (
          <fieldset key={question.text}><legend>{index + 1}. {question.text}</legend>
            {question.options.map((option) => <label key={option}><input type="radio" name={`q-${index}`} checked={answers[index] === option} onChange={() => { const next = [...answers]; next[index] = option; setAnswers(next); setRevealed(false) }} /><span>{option}</span></label>)}
            {revealed && <p className={answers[index] === question.answer ? 'correct' : 'incorrect'}>{answers[index] === question.answer ? 'Correct. ' : `Answer: ${question.answer}. `}{question.explanation}</p>}
          </fieldset>
        ))}
        <div className="quiz-actions"><button className="button primary" type="button" onClick={() => setRevealed(true)}>Check answers</button>{revealed && <p role="status" className="score">Score: {score} / {questions.length}</p>}</div>
      </div></section>
      <References />
    </>
  )
}
