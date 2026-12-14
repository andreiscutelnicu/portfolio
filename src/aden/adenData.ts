const adenImage = (name: string) => ({
  src: `/aden/${name}.webp`,
  srcSet: `/aden/${name}-800.webp 800w, /aden/${name}.webp 1344w`,
})

export const sites = [
  {
    number: '01',
    name: 'The Threshold',
    kind: 'Western gate · 1,180 m',
    image: adenImage('threshold'),
    sizes: '(max-width: 760px) 92vw, 55vw',
    className: 'aden-site--feature',
  },
  {
    number: '02',
    name: 'The Salt Quarter',
    kind: 'Harbour citadel · 2 days east',
    image: adenImage('salt-citadel'),
    sizes: '(max-width: 760px) 92vw, 38vw',
    className: '',
  },
  {
    number: '03',
    name: 'The Last Watch',
    kind: 'The high keep · 3,960 m',
    image: adenImage('last-watch'),
    sizes: '(max-width: 760px) 92vw, 38vw',
    className: '',
  },
]

export const chronicles = [
  {
    number: '01',
    chapter: 'THE WESTERN REACH',
    title: 'The stones that point nowhere.',
    description:
      'Every stone faces a different horizon. The old guides called the circle a compass for a country that no longer exists.',
    detail: 'FIELD NOTE 03 · 6 MIN READ',
    image: adenImage('stone-circle'),
    caption: 'PLATE 03 / THE WESTERN REACH',
  },
  {
    number: '02',
    chapter: 'THE HIGH QUARTER',
    title: 'A light left burning.',
    description:
      'The road climbs through the cloud to a city no one claims. At dusk, its upper windows hold a color no sky has, and no one volunteers to put the lamps out.',
    detail: 'FIELD NOTE 11 · 4 MIN READ',
    image: adenImage('spire-citadel'),
    caption: 'PLATE 11 / THE HIGH QUARTER',
  },
  {
    number: '03',
    chapter: 'THE PILGRIM ROAD',
    title: 'The pilgrim’s last letter.',
    description:
      'Written in the shadow of the aqueduct, it survived the rain and the long walk out. The final line names a place the mapmakers have never agreed upon.',
    detail: 'FIELD NOTE 18 · 8 MIN READ',
    image: adenImage('pilgrim-aqueduct'),
    caption: 'PLATE 18 / THE PILGRIM ROAD',
  },
]

export const watches = [
  {
    id: 'dusk',
    label: 'Dusk',
    time: '18:42',
    constellation: 'THE PILGRIM’S LANTERN',
    title: 'One light, facing west.',
    description:
      'The first star appears above the western gate. Travelers once followed it until the road fell away.',
    bearing: 'WEST · 261°',
  },
  {
    id: 'night',
    label: 'Deep night',
    time: '02:16',
    constellation: 'THE BROKEN CROWN',
    title: 'A crown with no king.',
    description:
      'Seven pale points hang above the old quarter. The eighth is said to return only for the homesick.',
    bearing: 'NORTH · 014°',
  },
  {
    id: 'dawn',
    label: 'Before dawn',
    time: '04:51',
    constellation: 'THE SLEEPING GIANT',
    title: 'The mountain turns.',
    description:
      'For a moment before morning, the stars settle into the outline of something too large to name.',
    bearing: 'EAST · 086°',
  },
] as const

export const listeningSites = [
  {
    id: 'bell-stone',
    label: 'The Bell Stone',
    coordinates: '39° 21′ N / 12° 04′ E',
    signal: 'A faint metallic pulse beneath the rain.',
    detail:
      'The first stone answers only after dusk. Put your ear to the western face and wait for the ground to remember its name.',
    strength: '72%',
    position: { left: '22%', top: '35%' },
  },
  {
    id: 'ash-cairn',
    label: 'Ash Cairn',
    coordinates: '39° 18′ N / 12° 11′ E',
    signal: 'Warmth held in a cold arrangement of stone.',
    detail:
      'No fire has burned here for a century. Still, the centre stone keeps the temperature of a hand that has just left it.',
    strength: '91%',
    position: { left: '56%', top: '23%' },
  },
  {
    id: 'water-mark',
    label: 'The Water Mark',
    coordinates: '39° 12′ N / 12° 19′ E',
    signal: 'A low tone travelling upstream.',
    detail:
      'The river carries the sound away from the sea. Follow it inland until the reeds stop moving and the old road begins again.',
    strength: '48%',
    position: { left: '74%', top: '63%' },
  },
  {
    id: 'last-lantern',
    label: 'The Last Lantern',
    coordinates: '39° 07′ N / 12° 08′ E',
    signal: 'A point of light with no visible source.',
    detail:
      'It appears once every thirteen nights above the southern ridge. The maps call it a star. The shepherds do not.',
    strength: '64%',
    position: { left: '34%', top: '76%' },
  },
] as const
