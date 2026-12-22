export type System = {
  id: string
  name: string
  shortName: string
  idea: string
  pump: string
  components: string[]
  advantages: string[]
  limitations: string[]
  crops: string
  maintenance: string
}

export const systems: System[] = [
  {
    id: 'kratky',
    name: 'Kratky Method',
    shortName: 'Kratky',
    idea: 'A passive system in which plants are held above a reservoir. As water and nutrients are used, the level falls and increases the air space around the roots.',
    pump: 'No pump normally required',
    components: ['Covered reservoir', 'Net pot or lid opening', 'Growing medium', 'Seedling', 'Nutrient solution'],
    advantages: ['Simple', 'No moving parts', 'Useful for demonstrating passive growing'],
    limitations: ['Limited control', 'Solution chemistry changes as water is used', 'Less suitable for a large, continuously growing crop'],
    crops: 'Leafy greens and herbs are common beginner examples.',
    maintenance: 'Keep the reservoir light-proof, inspect roots and solution level, and follow crop and product guidance.',
  },
  {
    id: 'dwc',
    name: 'Deep Water Culture',
    shortName: 'DWC',
    idea: 'Roots remain suspended in aerated nutrient solution. A water-resistant air pump and air stone help maintain dissolved oxygen.',
    pump: 'Air pump commonly used; no water pump in simple designs',
    components: ['Reservoir', 'Plant holder', 'Air pump', 'Air stone and tubing', 'Nutrient solution'],
    advantages: ['Simple active system', 'Direct access to water and nutrients', 'Reservoir can moderate temperature'],
    limitations: ['Warm solution can hold less oxygen', 'Root disease can spread in a shared reservoir', 'Pump or aeration failure can become serious'],
    crops: 'Leafy greens and compact herbs are common examples.',
    maintenance: 'Monitor temperature and oxygen, clean equipment, inspect roots, and maintain an uninterrupted air supply.',
  },
  {
    id: 'nft',
    name: 'Nutrient Film Technique',
    shortName: 'NFT',
    idea: 'A shallow stream of solution flows down slightly sloped channels and returns to a reservoir. Roots occupy the channel while upper roots remain exposed to air.',
    pump: 'Water pump required',
    components: ['Reservoir', 'Submersible pump', 'Sloped channels', 'Inlet and return tubing'],
    advantages: ['Efficient reuse of solution', 'Clear roots and channel access', 'Works well for many leafy crops'],
    limitations: ['Flow interruption can quickly stress roots', 'Channels require suitable slope and flow', 'Long channels can create uneven conditions'],
    crops: 'Leaf lettuce and many herbs can suit NFT when channel, flow, and crop size are appropriate.',
    maintenance: 'Check pump and return flow, prevent channel blockage, inspect roots, and clean channels between crops.',
  },
  {
    id: 'ebb-flow',
    name: 'Ebb and Flow',
    shortName: 'Ebb and Flow',
    idea: 'A pump periodically floods a growing tray with nutrient solution. The solution then drains back to a reservoir, exposing roots to air between cycles.',
    pump: 'Water pump and timer or controller',
    components: ['Reservoir', 'Flood tray', 'Pump', 'Timer/controller', 'Drain line', 'Growing medium'],
    advantages: ['Roots receive solution and air in cycles', 'Flexible growing tray layout', 'Can support varied pot sizes'],
    limitations: ['Flood and drain reliability is essential', 'Growing medium and tray require correct drainage', 'Timers, pumps, or blocked drains can fail'],
    crops: 'Leafy crops, herbs, and flowering or fruiting plants may be grown in suitable tray and medium setups.',
    maintenance: 'Test flood height and drain time, clean outlets, adjust cycles for crop and medium, and inspect pump operation.',
  },
  {
    id: 'drip',
    name: 'Drip System',
    shortName: 'Drip',
    idea: 'A pump sends nutrient solution through tubing to emitters that deliver solution to individual plants. Designs may recirculate or drain to waste.',
    pump: 'Water pump required',
    components: ['Reservoir', 'Pump', 'Main tubing', 'Emitters', 'Growing medium', 'Return line if recirculating'],
    advantages: ['Can deliver solution to individual plants', 'Adjustable emitter layout', 'Suitable for several crop scales'],
    limitations: ['Emitters may clog', 'Uneven delivery is possible', 'More tubing and monitoring than simple systems'],
    crops: 'Drip systems are used for leafy crops and larger plants where individual delivery is useful.',
    maintenance: 'Inspect every emitter, flush lines, remove algae and scale, and monitor solution use and drainage.',
  },
]

export const plants = [
  { name: 'Leaf lettuce', systems: 'Kratky, DWC, NFT', fit: 'Common beginner crop; compact roots and a relatively short growing cycle.', source: 'Check crop-specific extension guidance for local climate and cultivar requirements.' },
  { name: 'Basil', systems: 'DWC, NFT, Drip', fit: 'Can suit several recirculating systems; give it adequate light and maintain clean roots.', source: 'Growth, nutrient, and environmental settings vary by cultivar and system.' },
  { name: 'Spinach', systems: 'DWC, NFT, Ebb and Flow', fit: 'A cool-season crop that may perform poorly under hot conditions; suitable system flow matters.', source: 'Consult local crop guidance for temperature and production timing.' },
  { name: 'Swiss chard', systems: 'DWC, Ebb and Flow, Drip', fit: 'A larger leafy crop that needs adequate root and canopy space.', source: 'Plan spacing and support from the chosen variety and growing system.' },
  { name: 'Strawberries', systems: 'NFT, Drip', fit: 'Often grown in controlled production; consider support, light, pollination, and drainage.', source: 'Variety and production system guidance are strongly crop-dependent.' },
  { name: 'Tomato', systems: 'Drip, Ebb and Flow', fit: 'A larger, long-season crop requiring support, pollination management, and close monitoring.', source: 'Use a reliable horticultural source for the selected variety and environment.' },
]
