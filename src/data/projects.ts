export interface Project {
  id: number;
  name: string;
  description: string;
  date_start: string;
  date_end: string | null;
  technologies: string[];
  github_url: string | null;
  demo_url: string | null;
  images: string[];
  visible: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    name: "Assistant Conversationnel IA Local (RAG)",
    description: "Conception et développement d'un prototype de chatbot d'entreprise fonctionnant à 100% en local pour garantir la confidentialité. Intégration d'une architecture RAG avec découpage des documents (chunking), indexation et recherche d'informations par pertinence textuelle (TF-IDF et similarité cosinus), et double sécurité anti-hallucination par un système de filtrage et de prompts stricts.",
    date_start: "2026-02-01",
    date_end: "2026-03-13",
    technologies: ["Python", "Ollama", "Phi-3 Mini", "TF-IDF", "MD5 Hash"],
    github_url: null,
    demo_url: null,
    images: [
      "/projects/rag/chatbot-demo1.png",
      "/projects/rag/chatbot-demo2.png"
    ],
    visible: true
  },
  {
    id: 2,
    name: "Infrastructure de Stockage Centralisée & Sécurisée",
    description: "Mise en place d'un environnement virtualisé pour centraliser, organiser et sécuriser les fichiers d'une structure informatique. Configuration de pools et datasets logiques, gestion granulaire des droits d'accès des utilisateurs via le protocole SMB, déploiement de la plateforme cloud privée Nextcloud pour l'accès web, et automatisation d'une stratégie de sauvegarde régulière avec rsync.",
    date_start: "2026-01-19",
    date_end: "2026-01-31",
    technologies: ["TrueNAS", "Nextcloud" , "VirtualBox"],
    github_url: null,
    demo_url: null,
    images: [
      "/projects/storage/storage-dashboard.png",
      "/projects/storage/datasets.png",
      "/projects/storage/smb-shares.png",
      "/projects/storage/nextcloud.png"
    ],
    visible: true
  },
  {
    id: 3,
    name: "Gestion et Optimisation d'un Réseau Métropolitain",
    description: "Application C# (IHM) connectée à une base MySQL (MCD/MLD) pour le métro de Milan. Implémentation de Dijkstra pour calculer l'itinéraire via deux critères : temps rapide ou confort. Le système intègre la gestion des stations HS (HashSet) et un module PMR filtrant les parcours accessibles avec mise à jour des données sources.",
    date_start: "2025-02-19",
    date_end: "2025-05-19",
    technologies: ["C#", "MySQL", "Visual Studio"],
    github_url: null,
    demo_url: null,
    images: [],
    visible: true
  },
  {
    id: 4,
    name: "The Deadly Maze",
    description: "Développement d'un jeu de survie en 2D avec génération de labyrinthe et gestion dynamique des collisions. Implémentation d'un algorithme de déplacement d'ennemis autonomes avec timers de désactivation, génération aléatoire de bonus à effets multiples (vitesse, affaiblissement, ralentissement), intégration de musique en boucle (Windows Media Player)et d'un système complet de gestion, sauvegarde et chargement de parties utilisateurs.",
    date_start: "2024-03-01", // Période indicative de BUT 1/2 à ajuster au besoin
    date_end: "2024-06-01",
    technologies: ["C#", "Windows Forms", "Graphes", "Windows Media Player API"],
    github_url: null,
    demo_url: null,
    images: [],
    visible: true
  }
];