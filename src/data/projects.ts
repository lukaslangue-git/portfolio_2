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
    name: "Portfolio Personnel",
    description: "Site portfolio moderne avec Vue 3, animations avancées et design responsive",
    date_start: "2024-11-01",
    date_end: "2024-11-26",
    technologies: ["Vue 3", "Vite", "CSS3", "JavaScript"],
    github_url: "https://github.com/votre-username/portfolio",
    demo_url: "https://votre-portfolio.com",
    images: [
      "/img/projects/portfolio-1.jpg",
      "/img/projects/portfolio-2.jpg",
      "/img/projects/portfolio-3.jpg"
    ],
    visible: true
  },
  {
    id: 2,
    name: "Application de Gestion",
    description: "Application web pour gérer des projets et des tâches avec authentification",
    date_start: "2024-06-01",
    date_end: "2024-09-15",
    technologies: ["Vue 3", "Node.js", "Express", "MongoDB"],
    github_url: "https://github.com/votre-username/gestion-app",
    demo_url: null,
    images: [
      "/img/projects/gestion-1.jpg",
      "/img/projects/gestion-2.jpg"
    ],
    visible: true
  },
  {
    id: 3,
    name: "Blog Technique",
    description: "Blog avec système de commentaires et d'articles en markdown",
    date_start: "2023-12-01",
    date_end: "2024-03-30",
    technologies: ["Vue 3", "Nuxt 3", "Tailwind CSS", "Markdown"],
    github_url: "https://github.com/votre-username/tech-blog",
    demo_url: "https://votre-blog.com",
    images: [
      "/img/projects/blog-1.jpg",
      "/img/projects/blog-2.jpg",
      "/img/projects/blog-3.jpg",
      "/img/projects/blog-4.jpg"
    ],
    visible: true
  },
  {
    id: 4,
    name: "E-commerce",
    description: "Boutique en ligne avec panier, paiement et gestion des commandes",
    date_start: "2023-06-01",
    date_end: "2023-11-30",
    technologies: ["React", "Next.js", "Stripe", "PostgreSQL"],
    github_url: "https://github.com/votre-username/ecommerce",
    demo_url: null,
    images: [
      "/img/projects/ecommerce-1.jpg",
      "/img/projects/ecommerce-2.jpg"
    ],
    visible: true
  },
  {
    id: 5,
    name: "Jeu JavaScript",
    description: "Jeu de plateforme en 2D créé avec HTML5 Canvas",
    date_start: "2022-03-01",
    date_end: "2022-06-15",
    technologies: ["JavaScript", "HTML5 Canvas", "CSS3"],
    github_url: "https://github.com/votre-username/js-game",
    demo_url: "https://votre-jeu.com",
    images: [
      "/img/projects/game-1.jpg",
      "/img/projects/game-2.jpg",
      "/img/projects/game-3.jpg"
    ],
    visible: true
  },
  {
    id: 6,
    name: "Application Météo",
    description: "Application de prévisions météo avec géolocalisation",
    date_start: "2021-09-01",
    date_end: "2021-12-20",
    technologies: ["JavaScript", "API REST", "CSS3"],
    github_url: "https://github.com/votre-username/weather-app",
    demo_url: "https://votre-meteo.com",
    images: [
      "/img/projects/weather-1.jpg",
      "/img/projects/weather-2.jpg"
    ],
    visible: true
  }
];
