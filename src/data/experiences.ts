export interface Experience {
  id: number;
  poste: string;
  entreprise: string;
  lieu: string;
  date_debut: string;
  date_fin: string | null;
  description: string;
  technologies: string[];
  missions: string[];
  en_cours: boolean;
  visible: boolean;
}

export const experiences: Experience[] = [
  {
    id: 1,
    poste: 'Développeur Full Stack',
    entreprise: 'Freelance',
    lieu: 'Remote',
    date_debut: '2024-01-01',
    date_fin: null,
    description: "Développement d'applications web modernes avec Vue.js, Node.js et bases de données relationnelles. Conception et réalisation de solutions complètes pour divers clients.",
    technologies: ['Vue.js', 'Node.js', 'Express', 'MySQL', 'MongoDB', 'Git'],
    missions: [
      "Développement d'applications web responsive",
      'Conception et optimisation de bases de données',
      "Intégration d'APIs REST",
      "Déploiement et maintenance d'applications"
    ],
    en_cours: true,
    visible: true
  },
  {
    id: 2,
    poste: 'Opérateur Parcours Aventure',
    entreprise: 'Cariwood',
    lieu: 'Beauvais',
    date_debut: '2023-01-01',
    date_fin: '2024-06-30',
    description: "Encadrement et sécurisation des activités d'accrobranche. Gestion des groupes et maintien des installations en conformité avec les normes de sécurité.",
    technologies: [],
    missions: [
      'Accueil et encadrement des visiteurs',
      'Contrôle et sécurisation des équipements',
      'Animation et gestion de groupes',
      'Maintenance préventive des installations'
    ],
    en_cours: false,
    visible: true
  }
];
