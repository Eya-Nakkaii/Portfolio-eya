// Bilingual content for the portfolio. English is the default language.
// This is the single source of truth for visible text, ported from the
// Aya-Studio prototype copy (studio.js) into one data object per language.
// Every project tagline, metric and link below is real — nothing here
// is invented. Problem/solution text expands on the same real facts.

const img = (src) => ({ type: 'image', src: `/media/${src}` })
const video = (src) => ({ type: 'video', src: `/media/${src}` })
const flow = () => ({ type: 'flow' })

const github = 'https://github.com/Eya-Nakkaii'
const linkedin = 'https://www.linkedin.com/in/eya-nakkayi131313/'
const email = 'nakkayieya@gmail.com'

export const socialLinks = { github, linkedin, email }

function buildProjects(L) {
  return [
    {
      id: 'researchflow',
      name: 'ResearchFlow AI',
      thumb: img('research.png'),
      techs: ['LangGraph', 'Qdrant', 'FastAPI', 'Groq'],
      color: '#ffe994',
      category: 'ai',
      tagline: L(
        'A research assistant that searches uploaded files and the web. I built the workflow that selects sources, drafts an answer and checks the result.',
        'Un assistant qui interroge des fichiers et le Web. J\u2019ai con\u00e7u le flux de recherche, de r\u00e9daction et de v\u00e9rification des r\u00e9ponses.'
      ),
      problem: L(
        'Answering a question by hand across many documents and the open web is slow, and a single LLM call can\u2019t show which sources actually back up its answer.',
        'R\u00e9pondre \u00e0 une question \u00e0 la main en croisant plusieurs documents et le Web ouvert est lent, et un simple appel LLM ne montre pas quelles sources soutiennent vraiment sa r\u00e9ponse.'
      ),
      solution: L(
        'I designed a LangGraph pipeline (planner \u2192 retrieval \u2192 writer \u2192 critic) on top of a Qdrant vector store and a multilingual cross-encoder reranker, with a FastAPI backend and a Groq LLM, so every answer is retrieved, reranked, drafted with citations and checked before it reaches the user.',
        'J\u2019ai con\u00e7u un pipeline LangGraph (planification \u2192 recherche \u2192 r\u00e9daction \u2192 v\u00e9rification) au-dessus d\u2019une base vectorielle Qdrant et d\u2019un reranker cross-encoder multilingue, avec un backend FastAPI et un LLM Groq : chaque r\u00e9ponse est retrouv\u00e9e, reclass\u00e9e, r\u00e9dig\u00e9e avec des citations puis v\u00e9rifi\u00e9e avant d\u2019\u00eatre affich\u00e9e.'
      ),
      slides: [
        { label: L('Interface', 'Interface'), media: img('research.png'), caption: L('Local React frontend · Empty document library simulated.', 'Interface React locale · Biblioth\u00e8que vide simul\u00e9e.') },
        { label: L('Architecture', 'Architecture'), media: flow(), caption: L('Document retrieval and web research', 'Recherche documentaire et Web') },
      ],
      url: `${github}/ResearchFlow-AI`,
      liveUrl: 'https://researchflow-frontend-tjmg.onrender.com/',
    },
    {
      id: 'webfetch',
      name: 'WebFetch AI',
      thumb: img('fetch-accueil.png'),
      techs: ['LangGraph', 'LangChain', 'Groq', 'Tavily'],
      color: '#d6ecdf',
      category: 'ai',
      tagline: L(
        'My research agent searches the web, compares sources and checks the reliability of its answer before writing a report with citations.',
        'Mon agent de recherche parcourt le Web, compare les sources et v\u00e9rifie la fiabilit\u00e9 de sa r\u00e9ponse avant de r\u00e9diger un rapport sourc\u00e9.'
      ),
      problem: L(
        'A single LLM call on an open research question often states numbers and facts it can\u2019t actually back up with a real source.',
        'Un simple appel LLM sur une question de recherche ouverte avance souvent des chiffres et des faits qu\u2019il ne peut pas r\u00e9ellement justifier par une source r\u00e9elle.'
      ),
      solution: L(
        'I built a LangGraph agent (planner \u2192 Tavily web search \u2192 writer \u2192 critic) on LangChain and Groq, and added a numeric fact-guard that checks every percentage the model cites against the sentence-level context of the retrieved sources before the report is returned.',
        'J\u2019ai construit un agent LangGraph (planification \u2192 recherche Web Tavily \u2192 r\u00e9daction \u2192 v\u00e9rification) sur LangChain et Groq, avec un garde-fou num\u00e9rique qui v\u00e9rifie chaque pourcentage cit\u00e9 par le mod\u00e8le par rapport au contexte de la phrase dans les sources r\u00e9cup\u00e9r\u00e9es avant de renvoyer le rapport.'
      ),
      slides: [
        { label: L('Home', 'Accueil'), media: img('fetch-accueil.png'), caption: 'WebFetch AI' },
        { label: L('Answer', 'R\u00e9ponse'), media: img('fetch-resultat.png'), caption: 'WebFetch AI' },
        { label: L('Sources', 'Sources'), media: img('fetch-fiabilite.png'), caption: 'WebFetch AI' },
      ],
      url: `${github}/WebFetch-AI`,
    },
    {
      id: 'leoni',
      name: 'LEONI',
      thumb: img('leoni-dashboard.jpeg'),
      techs: ['K-Means', 'Isolation Forest', 'FastAPI'],
      color: '#ffe994',
      category: 'ml',
      tagline: L(
        'I grouped machines by behavior using K-Means, then applied Isolation Forest to flag unusual operations in context. I separated training from inference and exposed predictions through FastAPI.',
        'J\u2019ai regroup\u00e9 les machines par comportement avec K-Means, puis d\u00e9tect\u00e9 les op\u00e9rations atypiques avec Isolation Forest. J\u2019ai s\u00e9par\u00e9 entra\u00eenement et inf\u00e9rence et expos\u00e9 les pr\u00e9dictions via FastAPI.'
      ),
      problem: L(
        'Across 60 production machines, a single global threshold can\u2019t tell whether one operation is genuinely abnormal or just unusual for that specific machine.',
        'Sur 60 machines de production, un seuil global unique ne permet pas de savoir si une op\u00e9ration est vraiment anormale ou simplement inhabituelle pour cette machine pr\u00e9cise.'
      ),
      solution: L(
        'I grouped machines by behavior with K-Means, then ran Isolation Forest within each group to flag contextual anomalies, separated the training and inference pipelines, and exposed predictions through a FastAPI service (24,899 operations across 60 machines, silhouette \u2248 0.650, ARI 1.000).',
        'J\u2019ai regroup\u00e9 les machines par comportement avec K-Means, puis appliqu\u00e9 Isolation Forest au sein de chaque groupe pour d\u00e9tecter les anomalies contextuelles, s\u00e9par\u00e9 les pipelines d\u2019entra\u00eenement et d\u2019inf\u00e9rence, et expos\u00e9 les pr\u00e9dictions via un service FastAPI (24\u2009899 op\u00e9rations sur 60 machines, silhouette \u2248 0,650, ARI 1,000).'
      ),
      slides: [
        { label: L('Dashboard', 'Tableau de bord'), media: img('leoni-dashboard.jpeg'), caption: L('Archived dashboard. Click to enlarge.', 'Tableau de bord archiv\u00e9. Cliquer pour agrandir.') },
        { label: 'Architecture', media: img('leoni-architecture.jpeg'), caption: '' },
        { label: L('Anomalies', 'Anomalies'), media: img('leoni-anomaly-detection.jpeg'), caption: '' },
      ],
    },
    {
      id: 'gate0',
      name: 'Gate 0',
      thumb: img('gate.jpg'),
      techs: ['OpenCV', 'MediaPipe Pose', 'Firestore'],
      color: '#ffea9b',
      category: 'web',
      tagline: L(
        'My work focuses on the computer vision pipeline. I extract body landmarks, compute joint angles, normalize posture measurements and select key frames across an exercise.',
        'Je travaille sur la vision par ordinateur. J\u2019extrais les points du corps, calcule les angles articulaires, normalise les mesures et s\u00e9lectionne les images cl\u00e9s de chaque exercice.'
      ),
      problem: L(
        'Telling a real change in posture or exercise execution from a harmless shift in camera angle is hard to do from raw video alone.',
        'Distinguer un vrai changement de posture ou d\u2019ex\u00e9cution d\u2019exercice d\u2019un simple d\u00e9placement de la cam\u00e9ra est difficile \u00e0 partir de la vid\u00e9o brute seule.'
      ),
      solution: L(
        'I built the computer-vision pipeline: extracting body landmarks with MediaPipe Pose and OpenCV, computing joint angles, normalizing for body proportions and camera distance, and selecting key frames over time to assess an exercise.',
        'J\u2019ai construit le pipeline de vision par ordinateur : extraction des points du corps avec MediaPipe Pose et OpenCV, calcul des angles articulaires, normalisation selon la morphologie et la distance \u00e0 la cam\u00e9ra, et s\u00e9lection d\u2019images cl\u00e9s dans le temps pour \u00e9valuer un exercice.'
      ),
      slides: [
        { label: L('Software', 'Software'), media: img('gate.jpg'), caption: L('Website · Desktop', 'Site Web · Ordinateur') },
        { label: 'Mobile', media: img('gate-mobile.jpg'), caption: 'Gate 0' },
        { label: L('Video', 'Vid\u00e9o'), media: video('gate0-scroll.mp4'), caption: L('Public website walkthrough.', 'Visite du site public.') },
        { label: L('Computer vision', 'Vision'), media: img('gate0-main.jpeg'), caption: L('Product context · Training session', 'Contexte produit · Entra\u00eenement') },
        { label: L('Chatbot & AI', 'Chatbot et IA'), media: img('gate0-2.jpeg'), caption: L('Product context · Training session', 'Contexte produit · Entra\u00eenement') },
      ],
      url: 'https://gate0athletics.com/',
    },
    {
      id: 'solar',
      name: L('Intelligent solar tracking', 'Suivi solaire intelligent'),
      thumb: img('solar-main.PNG'),
      techs: ['TensorFlow', 'MobileNetV2', 'OpenCV'],
      color: '#ffe994',
      category: 'ai',
      tagline: L(
        'I compared fixed, single-axis and dual-axis panels against PVWatts reference data. A MobileNetV2 model detects partial shading so the tracker can adjust its orientation.',
        'J\u2019ai compar\u00e9 les panneaux fixes, \u00e0 un axe et \u00e0 deux axes avec les donn\u00e9es de r\u00e9f\u00e9rence PVWatts. MobileNetV2 d\u00e9tecte l\u2019ombrage partiel pour ajuster l\u2019orientation.'
      ),
      problem: L(
        'Fixed or simply-angled solar panels lose significant output over a day, but a tracker that ignores partial shading can misread a shadow as something to chase.',
        'Les panneaux solaires fixes ou \u00e0 angle simple perdent beaucoup de rendement sur une journ\u00e9e, mais un suiveur qui ignore l\u2019ombrage partiel peut confondre une ombre avec une direction \u00e0 suivre.'
      ),
      solution: L(
        'I compared fixed, single-axis and dual-axis tracking against NREL PVWatts reference data, then trained a MobileNetV2 model to detect partial shading so the tracker can react to it (94.59% model accuracy, 27.3% simulated energy gain vs. an unprotected tracker).',
        'J\u2019ai compar\u00e9 le suivi fixe, \u00e0 un axe et \u00e0 deux axes avec les donn\u00e9es de r\u00e9f\u00e9rence NREL PVWatts, puis entra\u00een\u00e9 un mod\u00e8le MobileNetV2 pour d\u00e9tecter l\u2019ombrage partiel afin que le suiveur puisse r\u00e9agir (94,59\u00a0% de pr\u00e9cision du mod\u00e8le, 27,3\u00a0% de gain \u00e9nerg\u00e9tique simul\u00e9 par rapport \u00e0 un suiveur non prot\u00e9g\u00e9).'
      ),
      slides: [
        { label: L('Tracking', 'Suivi'), media: video('solar-demo-tracking.mp4'), caption: L('Energy comparison in simulation.', 'Comparaison \u00e9nerg\u00e9tique en simulation.') },
        { label: L('Anti-shading', 'Anti-ombrage'), media: video('solar-demo-ai.mp4'), caption: L('Partial shading and panel reorientation.', 'Ombrage partiel et r\u00e9orientation du panneau.') },
        { label: L('Overview', 'Aper\u00e7u'), media: img('solar-main.PNG'), caption: '' },
      ],
    },
    {
      id: 'baraxis',
      name: 'Baraxis Studios',
      thumb: img('baraxis.jpg'),
      techs: ['React', 'TypeScript', 'Node.js'],
      color: '#bfddff',
      category: 'web',
      tagline: L(
        'I worked on the website for Baraxis Studios, an independent game studio. The site brings the studio\u2019s work, services and contact channels together.',
        'J\u2019ai travaill\u00e9 sur le site de Baraxis Studios, un studio de jeux ind\u00e9pendant. Le site pr\u00e9sente ses r\u00e9alisations, ses services et ses moyens de contact.'
      ),
      problem: L(
        'Baraxis Studios, an independent game studio, needed one website bringing its work, services and contact channels together for players and clients.',
        'Baraxis Studios, un studio de jeux ind\u00e9pendant, avait besoin d\u2019un seul site r\u00e9unissant ses r\u00e9alisations, ses services et ses moyens de contact pour joueurs et clients.'
      ),
      solution: L(
        'I built the site across desktop and mobile, presenting the studio\u2019s work and services.',
        'J\u2019ai construit le site sur ordinateur et mobile, pr\u00e9sentant les r\u00e9alisations et les services du studio.'
      ),
      slides: [
        { label: 'Desktop', media: img('baraxis.jpg'), caption: 'baraxis.net' },
        { label: 'Mobile', media: img('baraxis-mobile.jpg'), caption: 'baraxis.net' },
      ],
      url: 'https://baraxis.net/en/',
    },
    {
      id: 'agency',
      name: L('Conversational booking assistant', 'Assistant de r\u00e9servation conversationnel'),
      thumb: img('agency-home.png'),
      techs: ['Python', 'FastAPI', 'SQLite', 'Groq API', 'pytest'],
      color: '#f4dadc',
      category: 'ai',
      tagline: L(
        'A personal project: a chat assistant that finds an agency, checks its queue and books or cancels a slot, while the language model only ever chooses which tool to call.',
        'Un projet personnel\u00a0: un assistant conversationnel qui trouve une agence, consulte la file d\u2019attente et r\u00e9serve ou annule un cr\u00e9neau, le mod\u00e8le de langage se limitant \u00e0 choisir l\u2019outil \u00e0 appeler.'
      ),
      problem: L(
        'A booking flow driven by a language model is unsafe the moment the model is trusted to read dates, hold state or write the booking itself \u2014 it can mishandle an edge case or be talked out of its rules by a prompt injection.',
        'Un flux de r\u00e9servation pilot\u00e9 par un mod\u00e8le de langage devient dangereux d\u00e8s qu\u2019on lui laisse lire les dates, garder l\u2019\u00e9tat ou \u00e9crire la r\u00e9servation lui-m\u00eame \u2014 il peut mal g\u00e9rer un cas limite ou se faire d\u00e9tourner de ses r\u00e8gles par une injection de prompt.'
      ),
      solution: L(
        'I split the system into two layers: the LLM only picks which of 5 tools to call, and every business rule \u2014 opening hours, slot locking, cancellation rights \u2014 is enforced in plain code, independent of the model. A SQLite transaction with a partial unique index prevents double-booking under concurrent requests, a strict schema rejects any parameter the model invents, and a fixed fallback keeps the assistant working even without the LLM. I backed it with 226 unit tests and a 61-scenario evaluation suite covering prompt-injection and race-condition cases.',
        'J\u2019ai s\u00e9par\u00e9 le syst\u00e8me en deux couches\u00a0: le LLM se contente de choisir l\u2019un des 5 outils \u00e0 appeler, et chaque r\u00e8gle m\u00e9tier \u2014 horaires d\u2019ouverture, verrouillage des cr\u00e9neaux, droit d\u2019annulation \u2014 est appliqu\u00e9e en code pur, ind\u00e9pendamment du mod\u00e8le. Une transaction SQLite avec un index unique partiel emp\u00eache le double r\u00e9servation en cas de requ\u00eates concurrentes, un sch\u00e9ma strict rejette tout param\u00e8tre invent\u00e9 par le mod\u00e8le, et un repli fixe garde l\u2019assistant fonctionnel m\u00eame sans LLM. J\u2019ai couvert le tout avec 226 tests unitaires et une suite d\u2019\u00e9valuation de 61 sc\u00e9narios, incluant des cas d\u2019injection de prompt et de concurrence.'
      ),
      slides: [
        { label: L('Overview', 'Aper\u00e7u'), media: img('agency-home.png'), caption: L('Booking assistant home screen.', 'Accueil de l\u2019assistant de r\u00e9servation.') },
        { label: L('Disambiguation', 'D\u00e9sambigu\u00efsation'), media: img('agency-slots.png'), caption: L('Asks which agency before listing slots.', 'Demande de pr\u00e9ciser l\u2019agence avant les cr\u00e9neaux.') },
        { label: L('Booking flow', 'R\u00e9servation'), media: img('agency-booking.png'), caption: L('From slot selection to a confirmed booking.', 'Du choix du cr\u00e9neau \u00e0 la r\u00e9servation confirm\u00e9e.') },
        { label: L('Guardrails', 'Garde-fous'), media: img('agency-guardrails.png'), caption: L('A prompt-injection attempt is refused.', 'Une tentative d\u2019injection de prompt est refus\u00e9e.') },
      ],
    },
  ]
}

function buildTranslation(lang) {
  const L = (a, b) => (lang === 'fr' ? b : a)
  const projects = buildProjects(L)
  const byId = Object.fromEntries(projects.map((p) => [p.id, p]))

  return {
    common: {
      close: L('Close', 'Fermer'),
      visitWebsite: L('Visit website', 'Voir le site'),
      liveDemo: L('Live demo', 'D\u00e9mo en ligne'),
      live: L('Live', 'En ligne'),
      backToTop: L('Back to top', 'Haut de page'),
      explore: L('Explore project', 'D\u00e9couvrir'),
      zoom: L('Zoom', 'Agrandir'),
      video: L('Video', 'Vid\u00e9o'),
      problem: L('Problem', 'Probl\u00e8me'),
      solution: L('Solution', 'Solution'),
    },
    nav: {
      work: L('Work', 'Projets'),
      about: L('About', 'Profil'),
      experience: L('Experience', 'Exp\u00e9rience'),
      lab: 'AI Lab',
      skills: L('Skills', 'Comp\u00e9tences'),
      skillsMobile: L('Skills & education', 'Comp\u00e9tences et formation'),
      websites: L('Websites', 'Sites web'),
      contact: 'Contact',
      lang: L('FR', 'EN'),
    },
    home: {
      pen: L('Hey, I\u2019m', 'Bonjour, moi c\u2019est'),
      name: 'Aya\nNakkayi',
      role: L('AI & Software Engineer', 'Ing\u00e9nieure IA et logiciel'),
      intro: L(
        'Final-year engineering student working in computer vision, machine learning and full-stack development.',
        '\u00c9tudiante ing\u00e9nieure en derni\u00e8re ann\u00e9e. Vision par ordinateur, machine learning et d\u00e9veloppement full-stack.'
      ),
      explore: L('Explore my work', 'Mes projets'),
      cv: L('Download CV', 'Mon CV'),
    },
    about: {
      heading: L('About me', 'Mon profil'),
      place: `Tunis, ${L('Tunisia', 'Tunisie')}`,
      lead: L(
        'How do you tell a real change in posture from a small shift in camera angle?',
        'Comment distinguer un changement de posture d\u2019un l\u00e9ger d\u00e9placement de la cam\u00e9ra\u00a0?'
      ),
      body: L(
        'Questions like this brought me from mathematics and physics to computer vision. I\u2019m in my final year at ENSTAB, University of Carthage, studying Digitalization and Data Analytics.',
        'Ce type de question m\u2019a men\u00e9e des maths et de la physique \u00e0 la vision par ordinateur. Je termine mon cycle ing\u00e9nieur en Digitalisation et Analyse de Donn\u00e9es \u00e0 l\u2019ENSTAB, Universit\u00e9 de Carthage.'
      ),
      note: L(
        'At Gate 0, I work with body landmarks and joint angles. At LEONI, I used production records to find unusual machine behavior.',
        'Chez Gate 0, j\u2019analyse les points du corps et les angles articulaires. Chez LEONI, j\u2019ai utilis\u00e9 les donn\u00e9es de production pour rep\u00e9rer les comportements inhabituels des machines.'
      ),
    },
    experience: {
      heading: L('Experience', 'Exp\u00e9rience'),
      roles: [
        {
          projectId: 'gate0',
          title: 'Software Engineer · AI & Computer Vision',
          meta: L('May 2026 – present · Texas, USA · Remote', 'Depuis mai 2026 · Texas, USA · \u00c0 distance'),
          text: L(
            'I develop the website and backend, analyze exercise videos, and build chatbot and AI pipelines.',
            'Site web et backend, analyse de posture par cam\u00e9ra, chatbot et pipelines IA.'
          ),
          buttons: [
            { label: L('Web & backend', 'Web & backend'), slideIndex: 0 },
            { label: L('Vision', 'Vision'), slideIndex: 3 },
            { label: L('Chatbot & AI', 'Chatbot et IA'), slideIndex: 4 },
          ],
        },
        {
          projectId: 'leoni',
          title: L('Machine Learning / MLOps Intern', 'Stage Machine Learning / MLOps'),
          meta: L('Jul – Aug 2026 · Messaadine, Tunisia', 'Juil. – ao\u00fbt 2026 · Messaadine, Tunisie'),
          text: L(
            'Analyzed production data from 60 machines to flag unusual operations.',
            'Analyse des donn\u00e9es de 60 machines pour identifier les op\u00e9rations atypiques.'
          ),
          buttons: [{ label: L('See my work', 'Voir ma contribution'), slideIndex: 0 }],
        },
      ],
    },
    work: {
      heading: L('Selected websites', 'Sites web'),
      featuredIds: ['gate0', 'baraxis'],
    },
    lab: {
      heading: L('AI & data projects', 'Projets IA et data'),
      featuredIds: ['researchflow', 'webfetch', 'leoni'],
      secondaryIds: ['solar', 'agency'],
    },
    skills: {
      heading: L('Skills', 'Comp\u00e9tences'),
      educationHeading: L('Education', 'Formation'),
      groups: [
        {
          name: L('Machine learning', 'Machine learning'),
          blurb: L('Clustering, anomaly detection and statistical validation on real industrial production data.', 'Clustering, d\u00e9tection d\u2019anomalies et validation statistique sur des donn\u00e9es de production industrielle r\u00e9elles.'),
          techs: ['Python', 'scikit-learn', 'K-Means', 'Isolation Forest', 'PCA', 'Mann\u2013Whitney', 'Bootstrap'],
          projectId: 'leoni',
        },
        {
          name: L('Computer vision', 'Vision par ordinateur'),
          blurb: L('Pose estimation and movement analysis from camera video, from raw landmarks to a usable metric.', 'Estimation de pose et analyse du mouvement \u00e0 partir de la vid\u00e9o, des points cl\u00e9s bruts jusqu\u2019\u00e0 une m\u00e9trique utilisable.'),
          techs: ['OpenCV', 'MediaPipe Pose', 'Joint-angle analysis', 'MobileNetV2'],
          projectId: 'gate0',
        },
        {
          name: L('Generative AI & agents', 'IA g\u00e9n\u00e9rative & agents'),
          blurb: L('Multi-agent LLM pipelines that plan, retrieve, write and verify their own answers before responding.', 'Pipelines LLM multi-agents qui planifient, recherchent, r\u00e9digent et v\u00e9rifient eux-m\u00eames leurs r\u00e9ponses avant de r\u00e9pondre.'),
          techs: ['LangGraph', 'LangChain', 'RAG', 'Groq', 'Tavily', 'Qdrant', 'OpenAI API', 'Tool calling'],
          projectId: 'researchflow',
        },
        {
          name: L('Backend & APIs', 'Backend & APIs'),
          blurb: L('REST services and event-driven data processing behind production and research applications.', 'Services REST et traitements \u00e9v\u00e9nementiels derri\u00e8re des applications en production et de recherche.'),
          techs: ['Python', 'FastAPI', 'Node.js', 'Express', 'REST APIs', 'Pydantic'],
          projectId: 'webfetch',
        },
        {
          name: L('Frontend & web', 'Frontend & web'),
          blurb: L('Interfaces built and shipped for real users, from a company website to a research assistant\u2019s UI.', 'Interfaces con\u00e7ues et livr\u00e9es pour de vrais utilisateurs, d\u2019un site d\u2019entreprise \u00e0 l\u2019interface d\u2019un assistant de recherche.'),
          techs: ['React', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML/CSS', 'Vite'],
          projectId: 'baraxis',
        },
        {
          name: L('Data & cloud', 'Data & cloud'),
          blurb: L('Vector and document storage, authentication and serverless functions wired into real products.', 'Stockage vectoriel et documentaire, authentification et fonctions serverless int\u00e9gr\u00e9s \u00e0 de vrais produits.'),
          techs: ['Qdrant', 'Firebase Firestore', 'Firebase Auth', 'Cloud Functions'],
          projectId: 'gate0',
        },
        {
          name: L('DevOps & quality', 'DevOps & qualit\u00e9'),
          blurb: L('Automated tests and CI/CD so changes are verified before they ship, not after.', 'Tests automatis\u00e9s et CI/CD pour v\u00e9rifier les changements avant leur mise en ligne, pas apr\u00e8s.'),
          techs: ['Docker', 'Git', 'GitHub Actions', 'pytest', 'Playwright'],
          projectId: 'webfetch',
        },
      ],
      education: [
        {
          date: `2024 \u2013 ${L('present', 'aujourd\u2019hui')}`,
          school: 'ENSTAB',
          title: L('Engineering degree in Digitalization and Data Analytics', 'Cycle ing\u00e9nieur en Digitalisation et Analyse de Donn\u00e9es'),
          place: L('University of Carthage · Class of 2027', 'Universit\u00e9 de Carthage · Promotion 2027'),
        },
        {
          date: '2022 \u2013 2024',
          school: 'IPEIM',
          title: L('Preparatory classes in Mathematics and Physics', 'Classes pr\u00e9paratoires math\u00e9matiques et physique'),
          place: `Monastir, ${L('Tunisia', 'Tunisie')}`,
        },
      ],
    },
    contact: {
      heading: L('Let\u2019s work\ntogether', 'Travaillons\nensemble'),
      text: L('Available for a six-month internship from February 2027.', 'Disponible pour un stage PFE de six mois \u00e0 partir de f\u00e9vrier 2027.'),
    },
    projects,
    byId,
  }
}

export const translations = {
  en: buildTranslation('en'),
  fr: buildTranslation('fr'),
}
