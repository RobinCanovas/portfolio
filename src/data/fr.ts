import type { ContractType, Tech, WorkMode } from '../types';

/**
 * French overlay of the content in profile.ts. Anything missing here falls back to English.
 * Arrays (missions, outcomes, build steps…) replace the English ones item by item.
 */
type Facts = { value?: string; label: string }[];
type Missions = { title: string; items: string[] }[];

export interface FrOverlay {
  profile: Record<'title' | 'location' | 'status' | 'currentRole' | 'pitch' | 'ambition', string>;
  companies: Record<string, { sector: string; about: string; facts: Facts; visualAlt?: string; photoAlts?: string[] }>;
  clients: Record<string, { about: string; facts: Facts; parentLabel?: string }>;
  experiences: Record<
    string,
    { role: string; period: string; duration: string; location: string; summary: string; missions: Missions; skills?: string[]; confidential?: string }
  >;
  projects: Record<
    string,
    {
      title: string;
      context: string;
      description: string;
      problem: string;
      outcome: string[];
      highlights: string[];
      build: { title: string; detail: string }[];
      confidential?: string;
      /** Same order as the English maths notes; formulas are shared. */
      maths?: { title: string; text: string }[];
      course?: { steps: string[] };
    }
  >;
  education: Record<string, { school?: string; degree: string; details: string[] }>;
  vModel: { left: string; right: string }[];
  volunteering: { since: string; points: string[] };
  interests: string[];
  links: { cv: string };
  skillGroups: Record<string, { title: string; skills?: Record<string, string> }>;
  languages: Record<string, { name: string; level?: string }>;
  contract: Record<ContractType, string>;
  mode: Record<WorkMode, string>;
  tech: Partial<Record<Tech, string>>;
}

export const fr: FrOverlay = {
  links: { cv: './Robin-Canovas-CV.pdf' },

  profile: {
    title: 'Étudiant en informatique · Data, IA & finance',
    location: 'Paris, France',
    status: 'Ouvert aux opportunités',
    currentRole: 'Développeur web @ Éditions Ellipses',
    pitch:
      'Ambitieux et curieux, je construis un profil généraliste, entre informatique et mathématiques. En parallèle de mes études, je transforme déjà des besoins métier en logiciels fiables, y compris pour une filiale de BNP Paribas et d’EDF. La suite : la data, l’IA et la finance.',
    ambition: 'Étudiant à l’interface de l’informatique et des mathématiques appliquées, je vise la data/IA, la finance et le conseil.',
  },

  companies: {
    ellipses: {
      sector: 'Édition universitaire',
      about:
        'Maison d’édition indépendante, 1er éditeur universitaire et des classes préparatoires : des livres pour toutes les matières, du collège à la fin des études supérieures, avec toute sa chaîne du livre intégrée, impression comprise.',
      facts: [{ value: '50 ans', label: 'de publications' }, { value: '13 000', label: 'titres au catalogue' }, { value: '12 000+', label: 'auteurs' }, { label: 'pays de diffusion' }],
    },
    acelys: {
      sector: 'Entreprise de services numériques (ESN)',
      about:
        'ESN montpelliéraine créée en 1997, qui accompagne les organisations dans leur transformation numérique : développement, cybersécurité (audits, gouvernance ISO 27001, pentests), data et performance des systèmes d’information, pour des clients de la banque, de l’assurance et du logement social.',
      facts: [{ label: 'création' }, { label: 'siège' }, { label: 'offres principales' }],
    },
    education: {
      sector: 'Ministère de l’Éducation nationale',
      about:
        'Le ministère de l’Éducation nationale gère les établissements publics du pays. Cette mission a été réalisée pour tout le bassin scolaire d’Alès, dans le Gard, afin de numériser la gestion des dossiers administratifs des élèves.',
      facts: [{ value: 'Public', label: 'secteur' }, { value: 'Alès (Gard)', label: 'bassin scolaire complet' }, { value: 'À distance', label: 'mission freelance' }],
    },
    solstice: {
      sector: 'Mesure environnementale & logiciel industriel',
      about:
        'Groupe réunissant analyse de gaz & instrumentation, automatisme du bâtiment et ingénierie. En tant qu’éditeur, il développe un système d’acquisition et de traitement des données (DAHS) pour la surveillance environnementale, dont un outil de reporting conçu pour la norme EN 17255.',
      facts: [{ label: 'sites : Paris-Saclay, Arras, Lyon, Metz' }, { label: 'logiciel de données environnementales' }, { label: 'norme de reporting' }],
    },
    aeroboat: {
      sector: 'Association aéronautique · engins à effet de sol',
      about:
        'Association toulousaine fondée en 2025 par trois étudiants. Inspirée des ekranoplanes soviétiques, elle conçoit, construit et instrumente des maquettes à effet de sol, et a fait sa première apparition publique au Salon du Bourget 2025.',
      facts: [{ label: 'création' }, { label: 'port d’attache' }, { value: 'Salon du Bourget', label: 'première apparition publique' }],
      visualAlt: 'Emblème d’Aeroboat France',
      photoAlts: [
        'Un engin à effet de sol rouge d’Aeroboat glissant sur l’eau',
        'La maquette rouge d’Aeroboat juste au-dessus d’un lac',
        'Structure d’aile à nervures posée au sol pendant la construction',
        'Rendu du futur V6 au-dessus d’un lac',
        'Simulation numérique (CFD) de l’écoulement autour de l’engin',
      ],
    },
    boulanger: {
      sector: 'Distribution d’électroménager et de multimédia',
      about: 'Enseigne française d’électroménager et de multimédia.',
      facts: [],
    },
  },

  clients: {
    Domofinance: {
      about:
        'Établissement financier créé en 2003 à l’initiative d’EDF et de BNP Paribas Personal Finance, entièrement dédié au financement de la rénovation énergétique et de l’amélioration de l’habitat : des prêts travaux pour les particuliers, proposés via un réseau d’artisans partenaires (isolation, pompes à chaleur, panneaux solaires…). EDF y apporte son expertise de l’énergie et son réseau d’artisans partenaires ; BNP Paribas Personal Finance, son expertise du crédit aux particuliers.',
      facts: [{ label: 'depuis' }, { value: '450 000', label: 'chantiers financés' }, { value: '3 500', label: 'professionnels partenaires' }],
      parentLabel: 'groupe',
    },
  },

  experiences: {
    ellipses: {
      role: 'Développeur web',
      period: 'Sept. 2026 → aujourd’hui',
      duration: 'En cours',
      location: 'Paris, Île-de-France',
      summary:
        'Développement de la plateforme web Symfony de l’éditeur, au sein de l’équipe technique interne, dont DBooker, l’espace dédié aux auteurs.',
      missions: [
        {
          title: 'Développement',
          items: ['Développer et maintenir des fonctionnalités de la plateforme Symfony / PHP de l’éditeur.', 'Conception et livraison du module de gestion des droits d’auteur, dont j’assure toujours la maintenance.', 'Appliquer les pratiques de qualité, de revue de code et de tests de l’équipe.'],
        },
        {
          title: 'Espace auteur DBooker',
          items: [
            'Mise en place d’un environnement local dédié (vhost Apache, domaine propre) pour tester le branding de l’espace auteur DBooker isolément de la plateforme principale.',
            'Utilisation d’un outil local d’interception des e-mails pour tester les e-mails transactionnels sans en envoyer de réels.',
          ],
        },
        {
          title: 'Client & offre',
          items: [
            'Présentation du logiciel de droits d’auteur et de ses options à un client, en réunion.',
            'Participation aux échanges sur le modèle économique et la façon de le vendre. Un premier client a signé.',
          ],
        },
      ],
      skills: ['PHP', 'Symfony', 'Développement web', 'Présentation client', 'Apache', 'Configuration d’environnement'],
    },
    acelys: {
      role: 'Analyste du développement',
      period: 'Avr. 2026 → juil. 2026',
      duration: '4 mois',
      location: 'Montpellier, Occitanie',
      summary:
        'Intégré à une équipe Agile qui accompagne la transformation technique des plateformes de Domofinance (filiale de BNP Paribas Personal Finance et d’EDF) : garantir la qualité des livrables et faire le lien technique entre les besoins métier et les équipes de développement externes.',
      missions: [
        {
          title: 'Assurance qualité & expertise technique',
          items: [
            'Diagnostic et résolution d’anomalies complexes sur des environnements Symfony et React.',
            'Mise en place de solutions de sécurité : système d’authentification multifacteur (MFA) et workflows de filtrage des e-mails transactionnels.',
            'Validation des livrables techniques des partenaires externes au regard des exigences du projet.',
          ],
        },
        {
          title: 'Interface technique & méthodologie',
          items: [
            'Traduction des besoins métier en spécifications techniques pour les équipes de développement.',
            'Suivi de la performance et de la maintenabilité d’architectures basées sur API Platform.',
            'Participation aux cérémonies Scrum pour des cycles de déploiement fluides et une bonne vélocité.',
          ],
        },
        {
          title: 'Déploiement & DevOps',
          items: [
            'Mise en place de pipelines de déploiement avec Ansible, déclenchés depuis Bitbucket Pipelines.',
            'Automatisation de chaque mise en production : installation des dépendances (npm, Yarn), migrations de base de données, mise en ligne.',
            'Gestion des accès sécurisés aux serveurs : clés SSH et tunnels SSH vers les environnements protégés.',
          ],
        },
      ],
      skills: ['Développement web', 'Symfony', 'React', 'API Platform', 'Ansible', 'Bitbucket Pipelines', 'SSH', 'Scrum', 'Spécifications', 'Assurance qualité'],
      confidential:
        'Cette mission s’est déroulée sur une plateforme de crédit à la consommation réglementée de Domofinance (BNP Paribas × EDF). Pour des raisons de sécurité et de confidentialité, aucun code, aucune capture ni aucun détail interne n’est publié ici.',
    },
    education: {
      role: 'Développeur web full-stack',
      period: 'Janv. 2026 → févr. 2026',
      duration: '1 mois',
      location: 'Gard (Alès), Occitanie',
      summary:
        'Développement complet d’une application interne de gestion des dossiers d’aménagement des élèves pour tout le bassin scolaire d’Alès (Gard), de la conception de la base à la formation du personnel.',
      missions: [
        {
          title: 'Réalisé',
          items: [
            'Conception et modélisation d’une base de données dédiée aux informations des élèves et aux dossiers administratifs.',
            'Développement d’une plateforme web interne en PHP pour enregistrer, suivre, mettre à jour et consulter les dossiers.',
            'Mise en place d’interfaces sécurisées pour faciliter les tâches administratives quotidiennes du personnel.',
            'Automatisation de plusieurs workflows et centralisation des données entre établissements.',
            'Formation du personnel à l’utilisation de l’application.',
          ],
        },
      ],
      skills: ['PHP', 'Conseil en bases de données', 'Modélisation de données', 'Formation des utilisateurs'],
    },
    solstice: {
      role: 'Développeur full-stack',
      period: 'Sept. 2025 → janv. 2026',
      duration: '5 mois',
      location: 'Paris et périphérie',
      summary:
        'Développement et maintenance du logiciel environnemental qui collecte et traite les données des baies d’analyse installées sur des sites industriels, et participation à sa certification selon la norme applicable.',
      missions: [
        {
          title: 'Logiciel & certification',
          items: [
            'Intégration de nouvelles fonctionnalités au logiciel environnemental existant.',
            'Participation au processus de certification de la solution selon la norme applicable.',
            'Automatisation de requêtes vers les bases de données du logiciel.',
            'Résolution de problèmes techniques et amélioration des performances avec le responsable du développement.',
            'Qualité du code et maintenance logicielle.',
          ],
        },
        { title: 'Innovation', items: ['Accompagnement de l’analyse des diagnostics système, avec une première introduction de l’IA pour accélérer la recherche de pannes.'] },
      ],
      skills: ['Java', 'Autonomie', 'Certification', 'Performance'],
    },
    aeroboat: {
      role: 'Responsable des systèmes informatiques',
      period: 'Oct. 2025 → aujourd’hui',
      duration: 'En cours',
      location: 'Toulouse, Occitanie',
      summary:
        'Bénévole responsable de l’informatique de l’association : conception de son site web, structuration de toute sa visibilité, puis refonte du site sur une plateforme PHP sur mesure avec CMS pour les membres et conformité RGPD intégrée.',
      missions: [
        {
          title: 'Site web',
          items: [
            'Conception d’une architecture claire et intuitive pour faciliter la navigation.',
            'Mise en valeur des activités et de l’identité de l’association avec un design moderne.',
            'Développement d’interfaces interactives pensées pour l’expérience utilisateur, en français et en anglais.',
            'Compatibilité multiplateforme (ordinateur, tablette, mobile).',
            'Bonnes pratiques de performance et de référencement (SEO).',
          ],
        },
        {
          title: 'RGPD & confidentialité',
          items: [
            'Rédaction de la politique de confidentialité, de la politique de cookies et des mentions légales, avec des durées de conservation explicites et une purge quotidienne automatique des données expirées.',
            'Création d’un formulaire d’exercice des droits (accès, rectification, effacement, portabilité…) avec un engagement de réponse sous un mois.',
            'Site public conçu pour ne nécessiter aucun bandeau de consentement : aucun cookie, outil d’analyse ni ressource externe pour les visiteurs, formulaires protégés par jetons signés, polices hébergées.',
            'Mots de passe stockés uniquement hachés, adresses IP conservées uniquement sous forme d’empreintes irréversibles, brièvement, pour limiter les abus.',
          ],
        },
        {
          title: 'Espace membres & CMS',
          items: [
            'Création d’un espace membres protégé par identifiant avec un petit CMS sur mesure, pour que les membres publient des actualités sans toucher au code.',
            'Refonte du site en PHP et Vite, sans framework, sur l’hébergement OVH existant de l’association (nouvelle version en ligne, à la place de WordPress).',
          ],
        },
        {
          title: 'Visibilité',
          items: [
            'Gestion du nom de domaine, de l’hébergement du site et des adresses e-mail de l’association.',
            'Mise en place et animation de la présence de l’association sur les réseaux sociaux.',
            'Définition de l’identité visuelle (logo, couleurs) déclinée sur le site et les réseaux sociaux.',
          ],
        },
      ],
      skills: ['Gestion de projet', 'Web design', 'RGPD', 'Développement de CMS', 'SEO', 'Identité de marque', 'Réseaux sociaux'],
    },
    boulanger: {
      role: 'Conseiller vente & services',
      period: 'Juil. 2025 → août 2025',
      duration: 'Job d’été',
      location: 'Lattes, Occitanie',
      summary: 'Job d’été : accueil client, suivi du SAV et présentation de solutions de financement.',
      missions: [{ title: 'Job d’été', items: ['Accueil client et encaissements.', 'Suivi du service après-vente.', 'Présentation de solutions de paiement en plusieurs fois et sécurisation des dossiers.'] }],
      skills: ['Relation client', 'Crédit à la consommation'],
    },
  },

  projects: {
    'domofinance-mfa': {
      title: 'MFA et sécurité des e-mails d’une plateforme de crédit',
      context: 'Acelys × Domofinance (BNP Paribas × EDF)',
      description:
        'Authentification multifacteur et filtrage des e-mails transactionnels sur le portail utilisé par les 3 500 artisans partenaires de Domofinance, et validation des livrables des partenaires externes.',
      problem:
        'Une plateforme de crédit réglementée doit authentifier fortement chacun de ses 3 500 artisans partenaires et fiabiliser ses e-mails transactionnels, tandis que plusieurs équipes externes livrent du code qu’il faut vérifier avant la mise en production.',
      outcome: [
        'Authentification multifacteur ajoutée au parcours des 3 500 artisans partenaires.',
        'Workflow de filtrage des e-mails transactionnels en place.',
        'Livrables externes validés par rapport aux exigences avant mise en production.',
      ],
      highlights: ['MFA pour 3 500 utilisateurs partenaires', 'Filtrage des e-mails transactionnels', 'Validation des livrables', 'Besoins métier → spécifications'],
      build: [
        { title: 'Besoin métier', detail: 'Besoins recueillis avec les équipes métier et traduits en spécifications techniques.' },
        { title: 'MFA', detail: 'Un second facteur d’authentification protège l’accès des 3 500 artisans partenaires de Domofinance.' },
        { title: 'Filtrage e-mails', detail: 'Les e-mails transactionnels passent par un workflow de filtrage.' },
        { title: 'Symfony · API Platform', detail: 'Back-end et API, suivis en performance et maintenabilité.' },
        { title: 'Validation', detail: 'Livrables partenaires vérifiés avant mise en production, en cycles Scrum.' },
      ],
      confidential:
        'Ce projet n’est volontairement pas détaillé : il tourne sur une plateforme réglementée de Domofinance (BNP Paribas × EDF), son code et son fonctionnement interne sont donc confidentiels. Ce qui est décrit ici reste au niveau de mon profil LinkedIn public.',
    },
    'acelys-deploy': {
      title: 'Pipelines de déploiement Ansible',
      context: 'Acelys × Domofinance (BNP Paribas × EDF)',
      description: 'Des mises en production automatisées : Bitbucket Pipelines lance des playbooks Ansible via SSH pour installer les dépendances, migrer la base et mettre en ligne.',
      problem: 'Une mise en production manuelle est lente et risquée sur une plateforme qui doit rester disponible : chaque étape doit être reproductible, sécurisée et réversible.',
      outcome: [
        'Déploiements déclenchés depuis Bitbucket Pipelines.',
        'Playbooks Ansible pour les dépendances (npm, Yarn), les migrations et la mise en ligne.',
        'Accès sécurisé aux serveurs par clés SSH et tunnels SSH.',
      ],
      highlights: ['Bitbucket Pipelines', 'Playbooks Ansible', 'Clés & tunnels SSH', 'Migrations de base de données'],
      build: [
        { title: 'Push', detail: 'Un push sur la branche principale lance le pipeline.' },
        { title: 'Bitbucket Pipelines', detail: 'Le pipeline exécute le playbook Ansible de l’environnement cible.' },
        { title: 'SSH', detail: 'Accès par clé, via un tunnel, jusqu’aux serveurs protégés.' },
        { title: 'Tâches Ansible', detail: 'Dépendances (npm, Yarn), build, migrations de base de données, mise en ligne.' },
        { title: 'Mise en ligne', detail: 'La nouvelle version est activée ; une étape en échec laisse la précédente en ligne.' },
      ],
      confidential:
        'L’infrastructure réelle du client est confidentielle : la démo interactive ci-dessous est une illustration générique du workflow, pas ses serveurs ni sa configuration.',
    },
    'gradient-descent': {
      title: 'La descente de gradient, en images',
      context: 'Personnel · Maths & machine learning',
      description: 'Une régression linéaire interactive entraînée par descente de gradient : ajoutez des points et regardez le modèle apprendre, courbe d’erreur comprise.',
      problem: 'Comprendre, et montrer, l’idée d’optimisation derrière les réseaux de neurones sur le modèle le plus simple possible.',
      outcome: ['Descente de gradient implémentée à partir des maths (dérivées partielles de la MSE).', 'Visualisation en direct de l’ajustement et de l’erreur.', 'Taux d’apprentissage réglable pour voir convergence et divergence.'],
      highlights: ['Erreur quadratique moyenne', 'Dérivées partielles', 'Taux d’apprentissage & convergence'],
      build: [
        { title: 'Modèle', detail: 'Une droite ŷ = w·x + b à deux paramètres.' },
        { title: 'Erreur', detail: 'Erreur quadratique moyenne entre prédictions et points.' },
        { title: 'Gradient', detail: 'Dérivées partielles de l’erreur par rapport à w et b.' },
        { title: 'Mise à jour', detail: 'θ ← θ − η·∇E, répété jusqu’à ce que l’erreur ne baisse plus.' },
      ],
    },
    'lobbying-graph': {
      title: 'Graphe de connaissances du lobbying financier en France',
      context: 'IUT d’Orsay · Représentation de connaissances sur le Web, en binôme',
      description:
        'Quelles banques, assurances et fédérations financières déclarent faire du lobbying, auprès de quels ministères et sur quelles décisions ? Un graphe de connaissances construit à partir de données ouvertes (répertoire de la HATVP, Sirene), interrogeable en SPARQL.',
      problem:
        'Le répertoire des représentants d’intérêts de la HATVP est public mais difficile à lire : des milliers de déclarations, des fédérations imbriquées dans d’autres, aucun lien avec les codes d’activité des entreprises. L’objectif : répondre à des questions précises, dont certaines ne trouvent leur réponse complète que grâce à l’inférence.',
      outcome: [
        'Une conversion Python rejouable des données du secteur financier en RDF : 432 organisations et environ 27 000 triplets pour 2024 et 2025.',
        'Une ontologie OWL avec des hiérarchies à plusieurs niveaux, une propriété de rattachement transitive et la chaîne des codes NAF.',
        'Des requêtes SPARQL vérifiées avec un raisonneur OWL-RL, comme « par quelles fédérations, directes ou indirectes, cette banque est-elle représentée ? ».',
        'La suite : l’import dans GraphDB, l’enrichissement par Wikidata, puis une application web pensée pour un citoyen non spécialiste.',
      ],
      highlights: ['RDF, OWL et SPARQL', 'Inférence avec un raisonneur OWL-RL', 'Données ouvertes : HATVP et Sirene'],
      build: [
        { title: 'Sources', detail: 'Répertoire de la HATVP et base Sirene, en données ouvertes.' },
        { title: 'Conversion', detail: 'Script Python (rdflib) qui transforme les déclarations en triplets RDF.' },
        { title: 'Ontologie', detail: 'Classes et propriétés en OWL, libellées en français et en anglais.' },
        { title: 'Inférence', detail: 'Nouveaux faits inférés et testés avec un raisonneur OWL-RL ; l’import dans GraphDB est l’étape suivante.' },
        { title: 'SPARQL', detail: 'Une requête commentée par question à laquelle le graphe doit répondre.' },
      ],
    },
    'credit-scoring': {
      title: 'Scoring de crédit : où un prêteur doit-il placer son seuil ?',
      context: 'Personnel · Data et finance, avec Chamssedine Zaatout, en cours',
      description:
        'Un organisme de crédit à la consommation veut ajuster son seuil d’acceptation : quel seuil maximise le profit attendu, et que perd-il si le modèle se trompe ? Une analyse sur données publiques (30 000 clients de cartes de crédit, UCI).',
      problem:
        'Passer d’une prédiction à une décision : un modèle de défaut ne sert que s’il dit au prêteur qui accepter, avec des hypothèses de marge et de perte posées clairement. Notre hypothèse : le bon seuil dépend moins de la précision du modèle que de ce que rapporte un bon client par rapport à ce que coûte un défaut.',
      outcome: [
        'Premier modèle : une régression logistique qui classe un client en défaut au-dessus d’un bon client environ 7 fois sur 10 (AUC de test de 0,715), sans surapprentissage visible.',
        'Ma partie : la fonction de coût, son gradient et la méthode de Newton écrits à la main avec NumPy. On retrouve les 24 mêmes paramètres que scikit-learn.',
        'Le retard de paiement est le signal le plus fort : 13,8 % de défaut sans retard, 69,1 % à deux mois de retard, contre 22,1 % en moyenne. À lui seul, le dernier retard atteint déjà une AUC de 0,683.',
        'La règle de décision écrite avant tout modèle : accepter quand (1 − p)·m − p·L > 0.',
        'La suite : arbres boostés et calibration, puis la courbe profit-seuil et une note de 2 pages.',
        'Le travail réparti entre nous deux et relu par pull requests, pour que l’historique montre qui a fait quoi.',
      ],
      highlights: ['Probabilité de défaut', 'AUC de test 0,715', 'Profit attendu selon le seuil', 'Hypothèses explicites, données publiques'],
      build: [
        { title: 'Données', detail: 'Jeu de données UCI « Default of Credit Card Clients », téléchargé par le notebook.' },
        { title: 'Exploration', detail: 'Notebook pandas et premiers graphiques.' },
        { title: 'Modèles', detail: 'Régression logistique sur une séparation stratifiée 70/30, avec scikit-learn et à la main ; arbres boostés et calibration ensuite.' },
        { title: 'Décision', detail: 'Seuil optimal, sensibilité aux hypothèses, vérification d’équité.' },
      ],
      maths: [
        {
          title: 'Quand un prêt vaut-il la peine ?',
          text: 'p est la probabilité de défaut estimée, m la marge si le client rembourse et L la perte s’il fait défaut. Le seuil dépend d’abord du rapport entre marge et perte, que l’analyse fait varier.',
        },
        {
          title: 'Que dit un coefficient ?',
          text: 'Ajouter une unité à une variable multiplie la cote de défaut par eʷ, toutes choses égales par ailleurs. Chaque mois de retard supplémentaire en septembre la multiplie par environ 1,79 (intervalle à 95 % : 1,72 à 1,87).',
        },
      ],
    },
    'training-app': {
      title: 'Application d’entraînement : musculation, course et nutrition',
      context: 'Personnel · Application web progressive',
      description:
        'Une application web pensée pour le mobile, pour planifier et suivre un programme de plusieurs semaines en musculation, course à pied et nutrition : suggestions de progression, objectifs caloriques adaptatifs, statistiques et sauvegardes automatiques. Sans serveur ni compte.',
      problem: 'Suivre un programme structuré jour après jour sur un téléphone, même hors ligne, sans confier ses données personnelles à un service en ligne.',
      outcome: [
        'Journal de musculation avec suggestions de double progression et minuteur de repos ; journal de course avec allure, dénivelé et fréquence cardiaque.',
        'Un objectif calorique quotidien qui s’adapte, calibré sur les données de l’utilisateur.',
        'Des statistiques : courbe de poids face à l’objectif, charges, kilomètres par semaine.',
        'Installable et utilisable hors ligne, avec export JSON et sauvegardes locales automatiques.',
      ],
      highlights: ['React et état local', 'Application web progressive hors ligne', 'Tests de bout en bout avec Playwright'],
      build: [
        { title: 'Interface', detail: 'React 18 et Tailwind CSS, regroupés par esbuild en une seule page.' },
        { title: 'État', detail: 'Store externe enregistré dans le localStorage, avec export et import JSON.' },
        { title: 'Calculs', detail: 'Modules purs pour les objectifs, les estimations, l’analyse des imports et le budget.' },
        { title: 'Tests', detail: 'Tests Playwright de bout en bout sur des écrans de 390 px et 360 px.' },
        { title: 'Publication', detail: 'GitHub Pages, installable sur l’écran d’accueil.' },
      ],
    },
    'neural-network': {
      title: 'Un réseau de neurones codé à la main en Python',
      context: 'Personnel · Deep learning, formation Machine Learnia',
      description:
        'Un neurone artificiel, puis un réseau à 2 couches et un réseau profond, écrits avec NumPy seulement : chaque dérivée calculée à la main, en suivant la formation Deep Learning de la chaîne Machine Learnia.',
      problem:
        'Comprendre ce qui se passe vraiment dans un réseau de neurones, sans bibliothèque qui le fait à ma place : comment un neurone décide, comment il apprend de ses erreurs, et pourquoi plusieurs couches résolvent ce qu’un neurone seul ne peut pas.',
      outcome: [
        'Un neurone artificiel (sigmoïde et log loss) entraîné par descente de gradient, avec sa frontière de décision.',
        'Appliqué à de vraies images : chats contre chiens, 64×64 pixels aplatis en 4 096 entrées, normalisés, avec courbes d’entraînement et de test.',
        'Un réseau à 2 couches avec propagation avant et rétropropagation, qui sépare des cercles concentriques là où un neurone seul échoue.',
        'Généralisé à un réseau profond avec autant de couches que voulu, entièrement vectorisé avec NumPy.',
      ],
      highlights: ['Sigmoïde et log loss', 'Gradients dérivés à la main', 'Propagation avant et rétropropagation', 'Vectorisation NumPy'],
      build: [
        { title: 'Neurone', detail: 'z = w·x + b, puis a = σ(z) : une probabilité entre 0 et 1.' },
        { title: 'Log loss', detail: 'Mesure à quel point les prédictions se trompent, et punit fort les erreurs sûres d’elles.' },
        { title: 'Gradients', detail: 'Dérivation en chaîne : chaque dérivée se simplifie en (a − y).' },
        { title: 'Descente de gradient', detail: 'W ← W − α·∂L/∂W, sur des centaines d’itérations.' },
        { title: 'Couches', detail: 'Propagation avant couche par couche, puis l’erreur remonte le réseau.' },
        { title: 'Évaluation', detail: 'Courbes d’apprentissage, taux de réussite, jeux d’entraînement et de test contre le surapprentissage.' },
      ],
      maths: [
        {
          title: 'Le neurone artificiel',
          text: 'Une somme pondérée des entrées, écrasée par la sigmoïde en probabilité. La frontière a = 0,5 est la droite w·x + b = 0 : un neurone seul ne sait tracer qu’une droite.',
        },
        {
          title: 'Le coût : la log loss',
          text: 'Elle découle de la vraisemblance d’une loi de Bernoulli. Elle punit très fort une mauvaise réponse donnée avec assurance, et sa dérivée reste remarquablement simple.',
        },
        {
          title: 'Les gradients',
          text: 'Dérivation en chaîne ∂L/∂a · ∂a/∂z · ∂z/∂w, avec σ′(z) = σ(z)(1 − σ(z)) : les termes se simplifient et il ne reste que l’erreur (a − y).',
        },
        {
          title: 'La descente de gradient',
          text: 'α est le taux d’apprentissage. Trop petit, l’apprentissage se traîne ; trop grand, la log loss diverge : la démo permet d’essayer les deux.',
        },
        {
          title: 'La vectorisation',
          text: 'Les m exemples d’un coup avec des produits matriciels au lieu d’une boucle Python : bien plus rapide, et le même code pour 2 entrées ou 4 096 pixels.',
        },
        {
          title: 'La rétropropagation (2 couches)',
          text: 'L’erreur de sortie remonte le réseau couche par couche. Chaque couche reçoit ses propres gradients, puis tous les poids sont mis à jour ensemble.',
        },
      ],
      course: {
        steps: [
          'Le perceptron et le neurone artificiel.',
          'Les gradients d’un neurone : log loss et descente de gradient.',
          'Un premier neurone en Python, puis chats contre chiens sur de vraies images.',
          'Le réseau à 2 couches : propagation avant et rétropropagation.',
          'Les réseaux profonds, avec autant de couches que voulu.',
        ],
      },
    },
    'subnet-calculator': {
      title: 'Calculateur de sous-réseau IPv4',
      context: 'Personnel · Réseaux',
      description: 'Un outil de découpage en sous-réseaux qui affiche les 32 bits d’une adresse et calcule réseau, broadcast, masque et plage d’hôtes.',
      problem: 'Rendre le sous-réseautage visible : où s’arrête la partie réseau, où commence la partie hôte, et ce que cela change pour l’adressage.',
      outcome: ['Réseau, broadcast, masque et plage d’hôtes calculés en direct.', 'Vue bit à bit du préfixe.', 'Cas particuliers /31 et /32 et plages privées gérés.'],
      highlights: ['Notation CIDR', 'Opérations bit à bit', 'Plages privées et publiques'],
      build: [
        { title: 'Analyse', detail: 'Adresse et préfixe validés (a.b.c.d/p).' },
        { title: 'Calcul binaire', detail: 'Masque, réseau et broadcast calculés avec des opérations bit à bit.' },
        { title: 'Visualisation', detail: 'Bits réseau et bits hôte colorés sur la vue 32 bits.' },
      ],
    },
    'ellipses-royalties': {
      title: 'Module de gestion des droits d’auteur pour les éditeurs diffusés',
      context: 'Éditions Ellipses · Alternance',
      description:
        'Conception et développement d’un module de gestion des droits d’auteur pour les éditeurs diffusés via la plateforme interne d’Ellipses.',
      problem:
        'Les droits d’auteur sont un point sensible de l’édition : chaque éditeur diffusé par Ellipses doit gérer les droits de ses auteurs de façon fiable, au sein de la plateforme interne commune plutôt que dans des outils séparés.',
      outcome: [
        'Import des ventes depuis des fichiers Excel (PhpSpreadsheet), avec des contrôles avant tout enregistrement.',
        'Calcul automatisé des droits, puis un circuit de paiement jusqu’aux écritures comptables.',
        'Développé au sein de l’équipe technique interne, avec ses pratiques de revue et de tests, puis livré ; j’en assure toujours la maintenance.',
        'Présenté à un client avec ses options, puis signé : un premier client, avec l’objectif d’en avoir d’autres.',
      ],
      highlights: ['Gestion des droits d’auteur', 'Plusieurs éditeurs diffusés', 'Symfony · Twig · MySQL', 'Pratiques de l’équipe interne'],
      build: [
        { title: 'Import Excel', detail: 'PhpSpreadsheet lit les fichiers de ventes ; chaque ligne est contrôlée avant d’être enregistrée.' },
        { title: 'Modèle de données', detail: 'Schéma MySQL (Doctrine) autour des éditeurs, de leurs auteurs, des titres et des droits.' },
        { title: 'Back-end Symfony', detail: 'Règles métier des droits, écrites en PHP dans la plateforme.' },
        { title: 'Écrans Twig', detail: 'Interfaces pour que chaque éditeur diffusé gère les droits de ses auteurs.' },
        { title: 'Paiement', detail: 'Un circuit de paiement qui aboutit aux écritures comptables.' },
      ],
    },
    'edu-accommodation': {
      title: 'Application de gestion des dossiers d’aménagement',
      context: 'Éducation nationale · Freelance',
      description: 'Application PHP interne pour enregistrer, suivre et partager les dossiers d’aménagement des élèves, pour tout le bassin scolaire d’Alès.',
      problem: 'Les dossiers étaient gérés à la main et dispersés entre tous les établissements du bassin : un suivi lent et source d’erreurs pour le personnel.',
      outcome: ['Un espace central et sécurisé pour chaque dossier élève.', 'Plusieurs workflows administratifs automatisés.', 'Personnel formé et autonome sur l’outil.'],
      highlights: ['Base de données dédiée', 'Interfaces sécurisées', 'Workflows automatisés', 'Formation des utilisateurs'],
      build: [
        { title: 'Personnel', detail: 'Accès authentifié pour le personnel des établissements.' },
        { title: 'Interfaces PHP', detail: 'Formulaires et tableaux de bord pour saisir, rechercher et mettre à jour.' },
        { title: 'Workflows', detail: 'Automatisations qui remplacent les échanges manuels entre établissements.' },
        { title: 'MySQL', detail: 'Base modélisée autour des élèves et des dossiers administratifs.' },
      ],
    },
    'solstice-dahs': {
      title: 'Logiciel environnemental & diagnostics par IA',
      context: 'Solutions Solstice · Alternance',
      description: 'Nouvelles fonctionnalités et certification d’un logiciel de surveillance environnementale, automatisation de requêtes et diagnostics assistés par IA.',
      problem:
        'Les sites industriels doivent surveiller et déclarer leurs rejets atmosphériques de façon fiable selon des normes strictes. Des baies d’analyse de gaz mesurent en continu sur site ; le logiciel qui collecte, traite et restitue leurs données doit être certifié, et les pannes diagnostiquées rapidement.',
      outcome: ['Nouvelles fonctionnalités intégrées au logiciel.', 'Contribution au processus de certification.', 'Requêtes base de données automatisées.', 'Premiers pas de l’IA dans les diagnostics système.'],
      highlights: ['Fonctionnalités & maintenance Java', 'Certification selon la norme', 'Automatisation de requêtes', 'IA pour les diagnostics'],
      build: [
        { title: 'Baies d’analyse', detail: 'Des baies d’analyseurs de gaz installées sur les sites industriels mesurent les rejets en continu et alimentent le logiciel.' },
        { title: 'Logiciel Java', detail: 'Fonctionnalités, corrections et performance de l’application.' },
        { title: 'Requêtes automatisées', detail: 'Requêtes récurrentes vers la base automatisées.' },
        { title: 'Diagnostics IA', detail: 'L’IA introduite pour aider à analyser les diagnostics système.' },
        { title: 'Certification', detail: 'Solution certifiée selon la norme applicable.' },
      ],
    },
    'aeroboat-site': {
      title: 'Site web d’Aeroboat France',
      context: 'Aeroboat France · Bénévolat',
      description:
        'Le site de l’association, conçu et développé de zéro : une première version sous WordPress, puis un site PHP sur mesure, aujourd’hui en ligne, avec CMS pour les membres, pages en français et en anglais et RGPD intégré.',
      problem:
        'Une toute jeune association avait besoin d’une présence en ligne crédible pour présenter ses projets et ses fondateurs, et attirer membres et partenaires, tout en traitant correctement les données personnelles des membres et des candidats.',
      outcome: [
        'Site en ligne présentant l’association et son équipe, cohérent sur ordinateur, tablette et mobile.',
        'Nouvelle version en ligne : PHP + Vite sur mesure, bilingue, avec espace membres et petit CMS pour publier des actualités.',
        'RGPD dès la conception : pages confidentialité, cookies et mentions légales, formulaire de droits, purge automatique des données, aucun traceur pour les visiteurs.',
      ],
      highlights: ['Architecture de l’information', 'CMS sur mesure', 'RGPD dès la conception', 'Performance & SEO'],
      build: [
        { title: 'Architecture', detail: 'Navigation claire autour de l’histoire, de l’équipe, du projet et du contact.' },
        { title: 'Design', detail: 'Identité moderne, sections interactives, en français et en anglais.' },
        { title: 'WordPress', detail: 'Première version sous WordPress pour que l’association puisse la modifier facilement.' },
        { title: 'PHP + Vite sur mesure', detail: 'Nouvelle version sans framework, avec espace membres protégé et mini-CMS.' },
        { title: 'RGPD', detail: 'Politiques de confidentialité et de cookies, formulaire de droits, durées de conservation, mots de passe hachés, aucun cookie pour les visiteurs.' },
      ],
    },
    'ac-motors': {
      title: 'Base de données AC-Motors',
      context: 'IUT d’Orsay · Académique',
      description: 'Base de données relationnelle pour une concession automobile (véhicules, clients, ventes), avec un bac à sable SQL qui tourne dans votre navigateur.',
      problem: 'Une concession doit suivre son stock, ses clients et ses ventes de façon cohérente, et répondre vite aux questions métier.',
      outcome: ['Schéma normalisé avec contraintes d’intégrité.', 'Requêtes métier : chiffre d’affaires, stock, meilleurs clients.', 'Démo interactive : exécutez du vrai SQL sur le modèle.'],
      highlights: ['Modèle conceptuel → logique → physique', 'Contraintes & index', 'Requêtes SQL métier'],
      build: [
        { title: 'Besoins', detail: 'Entités et règles recueillies auprès de la concession.' },
        { title: 'Modèle conceptuel', detail: 'Modèle entité–association (MCD).' },
        { title: 'Modèle physique', detail: 'Tables, clés, contraintes et index.' },
        { title: 'Requêtes', detail: 'Questions métier traduites en SQL.' },
      ],
    },
    cwad: {
      title: 'VogMerveille, site d’agence de voyage',
      context: 'IUT d’Orsay · Projet en équipe',
      description: 'Site d’une agence fictive de croisières dans le temps : accueil, activités, contact avec chatbot FAQ et connexion, refondu en 2026.',
      problem: 'Réaliser un site multi-pages complet et responsive en HTML/CSS, puis aller plus loin avec de l’interactivité.',
      outcome: ['Site original de 4 pages responsive (HTML/CSS).', 'Refonte 2026 : thème luxe sombre, filtres, simulateur de réservation, chatbot.', 'Code validé W3C.'],
      highlights: ['Mises en page responsive', 'Filtres & simulateur de réservation', 'Chatbot FAQ en JavaScript natif'],
      build: [
        { title: 'HTML/CSS', detail: 'Pages sémantiques, mises en page Flexbox & Grid.' },
        { title: 'JavaScript natif', detail: 'Filtres, simulateur de prix, chatbot, sans framework.' },
        { title: 'Validation', detail: 'Validation W3C et tests multi-appareils.' },
      ],
    },
    'paris-sud-app': {
      title: 'Gestion des logements étudiants',
      context: 'IUT d’Orsay · Académique',
      description: 'Application Java de gestion des nouveaux étudiants de l’Université Paris-Sud : attribution des chambres, affectations et dossiers du personnel.',
      problem: 'Attribuer les chambres et suivre étudiants et personnel sans tableurs.',
      outcome: ['Modèle objet du domaine.', 'Logique d’attribution des chambres.', 'Données persistantes.'],
      highlights: ['Modèle objet', 'Algorithme d’attribution', 'Persistance'],
      build: [
        { title: 'Étudiants & personnel', detail: 'Classes du domaine modélisées en UML.' },
        { title: 'Attribution', detail: 'Règles d’affectation des étudiants aux chambres.' },
        { title: 'Stockage', detail: 'Données conservées entre les sessions.' },
      ],
    },
    librairie: {
      title: 'Librairie Canaules : cahier des charges',
      context: 'IUT d’Orsay · Académique',
      description: 'Recueil des besoins (AMOA) pour une librairie et cahier des charges détaillé de son futur système de gestion.',
      problem: 'Transformer les besoins d’un petit commerce en un cahier des charges exploitable par des développeurs : le cœur du conseil IT.',
      outcome: ['Analyse des besoins.', 'Diagrammes UML de cas d’utilisation et d’activité.', 'Spécifications fonctionnelles et techniques.'],
      highlights: ['Analyse des besoins', 'Modélisation UML', 'Rédaction de spécifications'],
      build: [
        { title: 'Entretiens', detail: 'Besoins recueillis auprès des parties prenantes.' },
        { title: 'UML', detail: 'Cas d’utilisation et activités modélisés.' },
        { title: 'Cahier des charges', detail: 'Exigences fonctionnelles et techniques rédigées.' },
      ],
    },
    debian: {
      title: 'Poste Debian sur Raspberry Pi',
      context: 'IUT d’Orsay · Académique',
      description: 'Installation et configuration d’un poste de développement complet sur Raspberry Pi.',
      problem: 'Mettre en place un poste Linux fonctionnel, avec base de données et outils Python, sur un matériel peu puissant.',
      outcome: ['Système Debian opérationnel.', 'Serveur SQL et outils Python.', 'Paquets adaptés à l’usage.'],
      highlights: ['Installation du système', 'Outils SQL & Python', 'Configuration système'],
      build: [
        { title: 'Raspberry Pi', detail: 'Debian installée et configurée.' },
        { title: 'SQL', detail: 'Serveur de base de données mis en place.' },
        { title: 'Python', detail: 'Outils de développement et paquets.' },
      ],
    },
    'python-game': {
      title: 'Jeu avec adversaire IA',
      context: 'Personnel · Académique',
      description: 'Jeu en Python avec un adversaire IA autonome, affichage Pygame et logique de jeu en NumPy.',
      problem: 'Créer un adversaire qui joue seul tout en restant amusant à battre.',
      outcome: ['Boucle de jeu jouable.', 'Adversaire IA autonome.', 'Logique vectorisée avec NumPy.'],
      highlights: ['Affichage Pygame', 'Logique de décision IA', 'Calculs NumPy'],
      build: [
        { title: 'Pygame', detail: 'Affichage et boucle d’entrées.' },
        { title: 'IA', detail: 'Logique de décision de l’adversaire.' },
        { title: 'NumPy', detail: 'Calculs de l’état du jeu.' },
      ],
    },
    'wastewater-cuve': {
      title: 'Cuve de traitement des eaux usées — concours d’innovation, brevet déposé',
      context: 'Lycée Françoise Combes, internat d’excellence · Concours d’innovation, équipe de 4 (coordinateur d’équipe)',
      description:
        'Un projet de concours d’innovation au lycée : une cuve domestique de traitement des eaux usées, sur le modèle d’un cumulus, combinant un filtre à charbon actif et une dépollution biologique par algues. Concours gagné, brevet déposé sur l’idée.',
      problem:
        'Traiter les eaux usées à la source permettrait d’économiser l’eau des foyers et de valoriser les déchets retirés, plutôt que de tout envoyer vers une station d’épuration municipale.',
      outcome: [
        'Concept de cuve en forme de cumulus, en plusieurs formats selon le foyer.',
        'Traitement en deux étapes : filtration par charbon actif, puis dépollution biologique par des algues identifiées lors des recherches de l’équipe.',
        'Un système de collecte transformant les boues retirées en biomasse revendable aux entreprises, en plus de l’économie d’eau pour le foyer.',
        'Concours gagné ; un brevet déposé sur l’idée.',
      ],
      highlights: ['Coordination d’équipe (4 personnes)', 'Concept appuyé sur des études', 'Filtration charbon actif + algues', 'Brevet déposé'],
      build: [
        { title: 'Recherche', detail: 'Études passées en revue sur des algues capables de dépolluer l’eau, point de départ du projet.' },
        { title: 'Concept', detail: 'Une cuve domestique en forme de cumulus, en plusieurs formats selon le foyer.' },
        { title: 'Filtration', detail: 'L’eau passe par un filtre à charbon actif, puis une étape biologique à base d’algues.' },
        { title: 'Déchets → biomasse', detail: 'Les boues retirées sont collectées et revendues comme biomasse.' },
        { title: 'Résultat', detail: 'Concours gagné ; brevet déposé sur l’idée.' },
      ],
    },
  },

  education: {
    iut: {
      degree: 'BUT Informatique (Bachelor)',
      details: [
        'Développement logiciel & web : programmation efficace, qualité, architecture, web avancé.',
        'Bases de données & systèmes : SQL avancé, programmation système, réseaux, virtualisation.',
        'Génie logiciel : UML, méthodes Agile, projets en équipe selon le cycle en V.',
        'Mathématiques : analyse, probabilités, algèbre linéaire, optimisation, automates.',
        'Transverse : communication, anglais technique, droit du numérique.',
      ],
    },
    bac: {
      degree: 'Baccalauréat général, Mathématiques & NSI',
      details: ['Spécialités : Mathématiques et NSI (informatique).', 'Options : Mathématiques expertes, Théâtre.', 'Baccalauréat obtenu avec un an d’avance.'],
    },
  },

  vModel: [
    { left: 'Besoins', right: 'Recette' },
    { left: 'Spécification', right: 'Tests système' },
    { left: 'Architecture', right: 'Tests d’intégration' },
    { left: 'Conception détaillée', right: 'Tests unitaires' },
  ],

  volunteering: {
    since: 'Scout depuis 2013 · Gard',
    points: ['Activités de plein air et projets de groupe.', 'Accueil et formation de nouveaux membres.', 'Participation à des événements caritatifs et des collectes de fonds.'],
  },

  interests: ['Volley & beach-volley', 'Tennis', 'Lutte', 'Piano', 'Voyages : Roumanie, Angleterre, Espagne', 'Vulgarisation scientifique'],

  skillGroups: {
    data: {
      title: 'Bases de données',
      skills: {
        'Data modelling (MCD, MLD)': 'Modélisation (MCD, MLD)',
        'Advanced SQL': 'SQL avancé',
        'Indexes & query tuning': 'Index & optimisation de requêtes',
      },
    },
    network: {
      title: 'Réseaux & DevOps',
      skills: {
        'TCP/IP & subnetting': 'TCP/IP & sous-réseaux',
        'Routing & switching': 'Routage & commutation',
        'Linux administration': 'Administration Linux',
        'SSH: keys & tunnels': 'SSH : clés & tunnels',
        Virtualisation: 'Virtualisation',
      },
    },
    maths: {
      title: 'Maths',
      skills: {
        'Linear algebra': 'Algèbre linéaire',
        'Probability & statistics': 'Probabilités & statistiques',
        'Graph theory': 'Théorie des graphes',
        'Analysis & numerical methods': 'Analyse & méthodes numériques',
        'Operations research & optimisation': 'Recherche opérationnelle & optimisation',
        'Discrete maths & logic': 'Maths discrètes & logique',
        Cryptography: 'Cryptographie',
        'Machine learning basics': 'Bases du machine learning',
      },
    },
    business: {
      title: 'Métier & conseil',
      skills: {
        'Requirements → specifications': 'Besoins → spécifications',
        'Quality assurance & acceptance': 'Assurance qualité & recette',
        'Security: MFA, access control': 'Sécurité : MFA, contrôle d’accès',
        'Regulated environments': 'Environnements réglementés',
        'Team & project management': 'Gestion d’équipe & de projet',
      },
    },
    backend: { title: 'Back-end', skills: { 'Algorithms & OOP': 'Algorithmique & POO' } },
    frontend: { title: 'Front-end' },
  },

  languages: {
    French: { name: 'Français', level: 'Natif' },
    English: { name: 'Anglais' },
    Spanish: { name: 'Espagnol' },
  },

  contract: { Apprenticeship: 'Alternance', Internship: 'Stage', Freelance: 'Freelance', 'Fixed-term': 'CDD', Volunteer: 'Bénévolat' },
  mode: { 'On-site': 'Sur site', Hybrid: 'Hybride', Remote: 'À distance' },
  tech: { Security: 'Sécurité', AI: 'IA', Networks: 'Réseaux' },
};
