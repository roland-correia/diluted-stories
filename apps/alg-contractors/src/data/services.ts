// Interior and exterior work: the scope ALG describes on their home page
// ("complete interior and exterior construction, design, and renovation
// services ... from initial planning to completion", "builds, refurbishments,
// and renovations for both residential and commercial clients").
export const building = [
  { title: 'Design', text: 'Planning and design for interior and exterior work.' },
  { title: 'Build', text: 'New construction work, inside and out.' },
  { title: 'Refurbishment', text: 'Bringing tired rooms and buildings up to date.' },
  { title: 'Renovation', text: 'Reworking homes and commercial spaces from planning to completion.' },
] as const;

// The six roofing services listed on their site. Their service pages contain only
// placeholder filler, so these are general descriptions of each roofing type,
// written for the redesign. CONFIRM the wording with ALG before launch.
export const roofing = [
  {
    slug: 'single-ply-roofing',
    name: 'Single ply roofing',
    summary: 'One flexible waterproof membrane for flat and low-pitched roofs.',
    what: 'A single layer of waterproof membrane, such as EPDM rubber, TPO or PVC, laid over the roof deck and insulation. The joints are bonded or heat welded.',
    suits: ['Flat and low-pitched roofs', 'Extensions and dormers', 'Larger commercial roofs'],
    ask: ['How the membrane will be fixed', 'Whether the roof needs to take foot traffic', 'How rainwater will drain'],
  },
  {
    slug: 'modified-bitumen-roofing',
    name: 'Modified bitumen roofing',
    summary: 'Bitumen sheets blended with polymers for extra flexibility.',
    what: 'Roofing sheets made from bitumen modified with polymers so it moves with temperature changes. They are fixed by torch, adhesive or a self-adhesive backing, often in more than one layer.',
    suits: ['Flat roofs on homes and businesses', 'Re-covering an existing flat roof', 'Roofs with details that need a flexible covering'],
    ask: ['Whether a flame-free method suits your building', 'The condition of the layers underneath', 'Whether the roof has enough fall to shed water'],
  },
  {
    slug: 'built-up-roofing',
    name: 'Built-up roofing',
    summary: 'Several bonded layers of felt and bitumen forming one tough covering.',
    what: 'Layers of roofing felt and bitumen bonded together on site into a single covering, usually finished with a mineral cap sheet or chippings.',
    suits: ['Flat roofs on commercial buildings', 'Flat roofs on residential blocks', 'Roofs where several layers of protection are wanted'],
    ask: ['Whether the structure can carry the weight', 'The state of the roof deck', 'Which surface finish to use'],
  },
  {
    slug: 'metal-roofing',
    name: 'Metal roofing',
    summary: 'Hard-wearing sheets or panels in metals such as steel, zinc or aluminium.',
    what: 'Sheets or panels of metal, such as coated steel, aluminium or zinc, fixed over a pitched or low-pitched roof.',
    suits: ['Pitched and low-pitched roofs', 'Extensions and garden rooms', 'Workshops and commercial units'],
    ask: ['Insulation against rain noise', 'How condensation will be controlled', 'Which metal and finish suit the building'],
  },
  {
    slug: 'vegetative-roofing',
    name: 'Vegetative roofing',
    summary: 'A planted green roof over a waterproof base.',
    what: 'A green roof: planting and growing medium laid over a waterproof membrane, root barrier and drainage layer.',
    suits: ['Flat and gently sloping roofs', 'Extensions overlooked from upper windows', 'Projects where planning favours greenery'],
    ask: ['Whether the structure can carry the load', 'What upkeep the planting will need', 'Any planning requirements'],
  },
  {
    slug: 'specialty-metal',
    name: 'Specialty metalwork',
    summary: 'Made-to-measure metal details, from flashings to feature roofs.',
    what: 'Metalwork shaped for a particular building, in metals such as copper, zinc or lead, for details including flashings, cladding and feature roofs.',
    suits: ['Flashings and weathering details', 'Bay, porch and dormer roofs', 'Feature cladding'],
    ask: ['Matching existing details', 'How the chosen metal will weather', 'Any conservation or heritage requirements'],
  },
] as const;

export const process = [
  { title: 'Tell us', text: 'Call, message or send the details of your home or commercial space.' },
  { title: 'Plan', text: 'The work is planned and designed before it starts.' },
  { title: 'Build', text: 'Interior and exterior work, managed through to completion.' },
  { title: 'Finish', text: 'Careful attention to the details that finish a space.' },
] as const;
