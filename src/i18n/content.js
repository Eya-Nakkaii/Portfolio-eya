// Bilingual content for the portfolio. English is the default language.
// Keep this the single source of truth for visible text so components stay
// presentation-only and new languages can be added without touching JSX.
//
// Project slides use a small shared schema (see ProjectViewer.jsx):
//   overview — hero media + title + description + tags (always slide 1)
//   approach — short text, optional highlight bullets, optional side image / metrics
//   visual   — large, dominant media (image or video) with a short caption/note
//   results  — metrics / tech chips, optional note, optional supporting media, optional link

const img = (src) => ({ type: 'image', src })
const video = (src) => ({ type: 'video', src })

const gate0Tags = ['Python', 'OpenCV', 'MediaPipe Pose', 'Human Pose Estimation', 'Streamlit']
const leoniTags = ['Python', 'scikit-learn', 'K-Means', 'PCA', 'Isolation Forest', 'FastAPI']
const solarTags = ['Python', 'TensorFlow', 'Keras', 'OpenCV', 'MobileNetV2', 'TFLite']

const skillGroups = {
  en: [
    { title: 'AI & Machine Learning', skills: ['Python', 'TensorFlow', 'Keras', 'scikit-learn', 'K-Means', 'Isolation Forest', 'PCA'] },
    { title: 'Computer Vision', skills: ['OpenCV', 'MediaPipe Pose', 'Human Pose Estimation', 'Keypoint Analysis', 'Joint-Angle Estimation', 'Temporal Analysis'] },
    { title: 'Data & AI Engineering', skills: ['pandas', 'NumPy', 'Data Preprocessing', 'Feature Engineering', 'Statistical Validation', 'FastAPI', 'Streamlit'] },
    { title: 'Software & Tools', skills: ['REST APIs', 'MongoDB', 'Firebase Firestore', 'Git', 'GitHub', 'Linux', 'TFLite'] },
  ],
  fr: [
    { title: 'IA & Machine Learning', skills: ['Python', 'TensorFlow', 'Keras', 'scikit-learn', 'K-Means', 'Isolation Forest', 'PCA'] },
    { title: 'Vision par Ordinateur', skills: ['OpenCV', 'MediaPipe Pose', 'Estimation de Pose Humaine', 'Analyse des Points Clés', "Estimation d'Angles Articulaires", 'Analyse Temporelle'] },
    { title: 'Data & AI Engineering', skills: ['pandas', 'NumPy', 'Prétraitement des Données', 'Ingénierie des Caractéristiques', 'Validation Statistique', 'FastAPI', 'Streamlit'] },
    { title: 'Logiciels & Outils', skills: ['REST APIs', 'MongoDB', 'Firebase Firestore', 'Git', 'GitHub', 'Linux', 'TFLite'] },
  ],
}

export const translations = {
  en: {
    common: { projectLabel: 'Project', close: 'Close', prevSlide: 'Previous slide', nextSlide: 'Next slide' },
    sidebar: {
      name: 'Aya Nakkayi',
      title: 'AI / Machine Learning / Computer Vision Engineering Student',
      description:
        'Building applied AI systems across Computer Vision, Machine Learning and data-driven industrial applications.',
      cvButton: 'View my CV ↗',
      cvPath: '/cv-aya-nakkayi.pdf',
      nav: { about: 'About', skills: 'Skills', projects: 'Projects', experience: 'Experience & Education' },
    },
    about: {
      paragraphs: [
        'I am a third-year engineering student in Digitalization and Data Analytics at ENSTAB, University of Carthage, with a strong focus on Artificial Intelligence, Machine Learning and Computer Vision.',
        'My recent work includes camera-based human pose and exercise analysis at Gate 0, industrial machine anomaly detection at LEONI, and an intelligent solar tracking system combining Computer Vision and Deep Learning.',
        'I am particularly interested in building AI systems that connect mathematical modeling, experimentation and practical deployment.',
      ],
    },
    skills: { groups: skillGroups.en },
    projects: [
      {
        id: 'gate0',
        thumb: img('/gate0/gate0-main.jpeg'),
        title: 'Gate 0 — AI Exercise & Posture Analysis',
        cardDescription:
          'Computer Vision pipeline for camera-based human pose, movement and exercise analysis using MediaPipe Pose, OpenCV and mathematical biomechanics.',
        tags: gate0Tags,
        slides: [
          {
            type: 'overview',
            hero: img('/gate0/gate0-main.jpeg'),
            title: 'Gate 0 — AI Exercise & Posture Analysis',
            description:
              'Computer Vision pipeline for camera-based human pose, movement and exercise analysis using MediaPipe Pose, OpenCV and mathematical biomechanics.',
            tags: gate0Tags,
          },
          {
            type: 'approach',
            heading: 'My Contribution',
            paragraphs: [
              'At Gate 0, I contribute to the development of the platform while working primarily on the Computer Vision pipeline used to analyse body posture and exercise execution.',
            ],
            highlights: [
              'Body landmark extraction from camera input',
              'Vector geometry and joint-angle computation',
              'Body normalization and symmetry metrics',
              'Temporal analysis and intelligent key-frame selection',
            ],
            image: img('/gate0/gate0-2.jpeg'),
          },
          {
            type: 'visual',
            heading: 'Gate 0 Product Website',
            media: video('/gate0/gate0-scroll.mp4'),
            caption: 'The public website provides the product context; my AI / Computer Vision contribution is described in the previous slide.',
          },
          {
            type: 'results',
            heading: 'Technologies',
            techList: ['Python', 'OpenCV', 'MediaPipe Pose', 'Streamlit', 'Firebase Firestore'],
            linkButton: { label: 'Visit Gate 0 Website ↗', href: 'https://gate0athletics.com/' },
          },
        ],
      },
      {
        id: 'leoni',
        thumb: img('/leoni/leoni-dashboard.jpeg'),
        title: 'LEONI — Industrial Machine Anomaly Detection',
        cardDescription:
          'Unsupervised Machine Learning pipeline for detecting unusual machine behaviour and contextual production anomalies from industrial MES data.',
        tags: leoniTags,
        slides: [
          {
            type: 'overview',
            hero: img('/leoni/leoni-dashboard.jpeg'),
            title: 'LEONI — Industrial Machine Anomaly Detection',
            description:
              'Unsupervised Machine Learning pipeline for detecting unusual machine behaviour and contextual production anomalies from industrial MES data.',
            tags: leoniTags,
          },
          {
            type: 'visual',
            heading: 'Architecture',
            media: img('/leoni/leoni-architecture.jpeg'),
            paragraphs: ['The solution uses two complementary levels of analysis:'],
            list: [
              'Machine profiling and segmentation with K-Means',
              'Contextual anomaly detection at operation level using Isolation Forest',
            ],
            note: '24,899 production operations across 60 machines.',
          },
          {
            type: 'visual',
            heading: 'Anomaly Detection',
            media: img('/leoni/leoni-anomaly-detection.jpeg'),
            caption: 'Contextual anomaly detection distinguishing normal operations, anomaly candidates and confirmed anomalies.',
            note: 'The pipeline also includes statistical validation, clustering stability analysis and temporal validation.',
          },
          {
            type: 'results',
            heading: 'Results & Production',
            metrics: [
              { label: 'Operations', value: '24,899' },
              { label: 'Machines', value: '60' },
              { label: 'K', value: '2' },
              { label: 'Silhouette score', value: '≈ 0.650' },
              { label: 'ARI', value: '1.000' },
            ],
            note: 'Training and inference are separated into a reproducible pipeline with saved ML artifacts, an inference engine and a FastAPI service.',
            media: img('/leoni/leoni-dashboard.jpeg'),
          },
        ],
      },
      {
        id: 'solar',
        thumb: img('/solar/solar-main.PNG'),
        title: 'Intelligent Solar Tracking System using Computer Vision & AI',
        cardDescription:
          'AI-based dual-axis solar tracking system combining solar-position modeling, Computer Vision and Deep Learning to improve performance under partial shading.',
        tags: solarTags,
        slides: [
          {
            type: 'overview',
            hero: img('/solar/solar-main.PNG'),
            title: 'Intelligent Solar Tracking System using Computer Vision & AI',
            description:
              'AI-based dual-axis solar tracking system combining solar-position modeling, Computer Vision and Deep Learning to improve performance under partial shading.',
            tags: solarTags,
          },
          {
            type: 'approach',
            heading: 'Solar Tracking & Energy Simulation',
            paragraphs: [
              'Developed and compared fixed, single-axis and dual-axis photovoltaic tracking configurations using solar-position modeling and real-time energy simulation.',
              'The simulation was validated against NREL PVWatts reference data.',
            ],
          },
          {
            type: 'visual',
            heading: 'Demo 1 — Solar Tracking & Energy Comparison',
            media: video('/solar/solar-demo-tracking.mp4'),
          },
          {
            type: 'approach',
            heading: 'AI Anti-Shading System',
            paragraphs: [
              'Developed a Computer Vision and Deep Learning pipeline based on MobileNetV2 to detect partial shading and support dynamic panel reorientation.',
            ],
            metrics: [
              { label: 'Model accuracy', value: '94.59%' },
              { label: 'Simulated energy improvement', value: '27.3% vs. unprotected tracker' },
            ],
          },
          {
            type: 'visual',
            heading: 'Demo 2 — AI Anti-Shading System',
            media: video('/solar/solar-demo-ai.mp4'),
          },
        ],
      },
    ],
    experienceEducation: {
      experienceLabel: 'Experience',
      educationLabel: 'Education',
      experience: [
        {
          date: 'May 2026 —\nPresent',
          role: 'Software Engineer — AI & Computer Vision',
          org: 'Gate 0',
          location: 'Texas, United States',
          description: 'Computer Vision, human pose estimation, mathematical movement analysis and camera-based exercise assessment.',
        },
        {
          date: 'Jul 2026 —\nAug 2026',
          role: 'Machine Learning / MLOps Intern',
          org: 'LEONI',
          location: 'Messaadine, Tunisia',
          description: 'Industrial MES analytics, unsupervised learning, anomaly detection and ML inference pipelines.',
        },
      ],
      education: [
        {
          date: '2024 —\nPresent',
          title: 'Engineering Degree — Digitalization and Data Analytics',
          institution: 'ENSTAB — University of Carthage',
          note: '3rd Year',
        },
        {
          date: '2022 —\n2024',
          title: 'Preparatory Classes — Mathematics & Physics',
          institution: 'IPEIM — Monastir, Tunisia',
        },
      ],
    },
  },

  fr: {
    common: { projectLabel: 'Projet', close: 'Fermer', prevSlide: 'Diapositive précédente', nextSlide: 'Diapositive suivante' },
    sidebar: {
      name: 'Aya Nakkayi',
      title: 'Étudiante Ingénieure en IA / Machine Learning / Vision par Ordinateur',
      description:
        "Je conçois des systèmes d'IA appliquée en Vision par Ordinateur, Machine Learning et applications industrielles orientées données.",
      cvButton: 'Voir mon CV ↗',
      cvPath: '/cv-aya-nakkayi.pdf',
      nav: { about: 'À propos', skills: 'Compétences', projects: 'Projets', experience: 'Expérience & Formation' },
    },
    about: {
      paragraphs: [
        "Je suis étudiante ingénieure en 3ème année en Digitalisation et Analyse de Données à l'ENSTAB, Université de Carthage, avec une forte orientation vers l'Intelligence Artificielle, le Machine Learning et la Vision par Ordinateur.",
        "Mes travaux récents incluent l'analyse de la posture et des exercices par caméra chez Gate 0, la détection d'anomalies sur machines industrielles chez LEONI, et un système intelligent de suivi solaire combinant Vision par Ordinateur et Deep Learning.",
        "Je m'intéresse particulièrement à la conception de systèmes d'IA reliant modélisation mathématique, expérimentation et déploiement concret.",
      ],
    },
    skills: { groups: skillGroups.fr },
    projects: [
      {
        id: 'gate0',
        thumb: img('/gate0/gate0-main.jpeg'),
        title: 'Gate 0 — Analyse IA de la posture et des exercices',
        cardDescription:
          "Pipeline de Vision par Ordinateur pour l'analyse de la posture, du mouvement et de l'exécution des exercices par caméra, utilisant MediaPipe Pose, OpenCV et la biomécanique mathématique.",
        tags: gate0Tags,
        slides: [
          {
            type: 'overview',
            hero: img('/gate0/gate0-main.jpeg'),
            title: 'Gate 0 — Analyse IA de la posture et des exercices',
            description:
              "Pipeline de Vision par Ordinateur pour l'analyse de la posture, du mouvement et de l'exécution des exercices par caméra, utilisant MediaPipe Pose, OpenCV et la biomécanique mathématique.",
            tags: gate0Tags,
          },
          {
            type: 'approach',
            heading: 'Ma Contribution',
            paragraphs: [
              "Chez Gate 0, je contribue au développement de la plateforme en travaillant principalement sur le pipeline de Vision par Ordinateur utilisé pour analyser la posture corporelle et l'exécution des exercices.",
            ],
            highlights: [
              'Extraction des points de repère corporels à partir du flux caméra',
              "Géométrie vectorielle et calcul d'angles articulaires",
              'Normalisation corporelle et métriques de symétrie',
              "Analyse temporelle et sélection intelligente d'images clés",
            ],
            image: img('/gate0/gate0-2.jpeg'),
          },
          {
            type: 'visual',
            heading: 'Site produit Gate 0',
            media: video('/gate0/gate0-scroll.mp4'),
            caption: "Le site public présente le contexte produit ; ma contribution en IA / Vision par Ordinateur est décrite dans la diapositive précédente.",
          },
          {
            type: 'results',
            heading: 'Technologies',
            techList: ['Python', 'OpenCV', 'MediaPipe Pose', 'Streamlit', 'Firebase Firestore'],
            linkButton: { label: 'Visiter le site Gate 0 ↗', href: 'https://gate0athletics.com/' },
          },
        ],
      },
      {
        id: 'leoni',
        thumb: img('/leoni/leoni-dashboard.jpeg'),
        title: "LEONI — Détection d'anomalies sur machines industrielles",
        cardDescription:
          "Pipeline de Machine Learning non supervisé pour détecter les comportements machine inhabituels et les anomalies contextuelles de production à partir de données MES industrielles.",
        tags: leoniTags,
        slides: [
          {
            type: 'overview',
            hero: img('/leoni/leoni-dashboard.jpeg'),
            title: "LEONI — Détection d'anomalies sur machines industrielles",
            description:
              "Pipeline de Machine Learning non supervisé pour détecter les comportements machine inhabituels et les anomalies contextuelles de production à partir de données MES industrielles.",
            tags: leoniTags,
          },
          {
            type: 'visual',
            heading: 'Architecture',
            media: img('/leoni/leoni-architecture.jpeg'),
            paragraphs: ["La solution repose sur deux niveaux d'analyse complémentaires :"],
            list: [
              'Profilage et segmentation des machines avec K-Means',
              "Détection d'anomalies contextuelles au niveau des opérations avec Isolation Forest",
            ],
            note: '24 899 opérations de production réparties sur 60 machines.',
          },
          {
            type: 'visual',
            heading: "Détection d'anomalies",
            media: img('/leoni/leoni-anomaly-detection.jpeg'),
            caption: "Détection d'anomalies contextuelles distinguant opérations normales, anomalies candidates et anomalies confirmées.",
            note: "Le pipeline inclut également une validation statistique, une analyse de stabilité du clustering et une validation temporelle.",
          },
          {
            type: 'results',
            heading: 'Résultats & Production',
            metrics: [
              { label: 'Opérations', value: '24 899' },
              { label: 'Machines', value: '60' },
              { label: 'K', value: '2' },
              { label: 'Score de silhouette', value: '≈ 0.650' },
              { label: 'ARI', value: '1.000' },
            ],
            note: "L'entraînement et l'inférence sont séparés dans un pipeline reproductible comprenant des artefacts ML sauvegardés, un moteur d'inférence et un service FastAPI.",
            media: img('/leoni/leoni-dashboard.jpeg'),
          },
        ],
      },
      {
        id: 'solar',
        thumb: img('/solar/solar-main.PNG'),
        title: 'Système Intelligent de Suivi Solaire par Vision par Ordinateur & IA',
        cardDescription:
          "Système de suivi solaire à deux axes basé sur l'IA, combinant modélisation de la position solaire, Vision par Ordinateur et Deep Learning pour améliorer les performances en cas d'ombrage partiel.",
        tags: solarTags,
        slides: [
          {
            type: 'overview',
            hero: img('/solar/solar-main.PNG'),
            title: 'Système Intelligent de Suivi Solaire par Vision par Ordinateur & IA',
            description:
              "Système de suivi solaire à deux axes basé sur l'IA, combinant modélisation de la position solaire, Vision par Ordinateur et Deep Learning pour améliorer les performances en cas d'ombrage partiel.",
            tags: solarTags,
          },
          {
            type: 'approach',
            heading: 'Suivi Solaire & Simulation Énergétique',
            paragraphs: [
              "Conception et comparaison de configurations photovoltaïques fixes, à axe simple et à double axe, à l'aide de la modélisation de la position solaire et d'une simulation énergétique en temps réel.",
              'La simulation a été validée par rapport aux données de référence NREL PVWatts.',
            ],
          },
          {
            type: 'visual',
            heading: 'Démo 1 — Suivi solaire & comparaison énergétique',
            media: video('/solar/solar-demo-tracking.mp4'),
          },
          {
            type: 'approach',
            heading: 'Système Anti-Ombrage par IA',
            paragraphs: [
              "Développement d'un pipeline de Vision par Ordinateur et Deep Learning basé sur MobileNetV2 pour détecter l'ombrage partiel et permettre la réorientation dynamique des panneaux.",
            ],
            metrics: [
              { label: 'Précision du modèle', value: '94.59%' },
              { label: 'Amélioration énergétique simulée', value: '27.3% vs. tracker non protégé' },
            ],
          },
          {
            type: 'visual',
            heading: 'Démo 2 — Système anti-ombrage par IA',
            media: video('/solar/solar-demo-ai.mp4'),
          },
        ],
      },
    ],
    experienceEducation: {
      experienceLabel: 'Expérience',
      educationLabel: 'Formation',
      experience: [
        {
          date: 'Mai 2026 —\nPrésent',
          role: 'Software Engineer — AI & Computer Vision',
          org: 'Gate 0',
          location: 'Texas, États-Unis',
          description: "Vision par Ordinateur, estimation de pose humaine, analyse mathématique du mouvement et évaluation d'exercices par caméra.",
        },
        {
          date: 'Juil. 2026 —\nAoût 2026',
          role: 'Stagiaire Machine Learning / MLOps',
          org: 'LEONI',
          location: 'Messaadine, Tunisie',
          description: "Analytique MES industrielle, apprentissage non supervisé, détection d'anomalies et pipelines d'inférence ML.",
        },
      ],
      education: [
        {
          date: '2024 —\nPrésent',
          title: 'Cycle Ingénieur — Digitalisation et Analyse de Données',
          institution: 'ENSTAB — Université de Carthage',
          note: '3ème année',
        },
        {
          date: '2022 —\n2024',
          title: 'Classes Préparatoires — Mathématiques & Physique',
          institution: 'IPEIM — Monastir, Tunisie',
        },
      ],
    },
  },
}

export const socialLinks = {
  github: 'https://github.com/Eya-Nakkaii',
  linkedin: 'https://www.linkedin.com/in/eya-nakkayi131313/',
  email: 'nakkayieya@gmail.com',
}
