export interface Formation {
  id: number;
  titre: string;
  etablissement: string;
  lieu: string;
  date_debut: string;
  date_fin: string | null;
  description: string;
  niveau: string;
  competences: string[];
  en_cours: boolean;
  visible: boolean;
}

export const formations: Formation[] = [
  {
    id: 1,
    titre: 'BUT Informatique',
    etablissement: 'IUT - Institut Universitaire de Technologie',
    lieu: 'Amiens',
    date_debut: '2023-09-01',
    date_fin: null,
    description: "Formation complète en informatique couvrant le développement logiciel, les bases de données, les réseaux et la gestion de projets. Acquisition de compétences techniques et pratiques à travers des projets concrets et des travaux en équipe.",
    niveau: '2ème année de BUT',
    competences: ['Développement Web', 'Bases de données', 'Programmation', 'Gestion de projets'],
    en_cours: true,
    visible: true
  },
  {
    id: 2,
    titre: 'CQP OPAH',
    etablissement: 'Cariwood',
    lieu: 'Beauvais',
    date_debut: '2023-01-01',
    date_fin: '2024-06-30',
    description: "Certificat de Qualification Professionnelle Opérateur de Parcours Acrobatiques en Hauteur. Formation professionnelle permettant d'encadrer et de sécuriser les activités d'accrobranche et parcours aventure.",
    niveau: 'Opérateur de Parcours Acrobatiques en Hauteur',
    competences: ['Sécurité', 'Encadrement', 'Accrobranche', 'Gestion de groupe'],
    en_cours: false,
    visible: true
  }
];
