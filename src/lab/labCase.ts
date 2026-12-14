export type SpecimenKind = 'sphere' | 'cube' | 'cone' | 'torus' | 'prism'

export const SPECIMENS = [
  {
    kind: 'sphere',
    number: '0101',
    name: 'Sphere',
    family: 'Curved solid',
    summary: 'One continuous surface, lit from above. The radial gradient does all the modelling.',
    specs: [
      ['Faces', '1'],
      ['Edges', '0'],
      ['Symmetry', 'Full rotational'],
    ],
  },
  {
    kind: 'cube',
    number: '0206',
    name: 'Cube',
    family: 'Platonic solid',
    summary: 'Three visible faces, three flat values. Isometric, so every edge keeps its true length.',
    specs: [
      ['Faces', '6'],
      ['Edges', '12'],
      ['Symmetry', 'Octahedral'],
    ],
  },
  {
    kind: 'cone',
    number: '0312',
    name: 'Cone',
    family: 'Curved solid',
    summary: 'A linear gradient across the flank and an ellipse for the base. Two shapes, one convincing volume.',
    specs: [
      ['Faces', '2'],
      ['Edges', '1'],
      ['Symmetry', 'Axial'],
    ],
  },
  {
    kind: 'torus',
    number: '0427',
    name: 'Torus',
    family: 'Surface of revolution',
    summary: 'A single ellipse with a heavy gradient stroke. The hole is just the stroke stopping.',
    specs: [
      ['Faces', '1'],
      ['Genus', '1'],
      ['Symmetry', 'Axial'],
    ],
  },
  {
    kind: 'prism',
    number: '0533',
    name: 'Prism',
    family: 'Polyhedron',
    summary: 'A triangular cross-section pushed back in depth. The signal face marks the light side.',
    specs: [
      ['Faces', '5'],
      ['Edges', '9'],
      ['Symmetry', 'Dihedral'],
    ],
  },
] as const satisfies readonly {
  kind: SpecimenKind
  number: string
  name: string
  family: string
  summary: string
  specs: readonly (readonly [string, string])[]
}[]
