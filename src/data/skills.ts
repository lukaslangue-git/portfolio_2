export type SkillLevel = 'autonome' | 'confortable' | 'progression' | 'initiation';

/** Mapping nom → niveau. Modifier ici pour changer le niveau d'une compétence. */
export const skillLevels: Record<string, SkillLevel> = {
  // Langages
  'TypeScript':  'autonome',
  'HTML / CSS':  'autonome',
  'JavaScript':  'confortable',
  'Python':      'progression',
  'SQL':         'progression',
  'Java':        'initiation',

  // Frameworks
  'React':       'autonome',
  'Tailwind':    'autonome',
  'Node.js':     'confortable',
  'Astro':       'confortable',
  'Next.js':     'progression',
  'Express':     'progression',

  // Outils dev
  'Git':         'autonome',
  'VS Code':     'autonome',
  'GitHub':      'confortable',
  'Docker':      'progression',
  'Figma':       'progression',
  'Linux':       'progression',

  // Bureautique
  'Excel':       'confortable',
  'Word':        'confortable',
  'PowerPoint':  'confortable',
  'Notion':      'confortable',
};

/** Rayon SVG correspondant à chaque niveau (utilisé dans Skills.astro). */
export const levelToRadius: Record<SkillLevel, number> = {
  autonome:    7,
  confortable: 5.5,
  progression: 4,
  initiation:  3,
};
