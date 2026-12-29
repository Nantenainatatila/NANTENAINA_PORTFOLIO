// src/data/projects.js
export const projects = [
  {
    title: "Car MADA",
    description: "C'est une plateforme e-commerce pour la vente et l'achat de voitures, gérée par un administrateur",
    tech: ["HTML","CSS","React", "Node.js", "PostgreSQL", "Neon db", "Vercel"],
    link: "https://github.com/Nantenainatatila/Car_Mada_Frontend",
    image: "image1project3.webp",
    demo: "https://carfrontend-two.vercel.app",
    images: [
      {
        src: "image1project3.webp",
        titre: "Catalogue des voitures",
        texte: "Recherche, filtre par marque, prix en Ariary, likes et commentaires.",
      },
      {
        src: "image2project3.webp",
        titre: "Statistiques (administrateur)",
        texte: "Clients, voitures et commandes en un coup d'œil, avec les modèles les plus commandés, aimés et commentés.",
      },
      {
        src: "image3project3.webp",
        titre: "Fiche voiture et commande",
        texte: "Détails du véhicule et envoi d'une commande avec un message facultatif au vendeur.",
      },
      {
        src: "image4project3.webp",
        titre: "Publication des voitures",
        texte: "L'administrateur publie une annonce avec photo, puis la modifie ou la supprime.",
      },
      {
        src: "image5project3.webp",
        titre: "Commandes et messagerie",
        texte: "Changement du statut d'une commande et discussion entre le client et l'administrateur.",
      },
      {
        src: "image6project3.webp",
        titre: "Profil utilisateur",
        texte: "Modification du nom et de la photo de profil, et déconnexion.",
      },
    ]
  },
  {
    title: "Portail web",
    description: "C'est un portail web de gestion pour les applications web du Ministère de l'Emploi, du Travail et de la Fonction Publique",
    tech: ["HTML","CSS","React", "Node.js", "PostgreSQL", "Docker"],
    link: "https://github.com/Nantenainatatila/mtefop-portal",
    image: "image1project4.png",
    demo: "",
    images: [
      {
        src: "image1project4.png",
        titre: "Page d'accueil publique",
        texte: "Portail officiel du ministère : présentation, missions et accès aux applications.",
      },
      {
        src: "image2project4.png",
        titre: "Catalogue des applications",
        texte: "Les services en ligne du ministère réunis sur une seule page.",
      },
      {
        src: "image3project4.png",
        titre: "Espace administrateur",
        texte: "Connexion et création de compte administrateur.",
      },
      {
        src: "image4project4.png",
        titre: "Tableau de bord",
        texte: "État des applications : en ligne ou en erreur, répartition par type et destination, derniers déploiements.",
      },
      {
        src: "image5project4.png",
        titre: "Liste des applications",
        texte: "Chaque application avec sa destination (publique ou personnel), son type et son statut.",
      },
      {
        src: "image6project4.png",
        titre: "Déploiements réussis",
        texte: "Applications en ligne avec leur URL publique et le détail du déploiement.",
      },
      {
        src: "image7project4.png",
        titre: "Déploiements en erreur",
        texte: "Message d'erreur explicite pour diagnostiquer rapidement chaque échec.",
      },
      {
        src: "image8project4.png",
        titre: "Gestion des administrateurs",
        texte: "Acceptation, refus ou suppression des demandes de compte.",
      },
      {
        src: "image9project4.png",
        titre: "Détail d'un déploiement",
        texte: "Configuration de l'application et journaux de construction Docker.",
      },
      {
        src: "image10project4.png",
        titre: "Application déployée",
        texte: "Exemple : le service d'équivalence des diplômes, mis en ligne depuis le portail.",
      },
    ]
  },
  {
    title: "Gestion des notes",
    description: "Ce projet sert à gérer toutes les notes des étudiants dans l'Université Saint Vincent de Paul AKAMASOA avec le calcul automatique des moyennes, les observations ainsi que la génération automatique des listes pour chaque résultat et d'un relevé de notes pour chaque étudiant en pdf",
    tech: ["HTML","CSS","React", "Node.js", "PostgreSQL", "Neon db", "Vercel"],
    link: "https://github.com/Nantenainatatila/gestion_ecole",
    image: "image2project1.webp",
    demo: "https://frontend-zeta-two-82.vercel.app",
    images: [
      {
        src: "image1project1.webp",
        titre: "Connexion sécurisée",
        texte: "Accès à l'application par e-mail et mot de passe, avec la possibilité de créer un compte.",
      },
      {
        src: "image2project1.webp",
        titre: "Tableau de bord",
        texte: "Vue d'ensemble par mention, niveau et type d'examen : effectifs, admis, non admis, taux d'admission et matières.",
      },
      {
        src: "image3project1.webp",
        titre: "Résultats d'examen",
        texte: "Classement avec moyennes pondérées calculées automatiquement, observation, relevé de notes et export de la liste en PDF.",
      },
      {
        src: "image4project1.webp",
        titre: "Liste des étudiants",
        texte: "Recherche d'un étudiant et actions rapides : ajouter, modifier ou supprimer.",
      },
      {
        src: "image5project1.webp",
        titre: "Saisie des notes",
        texte: "Après le choix de la mention, du niveau, de l'examen et de l'étudiant, saisie des notes par matière avec leurs coefficients.",
      },
      {
        src: "image6project1.webp",
        titre: "Inscription d'un étudiant",
        texte: "Formulaire d'ajout : identité, date et lieu de naissance, téléphone, mention et niveau.",
      },
      {
        src: "image7project1.webp",
        titre: "Gestion des matières",
        texte: "Ajout, modification et suppression des matières et de leurs coefficients pour chaque mention.",
      },
    ]
  },
  {
    title: "Gestion des congés",
    description: "Ce projet sert à gérer tous les congés des employés du MTEFOP, L'employé peut envoyer sa demande et les Ressources Humaines peuvent l'approuver ou la refuser",
    tech: ["HTML","CSS", "React", "Node.js", "PostgreSQL" , "neon db" , "Vercel"],
    link: "https://github.com/Nantenainatatila/gestion_conges_FRONTEND",
    image: "image2project2.webp",
    demo: "https://gestion-conges-frontend.vercel.app",
    images: [
      {
        src: "image1project2.webp",
        titre: "Connexion",
        texte: "Écran d'accès à l'application de gestion des congés du MTEFOP.",
      },
      {
        src: "image2project2.webp",
        titre: "Suivi des demandes",
        texte: "Toutes les demandes de congé, filtrables par statut, année, service et type.",
      },
      {
        src: "image3project2.webp",
        titre: "Soldes de congés",
        texte: "Droits, reports, jours pris et restants, avec ajustement et ouverture des soldes d'une nouvelle année.",
      },
      {
        src: "image4project2.webp",
        titre: "Gestion des employés",
        texte: "Recherche, filtres par service, création, modification et désactivation des comptes du personnel.",
      },
    ]
  },
];