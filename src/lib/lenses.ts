import type { LensType } from '@/lib/types';

export const lenses: LensType[] = [
  {
    id: '1',
    name: 'Single Vision',
    description: 'Single vision lenses are the most common type of prescription lens, designed to correct for a single focal distance. They can correct for nearsightedness (myopia), farsightedness (hyperopia), or astigmatism.',
    benefits: ['Clear vision at one distance (near, intermediate, or far)', 'Wide field of view', 'Most affordable option'],
    image: 'lens-1',
  },
  {
    id: '2',
    name: 'Bifocal Lenses',
    description: 'Bifocal lenses have two distinct optical powers, one for distance vision (in the upper part of the lens) and one for near vision (in the lower part). A visible line separates the two sections.',
    benefits: ['Corrects for both near and distance vision in one pair of glasses', 'No need to switch between reading and distance glasses', 'Often more affordable than progressive lenses'],
    image: 'lens-2',
  },
  {
    id: '3',
    name: 'Progressive Lenses',
    description: 'Progressive lenses offer a seamless transition between multiple focal distances (distance, intermediate, and near). Unlike bifocals, they have no visible lines, providing a more youthful appearance.',
    benefits: ['Smooth transition between all viewing distances', 'No distracting "image jump" or lines', 'Modern, aesthetically pleasing design'],
    image: 'lens-3',
  },
  {
    id: '4',
    name: 'Blue Light Filtering',
    description: 'These lenses have a special coating that filters out a portion of the blue light emitted from digital screens. This can help reduce eye strain and fatigue from prolonged computer, tablet, or smartphone use.',
    benefits: ['May reduce digital eye strain and fatigue', 'Can help improve sleep patterns', 'Available for both prescription and non-prescription lenses'],
    image: 'lens-4',
  },
];
