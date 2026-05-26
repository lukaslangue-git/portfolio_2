export interface Competence {
  id: number;
  titre: string;
  objectif: string;
  exemple: string;
  projetId: number | null;
  projetLabel: string | null;
}

export const competences: Competence[] = [
  {
    id: 1,
    titre: "Réaliser un développement d'application",
    objectif: "Concevoir, coder, tester et maintenir des solutions robustes et évolutives.",
    exemple: "Développement d'applications de bureau (IHM en C#) et intégration d'architectures modernes (Python / RAG).",
    projetId: 1,
    projetLabel: "Assistant IA Local (RAG)",
  },
  {
    id: 2,
    titre: "Optimiser des applications",
    objectif: "Analyser la complexité algorithmique et choisir les structures de données adaptées.",
    exemple: "Implémentation de l'algorithme de Dijkstra pour le calcul d'itinéraires selon des critères de temps ou de confort.",
    projetId: 3,
    projetLabel: "Réseau Métropolitain",
  },
  {
    id: 3,
    titre: "Administrer des systèmes informatiques communicants",
    objectif: "Installer, configurer et sécuriser des infrastructures réseaux et des services serveurs.",
    exemple: "Déploiement et virtualisation d'environnements de stockage centralisés (TrueNAS, Nextcloud, SMB).",
    projetId: 2,
    projetLabel: "Infrastructure Stockage",
  },
  {
    id: 4,
    titre: "Gérer des données de l'entreprise",
    objectif: "Modéliser, concevoir et administrer des bases de données relationnelles ou non-relationnelles.",
    exemple: "Conception complète (Dictionnaire de données, MCD, MLD) et exploitation de bases MySQL.",
    projetId: 3,
    projetLabel: "Réseau Métropolitain",
  },
  {
    id: 5,
    titre: "Conduire un projet",
    objectif: "Planifier, manager une équipe, adopter des méthodologies agiles et suivre l'état d'avancement des livrables.",
    exemple: "Organisation du travail en équipe et répartition des tâches via Trello sur plusieurs projets de BUT.",
    projetId: null,
    projetLabel: null,
  },
  {
    id: 6,
    titre: "Collaborer au sein d'une équipe informatique",
    objectif: "S'intégrer dans un environnement professionnel, communiquer efficacement et restituer ses travaux.",
    exemple: "Travail collaboratif en équipe projet et missions techniques menées à bien en entreprise.",
    projetId: null,
    projetLabel: null,
  },
];
