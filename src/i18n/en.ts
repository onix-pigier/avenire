import type { Dico } from './fr';

export const en: Dico = {
  commun: {
    menu: { accueil: 'Home', souscription: 'Underwriting', assistance: 'Support', apropos: 'About', finances: 'Financials', engagements: 'Commitments', actualites: 'News', drones: 'Insuring a drone', documents: 'Documents', contact: 'Contact' },
    nav: { principale: 'Main navigation', mobile: 'Mobile navigation', autres: 'More pages', plus: 'More', accueil: 'AVENI-RE, home', soumettre: 'Submit a risk', soumettreCourt: 'Submit', langue: 'FR, lire cette page en français', contenu: 'Skip to content' },
    chargement: 'Loading',
    lecteur: { absente: 'This page could not be loaded.', ouvrir: 'Open the PDF' },
    photos: { bouee: 'Lit navigation buoy on a calm sea at dusk', boulevard: 'Boulevard and towers of a lagoon-side business district at night', cacao: 'Ripe cocoa pods on the trunk of a cocoa tree', chantier: 'Two engineers in safety vests facing a cable-stayed bridge under construction', conseil: 'Empty boardroom overlooking the lagoon at dusk', drone: 'Inspection drone flying over farmland', entrepot: 'Warehouse fitted with a fire hose reel and extinguishers', formation: 'Training room ready for participants', foyer: 'Living room with a lamp lit at nightfall', immeuble: 'Glass office building surrounded by palm trees', navire: 'Container ship at sea, seen from above', port: 'Container ship berthed at a port terminal, with the city behind', rideaux: 'Closed metal shutters on a shopping street at sunset', visite: 'Hard hat, gloves and tablet in an industrial plant during a risk survey' },
    capacite: { label: 'Available capacity', choisir: 'Choose a line', devise: 'CFA francs', voir: 'View capacity', garanties: 'Cover', modes: 'How we accept it', detail: 'About this line' },
    formations: { filtrer: 'Filter training sessions', toutes: 'All', types: { webinaire: 'Webinar', seminaire: 'Seminar', atelier: 'Workshop' }, liste: 'Training sessions', avant: 'Previous sessions', apres: 'Next sessions' },
    globe: { bureaux: 'Offices', cima: 'CIMA zone', couverture: 'Territories covered', aide: 'Drag to rotate', image: 'Globe: CIMA zone in orange, other territories covered in light blue, offices in Abidjan, Dakar, Douala and Tunis', roles: { siege: 'head office', regional: 'regional office', representation: 'representative office' } },
    video: { lire: 'Play the video', consentir: 'This video is hosted by YouTube, which may set cookies.', accepter: 'Accept and play', chargement: 'Loading the video', horsLigne: 'You are offline: the video cannot be played for now.' },
    assistant: {
      ouvrir: 'Open the assistant', fermer: 'Close the assistant', nom: 'AVENI-RE assistant', note: 'Automated answers, to be confirmed with the team',
      bonjour: 'Hello, I am AVENI-RE’s automated assistant. What are you looking for?', question: 'Your question', envoyer: 'Send', ecrit: 'The assistant is typing', suggestions: 'Common questions',
      echec: 'The connection failed. Try again, or write to us.',
    },
    formulaire: {
      titre: 'Your request', objet: 'You would like to', objets: { facultative: 'Place a facultative risk', traite: 'Discuss a treaty', visite: 'Request a risk survey', formation: 'Request training', documents: 'Get the statutes and charters' },
      branche: 'Line of business', aPreciser: 'To be confirmed', nom: 'Full name', societe: 'Company or brokerage', email: 'Work email', tel: 'Phone', facultatif: 'optional', pays: 'Country',
      message: 'Your message', messageRisque: 'The risk', aideRisque: 'Type of risk, sums insured, inception date.', aide: 'A few lines are enough.',
      requis: 'This field is required.', emailInvalide: 'This email address looks incomplete.',
      donnees: 'We use your details to answer this request.', savoir: 'Learn more', envoyer: 'Send the request', envoi: 'Sending', autre: 'Make another request', envoye: 'Request sent',
      connexion: 'No connection. Nothing was sent, and your entries are kept.', delai: 'The server is taking too long to reply. Your entries are kept.', reessayer: 'Try again',
    },
    proposition: { texte: 'Cette page existe aussi en français', changer: 'Lire en français', rester: 'Rester en anglais' },
    cookies: {
      titre: 'Your cookie choices', texte: 'This site runs without advertising cookies or audience tracking. Only YouTube videos need your consent.',
      accepter: 'Accept all', refuser: 'Reject all', choisir: 'Choose', enregistrer: 'Save my choices', gerer: 'Manage cookies', page: 'Cookie policy',
      necessaires: 'Necessary', necessairesTexte: 'Remember your choice in this window and your language. Always on.', videos: 'YouTube videos', videosTexte: 'Let you play the company’s videos on this site.', toujours: 'Always on',
    },
    etats: {
      retour: 'Back to the home page', reessayer: 'Try again', contact: 'Contact us',
      introuvable: { titre: 'This page does not exist', texte: 'The address has changed, or it is misspelt. Here are the most visited pages.' },
      supprimee: { titre: 'This page has been removed', texte: 'It belonged to the previous website and was not carried over.' },
      erreur: { titre: 'This page could not be displayed', texte: 'The problem is on our side. Try again, or call us if it is urgent.' },
      maintenance: { titre: 'The site is under maintenance', texte: 'It will be back shortly. If you have a risk to place now, call or write to us.' },
      code: 'Code',
    },
  },

  meta: { titre: 'AVENI-RE, the reinsurer close to you', description: 'AVENI-RE reinsures insurance companies on a facultative and treaty basis. The first privately owned reinsurer in the CIMA zone, based in Abidjan.' },

  branches: {
    incendie: { nom: 'Fire', resume: 'From an electrical fault in a workshop to a natural disaster.', garanties: ['Fire, explosion, lightning', 'Water damage, glass breakage, natural disasters', 'Riots, vandalism, weather events'] },
    'risques-techniques': { nom: 'Engineering', resume: 'Construction sites, erection works and machinery, from groundbreaking to operation.', garanties: ['Contractors’ all risks (CAR)', 'Erection all risks (EAR)', 'Decennial liability', 'Machinery breakdown'] },
    'responsabilite-civile': { nom: 'Third-party liability', resume: 'Capacity for obligations towards third parties.', garanties: ['Accepted on a facultative basis', 'Accepted by treaty, together with motor'] },
    transport: { nom: 'Marine and aviation', resume: 'Ships, aircraft and what they carry.', garanties: ['Marine and aviation hull', 'Cargo carried by sea, air and land', 'Liability of transport intermediaries'] },
    'violence-politique': { nom: 'Political violence', resume: 'Terrorism, sabotage, riots, and their consequences.', garanties: ['Terrorism and sabotage', 'Riots, civil commotion, revolution, insurrection', 'Rolling stock and loss of income', 'Looting following a covered event'] },
    'vie-et-caution': { nom: 'Life and bonds', resume: 'Protecting people and securing contracts.', garanties: ['Bid, advance payment and performance bonds', 'Retention bonds', 'Life, savings and pension cover', 'Combined products: whole life, term life'] },
  },

  formations: [
    ['webinaire', 'Transport safety and logistics', 'Mohamed Ndiaye', 'Mauritania, Guinea'],
    ['seminaire', 'Reinsurance fundamentals', 'François Ebene', 'DR Congo'],
    ['atelier', 'Risk analysis methodology', 'Cheikh Diop', 'Burkina Faso'],
    ['seminaire', 'Engineering risks', 'Cheikh Diop', 'Guinea Conakry'],
    ['webinaire', 'Takaful: opportunities and niche markets', 'Apex, Bilal Laving', 'West Africa'],
    ['atelier', 'Fire and miscellaneous risks', 'Marcel Kouame', 'Côte d’Ivoire'],
    ['seminaire', 'Terrorism and political risks', 'El Hadj Seybatou Aw', 'Central Africa, CIMA'],
    ['webinaire', 'Marine cargo: assessing the risk', 'Apex, Hani Al Kurdi', 'English-speaking markets'],
    ['atelier', 'Reinsurance accounting', 'Moussa Mbaye', 'Côte d’Ivoire'],
    ['seminaire', 'Analytical management of P&C risks', 'Marcel Kouame', 'Globus network'],
    ['seminaire', 'Engineering claims', 'C. Diop, M. Dosso', 'Benin'],
    ['atelier', 'Reinsurance and treaties', 'Anna Ndiaye', 'Mauritania'],
    ['seminaire', 'Pricing business interruption after fire', 'El Hadj Seybatou Aw', 'CIMA'],
    ['webinaire', 'Takaful insurance', 'Apex, Nada', 'Mauritania'],
    ['webinaire', 'Reinsurance accounting II', 'A. Ndiaye, M. Mbaye', 'Mauritania, Guinea'],
    ['seminaire', 'Political violence (PVT)', 'C. Diop, M. Kouame', 'Benin'],
  ],

  accueil: {
    titre: ['The reinsurer', 'close to you'],
    role: 'AVENI-RE reinsures insurance companies. We take on part of their risks, on a facultative or treaty basis.',
    capacites: 'See our capacity',
    metier: 'We carry a share of your risks', metierTexte: 'Capacity on top of your own, and engineers who go on site.',
    demande: { titre: 'A risk to place? Three details are enough', texte: 'The line, the country, the sums insured.', ecran: 'Your facultative risk', champs: [['Line', 'Engineering'], ['Country', 'Côte d’Ivoire'], ['Sums insured', 'To be confirmed']], envoyer: 'Send', suite: 'Fill in the request' },
    facultatives: { titre: 'Facultative', texte: 'Additional capacity beyond your automatic capacity, across all lines.', suite: 'About facultative' },
    traites: { titre: 'Treaty', texte: 'On the programmes of several companies since 2005, sometimes as lead reinsurer in the CIMA zone.', suite: 'About treaties', carte: ['In the CIMA zone', 'Lead'] },
    visites: { titre: 'Engineers on your site', texte: 'They audit safety, assess how exposed the facilities are and recommend corrective measures.', bouton: 'About our support', carte: 'On request' },
    branches: 'Our capacity, line by line', branchesTexte: 'Amounts available in CFA francs. The share we grant depends on the technical review of the risk.',
    apropos: { titre: 'The first privately owned reinsurer in the CIMA zone', texte: 'Founded in Abidjan in 2004, AVENI-RE is backed by internationally renowned insurers and reinsurers. Its board is made up of industry professionals, and its management knows the markets inside out.', bouton: 'About the company', finances: 'See the accounts', faits: [['2004', 'Founded in Abidjan'], ['17.55 bn', 'CFA francs of paid-up capital'], ['A-', 'Bloomfield long-term rating, 2025\u2060-\u20602026'], ['100+', 'Partners worldwide'], ['4', 'Offices in Africa']] },
    formations: 'Our training', formationsTexte: 'Webinars, seminars and workshops led by our teams and partners.', formationsBouton: 'Request training',
    globe: 'Four offices close to the markets', globeTexte: 'AVENI-RE covers the whole of Africa, the Middle East and Asia.',
    engagement: { titre: '500,000 smallholder farmers to protect', texte: 'A programme to cover them against climate risk is being studied. It extends the company’s CSR policy.', bouton: 'See our commitments' },
    actus: 'News', actusBouton: 'All news',
  },

  souscription: {
    seo: 'Facultative and treaty underwriting', description: 'AVENI-RE’s capacity by line, facultative and treaty: fire, engineering, liability, marine and aviation, political violence, life and bonds.',
    titre: 'Facultative and treaty underwriting', intro: 'The capacity you lack, risk by risk or across a whole programme.', voir: 'See the capacity',
    facultatives: 'Capacity beyond your automatic capacity. We accept all lines, subject to the capacity available in our territories.', placer: 'Place a facultative risk',
    traites: 'On the programmes of several companies since 2005, sometimes as lead reinsurer in the CIMA zone. Lines: motor and liability, marine, non-marine.', parler: 'Discuss a treaty',
    capacites: 'Our capacity', toutes: 'All lines', garanties: 'Cover we reinsure', autres: 'Other lines', part: 'The share we grant depends on the technical review of the risk.', formations: 'See the training sessions', liees: 'Going further',
  },

  assistance: {
    seo: 'Technical support for ceding companies', description: 'Risk surveys, quotations, technical guidance and training for insurers, by AVENI-RE’s engineers and reinsurers.',
    titre: 'Technical support for ceding companies', intro: 'Engineers, reinsurers and finance specialists at your side: risk surveys, quotations, guidance and training.', visite: 'Request a survey', voir: 'See the training sessions',
    visites: 'The risk survey', visitesTexte: 'At the ceding company’s request, for industrial risks.',
    etapes: [['Audit', 'The compliance and quality of safety systems, on site.'], ['Assess', 'How exposed the facilities are, to better understand the risk.'], ['Improve', 'The corrective measures that make a loss less likely.']],
    appui: 'Quotation, guidance and training',
    cotation: ['Quoting complex risks', 'Analysis, structuring and pricing for industrial and commercial risks and major infrastructure projects, within the regulatory framework.', 'Request a quotation'],
    encadrement: ['Technical guidance', 'Help with setting up reinsurance programmes and new products, and with preparing reinsurance accounts.'],
    seminaires: ['Seminars', 'Local or international, they bring together managers from several markets: marine insurance, engineering, fire, liability, reinsurance accounting.'],
    carte: ['Tailored training', 'Designed at the ceding company’s request, at its offices or at ours.', 'Request training'],
  },

  apropos: {
    seo: 'About AVENI-RE', description: 'Founded in Abidjan on 25 October 2004, AVENI-RE is the first privately owned reinsurer in the CIMA zone. History, management and offices.',
    titre: 'About AVENI-RE', intro: 'Founded in Abidjan on 25 October 2004, the first privately owned reinsurer in the CIMA zone.', fondateur: 'A word from the founder', depliant: 'Read the brochure', gouvernance: 'Board and governance',
    parcours: 'Twenty years of reinsurance', etapes: [['2004', 'The company is founded in Abidjan on 25 October.'], ['2005', 'First shares in the treaties of several companies.'], ['2024', 'A balance sheet of 61.3 billion CFA francs and a first carbon audit.'], ['2026', 'Hawa Aw becomes chief executive on 3 December.'], ['2029', 'Horizon of the strategic plan: 22 billion CFA francs of capital.']],
    forces: 'What sets us apart', atouts: [['A diversified shareholder base', 'Internationally renowned insurance and reinsurance companies.'], ['A board from the industry', 'Directors who are insurance and reinsurance professionals.'], ['A multidisciplinary management team', 'Experienced leaders who know the markets inside out.']],
    direction: 'Management', roles: { dg: 'Chief executive officer', acceptations: 'Inward business', retrocession: 'Retrocession', finances: 'Finance and accounting', si: 'Information systems', rh: 'HR and general services', administration: 'Administration and litigation' },
  },
  gouvernance: {
    seo: 'Governance', description: 'General meeting, board of directors, specialised committees and executive management of AVENI-RE.', titre: 'Governance', intro: 'Three bodies and two specialised committees, for separate roles and transparent oversight.', statuts: 'Request the statutes',
    organes: [['General meeting', 'The sovereign body, it exercises the powers reserved to it by the statutes.'], ['Board of directors', 'It sets and oversees the strategy, with members appointed against criteria.'], ['Executive management', 'It runs the company and carries out the board’s decisions.']],
    conseil: 'The board of directors', conseilTexte: 'Chaired by Seybatou Aw, it relies on two committees.', comites: { audit: 'Audit and risk management', strategie: 'Strategy, remuneration and appointments' }, president: 'Chair', membre: 'Member',
  },
  fondateur: {
    seo: 'A word from the founder', description: 'The vision of Seybatou Aw, founder of AVENI-RE and chairman of its board.', titre: 'A word from the founder', intro: 'Seybatou Aw founded the company and chairs its board of directors.',
    citation: '“Africa has the human resources, the vision and the know-how”', legende: 'Seybatou Aw, founder (translated from French)', suite: 'See the governance',
    idees: [['A technical ambition', 'Offering robust solutions suited to African markets, with trust and rigour as the method.'], ['Looking ahead', 'Risks are becoming more complex and more connected. The company has chosen to invest in skills and technology.'], ['Lasting', 'There were obstacles along the way. The teams, partners and investors made it possible to overcome them.']],
  },

  finances: {
    seo: 'Financial information', description: '2025 key figures, Bloomfield rating, shareholders, audited financial statements and ESG report of AVENI-RE.', titre: 'Financial information', intro: '20.7 billion CFA francs of written premiums in 2025, and a net profit of 2.5 billion, up 58%.', voir: 'See the documents',
    compare: '2025 compared with 2024', comptes: { primes: 'Gross written premiums', capitaux: 'Shareholders’ equity', net: 'Net profit' }, unite: 'million CFA francs',
    bilan: 'At the end of 2024, the latest published balance sheet stood at {bilan} million CFA francs, with an operating profit of {exploitation} million.',
    primes: '2025 premiums by line', primesTexte: 'Source: 2026 brochure. Rounded shares.', parts: { biens: 'Property damage', techniques: 'Engineering', vie: 'Life', auto: 'Motor', rc: 'Liability', transport: 'Marine and cargo', caution: 'Credit and bonds' },
    ratios: 'Technical ratios', ratiosTexte: 'In %. The lower the combined ratio, the more profitable the business.', ratio: { sinistres: 'Loss ratio', frais: 'Expense ratio', combine: 'Net combined ratio' },
    notation: 'Bloomfield rating', notationTexte: 'Stable outlook. Latest published rating: November 2025 to October 2026.', long: 'Long term', court: 'Short term',
    actionnariat: 'Shareholders', actionnariatTexte: 'CFA francs 17,549,710,000 of fully paid-up capital. Target: 22 billion by 2029.', capital: { assureurs: 'Insurers', investisseurs: 'Investors', reassureurs: 'Reinsurers', particuliers: 'Individuals' }, anneau: ['17.55', 'bn CFA'],
    documents: 'Financial documents', documentsTexte: 'Read them here or download the PDF.', tous: 'All documents',
  },

  documents: {
    seo: 'Documents to download', description: 'Brochures, Bloomfield rating sheet, 2021 to 2023 financial statements and 2024 ESG report of AVENI-RE, to read online or download as PDFs.', titre: 'Documents', intro: 'Brochures, rating, accounts and CSR report, to read here or download.',
    genres: { presentation: 'Company', notation: 'Rating', rse: 'CSR', comptes: 'Accounts' }, langues: { fr: 'in French', en: 'in English' }, page: 'page', pages: 'pages', mo: 'MB', ko: 'KB',
    lire: 'Read', telecharger: 'Download', telechargerPdf: 'Download the PDF', pleinEcran: 'Open full screen', tous: 'All documents', autres: 'Other documents', suffixe: 'A document published by AVENI-RE, reinsurer in Abidjan, to read online or download as a PDF.',
    demande: ['Statutes and governance charters', 'These documents are sent on request.', 'Make a request'],
    absent: 'This document is not available at the moment', absentTexte: 'Ask our team for it and they will email it to you.', demander: 'Request the document',
    liste: { 'depliant-fr': ['Company brochure, French', '2026 edition, in French'], 'depliant-en': ['Company brochure', '2026 edition, in English'], notation: ['Bloomfield rating sheet', 'Valid from November 2025 to October 2026'], 'rapport-esg-2024': ['2024 ESG report', 'Environment, social and governance'], 'etats-financiers-2023': ['2023 financial statements', 'Annual accounts and auditor’s certificate'], 'etats-financiers-2022': ['2022 financial statements', 'Annual accounts and auditor’s certificate'], 'etats-financiers-2021': ['2021 financial statements', 'Annual accounts and auditor’s certificate'] },
  },

  engagements: {
    seo: 'CSR policy and commitments', description: 'Environment, social and governance: AVENI-RE’s CSR commitments, with their figures and deadlines.', titre: 'CSR policy', intro: 'Environment, social and governance: commitments tracked with figures and deadlines.', rapport: 'Read the 2024 ESG report',
    environnement: 'Environment', social: 'Social', ethique: 'Governance and ethics',
    planteurs: ['500,000', 'Smallholder farmers to protect', 'A programme under study against climate risk.'], portefeuille: ['30%', 'Of the portfolio under ESG criteria', 'The target for 2027.'], empreinte: ['A measured footprint', 'First carbon audit in 2024. Solar power, a renewed vehicle fleet and less business travel.'],
    femmes: ['30%', 'Women in the workforce', 'Target: 50% by 2028.'], formations: ['28', 'Training sessions held in 2024', ''], ecole: ['A renovated school in Cocody', 'The K. Oestrem state primary school, restored with the BJKD Foundation.', 'Read the article'],
    actions: [['Health', 'Donations to the Bingerville orphanage and to Deido hospital in Douala.'], ['Education', 'Classrooms fitted out in Apangakro and at Walaldé secondary school.'], ['Living environment', 'Waste collection in Grand-Bassam and support for building a mosque in Dakar.']],
    conduite: ['100%', 'Have adopted the code of conduct', 'All employees.'], corruption: ['95%', 'Trained in anti-corruption', ''], risques: ['A dedicated risk manager', 'Climate and social risks are part of the own risk and solvency assessment (ORSA).', 'See the governance'],
  },

  actualites: { seo: 'News', description: 'Appointments, seminars, awards and social action: news from AVENI-RE.', titre: 'News', intro: 'Company life, seminars and commitments.', videos: 'On video', toutes: 'All news', ensuite: 'Read next', source: 'Source', titres: ['Interview with the chairman: vision, career and ambitions (in French)', 'Reinsurance close to you (in French)', 'Les Icônes du Bac 2026 (in French)', 'Fire seminar, first week (in French)', 'Fire seminar, day 1 (in French)'] },

  drones: {
    seo: 'Insuring a drone in Africa', description: 'Risks, cover, underwriting and regulation: what to know about insuring a drone in Africa.', titre: 'Can a drone be insured?', intro: 'Yes. We help African insurers create products suited to local uses.', parler: 'Discuss a product', questions: 'Your questions', questionsTexte: 'Site surveillance, mapping, delivery: as drones multiply, policies follow.',
    faq: [
      ['Why are drones multiplying in Africa?', 'They monitor mining and farming sites, map areas that are hard to reach, deliver medicines and support civil protection, at an affordable cost.'],
      ['What are the main risks?', 'Damage to third parties, loss or destruction of the aircraft, theft, loss of control and non-compliant use, for example in restricted airspace.'],
      ['What cover can be offered?', 'Third-party liability, hull cover for the drone and cargo, with extensions by use: agriculture, construction, media, security.'],
      ['Who can take out a policy?', 'Any lawful operator: company, NGO, mining operator, farm, delivery firm or audiovisual provider. The insurer may ask for the pilot’s licence, the aircraft’s registration and the flight programme.'],
      ['Where does regulation stand in Africa?', 'Most countries are building their framework: registration, flight limits, permits. Rules vary, and cover is only valid if the operator complies.'],
      ['What is AVENI-RE’s role in this market?', 'Technical expertise to design the products, reinsurance capacity for local insurers and support on the regulatory side.'],
      ['How do you help insurers?', 'Product design, drafting of technical clauses, sharing of underwriting practice and training of technical teams.'],
    ],
  },

  contact: {
    seo: 'Submit a risk and contact', description: 'Submit a facultative or treaty risk, request a survey or training, reach the offices in Abidjan, Dakar, Douala and Tunis.', titre: 'Let’s talk about your risk', intro: 'The relevant team will reply by email.',
    direct: 'Reach us directly', interlocuteurs: 'Your contacts', domaines: { francophone: 'French-speaking markets', anglophone: 'English-speaking markets', vie: 'Life and bonds' }, bureaux: 'Our offices', itineraire: 'Directions',
    roles: { siege: 'Head office', regional: 'Regional office', representation: 'Representative office' },
  },

  pied: { appel: 'A risk to place?', appelTexte: 'Tell us the line, the country and the sums insured.', metier: 'Business', compagnie: 'Company', suivre: 'Follow', gouvernance: 'Governance', fondateur: 'Founder’s word', mentions: 'Legal notice and personal data', maquette: 'Mock-up by onix.dev', societe: 'Public limited company, RCCM CI-ABJ-2004-B-6513' },

  api: {
    vite: 'That is a lot of questions in a short time. Try again in ten minutes.', incompris: 'I did not understand this message.', bonjour: 'Hello! Ask me about our capacity, offices, training or accounts.', inconnu: 'I do not have that information. Our team can help on {tel} or at {email}.',
    demandes: 'Too many requests in a short time. Try again in ten minutes.', illisible: 'The request could not be read.', verifiez: 'Check the name, company, email, country and message.', nonConfigure: 'Sending is not set up on this site yet. Nothing was sent.', echec: 'Sending failed. Try again or call us.', envoye: 'We will get back to you by email.',
    idees: ['What is your fire capacity?', 'How do I place a facultative risk?', 'Where are your offices?', 'What is your rating?', 'Do you offer training?'],
  },
};
