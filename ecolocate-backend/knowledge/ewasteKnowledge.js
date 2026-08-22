// Curated knowledge base for the EcoLocate AI Assistant's RAG pipeline.
// Each entry is a self-contained chunk: short enough to embed and retrieve
// cleanly, long enough to actually answer a question on its own.
//
// To add more knowledge later: just add another { id, topic, text } entry
// and delete data/knowledge-embeddings.json so it gets rebuilt on next start.

export const KNOWLEDGE_CHUNKS = [
  {
    id: 'lead',
    topic: 'Lead',
    text: 'Lead is found in older CRT monitors and TVs, some solder on circuit boards, and battery components. It is a neurotoxin — improper disposal lets it leach into soil and groundwater, where it can cause developmental and nervous system damage, especially in children. Authorized recyclers extract and contain lead safely instead of letting it enter landfills.',
  },
  {
    id: 'mercury',
    topic: 'Mercury',
    text: 'Mercury is used in some older flat-panel display backlights, thermostats, and switches. It is highly toxic even in small amounts, can vaporize at room temperature, and bioaccumulates in fish and the food chain when it enters waterways. E-waste containing mercury needs specialized handling, not regular trash disposal.',
  },
  {
    id: 'cadmium',
    topic: 'Cadmium',
    text: 'Cadmium appears in rechargeable nickel-cadmium (NiCd) batteries, older circuit boards, and some plastics as a stabilizer or pigment. It is a known carcinogen and is toxic to kidneys. When e-waste is burned or dumped improperly, cadmium can contaminate soil and air.',
  },
  {
    id: 'lithium',
    topic: 'Lithium batteries',
    text: 'Lithium-ion batteries power most modern phones, laptops, and power banks. They are not toxic in the way lead or mercury are, but damaged or crushed lithium batteries can short-circuit, overheat, and catch fire — a major hazard in regular trash and recycling trucks. They must be dropped off separately at facilities equipped to handle them.',
  },
  {
    id: 'plastics',
    topic: 'Plastics in e-waste',
    text: 'Electronics casings and components use various plastics, some of which contain brominated flame retardants. When burned informally (a common practice in unregulated e-waste processing), these release toxic dioxins and furans into the air. Proper recycling separates and processes these plastics safely rather than incinerating them.',
  },
  {
    id: 'copper',
    topic: 'Copper',
    text: 'Copper is one of the most recoverable materials in e-waste, found in wiring, circuit boards, and motors. It is not particularly hazardous but is economically valuable to recover — recycling copper uses far less energy than mining and refining new copper ore.',
  },
  {
    id: 'gold-silver',
    topic: 'Gold and silver',
    text: 'Small amounts of gold and silver are used in circuit board connectors and contacts because of their excellent conductivity and corrosion resistance. They are not hazardous, but recovering them from e-waste is a key economic incentive for formal recycling — a ton of circuit boards can contain far more gold than a ton of mined ore. Exact recoverable quantities vary by device and should only be presented as estimates unless backed by reliable device-specific data.',
  },
  {
    id: 'improper-disposal-harm',
    topic: 'Why improper disposal is harmful',
    text: 'Throwing electronics in regular trash sends them to landfills or informal scrapyards, where heavy metals and toxic compounds can leach into soil and groundwater, or release toxic fumes if burned to recover metals. This affects both environmental health and the health of waste-pickers who informally process e-waste without protective equipment.',
  },
  {
    id: 'recycling-process',
    topic: 'How e-waste recycling works',
    text: 'At an authorized facility, devices are typically sorted, manually disassembled to remove batteries and hazardous components, then mechanically shredded. Materials are separated (metals, plastics, glass) using magnets, eddy currents, and other processes, and sent to specialized processors to recover and reuse the raw materials.',
  },
  {
    id: 'authorized-facilities',
    topic: 'Why authorized facilities matter',
    text: 'Authorized/verified facilities follow safety and environmental regulations for handling hazardous materials, and are audited or licensed to do so. Informal scrap dealers may accept e-waste too, but often use unsafe methods like open burning or acid leaching to extract valuable metals, causing serious pollution and health risks to workers.',
  },
  {
    id: 'what-counts-as-ewaste',
    topic: 'What counts as e-waste',
    text: 'E-waste includes any discarded device with a battery or plug: smartphones, laptops, desktops, tablets, monitors, TVs, printers, chargers, batteries, and other electronics. Even a device that "still works" but is no longer wanted should go to a recycling facility or a donation channel rather than the trash.',
  },
  {
    id: 'ecolocate-points',
    topic: 'How EcoLocate recycling points work',
    text: 'When a consumer drops off a device at a facility through EcoLocate, they submit a recycling request with the device details. The facility or admin verifies that the device was actually deposited, and only then are recycling points awarded to the consumer\'s account — this prevents fraudulent claims and keeps the reward system trustworthy.',
  },
];
