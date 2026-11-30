/** Open positions. Add an entry here to publish a new job page in both languages. */
export const jobs = [
  {
    id: 'assembler',
    slug: { en: 'assembler', fr: 'assembleur' },
    title: { en: 'Assembler', fr: 'Assembleur' },
    type: { en: 'Full-time, permanent', fr: 'Temps plein, permanent' },
    description: {
      en: [
        'Assemble components with precision and attention to detail.',
        'Ensure receipt and dispatch of products to maintain production flow.',
        'Package finished products for shipping or storage.',
        'Adhere to all safety standards and operational guidelines.',
        'Report any safety issues or concerns directly to the Team Leader.',
        'Ensure security and accuracy throughout the entire production process.',
      ],
      fr: [
        'Assembler des composants avec précision et souci du détail.',
        "Assurer la réception et l'expédition des produits pour maintenir le flux de production.",
        'Emballer les produits finis pour envoi ou stockage.',
        'Respecter toutes les normes de sécurité et les directives opérationnelles.',
        "Signaler tout problème de sécurité ou toute préoccupation directement au chef d'équipe.",
        'Assurer la sécurité et la précision tout au long du processus de production.',
      ],
    },
    skills: {
      en: [
        'Ability to work and communicate effectively as part of a team.',
        'Ability to stand for extended periods.',
        'Strong math and measuring skills for accurate assembly and cutting.',
        'Ability to prioritize and manage tasks independently in a fast-paced environment.',
        'Previous experience in production, assembly, or a related field is preferred.',
        'Familiarity with safety procedures in a manufacturing environment.',
      ],
      fr: [
        "Capacité à travailler et à communiquer efficacement au sein d'une équipe.",
        'Capacité à rester debout pendant de longues périodes.',
        'Solides compétences en mathématiques et en mesure pour un assemblage et un découpage précis.',
        'Capacité à établir des priorités et à gérer des tâches de manière autonome dans un environnement en constante évolution.',
        "Une expérience préalable dans le domaine de la production, de l'assemblage ou dans un domaine connexe est préférable.",
        'Familiarité avec les procédures de sécurité dans un environnement de production.',
      ],
    },
    experience: { en: ['5 years'], fr: ["5 ans d'expérience"] },
  },
  {
    id: 'team-leader',
    slug: { en: 'team-leader', fr: 'chef-dequipe' },
    title: { en: 'Team leader (assembly line)', fr: "Chef d'équipe (ligne d'assemblage)" },
    type: { en: 'Full-time, permanent', fr: 'Temps plein, permanent' },
    description: {
      en: [
        'Oversee the entire assembly line production, ensuring efficiency and quality.',
        'Operate assembly process equipment and supervise the application of safeguarding processes.',
        'Implement and enforce safety procedures, ensuring compliance with all safety standards.',
        'Conduct regular quality control inspections, applying corrective measures when necessary to maintain product standards.',
        'Manage parts and components inventory, ensuring accurate stock levels for uninterrupted production.',
        'Perform all computer-related tasks associated with assembly, including inventory management, reporting, and documentation.',
        'Ensure security and accuracy throughout the production and assembly processes.',
        'Train and supervise team members on safety protocols and assembly procedures.',
      ],
      fr: [
        "Superviser l'ensemble de la production de la ligne d'assemblage en veillant à l'efficacité et à la qualité.",
        "Faire fonctionner l'équipement du processus d'assemblage et superviser l'application des processus de sauvegarde.",
        'Mettre en œuvre et appliquer les procédures de sécurité, en veillant au respect de toutes les normes de sécurité.',
        'Effectuer des inspections régulières de contrôle de la qualité, en appliquant des mesures correctives si nécessaire pour maintenir les normes du produit.',
        "Gérer les stocks de pièces et de composants, en veillant à l'exactitude des niveaux de stock pour assurer une production ininterrompue.",
        "Effectuer toutes les tâches informatiques liées à l'assemblage, y compris la gestion des stocks, l'établissement de rapports et la documentation.",
        "Assurer la sécurité et la précision tout au long des processus de production et d'assemblage.",
        "Former et superviser les membres de l'équipe aux protocoles de sécurité et aux procédures d'assemblage.",
      ],
    },
    skills: {
      en: [
        'Proven ability to lead a team efficiently and drive productivity.',
        'Strong verbal and written communication capabilities.',
        'Excellent attention to detail.',
        'Strong interpersonal skills to foster teamwork.',
        'Solid understanding of fundamental safety protocols and practices.',
        'Adaptable to fast-paced and evolving work environments.',
        'Physically capable of lifting 50 lbs and performing tasks that require prolonged standing.',
      ],
      fr: [
        'Capacité prouvée à diriger efficacement une équipe et à stimuler la productivité.',
        'Solides capacités de communication orale et écrite.',
        'Excellent souci du détail.',
        "Solides compétences interpersonnelles pour favoriser le travail d'équipe.",
        'Solide compréhension des protocoles et pratiques de sécurité fondamentaux.',
        "Capacité d'adaptation à des environnements de travail en évolution rapide.",
        'Capacité physique à soulever 50 livres et à effectuer des tâches nécessitant une station debout prolongée.',
      ],
    },
    experience: { en: ['5 years'], fr: ["5 ans d'expérience"] },
  },
] as const;

export type Job = (typeof jobs)[number];
