export const projects = [
  {
    id: 'crah-retrofit',
    title: 'CRAH Replacement in an Operating Data Hall',
    type: 'Live retrofit',
    description:
      'Illustrative live data hall CRAH replacement, with 60 kW sensible design duty, chilled-water connections and a 3D walkthrough.',
    specificationLabel: 'Illustrative design specifications',
    specifications: [
      ['Sensible design duty', '60 kW'],
      ['Design airflow', '12,000 m³/h'],
      ['CHW supply / return', '12 / 18 °C'],
      ['Design CHW flow', '2.39 L/s'],
    ],
    image: 'project-crah.webp',
    system: 'CRAH & chilled water',
    model: 'crah',
    alt: 'CRAH cabinet with its access panel open',
    summary:
      'Replace perimeter cooling units within an agreed changeover window.',
    role: 'Mechanical installation and commissioning support',
    scope:
      'Set the replacement CRAH units, connect chilled-water branches and condensate drains, and coordinate tie-ins with the controls team.',
    constraint:
      'Maintain cooling to operating racks during the agreed change window. Coordinate isolations, monitoring and rollback with the site team.',
    evidence:
      'Review the method statement, record unit start-up and water-flow readings, and document handover.',
  },
  {
    id: 'electrical-fitout',
    description:
      'Illustrative data centre electrical distribution fit-out with switchgear, busduct and overhead cable routing in an interactive model.',
    specificationLabel: 'Illustrative model inventory',
    specifications: [
      ['Switchgear cabinets', '12 modeled'],
      ['Overhead busduct trunk', '1 modeled'],
    ],
    title: 'Data Centre Electrical Distribution Fit-Out',
    type: 'New build',
    image: 'reference-switchgear.jpg',
    sector: 'Data Centres',
    model: 'electrical',
    alt: 'Reference photo of main electrical distribution switchgear',
    summary:
      'Install low-voltage switchgear and route feeders through a dedicated electrical room.',
    role: 'Electrical installation and commissioning support',
    scope:
      'Set the switchgear and feeder cabinets, install busduct and cable ladders, and terminate and label the distribution circuits.',
    constraint:
      'Coordinate overhead routing with other trades. Preserve switchgear service clearances, cable bend radii and safe access.',
    evidence:
      'Review inspection records, circuit identification, continuity and insulation test results before handover.',
  },
  {
    id: 'cleanroom-fitout',
    description:
      'Illustrative electronics cleanroom installation with airlock, ceiling filtration and low-level returns in an interactive 3D model.',
    specificationLabel: 'Illustrative model inventory',
    specifications: [
      ['FFU assemblies', '27 modeled'],
      ['ESD workstations', '6 modeled'],
      ['Airlock doors', '2 modeled'],
      ['Low-level return grilles', '4 modeled'],
    ],
    title: 'Electronics Manufacturing Cleanroom Fit-Out',
    type: 'New build',
    image: 'reference-cleanroom-interior.jpg',
    sector: 'Electronics Manufacturing',
    model: 'cleanroom',
    alt: 'Reference photo of a cleanroom with ceiling filtration',
    summary:
      'Fit out a controlled production area with filtered supply air, sealed partitions and an airlock.',
    role: 'Cleanroom installation and commissioning support',
    scope:
      'Fit sealed panels and glazed partitions, install airlock doors, fan filter units and return grilles, and coordinate the ESD workstations.',
    constraint:
      'Coordinate filtration, ducts and lighting above the ceiling. Protect clean-zone boundaries, seal penetrations and preserve maintenance access.',
    evidence:
      'Review airflow, room pressure and particle count records against the project acceptance criteria.',
  },
];
