/**
 * ============================================================================
 * CONFIGURATION CENTRALE DU CABINET — Dr Sanae Melaim
 * Toutes les informations sont issues de la carte de visite officielle.
 * Modifiez simplement les champs ci-dessous si un numéro ou horaire évolue.
 * ============================================================================
 */
window.CLINIC_CONFIG = {
  practiceShortName: "Dr Sanae Melaim",
  doctorName: "Dr Sanae Melaim",
  /* Numéro fixe – Urgences (carte de visite) */
  phoneDisplay: "05 35 65 65 65",
  phoneHref: "tel:+212535656565",
  /* Numéro fixe du cabinet principal (Makatib Manarat Fès) — À RENSEIGNER.
     Laissé vide : le bouton « Fixe Cabinet » du pied de page est masqué.
     Format : cabinetFixeDisplay: "05 35 xx xx xx", cabinetFixeHref: "tel:+212535xxxxxx" */
  cabinetFixeDisplay: "",
  cabinetFixeHref: "",
  /* Numéro personnel / GSM du médecin — À RENSEIGNER.
     Laissé vide : le bouton « GSM » du pied de page est masqué.
     Format : phonePersoDisplay: "06 xx xx xx xx", phonePersoHref: "tel:+2126xxxxxxxx" */
  phonePersoDisplay: "",
  phonePersoHref: "",
  /* WhatsApp confirmé : 06 55 37 71 26 */
  whatsappNumber: "212655377126",
  whatsappDisplay: "06 55 37 71 26",
  instagramUrl: "https://www.instagram.com/sanae.melaim?bqrl=MzU0eWZmOXo4N2xl",
  instagramHandle: "@sanae.melaim",
  email: "contact@dr-sanae-melaim.ma",
  addressLine1: "Bureau 2, 1er étage, Makatib Manarat Fès",
  addressLine2: "Avenue Lalla Aïcha, Ville Nouvelle, Fès",
  mapsUrl: "https://www.openstreetmap.org/?mlat=34.0406&mlon=-5.0142#map=16/34.0406/-5.0142",
  googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Makatib+Manarat+Fes+Avenue+Lalla+Aicha+Ville+Nouvelle+Fes",
  /* Lien direct d'avis Google Business — remplace googleMapsUrl dès que la fiche Google est active */
  googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Makatib+Manarat+Fes+Avenue+Lalla+Aicha+Ville+Nouvelle+Fes",
  mapEmbedSrc: "https://www.openstreetmap.org/export/embed.html?bbox=-5.0220%2C34.0355%2C-5.0065%2C34.0455&layer=mapnik&marker=34.0406%2C-5.0142",
  emergencySamu: "141",
  emergencyAmbulance: "15",
  maternityEmergencyDisplay: "05 35 65 65 65",
  maternityEmergencyHref: "tel:+212535656565",
  /* Galerie photos réelles du cabinet (6 espaces uniques) */
  gallery: [
    {
      src: "assets/images/cabinet-accueil.jpg",
      position: "57% center",
      captionFr: "Accueil & Réception — Cabinet Dr Sanae Melaim",
      captionEn: "Reception & Welcome — Dr Sanae Melaim Practice",
      captionAr: "الاستقبال — عيادة الدكتورة سناء ملايم"
    },
    {
      src: "assets/images/cabinet-bureau.jpg",
      position: "50% center",
      captionFr: "Bureau de Consultation — Makatib Manarat Fès",
      captionEn: "Consultation Office — Makatib Manarat Fès",
      captionAr: "مكتب الاستشارة الطبية — مكاتب منارة فاس"
    },
    {
      src: "assets/images/cabinet-maternite.jpg",
      position: "74% center",
      captionFr: "Espace Maternité & Salon d'Accueil",
      captionEn: "Maternity Lounge & Reception Space",
      captionAr: "فضاء الأمومة وصالون الاستقبال"
    },
    {
      src: "assets/images/cabinet-echographie.jpg",
      position: "68% center",
      captionFr: "Salle d'Échographie Obstétricale & Gynécologique",
      captionEn: "Obstetric & Gynecological Ultrasound Suite",
      captionAr: "قاعة الفحص بالصدى للمرأة والجنين"
    },
    {
      src: "assets/images/cabinet-examen.jpg",
      position: "48% center",
      captionFr: "Salle d'Examen Gynécologique & Colposcopie",
      captionEn: "Gynecological Examination & Colposcopy Suite",
      captionAr: "قاعة الفحص النسائي والتنظير المهبلي"
    },
    {
      src: "assets/images/salle-attente.jpg",
      position: "46% center",
      captionFr: "Salle d'Attente — Ville Nouvelle, Fès",
      captionEn: "Waiting Lounge — Ville Nouvelle, Fès",
      captionAr: "قاعة الانتظار — المدينة الجديدة، فاس"
    }
  ]
};

/**
 * ============================================================================
 * CONTENU MULTILINGUE : FRANÇAIS (fr), ENGLISH (en), العربية (ar)
 * ============================================================================
 */
window.I18N = {
  fr: {
    dir: "ltr",
    langLabel: "Français",
    metaTitle: "Dr Sanae Melaim — Gynécologue Obstétricienne · Ville Nouvelle, Fès",
    metaDesc: "Cabinet du Dr Sanae Melaim, Gynécologue Obstétricienne à Fès (Makatib Manarat Fès, Avenue Lalla Aïcha, Ville Nouvelle). Échographie, Infertilité & AMP (Paris Cité) et Colposcopie.",

    topBar: {
      hours: "Lun – Ven : 9h00 – 18h00 · Sam : 9h00 – 13h00 · Ville Nouvelle, Fès",
      urgencyLink: "Urgences obstétricales"
    },

    nav: {
      brandName: "Dr Sanae Melaim",
      brandSub: "Gynécologue Obstétricienne · Fès",
      logoSub: "GYNÉCOLOGIE - OBSTÉTRIQUE",
      home: "Accueil",
      practice: "La Gynécologue",
      specialties: "Nos Actes",
      articles: "Conseils & FAQ",
      practical: "Accès & Urgences",
      contact: "Contact",
      bookCta: "Consultation sur RDV",
      menuOpen: "Ouvrir le menu",
      menuClose: "Fermer le menu"
    },

    homeSections: {
      cvEyebrow: "Qui est Dr Sanae Melaim ?",
      cvName: "Dr Sanae Melaim",
      cvRole: "Gynécologue Obstétricienne",
      cvExpTitle: "Formation & Expérience",
      cvExpItems: [
        "Lauréate de la Faculté de Médecine et de Pharmacie de Fès",
        "Ancien médecin au CHU Hassan II – Fès"
      ],
      cvDipTitle: "Diplômes Spécialisés",
      cvDipItems: [
        "Échographie Gynécologique et Obstétricale (Université Paris Cité – France)",
        "Infertilité et Aide Médicale à la Procréation (Université Paris Cité – France)",
        "Colposcopie (Fès)"
      ],
      cvMoreCta: "Voir le parcours complet",
      aboutTitle: "LE CABINET DR SANAE MELAIM",
      aboutText: "Lauréate de la Faculté de Médecine et de Pharmacie de Fès et ancien médecin au CHU Hassan II – Fès, le Dr Sanae Melaim place l'écoute, le respect et la précision diagnostique au cœur de chaque consultation. Diplômée de l'Université Paris Cité en échographie et en infertilité (AMP) ainsi qu'en colposcopie à Fès, elle vous accompagne sereinement à chaque étape de votre santé.",
      aboutSignature: "Dr Sanae Melaim",
      aboutCta: "En Savoir Plus",
      galleryEyebrow: "Le Cabinet en Images",
      galleryTitle: "Un cadre moderne, calme et confidentiel à Fès",
      actsEyebrow: "Nos Spécialités",
      actsTitle: "Expertises et actes",
      actsSubtitle: "Une prise en charge complète et bienveillante, soutenue par des diplômes universitaires spécialisés.",
      bookingSplitTitle: "Réservez votre consultation en toute simplicité et bénéficiez d'un accompagnement personnalisé",
      emergencyLead: "En cas d'urgence",
      emergencyNote: "En dehors des horaires d'ouverture ou en cas d'urgence obstétricale, contactez le cabinet ou présentez-vous aux urgences :",
      emergencyGuideLink: "Voir les signes d'alerte & conduite à tenir",
      faqEyebrow: "FAQ",
      faqTitle: "Questions Fréquentes",
      overviewEyebrow: "Domaines d'expertise",
      overviewTitle: "Trois pôles spécialisés pour vous accompagner sereinement.",
      overviewSubtitle: "Des examens de haute précision soutenus par des diplômes universitaires de Paris Cité et de Fès.",
      allSpecialtiesCta: "Voir toutes nos spécialités",
      bannerEyebrow: "Ville Nouvelle – Fès",
      infoCabinetLabel: "Le Cabinet",
      infoClinicLabel: "Horaires",
      infoClinicValue: "Lun – Ven : 9h – 18h",
      infoClinicSub: "Sam : 9h – 13h",
      infoLangLabel: "Consultations",
      bannerTitle: "Un suivi attentif, de la première consultation jusqu'à la maternité.",
      bannerText: "Ancien médecin au CHU Hassan II – Fès, le Dr Sanae Melaim vous reçoit sur rendez-vous à Makatib Manarat Fès, Avenue Lalla Aïcha, Ville Nouvelle, Fès.",
      bannerProfileCta: "Découvrir le parcours",
      bannerBookCta: "Prendre rendez-vous",
      guidesTeaserTitle: "Une question avant votre visite ?",
      guidesTeaserText: "Consultez nos fiches conseils (préparation échographie, suivi de grossesse) et les réponses aux questions fréquentes.",
      guidesTeaserCta: "Consulter les conseils & FAQ"
    },

    pages: {
      cabinetTitle: "Dr Sanae Melaim — La Gynécologue & Parcours · Ville Nouvelle, Fès",
      specialtiesTitle: "Nos Actes & Spécialités — Dr Sanae Melaim · Gynécologie & Obstétrique Fès",
      acteTitle: "{act} — Dr Sanae Melaim · Fès",
      conseilsTitle: "Conseils & FAQ Patientes — Dr Sanae Melaim · Fès",
      rdvTitle: "Contact & Rendez-vous — Dr Sanae Melaim · Fès"
    },

    hero: {
      eyebrow: "Ville Nouvelle, Fès · Échographie · Infertilité & AMP · Colposcopie",
      titleStart: "Dr Sanae Melaim",
      titleAccent: "Gynécologue Obstétricienne",
      roleUpper: "GYNÉCOLOGUE OBSTÉTRICIENNE — VILLE NOUVELLE, FÈS",
      titleEnd: "",
      actsSummary: "Échographie Gynécologique et Obstétricale — Infertilité & Aide Médicale à la Procréation — Colposcopie & Pathologies du Col — Suivi de Grossesse & Accouchement — Suivi Gynécologique & Prévention — Contraception & Planification Familiale — Endométriose, Fibromes & Douleurs Pelviennes — Périménopause & Ménopause",
      subtitle: "Ancien médecin au CHU Hassan II – Fès, le Dr Sanae Melaim vous accueille dans son cabinet à Makatib Manarat Fès (Avenue Lalla Aïcha, Ville Nouvelle) pour votre suivi gynécologique, obstétrical et échographique.",
      ctaPrimary: "Consultation sur RDV",
      ctaSecondary: "Découvrir nos spécialités",
      trust1Title: "Écoute & Bienveillance",
      trust1Text: "Consultations sereines, respect total de votre intimité et de votre rythme.",
      trust2Title: "Diplômes Paris Cité & Fès",
      trust2Text: "Échographie gynécologique & obstétricale, Infertilité & AMP, Colposcopie.",
      trust3Title: "Suivi Grossesse & Maternité",
      trust3Text: "Suivi complet de grossesse, accouchement et accompagnement post-natal.",
      floatingBadgeLabel: "Ville Nouvelle – Fès",
      floatingBadgeValue: "Dr Sanae Melaim",
      floatingBadgeSub: "Tél. 05 35 65 65 65 · Consultations & Échographies",
      heroImgAlt: "Bureau de consultation du Dr Sanae Melaim à Makatib Manarat Fès, Ville Nouvelle"
    },

    practice: {
      eyebrow: "Le Médecin & Le Cabinet",
      heroGreeting: "Je suis Dr Sanae Melaim",
      scrollCta: "Mon Parcours",
      diplomasTitle: "Parcours & Diplômes Inter-Universitaires",
      experienceTitle: "Expérience & Le Cabinet",
      title: "Une expertise universitaire au service de la santé des femmes à Fès.",
      lead: "Lauréate de la Faculté de Médecine et de Pharmacie de Fès et ancien médecin au CHU Hassan II – Fès, le Dr Sanae Melaim associe rigueur scientifique internationale et écoute humaine à chaque consultation.",
      philosophyQuote: "« Accompagner chaque femme avec douceur, précision diagnostique et confiance, de la prévention à la maternité. »",
      languagesLabel: "Langues de consultation :",
      languagesList: "العربية · Français · English",
      doctorImgAlt: "Illustration éditoriale du cabinet du Dr Sanae Melaim, Gynécologue Obstétricienne",
      suiteImgAlt: "Espace moderne d'échographie gynécologique et obstétricale à Fès",
      team: [
        {
          role: "Gynécologue Obstétricienne · Ville Nouvelle, Fès",
          name: "Dr Sanae Melaim",
          bio: "Lauréate de la Faculté de Médecine et de Pharmacie de Fès et ancien médecin au CHU Hassan II – Fès, le Dr Sanae Melaim vous reçoit à son cabinet (Makatib Manarat Fès, Avenue Lalla Aïcha) pour la gynécologie, l'obstétrique, l'échographie, l'infertilité (AMP) et la colposcopie.",
          credentials: [
            "Lauréate de la Faculté de Médecine et de Pharmacie de Fès",
            "Ancien médecin au CHU Hassan II – Fès",
            "Diplômée en Échographie Gynécologique et Obstétricale (Université Paris Cité – France)",
            "Diplômée en Infertilité et Aide Médicale à la Procréation (Université Paris Cité – France)",
            "Diplômée en Colposcopie (Fès)"
          ]
        },
        {
          role: "Le Cabinet · Ville Nouvelle, Fès",
          name: "Cabinet du Dr Sanae Melaim — Fès",
          bio: "Les consultations programmées, échographies gynécologiques et obstétricales, bilans d'infertilité et examens de colposcopie ont lieu au cabinet en Ville Nouvelle, dans un cadre calme, moderne et confidentiel.",
          credentials: [
            "Adresse : Bureau 2, 1er étage, Makatib Manarat Fès, Avenue Lalla Aïcha, Ville Nouvelle, Fès",
            "Échographie gynécologique & obstétricale et colposcopie sur place",
            "Suivi complet de grossesse, accouchements et prise en charge chirurgicale",
            "Secrétariat & renseignements : 05 35 65 65 65"
          ]
        }
      ],
      highlights: [
        {
          image: "assets/images/logo-chu-hassan-ii.png",
          mediaMode: "logo",
          number: "CHU Hassan II",
          label: "Ancien médecin au CHU Hassan II – Fès"
        },
        {
          image: "assets/images/logo-universite-paris-cite.png",
          mediaMode: "logo",
          number: "Diplômes Inter-Universitaires",
          label: "Université Paris Cité (France) & Fès"
        },
        {
          image: "assets/images/makatib-manarat-fes.jpg",
          mediaMode: "photo",
          position: "center 20%",
          number: "Makatib Manarat Fès",
          label: "Avenue Lalla Aïcha · Ville Nouvelle, Fès"
        }
      ]
    },

    specialties: {
      eyebrow: "Soins & Spécialités",
      title: "Une prise en charge complète, soutenue par des diplômes spécialisés.",
      subtitle: "Explorez nos pôles d'expertise. Chaque consultation et chaque examen sont expliqués avec clarté et bienveillance.",
      filters: [
        { id: "all", label: "Toutes les spécialités" },
        { id: "echo", label: "Échographie" },
        { id: "fertilite", label: "Infertilité & AMP" },
        { id: "gyneco", label: "Gynécologie & Colposcopie" },
        { id: "obstetrique", label: "Grossesse & Obstétrique" }
      ],
      durationLabel: "Pôle d'expertise",
      bookThisCta: "Prendre RDV pour ce motif",
      items: [
        {
          id: "echographie-obs",
          category: "echo",
          categoryLabel: "Échographie",
          title: "Échographie Gynécologique et Obstétricale",
          duration: "Diplôme Paris Cité",
          desc: "Échographies de datation, morphologique, de croissance fœtale et Doppler, ainsi que l'échographie pelvienne haute précision de l'utérus et des ovaires.",
          points: [
            "Échographies des 1er, 2e et 3e trimestres de grossesse",
            "Exploration pelvienne : fibromes, kystes, endométriose",
            "Compte-rendu détaillé et explications claires sur place"
          ]
        },
        {
          id: "fertilite-amp",
          category: "fertilite",
          categoryLabel: "Infertilité & AMP",
          title: "Infertilité & Aide Médicale à la Procréation",
          duration: "Diplôme Paris Cité",
          desc: "Bilan complet du couple, exploration de la réserve ovarienne, stimulation et monitorage de l'ovulation, et accompagnement personnalisé en parcours d'AMP / PMA.",
          points: [
            "Bilan hormonal, comptage folliculaire et bilan de fertilité",
            "Monitorage échographique de l'ovulation",
            "Orientation et suivi coordonné en Aide Médicale à la Procréation"
          ]
        },
        {
          id: "colposcopie",
          category: "gyneco",
          categoryLabel: "Gynécologie & Colposcopie",
          title: "Colposcopie & Pathologies du Col et du Vagin",
          duration: "Diplôme Fès",
          desc: "Examen spécialisé du col de l'utérus et du vagin après un frottis anormal ou un test HPV positif, dépistage précoce et suivi des lésions cervicales.",
          points: [
            "Frottis cervico-utérin et dépistage HPV",
            "Colposcopie diagnostique douce et expliquée",
            "Prise en charge et surveillance des pathologies du col et du vagin"
          ]
        },
        {
          id: "grossesse",
          category: "obstetrique",
          categoryLabel: "Grossesse & Obstétrique",
          title: "Suivi de Grossesse & Accouchement",
          duration: "Suivi & Maternité",
          desc: "Accompagnement mensuel des grossesses physiologiques et à risque (diabète gestationnel, hypertension, grossesses multiples) jusqu'à la naissance et au post-partum.",
          points: [
            "Suivi mensuel complet et bilans prénataux",
            "Prise en charge des grossesses à risque",
            "Préparation à l'accouchement et suivi post-natal"
          ]
        },
        {
          id: "suivi-gyneco",
          category: "gyneco",
          categoryLabel: "Gynécologie & Colposcopie",
          title: "Suivi Gynécologique & Prévention",
          duration: "Consultation",
          desc: "Consultation annuelle de prévention, examen mammaire, troubles du cycle menstruel, syndrome des ovaires polykystiques (SOPK), douleurs pelviennes et infections.",
          points: [
            "Première consultation douce pour jeunes filles",
            "Dépistage des pathologies mammaires et pelviennes",
            "Prise en charge des troubles hormonaux et du cycle"
          ]
        },
        {
          id: "contraception",
          category: "gyneco",
          categoryLabel: "Gynécologie & Colposcopie",
          title: "Contraception & Planification Familiale",
          duration: "Consultation",
          desc: "Conseil personnalisé sur l'ensemble des méthodes contraceptives, pose et retrait de dispositif intra-utérin (stérilet) et suivi de tolérance.",
          points: [
            "Choix adapté à vos antécédents et votre mode de vie",
            "Pose et retrait de stérilet en douceur",
            "Suivi post-partum et espacement des naissances"
          ]
        },
        {
          id: "endometriose",
          category: "echo",
          categoryLabel: "Échographie",
          title: "Endométriose, Fibromes & Douleurs Pelviennes",
          duration: "Bilan spécialisé",
          desc: "Diagnostic échographique ciblé et stratégie thérapeutique personnalisée pour soulager les règles douloureuses, l'endométriose, l'adénomyose et les fibromes utérins.",
          points: [
            "Écoute attentive de la douleur pelvienne chronique",
            "Échographie pelvienne spécialisée",
            "Suivi médical ou chirurgical adapté à votre projet de grossesse"
          ]
        },
        {
          id: "menopause",
          category: "fertilite",
          categoryLabel: "Infertilité & AMP",
          title: "Périménopause & Ménopause",
          duration: "Suivi global",
          desc: "Accompagnement bienveillant des transitions hormonales : bouffées de chaleur, troubles du sommeil, prévention osseuse et confort intime durable.",
          points: [
            "Bilan hormonal et dépistage préventif",
            "Traitements personnalisés adaptés à chaque patiente",
            "Qualité de vie, santé osseuse et cardiovasculaire"
          ]
        }
      ]
    },

    booking: {
      eyebrow: "Prise de Rendez-vous",
      title: "Contactez le cabinet du Dr Sanae Melaim.",
      subtitle: "Pour fixer votre consultation au cabinet (Makatib Manarat Fès, Avenue Lalla Aïcha, Ville Nouvelle), envoyez votre demande en ligne ci-dessous, appelez le 05 35 65 65 65 ou écrivez via WhatsApp.",
      channelsTitle: "Accès rapides",
      phoneTitle: "Téléphone du cabinet",
      phoneSub: "05 35 65 65 65 · Prise de rendez-vous",
      whatsappTitle: "Envoyer un message WhatsApp",
      whatsappSub: "Pré-remplissez votre demande en un clic",
      locationTitle: "Makatib Manarat Fès — Ville Nouvelle",
      locationSub: "Bureau 2, 1er étage, Avenue Lalla Aïcha · Voir l'itinéraire",
      instagramTitle: "Suivre sur Instagram",
      instagramSub: "@sanae.melaim · Conseils & actualités du cabinet",
      noteFirstVisit: "Le cabinet accueille les nouvelles patientes pour le suivi gynécologique, les grossesses, les échographies, la colposcopie et les bilans de fertilité.",
      formTitle: "Demande de rendez-vous en ligne",
      formSubtitle: "Complétez ces quelques informations : le secrétariat vous recontacte rapidement pour confirmer votre créneau.",
      fieldPatientType: "Vous êtes :",
      patientNew: "Nouvelle patiente",
      patientExisting: "Patiente déjà suivie",
      fieldName: "Nom et prénom *",
      placeholderName: "Ex. Salma Benali",
      fieldPhone: "Téléphone mobile *",
      placeholderPhone: "Ex. 06 12 34 56 78",
      fieldEmail: "Adresse e-mail",
      placeholderEmail: "Ex. salma.benali@email.com",
      fieldMotif: "Motif de consultation *",
      fieldMotifOptional: "Motif de consultation (facultatif)",
      defaultExistingMotif: "Consultation de suivi",
      motifPlaceholder: "Sélectionnez un motif...",
      motifs: [
        "Consultation de suivi gynécologique",
        "Suivi de grossesse",
        "Échographie gynécologique ou obstétricale",
        "Infertilité & Aide Médicale à la Procréation (AMP)",
        "Colposcopie / Pathologie du col",
        "Contraception / Pose ou retrait de stérilet",
        "Endométriose / Douleurs pelviennes",
        "Périménopause / Ménopause",
        "Consultation gynécologique rapide"
      ],
      fieldDate: "Date souhaitée (approximative)",
      fieldSlot: "Préférence horaire",
      slots: [
        { id: "matin", label: "Matin (9h00 – 12h30)" },
        { id: "apresmidi", label: "Après-midi (14h30 – 18h00)" },
        { id: "samedi", label: "Samedi matin (9h00 – 13h00)" },
        { id: "urgent", label: "Au plus tôt" }
      ],
      fieldNotes: "Précisions utiles (facultatif)",
      placeholderNotes: "Ex. Mois de grossesse estimé, premier bilan de fertilité... Merci de ne pas transmettre de dossier médical confidentiel ici.",
      consentLabel: "J'accepte que mes coordonnées soient utilisées uniquement par le secrétariat du Dr Sanae Melaim pour organiser mon rendez-vous (strictement confidentiel).",
      submitBtn: "Valider ma demande de rendez-vous",
      submitWhatsappBtn: "Envoyer via WhatsApp",
      errRequired: "Veuillez remplir tous les champs obligatoires et cocher la case de confidentialité.",
      errPhone: "Veuillez saisir un numéro de téléphone valide.",
      successTitle: "Demande prête à être confirmée",
      successBody: "Merci {name}. Votre demande pour « {motif} » ({slot}) a bien été préparée. Pour une confirmation immédiate, vous pouvez appeler le 05 35 65 65 65 ou l'envoyer directement sur WhatsApp.",
      successDemoBadge: "Confirmation rapide par téléphone (05 35 65 65 65) ou WhatsApp",
      successNewBtn: "Nouvelle demande",
      successWhatsappCta: "Envoyer sur WhatsApp"
    },

    articles: {
      eyebrow: "Guides & Conseils Patientes",
      title: "Des repères clairs pour préparer votre visite.",
      subtitle: "Des informations pratiques et rassurantes pour aborder sereinement votre consultation gynécologique, votre échographie ou votre suivi de grossesse.",
      readMore: "Lire le guide",
      closeModal: "Fermer",
      readingTime: "min de lecture",
      items: [
        {
          id: "premiere-consultation",
          tag: "Gynécologie",
          readTime: "3",
          title: "Préparer sa consultation gynécologique en toute sérénité",
          excerpt: "Documents utiles, déroulé de la visite et consentement : tout savoir pour venir détendue et bien informée.",
          content: [
            {
              heading: "Une consultation basée sur l'écoute",
              text: "Chaque visite débute par un échange calme autour de votre santé générale, de votre cycle et de vos éventuels symptômes. Un examen clinique n'est proposé que s'il est médicalement utile et toujours avec votre accord."
            },
            {
              heading: "Ce que vous pouvez apporter",
              bullets: [
                "La date approximative de vos dernières règles.",
                "Vos anciens résultats d'analyses biologiques, frottis, échographies ou mammographies.",
                "La liste de vos traitements en cours et vos antécédents médicaux ou chirurgicaux.",
                "Votre carte d'assurance maladie / mutuelle (AMO, CNSS, CNOPS ou assurance privée)."
              ]
            },
            {
              heading: "N'hésitez pas à noter vos questions",
              text: "Notez vos interrogations à l'avance sur votre téléphone : douleurs, cycle, contraception, projet de grossesse… chaque question mérite une réponse claire."
            }
          ]
        },
        {
          id: "calendrier-grossesse",
          tag: "Grossesse",
          readTime: "4",
          title: "Suivi de grossesse mois par mois : examens clés et échographies",
          excerpt: "De la première échographie de datation jusqu'à l'accouchement, retrouvez les grandes étapes de votre suivi.",
          content: [
            {
              heading: "1er Trimestre (Semaines 1 à 14 d'aménorrhée)",
              bullets: [
                "Première consultation et bilan sanguin initial (groupe sanguin, sérologies, glycémie, NFS).",
                "Échographie de datation pour confirmer la vitalité et le terme exact de la grossesse.",
                "Échographie du 1er trimestre (entre 11 et 13 SA + 6 jours) avec mesure de la clarté nucale."
              ]
            },
            {
              heading: "2e Trimestre (Mois 4 à 6)",
              bullets: [
                "Consultations mensuelles : surveillance de la tension artérielle, du poids et des analyses urinaires.",
                "Échographie morphologique détaillée (entre 21 et 24 SA) pour examiner le développement complet de bébé.",
                "Dépistage du diabète gestationnel selon les recommandations médicales."
              ]
            },
            {
              heading: "3e Trimestre & Accouchement",
              bullets: [
                "Échographie du 3e trimestre (entre 31 et 34 SA) : évaluation de la croissance fœtale, du placenta et de la présentation.",
                "Bilan pré-anesthésique et préparation de votre dossier d'accouchement.",
                "Visite post-natale après la naissance pour votre rétablissement et le choix d'une contraception adaptée."
              ]
            }
          ]
        },
        {
          id: "preparer-echographie",
          tag: "Échographie & AMP",
          readTime: "3",
          title: "Bien préparer votre échographie ou votre bilan de fertilité",
          excerpt: "Crèmes hydratantes, confort de l'examen, documents du couple : nos conseils simples pour une séance optimale.",
          content: [
            {
              heading: "Avant une échographie obstétricale",
              bullets: [
                "Évitez d'appliquer des huiles ou crèmes anti-vergetures sur le ventre dans les 48 heures précédant l'examen afin d'obtenir des images nettes.",
                "Apportez systématiquement votre carnet de suivi et toutes vos échographies antérieures.",
                "Votre conjoint est le bienvenu pour partager ce moment."
              ]
            },
            {
              heading: "Avant une consultation d'infertilité / AMP",
              bullets: [
                "Rassemblez l'ensemble des bilans déjà réalisés par le couple (bilans hormonaux, hystérosalpingographie, échographies, spermogramme).",
                "La présence du couple dès la première consultation est vivement recommandée pour établir un plan clair et rassurant."
              ]
            },
            {
              heading: "Avant une colposcopie",
              text: "Il est préférable de programmer la colposcopie en dehors de la période des règles et d'apporter le résultat de votre dernier frottis ou test HPV."
            }
          ]
        }
      ]
    },

    faq: {
      eyebrow: "Questions Fréquentes",
      title: "Réponses aux questions les plus courantes.",
      subtitle: "Informations pratiques sur les rendez-vous, la couverture médicale et les examens au cabinet.",
      categories: [
        { id: "all", label: "Toutes" },
        { id: "consultation", label: "Consultations" },
        { id: "grossesse", label: "Grossesse & AMP" },
        { id: "pratique", label: "Mutuelles & Accès" }
      ],
      items: [
        {
          cat: "consultation",
          q: "Comment prendre rendez-vous avec le Dr Sanae Melaim ?",
          a: "Vous pouvez appeler directement le secrétariat au 05 35 65 65 65, envoyer une demande via notre page Rendez-vous, ou contacter le cabinet par WhatsApp."
        },
        {
          cat: "consultation",
          q: "Puis-je venir en consultation pendant mes règles ?",
          a: "Oui pour la plupart des motifs (douleurs, contraception, bilan de fertilité, échographie pelvienne en début de cycle). En revanche, le frottis cervico-utérin et la colposcopie sont préférablement programmés en dehors des saignements."
        },
        {
          cat: "consultation",
          q: "Qu'est-ce que la colposcopie et est-ce douloureux ?",
          a: "La colposcopie est un examen précis du col de l'utérus réalisé à l'aide d'une loupe binoculaire éclairée, généralement prescrit après un frottis anormal. Elle est réalisée en consultation au cabinet, dure une dizaine de minutes et est généralement indolore."
        },
        {
          cat: "grossesse",
          q: "À quel moment consulter dès le début d'une grossesse ?",
          a: "Dès que votre test de grossesse est positif, prenez rendez-vous autour de 6 à 8 semaines d'aménorrhée pour l'échographie de datation et le bilan initial (ou plus tôt en cas de douleurs ou saignements)."
        },
        {
          cat: "grossesse",
          q: "Le Dr Sanae Melaim prend-elle en charge les bilans d'infertilité ?",
          a: "Oui. Diplômée en Infertilité et Aide Médicale à la Procréation (Université Paris Cité – France), le Dr Sanae Melaim réalise les bilans d'infertilité du couple, le monitorage de l'ovulation et l'accompagnement spécialisé en AMP."
        },
        {
          cat: "pratique",
          q: "Les feuilles de soins pour mutuelles et AMO (CNSS / CNOPS) sont-elles fournies ?",
          a: "Oui, une feuille de soins dûment remplie et cachetée vous est remise pour vos démarches de remboursement auprès de la CNSS, CNOPS, AMO ou de votre assurance/mutuelle privée."
        },
        {
          cat: "pratique",
          q: "Où se situe exactement le cabinet à Fès ?",
          a: "Le cabinet du Dr Sanae Melaim se situe au Bureau 2, 1er étage, Makatib Manarat Fès, Avenue Lalla Aïcha, Ville Nouvelle, Fès. Tél. : 05 35 65 65 65."
        }
      ]
    },

    practical: {
      eyebrow: "Infos Pratiques & Accès",
      title: "Accès au cabinet (Ville Nouvelle, Fès) & conduite en cas d'urgence.",
      addressTitle: "Adresse du Cabinet",
      accessDetails: [
        "Bureau 2, 1er étage, Immeuble Makatib Manarat Fès — Avenue Lalla Aïcha, Ville Nouvelle, Fès",
        "Accès central en Ville Nouvelle (voiture, petit taxi) · Stationnement à proximité",
        "Suivi de grossesse, échographies, colposcopie et urgences obstétricales"
      ],
      directionsBtn: "Itinéraire Google Maps",
      hoursTitle: "Horaires indicatifs de consultation",
      hours: [
        { day: "Lundi", time: "09h00 – 18h00" },
        { day: "Mardi", time: "09h00 – 18h00" },
        { day: "Mercredi", time: "09h00 – 18h00" },
        { day: "Jeudi", time: "09h00 – 18h00" },
        { day: "Vendredi", time: "09h00 – 18h00" },
        { day: "Samedi", time: "09h00 – 13h00" },
        { day: "Dimanche", time: "Fermé (Urgences 24h/24)" }
      ],
      feesTitle: "Couverture médicale & Remboursement",
      feesText: "Feuilles de soins et dossiers médicaux fournis pour AMO, CNSS, CNOPS, mutuelles et assurances privées. Renseignements tarifaires au 05 35 65 65 65.",
      emergencyBadge: "Conduite à tenir en cas d'urgence",
      emergencyTitle: "Quand consulter aux urgences sans attendre ?",
      emergencyIntro: "En dehors des horaires de consultation ou devant tout signe d'alerte ci-dessous, présentez-vous immédiatement au service d'urgences obstétricales le plus proche.",
      emergencySignsTitle: "Signes devant amener à consulter immédiatement :",
      emergencySigns: [
        "Saignements vaginaux abondants (en cours de grossesse ou hors grossesse)",
        "Douleur pelvienne ou abdominale brutale, intense ou inhabituelle",
        "Pendant la grossesse : perte de liquide (suspicion de rupture de la poche des eaux), contractions régulières avant terme, diminution nette des mouvements du bébé, fièvre > 38°C, maux de tête intenses ou troubles visuels",
        "Malaise, essoufflement brutal ou fièvre élevée après un accouchement ou un acte gynécologique"
      ],
      callSamu: "SAMU Maroc (141)",
      callAmbulance: "Protection Civile (15)",
      callMaternity: "Urgences Maternité"
    },

    footer: {
      addressTitle: "Adresse",
      contactTitle: "Contact & Urgences",
      btnWhatsapp: "WhatsApp",
      btnCabinetFixe: "Fixe Cabinet",
      btnPerso: "GSM",
      btnClinicUrgence: "Urgences",
      btnDirections: "Maps",
      labelWhatsapp: "WhatsApp du cabinet",
      labelCabinetFixe: "Tél. fixe du cabinet",
      labelPerso: "N° personnel (GSM)",
      labelClinicUrgence: "Téléphone – Urgences",
      actionCall: "Appeler",
      actionWhatsapp: "Ouvrir WhatsApp",
      actionCopy: "Copier",
      actionCopied: "Copié ✓",
      qrTitle: "Instagram",
      qrHint: "Scannez pour suivre @sanae.melaim",
      hoursShort: "Lun – Ven : 9h00 – 18h00 · Sam : 9h00 – 13h00",
      linksTitle: "Liens Utiles",
      whatsappTooltip: "Écrire sur WhatsApp",
      rights: "Tous droits réservés."
    },

    actePage: {
      breadcrumbHome: "Accueil",
      breadcrumbActs: "Nos Actes",
      whatHeading: "En quoi consiste cette prise en charge ?",
      pointsHeading: "Examens & soins réalisés au cabinet",
      stepsHeading: "Comment se déroule votre consultation ?",
      steps: [
        {
          title: "1. Accueil & échange confidentiel",
          text: "La consultation débute par une écoute attentive de votre histoire médicale, de vos attentes et de vos questions."
        },
        {
          title: "2. Examen clinique ou échographique ciblé",
          text: "Chaque geste ou examen d'imagerie est réalisé avec douceur et expliqué clairement avant et pendant la séance."
        },
        {
          title: "3. Compte-rendu & stratégie personnalisée",
          text: "Vous repartez avec un diagnostic compréhensible, vos documents médicaux et un plan de traitement ou de suivi adapté."
        },
        {
          title: "4. Accompagnement continu",
          text: "Le secrétariat et le Dr Sanae Melaim restent joignables pour le suivi de vos résultats et l'organisation des prochains rendez-vous."
        }
      ],
      faqHeading: "Vos questions fréquentes",
      otherActsHeading: "Découvrir nos autres actes",
      bookCta: "Prendre rendez-vous"
    },

    reviews: {
      eyebrow: "Avis patientes",
      title: "Ce que disent nos patientes",
      clinicLabel: "Cabinet Dr Sanae Melaim",
      summaryNote: "Retours de nos patientes · Ville Nouvelle, Fès",
      writeCta: "Écrire un avis",
      prevLabel: "Avis précédent",
      nextLabel: "Avis suivant",
      /* Exemples de mise en page à remplacer par les vrais avis Google de vos patientes */
      items: [
        {
          initials: "S.B",
          author: "Salma B.",
          context: "Suivi de grossesse",
          text: "Médecin très à l'écoute, douce et rassurante tout au long de mon suivi de grossesse. Les explications lors de chaque échographie sont claires et le cabinet est apaisant."
        },
        {
          initials: "M.E",
          author: "Meryem E.",
          context: "Échographie & Consultation",
          text: "Accueil chaleureux dès le secrétariat et prise en charge très professionnelle. Le Dr Sanae Melaim prend vraiment le temps de répondre à toutes nos questions."
        },
        {
          initials: "K.A",
          author: "Kenza A.",
          context: "Suivi gynécologique",
          text: "Consultation sereine et ponctuelle à Ville Nouvelle. Hygiène irréprochable, équipement moderne et grande bienveillance à chaque visite."
        },
        {
          initials: "N.H",
          author: "Nadia H.",
          context: "Colposcopie & Prévention",
          text: "J'appréhendais mon examen de colposcopie, mais le Dr Melaim m'a mise en confiance dès la première minute par sa douceur et sa précision."
        }
      ]
    },

    floatingCta: "Prendre RDV"
  },

  /* ========================================================================
   * ENGLISH (en)
   * ======================================================================== */
  en: {
    dir: "ltr",
    langLabel: "English",
    metaTitle: "Dr Sanae Melaim — Gynecologist & Obstetrician · Ville Nouvelle, Fès",
    metaDesc: "Private practice of Dr Sanae Melaim, Gynecologist & Obstetrician in Ville Nouvelle, Fès (Makatib Manarat Fès, Avenue Lalla Aïcha). Ultrasound, Fertility & ART (Université Paris Cité) and Colposcopy.",

    topBar: {
      hours: "Mon – Fri: 9:00 AM – 6:00 PM · Sat: 9:00 AM – 1:00 PM · Ville Nouvelle, Fès",
      urgencyLink: "Obstetric Emergencies"
    },

    nav: {
      brandName: "Dr Sanae Melaim",
      brandSub: "Gynecologist & Obstetrician · Fès",
      logoSub: "GYNECOLOGY - OBSTETRICS",
      home: "Home",
      practice: "The Doctor",
      specialties: "Our Procedures",
      articles: "Guides & FAQ",
      practical: "Access & Urgent Care",
      contact: "Contact",
      bookCta: "Book Consultation",
      menuOpen: "Open menu",
      menuClose: "Close menu"
    },

    homeSections: {
      cvEyebrow: "Who is Dr Sanae Melaim?",
      cvName: "Dr Sanae Melaim",
      cvRole: "Gynecologist & Obstetrician",
      cvExpTitle: "Education & Hospital Background",
      cvExpItems: [
        "Graduate of the Faculty of Medicine and Pharmacy of Fès",
        "Former physician at CHU Hassan II University Hospital – Fès"
      ],
      cvDipTitle: "Specialized University Diplomas",
      cvDipItems: [
        "Gynecological & Obstetric Ultrasound (Université Paris Cité – France)",
        "Infertility & Assisted Reproductive Technology (Université Paris Cité – France)",
        "Colposcopy (Fès)"
      ],
      cvMoreCta: "View full profile",
      aboutTitle: "DR SANAE MELAIM PRACTICE",
      aboutText: "A graduate of the Faculty of Medicine and Pharmacy of Fès and former physician at CHU Hassan II University Hospital – Fès, Dr Sanae Melaim places attentive listening, privacy, and diagnostic accuracy at the heart of every visit. Holding specialized diplomas from Université Paris Cité and Fès, she supports women serenely through every stage of care.",
      aboutSignature: "Dr Sanae Melaim",
      aboutCta: "Learn More",
      galleryEyebrow: "Inside the Practice",
      galleryTitle: "A calm, modern, and private setting in Fès",
      actsEyebrow: "Our Specialties",
      actsTitle: "Expertise & Procedures",
      actsSubtitle: "Comprehensive, attentive women's care backed by specialized university diplomas.",
      bookingSplitTitle: "Book your consultation with ease and benefit from personalized care",
      emergencyLead: "In case of emergency",
      emergencyNote: "Outside consultation hours or in an obstetric emergency, contact the practice or go to the nearest emergency unit:",
      emergencyGuideLink: "View warning signs & urgent care numbers",
      faqEyebrow: "FAQ",
      faqTitle: "Frequently Asked Questions",
      overviewEyebrow: "Core Specialties",
      overviewTitle: "Three specialized pillars dedicated to your peace of mind.",
      overviewSubtitle: "High-precision diagnostics backed by specialized university diplomas from Université Paris Cité and Fès.",
      allSpecialtiesCta: "Explore all specialties",
      bannerEyebrow: "Ville Nouvelle – Fès",
      infoCabinetLabel: "The Practice",
      infoClinicLabel: "Hours",
      infoClinicValue: "Mon – Fri: 9:00 AM – 6:00 PM",
      infoClinicSub: "Sat: 9:00 AM – 1:00 PM",
      infoLangLabel: "Languages",
      bannerTitle: "Attentive care from your first consultation through motherhood.",
      bannerText: "Former physician at CHU Hassan II – Fès, Dr Sanae Melaim welcomes you by appointment at Makatib Manarat Fès, Avenue Lalla Aïcha, Ville Nouvelle, Fès.",
      bannerProfileCta: "Meet Dr Sanae Melaim",
      bannerBookCta: "Book an appointment",
      guidesTeaserTitle: "Questions before your visit?",
      guidesTeaserText: "Read our practical patient guides (ultrasound prep, pregnancy milestones) and frequently asked questions.",
      guidesTeaserCta: "Read guides & FAQ"
    },

    pages: {
      cabinetTitle: "Dr Sanae Melaim — The Doctor & Background · Ville Nouvelle, Fès",
      specialtiesTitle: "Our Procedures & Care — Dr Sanae Melaim · Gynecology & Obstetrics Fès",
      acteTitle: "{act} — Dr Sanae Melaim · Fès",
      conseilsTitle: "Patient Guides & FAQ — Dr Sanae Melaim · Fès",
      rdvTitle: "Contact & Appointment — Dr Sanae Melaim · Fès"
    },

    hero: {
      eyebrow: "Ville Nouvelle, Fès · Ultrasound · Fertility & ART · Colposcopy",
      titleStart: "Dr Sanae Melaim",
      titleAccent: "Gynecologist & Obstetrician",
      roleUpper: "GYNECOLOGIST & OBSTETRICIAN — VILLE NOUVELLE, FÈS",
      titleEnd: "",
      actsSummary: "Gynecological & Obstetric Ultrasound — Infertility & Assisted Reproduction (ART) — Colposcopy & Cervical/Vaginal Care — Pregnancy Care & Delivery — Routine Gynecology & Prevention — Contraception & Family Planning — Endometriosis, Fibroids & Pelvic Pain — Perimenopause & Menopause",
      subtitle: "Former physician at CHU Hassan II – Fès, Dr Sanae Melaim welcomes you at her private practice in Makatib Manarat Fès (Avenue Lalla Aïcha, Ville Nouvelle) for gynecology, obstetrics, and ultrasound care.",
      ctaPrimary: "Book Consultation",
      ctaSecondary: "Explore specialties",
      trust1Title: "Warmth & Listening",
      trust1Text: "Unhurried consultations with full respect for your privacy and comfort.",
      trust2Title: "Paris Cité & Fès Diplomas",
      trust2Text: "Specialized in Ultrasound, Infertility & ART, and Colposcopy.",
      trust3Title: "Pregnancy & Maternity Care",
      trust3Text: "Seamless prenatal care, delivery coordination, and postnatal follow-up.",
      floatingBadgeLabel: "Ville Nouvelle – Fès",
      floatingBadgeValue: "Dr Sanae Melaim",
      floatingBadgeSub: "Tel. 05 35 65 65 65 · Consultations & Ultrasound",
      heroImgAlt: "Consultation office of Dr Sanae Melaim at Makatib Manarat Fès, Ville Nouvelle"
    },

    practice: {
      eyebrow: "The Physician & Practice",
      heroGreeting: "I am Dr Sanae Melaim",
      scrollCta: "My Background",
      diplomasTitle: "Education & Inter-University Diplomas",
      experienceTitle: "Experience & The Practice",
      title: "University-trained expertise dedicated to women's health in Fès.",
      lead: "Graduate of the Faculty of Medicine and Pharmacy of Fès and former physician at CHU Hassan II – Fès, Dr Sanae Melaim combines international academic training with calm, empathetic care.",
      philosophyQuote: "“Supporting every woman with gentleness, diagnostic precision, and trust—from preventive care to motherhood.”",
      languagesLabel: "Consultation languages:",
      languagesList: "العربية · Français · English",
      doctorImgAlt: "Editorial illustration for Dr Sanae Melaim, Gynecologist-Obstetrician",
      suiteImgAlt: "Modern gynecological and obstetric ultrasound suite in Fès",
      team: [
        {
          role: "Gynecologist-Obstetrician · Ville Nouvelle, Fès",
          name: "Dr Sanae Melaim",
          bio: "Graduate of the Faculty of Medicine and Pharmacy of Fès and former physician at CHU Hassan II – Fès, Dr Sanae Melaim receives patients at her office (Makatib Manarat Fès, Avenue Lalla Aïcha) for gynecology, obstetrics, ultrasound, fertility (ART), and colposcopy.",
          credentials: [
            "Graduate of the Faculty of Medicine and Pharmacy of Fès",
            "Former physician at CHU Hassan II University Hospital – Fès",
            "University Diploma in Gynecological & Obstetric Ultrasound (Université Paris Cité – France)",
            "University Diploma in Infertility & Assisted Reproductive Technology (Université Paris Cité – France)",
            "University Diploma in Colposcopy (Fès)"
          ]
        },
        {
          role: "The Practice · Ville Nouvelle, Fès",
          name: "Dr Sanae Melaim Practice — Fès",
          bio: "Scheduled consultations, gynecological and obstetric ultrasounds, fertility workups, and colposcopy exams take place at our office in Ville Nouvelle in a calm, modern, and private setting.",
          credentials: [
            "Address: Office 2, 1st Floor, Makatib Manarat Fès, Avenue Lalla Aïcha, Ville Nouvelle, Fès",
            "On-site gynecological & obstetric ultrasound and colposcopy",
            "Comprehensive pregnancy care, deliveries, and surgical follow-up",
            "Appointments & inquiries — Tel. 05 35 65 65 65"
          ]
        }
      ],
      highlights: [
        {
          image: "assets/images/logo-chu-hassan-ii.png",
          mediaMode: "logo",
          number: "CHU Hassan II",
          label: "Former physician at CHU Hassan II – Fès"
        },
        {
          image: "assets/images/logo-universite-paris-cite.png",
          mediaMode: "logo",
          number: "Inter-University Diplomas",
          label: "Université Paris Cité (France) & Fès"
        },
        {
          image: "assets/images/makatib-manarat-fes.jpg",
          mediaMode: "photo",
          position: "center 20%",
          number: "Makatib Manarat Fès",
          label: "Avenue Lalla Aïcha · Ville Nouvelle, Fès"
        }
      ]
    },

    specialties: {
      eyebrow: "Care & Specialties",
      title: "Comprehensive care backed by specialized university diplomas.",
      subtitle: "Explore our areas of care. Every consultation and diagnostic exam is clearly explained beforehand.",
      filters: [
        { id: "all", label: "All specialties" },
        { id: "echo", label: "Ultrasound" },
        { id: "fertilite", label: "Fertility & ART" },
        { id: "gyneco", label: "Gynecology & Colposcopy" },
        { id: "obstetrique", label: "Pregnancy & Obstetrics" }
      ],
      durationLabel: "Specialty focus",
      bookThisCta: "Book for this service",
      items: [
        {
          id: "echographie-obs",
          category: "echo",
          categoryLabel: "Ultrasound",
          title: "Gynecological & Obstetric Ultrasound",
          duration: "Paris Cité Diploma",
          desc: "Dating, 1st/2nd/3rd trimester morphology and fetal growth scans, fetal Doppler, and high-resolution pelvic ultrasound of the uterus and ovaries.",
          points: [
            "Complete 1st, 2nd, and 3rd trimester pregnancy scans",
            "Pelvic imaging: fibroids, ovarian cysts, endometriosis",
            "Immediate written report and clear explanation"
          ]
        },
        {
          id: "fertilite-amp",
          category: "fertilite",
          categoryLabel: "Fertility & ART",
          title: "Infertility & Assisted Reproduction (ART)",
          duration: "Paris Cité Diploma",
          desc: "Comprehensive couple fertility evaluation, ovarian reserve testing, ovulation induction and ultrasound tracking, and personalized ART / IVF coordination.",
          points: [
            "Hormonal workup & antral follicle count",
            "Ultrasound ovulation monitoring",
            "Structured, compassionate guidance in assisted reproduction"
          ]
        },
        {
          id: "colposcopie",
          category: "gyneco",
          categoryLabel: "Gynecology & Colposcopy",
          title: "Colposcopy & Cervical/Vaginal Care",
          duration: "Fès Diploma",
          desc: "Specialized magnified examination of the cervix and vagina following an abnormal Pap smear or positive HPV test, with thorough preventive follow-up.",
          points: [
            "Cervical Pap smears and HPV screening",
            "Gentle diagnostic colposcopy in-office",
            "Management and monitoring of cervical and vaginal conditions"
          ]
        },
        {
          id: "grossesse",
          category: "obstetrique",
          categoryLabel: "Pregnancy & Obstetrics",
          title: "Pregnancy Care & Delivery",
          duration: "Prenatal & Maternity",
          desc: "Monthly prenatal follow-up for routine and high-risk pregnancies (gestational diabetes, hypertension, multiples) through childbirth and postpartum recovery.",
          points: [
            "Monthly check-ups and prenatal lab panels",
            "High-risk pregnancy monitoring",
            "Birth preparation, delivery, and postnatal care"
          ]
        },
        {
          id: "suivi-gyneco",
          category: "gyneco",
          categoryLabel: "Gynecology & Colposcopy",
          title: "Routine Gynecology & Prevention",
          duration: "Consultation",
          desc: "Annual preventive visits, breast examination, menstrual irregularities, PCOS, pelvic discomfort, and gynecological infections.",
          points: [
            "Gentle first visits for adolescents",
            "Preventive breast and pelvic screening",
            "Hormonal and cycle disorder care"
          ]
        },
        {
          id: "contraception",
          category: "gyneco",
          categoryLabel: "Gynecology & Colposcopy",
          title: "Contraception & Family Planning",
          duration: "Consultation",
          desc: "Tailored advice on all contraceptive methods, gentle IUD insertion and removal, and postpartum contraception guidance.",
          points: [
            "Options matched to your medical profile",
            "Gentle IUD placement and removal",
            "Postpartum birth spacing guidance"
          ]
        },
        {
          id: "endometriose",
          category: "echo",
          categoryLabel: "Ultrasound",
          title: "Endometriosis, Fibroids & Pelvic Pain",
          duration: "Specialized workup",
          desc: "Targeted pelvic ultrasound assessment and individualized care plans for painful periods, endometriosis, adenomyosis, and uterine fibroids.",
          points: [
            "Attentive evaluation of chronic pelvic pain",
            "Focused pelvic ultrasound imaging",
            "Care aligned with your comfort and fertility goals"
          ]
        },
        {
          id: "menopause",
          category: "fertilite",
          categoryLabel: "Fertility & ART",
          title: "Perimenopause & Menopause",
          duration: "Holistic care",
          desc: "Supportive management of hormonal transitions including hot flashes, sleep changes, bone health, and long-term intimate comfort.",
          points: [
            "Hormonal assessment and preventive check-up",
            "Personalized hormonal or gentle options",
            "Long-term bone and cardiovascular wellness"
          ]
        }
      ]
    },

    booking: {
      eyebrow: "Book an Appointment",
      title: "Contact Dr Sanae Melaim's practice.",
      subtitle: "To schedule your consultation at our main office (Makatib Manarat Fès, Avenue Lalla Aïcha, Ville Nouvelle), submit a request below, call 05 35 65 65 65, or message us via WhatsApp.",
      channelsTitle: "Direct contact",
      phoneTitle: "Practice phone",
      phoneSub: "05 35 65 65 65 · Appointments & inquiries",
      whatsappTitle: "Message via WhatsApp",
      whatsappSub: "Send a pre-filled appointment request in one tap",
      locationTitle: "Makatib Manarat Fès — Ville Nouvelle",
      locationSub: "Office 2, 1st Floor, Avenue Lalla Aïcha · Get directions",
      instagramTitle: "Follow on Instagram",
      instagramSub: "@sanae.melaim · Practice news & patient tips",
      noteFirstVisit: "New patients are welcome for gynecology, pregnancy care, ultrasounds, colposcopy, and fertility consultations.",
      formTitle: "Online appointment request",
      formSubtitle: "Fill in your details and our reception desk will get back to you promptly to confirm your slot.",
      fieldPatientType: "Patient status:",
      patientNew: "New patient",
      patientExisting: "Returning patient",
      fieldName: "Full name *",
      placeholderName: "e.g., Salma Benali",
      fieldPhone: "Mobile phone *",
      placeholderPhone: "e.g., 06 12 34 56 78",
      fieldEmail: "Email address",
      placeholderEmail: "e.g., salma.benali@email.com",
      fieldMotif: "Reason for visit *",
      fieldMotifOptional: "Reason for visit (optional)",
      defaultExistingMotif: "Follow-up consultation",
      motifPlaceholder: "Select a consultation type...",
      motifs: [
        "Routine gynecological consultation",
        "Pregnancy monitoring",
        "Gynecological or obstetric ultrasound",
        "Infertility & Assisted Reproduction (ART)",
        "Colposcopy / Cervical pathology",
        "Contraception / IUD placement or removal",
        "Endometriosis / Pelvic pain",
        "Perimenopause / Menopause",
        "Prompt gynecological consultation"
      ],
      fieldDate: "Preferred date (approximate)",
      fieldSlot: "Preferred time of day",
      slots: [
        { id: "matin", label: "Morning (9:00 AM – 12:30 PM)" },
        { id: "apresmidi", label: "Afternoon (2:30 PM – 6:00 PM)" },
        { id: "samedi", label: "Saturday morning (9:00 AM – 1:00 PM)" },
        { id: "urgent", label: "Earliest available" }
      ],
      fieldNotes: "Helpful notes (optional)",
      placeholderNotes: "e.g., Estimated month of pregnancy, initial fertility workup... Please avoid sharing sensitive medical files here.",
      consentLabel: "I agree that my contact details will be used solely by Dr Sanae Melaim's reception to arrange my appointment (strictly confidential).",
      submitBtn: "Confirm my request",
      submitWhatsappBtn: "Send via WhatsApp",
      errRequired: "Please complete all required fields and accept the confidentiality notice.",
      errPhone: "Please enter a valid phone number.",
      successTitle: "Appointment request ready",
      successBody: "Thank you, {name}. Your request for “{motif}” ({slot}) is ready. For immediate confirmation, please call 05 35 65 65 65 or send it directly via WhatsApp.",
      successDemoBadge: "Fast confirmation by phone (05 35 65 65 65) or WhatsApp",
      successNewBtn: "New request",
      successWhatsappCta: "Send via WhatsApp"
    },

    articles: {
      eyebrow: "Patient Guides & Advice",
      title: "Clear, reassuring guides before your visit.",
      subtitle: "Helpful practical notes to prepare comfortably for your consultation, ultrasound, or fertility evaluation.",
      readMore: "Read guide",
      closeModal: "Close",
      readingTime: "min read",
      items: [
        {
          id: "premiere-consultation",
          tag: "Gynecology",
          readTime: "3",
          title: "Preparing for your gynecology visit with confidence",
          excerpt: "What to bring, how the visit unfolds, and how your comfort and consent come first.",
          content: [
            {
              heading: "A visit grounded in listening",
              text: "Every appointment begins with a calm discussion about your health, cycle, and goals. Any physical exam is performed only when medically helpful and always with your informed consent."
            },
            {
              heading: "Helpful items to bring",
              bullets: [
                "The approximate date of your last menstrual period.",
                "Prior lab work, Pap smears, ultrasounds, or mammography reports.",
                "A list of current medications and relevant medical or surgical history.",
                "Your health insurance / mutuelle card (AMO, CNSS, CNOPS, or private coverage)."
              ]
            },
            {
              heading: "Write down your questions",
              text: "Jot down your questions on your phone ahead of time—whether about pain, contraception, or planning a pregnancy, every question is welcome."
            }
          ]
        },
        {
          id: "calendrier-grossesse",
          tag: "Pregnancy",
          readTime: "4",
          title: "Month-by-month pregnancy care: key milestones & scans",
          excerpt: "From your initial dating scan through delivery, here are the essential check-ups.",
          content: [
            {
              heading: "1st Trimester (Weeks 1 to 14)",
              bullets: [
                "First prenatal visit and baseline blood tests (blood type, serologies, glucose, CBC).",
                "Dating ultrasound to confirm fetal heartbeat and due date.",
                "First-trimester screening scan (11–13+6 weeks) including nuchal translucency."
              ]
            },
            {
              heading: "2nd Trimester (Months 4 to 6)",
              bullets: [
                "Monthly visits tracking blood pressure, weight, and urine tests.",
                "Detailed anatomy ultrasound (21–24 weeks) examining baby's organs and growth.",
                "Gestational diabetes screening as recommended."
              ]
            },
            {
              heading: "3rd Trimester & Birth",
              bullets: [
                "Third-trimester scan (31–34 weeks) evaluating fetal growth, placenta, and position.",
                "Pre-anesthesia visit and maternity file preparation.",
                "Postnatal check-up to support recovery and postpartum contraception."
              ]
            }
          ]
        },
        {
          id: "preparer-echographie",
          tag: "Ultrasound & ART",
          readTime: "3",
          title: "Preparing for your ultrasound or fertility evaluation",
          excerpt: "Simple tips on skincare, couple documents, and colposcopy timing for the clearest results.",
          content: [
            {
              heading: "Before a pregnancy ultrasound",
              bullets: [
                "Avoid applying oils or stretch-mark creams to your abdomen for 48 hours beforehand so ultrasound waves stay crisp.",
                "Always bring your maternity folder and previous ultrasound reports.",
                "Partners are warmly welcome to attend."
              ]
            },
            {
              heading: "Before a fertility / ART consultation",
              bullets: [
                "Bring all previous couple tests (hormone panels, HSG, ultrasounds, semen analysis).",
                "Attending together as a couple is encouraged to build a clear, supportive plan."
              ]
            },
            {
              heading: "Before a colposcopy",
              text: "Colposcopy is ideally scheduled outside menstruation. Please bring your most recent Pap smear or HPV test result."
            }
          ]
        }
      ]
    },

    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "Clear answers to common questions.",
      subtitle: "Practical guidance about booking, insurance reimbursement, and specialized exams.",
      categories: [
        { id: "all", label: "All" },
        { id: "consultation", label: "Consultations" },
        { id: "grossesse", label: "Pregnancy & ART" },
        { id: "pratique", label: "Insurance & Access" }
      ],
      items: [
        {
          cat: "consultation",
          q: "How do I book an appointment with Dr Sanae Melaim?",
          a: "You can call the practice reception directly at 05 35 65 65 65, submit an online request on our Book Appointment page, or send a WhatsApp message."
        },
        {
          cat: "consultation",
          q: "Can I attend my appointment during my period?",
          a: "Yes for most visits (pelvic pain, contraception, fertility evaluation, early-cycle pelvic ultrasound). Only cervical smears and colposcopy are best scheduled outside bleeding days."
        },
        {
          cat: "consultation",
          q: "What is a colposcopy and is it painful?",
          a: "Colposcopy is a magnified visual exam of the cervix performed after an abnormal Pap smear or positive HPV test. It takes about 10 minutes in the office and is generally painless."
        },
        {
          cat: "grossesse",
          q: "When should I schedule my first pregnancy visit?",
          a: "As soon as your pregnancy test is positive, book a visit around 6 to 8 weeks from your last period for a dating scan and baseline labs (or earlier if you have pain or bleeding)."
        },
        {
          cat: "grossesse",
          q: "Does Dr Sanae Melaim offer fertility and ART care?",
          a: "Yes. Holding a University Diploma in Infertility and Assisted Reproductive Technology from Université Paris Cité (France), Dr Sanae Melaim conducts fertility evaluations, ovulation monitoring, and ART care."
        },
        {
          cat: "pratique",
          q: "Are reimbursement forms provided for AMO, CNSS, CNOPS, and private insurers?",
          a: "Yes, stamped medical reimbursement forms are provided at the practice for AMO, CNSS, CNOPS, and private insurance claims."
        },
        {
          cat: "pratique",
          q: "Where is the practice located in Fès?",
          a: "Dr Sanae Melaim's practice is located at Office 2, 1st Floor, Makatib Manarat Fès, Avenue Lalla Aïcha, Ville Nouvelle, Fès. Phone: 05 35 65 65 65."
        }
      ]
    },

    practical: {
      eyebrow: "Practical Info & Access",
      title: "Practice access (Ville Nouvelle, Fès) & urgent care guidance.",
      addressTitle: "Practice Address",
      accessDetails: [
        "Office 2, 1st Floor, Makatib Manarat Fès — Avenue Lalla Aïcha, Ville Nouvelle, Fès",
        "Central Ville Nouvelle access by car or petit taxi · Nearby parking",
        "Pregnancy care, ultrasounds, colposcopy, and obstetric guidance"
      ],
      directionsBtn: "Open in Google Maps",
      hoursTitle: "Consultation Hours",
      hours: [
        { day: "Monday", time: "9:00 AM – 6:00 PM" },
        { day: "Tuesday", time: "9:00 AM – 6:00 PM" },
        { day: "Wednesday", time: "9:00 AM – 6:00 PM" },
        { day: "Thursday", time: "9:00 AM – 6:00 PM" },
        { day: "Friday", time: "9:00 AM – 6:00 PM" },
        { day: "Saturday", time: "9:00 AM – 1:00 PM" },
        { day: "Sunday", time: "Closed (24/7 Emergencies)" }
      ],
      feesTitle: "Health Coverage & Reimbursement",
      feesText: "Medical claim forms provided for AMO, CNSS, CNOPS, and private health insurance. For fee inquiries, please call 05 35 65 65 65.",
      emergencyBadge: "Urgent Care Guidance",
      emergencyTitle: "When should you seek emergency care immediately?",
      emergencyIntro: "Outside office hours or if you notice any warning sign below, go immediately to the nearest maternity emergency room.",
      emergencySignsTitle: "Warning signs requiring immediate medical attention:",
      emergencySigns: [
        "Heavy vaginal bleeding (pregnant or non-pregnant)",
        "Sudden, severe, or unusual pelvic or abdominal pain",
        "During pregnancy: fluid leakage (suspected water breaking), regular contractions before term, marked decrease in baby's movements, fever > 38°C, severe headaches or vision changes",
        "Fainting, sudden shortness of breath, or high fever after childbirth or a gynecological procedure"
      ],
      callSamu: "SAMU Morocco (141)",
      callAmbulance: "Civil Protection (15)",
      callMaternity: "Maternity Emergencies"
    },

    footer: {
      addressTitle: "Address",
      contactTitle: "Contact & Emergencies",
      btnWhatsapp: "WhatsApp",
      btnCabinetFixe: "Office Line",
      btnPerso: "Mobile",
      btnClinicUrgence: "Urgent Care",
      btnDirections: "Maps",
      labelWhatsapp: "Practice WhatsApp",
      labelCabinetFixe: "Practice Landline",
      labelPerso: "Personal / Mobile",
      labelClinicUrgence: "Emergency Landline",
      actionCall: "Call",
      actionWhatsapp: "Open WhatsApp",
      actionCopy: "Copy",
      actionCopied: "Copied ✓",
      qrTitle: "Instagram",
      qrHint: "Scan to follow @sanae.melaim",
      hoursShort: "Mon – Fri: 9:00 AM – 6:00 PM · Sat: 9:00 AM – 1:00 PM",
      linksTitle: "Useful Links",
      whatsappTooltip: "Chat on WhatsApp",
      rights: "All rights reserved."
    },

    actePage: {
      breadcrumbHome: "Home",
      breadcrumbActs: "Our Procedures",
      whatHeading: "What does this care cover?",
      pointsHeading: "Exams & care performed at the practice",
      stepsHeading: "How your consultation unfolds",
      steps: [
        {
          title: "1. Welcome & confidential discussion",
          text: "Your visit starts with an unhurried review of your medical history, symptoms, and personal goals."
        },
        {
          title: "2. Gentle clinical or ultrasound exam",
          text: "Any physical exam or scan is performed gently and clearly explained beforehand."
        },
        {
          title: "3. Written report & personalized plan",
          text: "You receive clear explanations, reports, and a care plan tailored to your situation."
        },
        {
          title: "4. Ongoing follow-up",
          text: "Dr Sanae Melaim and our reception team remain available to track results and plan your next visit."
        }
      ],
      faqHeading: "Frequently asked questions",
      otherActsHeading: "Explore our other procedures",
      bookCta: "Book Consultation"
    },

    reviews: {
      eyebrow: "Patient Reviews",
      title: "What our patients say",
      clinicLabel: "Dr Sanae Melaim Practice",
      summaryNote: "Patient feedback · Ville Nouvelle, Fès",
      writeCta: "Write a review",
      prevLabel: "Previous review",
      nextLabel: "Next review",
      /* Layout sample entries — replace with verified Google patient reviews */
      items: [
        {
          initials: "S.B",
          author: "Salma B.",
          context: "Pregnancy care",
          text: "Very attentive, gentle, and reassuring throughout my pregnancy follow-up. Every ultrasound is clearly explained and the practice feels calm and welcoming."
        },
        {
          initials: "M.E",
          author: "Meryem E.",
          context: "Ultrasound & Visit",
          text: "Warm welcome at reception and deeply professional medical care. Dr Sanae Melaim genuinely takes the time to answer every question."
        },
        {
          initials: "K.A",
          author: "Kenza A.",
          context: "Gynecology visit",
          text: "Punctual, serene consultation in Ville Nouvelle. Spotless hygiene, modern equipment, and kindness at every visit."
        },
        {
          initials: "N.H",
          author: "Nadia H.",
          context: "Colposcopy & Care",
          text: "I was anxious before my colposcopy, yet Dr Melaim immediately put me at ease with her gentleness and clear explanations."
        }
      ]
    },

    floatingCta: "Book Visit"
  },

  /* ========================================================================
   * العربية (ar) — النص المطابق تماماً لبطاقة الزيارة الرسمية
   * ======================================================================== */
  ar: {
    dir: "rtl",
    langLabel: "العربية",
    metaTitle: "الدكتورة سناء ملايم — اختصاصية في أمراض النساء والتوليد · المدينة الجديدة، فاس",
    metaDesc: "عيادة الدكتورة سناء ملايم، اختصاصية في أمراض النساء والتوليد بفاس (مكتب 2، الطابق الأول، مكاتب منارة فاس، شارع للا عائشة، المدينة الجديدة). الفحص بالصدى، علاج العقم والمساعدة على الإنجاب والتنظير المهبلي.",

    topBar: {
      hours: "الإثنين – الجمعة: 09:00 – 18:00 · السبت: 09:00 – 13:00 · المدينة الجديدة، فاس",
      urgencyLink: "حالات الطوارئ"
    },

    nav: {
      brandName: "الدكتورة سناء ملايم",
      brandSub: "اختصاصية في أمراض النساء والتوليد · فاس",
      logoSub: "أمراض النساء و التوليد",
      home: "الرئيسية",
      practice: "الطبيبة",
      specialties: "تخصصاتنا",
      articles: "نصائح وأسئلة",
      practical: "الوصول والطوارئ",
      contact: "التواصل",
      bookCta: "استشارة بموعد",
      menuOpen: "فتح القائمة",
      menuClose: "إغلاق القائمة"
    },

    homeSections: {
      cvEyebrow: "من هي الدكتورة سناء ملايم؟",
      cvName: "الدكتورة سناء ملايم",
      cvRole: "اختصاصية في أمراض النساء و التوليد",
      cvExpTitle: "التكوين والتجربة الاستشفائية",
      cvExpItems: [
        "خريجة كلية الطب و الصيدلة فاس",
        "طبيبة سابقة بالمستشفى الجامعي الحسن الثاني – فاس"
      ],
      cvDipTitle: "الدبلومات الجامعية المتخصصة",
      cvDipItems: [
        "الفحص بالصدى للمرأة و الجنين (جامعة باريس سيتي – فرنسا)",
        "علاج العقم و المساعدة على الإنجاب (جامعة باريس سيتي – فرنسا)",
        "التنظير المهبلي و أمراض عنق الرحم و المهبل (فاس)"
      ],
      cvMoreCta: "عرض المسار الكامل",
      aboutTitle: "عيادة الدكتورة سناء ملايم",
      aboutText: "خريجة كلية الطب والصيدلة فاس وطبيبة سابقة بالمستشفى الجامعي الحسن الثاني – فاس، تضع الدكتورة سناء ملايم الإصغاء، احترام الخصوصية والدقة التشخيصية في صميم كل استشارة. وبفضل دبلوماتها الجامعية المتخصصة من جامعة باريس سيتي وفاس، ترافقكِ بكل اطمئنان في مختلف مراحل صحتكِ.",
      aboutSignature: "الدكتورة سناء ملايم",
      aboutCta: "اكتشفي المزيد",
      galleryEyebrow: "جولة داخل العيادة",
      galleryTitle: "فضاء عصري وهادئ يحترم خصوصيتكِ بفاس",
      actsEyebrow: "تخصصاتنا",
      actsTitle: "الخبرات والعلاجات",
      actsSubtitle: "رعاية شاملة ومتفهمة مدعومة بدبلومات جامعية متخصصة.",
      bookingSplitTitle: "احجزي استشارتكِ بكل سهولة واستفيدي من مرافقة طبية مخصصة",
      emergencyLead: "في حالة الطوارئ",
      emergencyNote: "خارج أوقات العمل أو في الحالات الاستعجالية التوليدية، يرجى الاتصال بالعيادة أو التوجه إلى أقرب مستعجلات:",
      emergencyGuideLink: "الاطلاع على علامات الإنذار وأرقام الطوارئ",
      faqEyebrow: "الأسئلة الشائعة",
      faqTitle: "الأسئلة الأكثر شيوعاً",
      overviewEyebrow: "مجالات التخصص الرئيسية",
      overviewTitle: "ثلاثة أقطاب متخصصة لمرافقتكِ بكل طمأنينة.",
      overviewSubtitle: "فحوصات دقيقة مدعومة بدبلومات جامعية متخصصة من جامعة باريس سيتي وفاس.",
      allSpecialtiesCta: "استعراض جميع التخصصات",
      bannerEyebrow: "المدينة الجديدة – فاس",
      infoCabinetLabel: "العيادة",
      infoClinicLabel: "أوقات العمل",
      infoClinicValue: "الإثنين – الجمعة: 09:00 – 18:00",
      infoClinicSub: "السبت: 09:00 – 13:00",
      infoLangLabel: "لغات الاستشارة",
      bannerTitle: "متابعة طبية لطيفة، من أول استشارة حتى الأمومة.",
      bannerText: "طبيبة سابقة بالمستشفى الجامعي الحسن الثاني – فاس، تستقبلكِ الدكتورة سناء ملايم بموعد في مكاتب منارة فاس، شارع للا عائشة، المدينة الجديدة، فاس.",
      bannerProfileCta: "التعرف على المسار الطبي",
      bannerBookCta: "حجز موعد",
      guidesTeaserTitle: "لديكِ استفسار قبل زيارتكِ؟",
      guidesTeaserText: "اطلعي على النصائح العملية (تحضير الفحص بالصدى، مراحل متابعة الحمل) والإجابات عن الأسئلة الشائعة.",
      guidesTeaserCta: "تصفح النصائح والأسئلة الشائعة"
    },

    pages: {
      cabinetTitle: "الدكتورة سناء ملايم — الطبيبة والمسار المهني · المدينة الجديدة، فاس",
      specialtiesTitle: "التخصصات والعلاجات — الدكتورة سناء ملايم · فاس",
      acteTitle: "{act} — الدكتورة سناء ملايم · فاس",
      conseilsTitle: "النصائح والأسئلة الشائعة — الدكتورة سناء ملايم · فاس",
      rdvTitle: "التواصل وحجز المواعيد — الدكتورة سناء ملايم · فاس"
    },

    hero: {
      eyebrow: "المدينة الجديدة، فاس · الفحص بالصدى · علاج العقم والإنجاب · التنظير المهبلي",
      titleStart: "الدكتورة سناء ملايم",
      titleAccent: "اختصاصية في أمراض النساء و التوليد",
      roleUpper: "اختصاصية في أمراض النساء والتوليد — المدينة الجديدة، فاس",
      titleEnd: "",
      actsSummary: "الفحص بالصدى للمرأة والجنين — علاج العقم والمساعدة على الإنجاب — التنظير المهبلي وأمراض عنق الرحم والمهبل — متابعة الحمل والولادة — الفحص النسائي الدوري والوقاية — تنظيم الأسرة ووسائل منع الحمل — البطانة المهاجرة والألياف وآلام الحوض — مرحلة ما قبل سن اليأس وانقطاع الطمث",
      subtitle: "طبيبة سابقة بالمستشفى الجامعي الحسن الثاني – فاس، تستقبلكِ الدكتورة سناء ملايم بعيادتها في مكاتب منارة فاس (شارع للا عائشة، المدينة الجديدة) للمتابعة النسائية، التوليد والفحص بالصدى.",
      ctaPrimary: "استشارة بموعد",
      ctaSecondary: "اكتشفي التخصصات",
      trust1Title: "إصغاء واحترام للخصوصية",
      trust1Text: "استشارات هادئة دون استعجال مع احترام تام لراحتكِ وخصوصيتكِ.",
      trust2Title: "دبلومات باريس سيتي وفاس",
      trust2Text: "الفحص بالصدى للمرأة والجنين، علاج العقم والمساعدة على الإنجاب، والتنظير المهبلي.",
      trust3Title: "متابعة الحمل والأمومة",
      trust3Text: "متابعة شاملة للحمل والولادة ورعاية ما بعد الولادة.",
      floatingBadgeLabel: "المدينة الجديدة – فاس",
      floatingBadgeValue: "الدكتورة سناء ملايم",
      floatingBadgeSub: "الهاتف: \u206605 35 65 65 65\u2069 · استشارات وفحص بالصدى",
      heroImgAlt: "مكتب الاستشارة الطبية للدكتورة سناء ملايم في مكاتب منارة فاس، المدينة الجديدة"
    },

    practice: {
      eyebrow: "الطبيبة والعيادة",
      heroGreeting: "الدكتورة سناء ملايم",
      scrollCta: "مساري الطبي",
      diplomasTitle: "التكوين والدبلومات البين جامعية",
      experienceTitle: "التجربة المهنية والعيادة",
      title: "خبرة جامعية متخصصة في خدمة صحة المرأة بمدينة فاس.",
      lead: "خريجة كلية الطب والصيدلة فاس وطبيبة سابقة بالمستشفى الجامعي الحسن الثاني – فاس، تجمع الدكتورة سناء ملايم بين التكوين الأكاديمي المتخصص والإنصات الإنساني المطمئن في كل استشارة.",
      philosophyQuote: "« العناية بصحة المرأة تجمع بين الدقة العلمية واللطف الإنساني، من الوقاية إلى الأمومة. »",
      languagesLabel: "لغات الاستشارة في العيادة:",
      languagesList: "العربية · Français · English",
      doctorImgAlt: "رسم تحريري لعيادة الدكتورة سناء ملايم، اختصاصية في أمراض النساء والتوليد",
      suiteImgAlt: "قاعة الفحص بالصدى للمرأة والجنين بفاس",
      team: [
        {
          role: "اختصاصية في أمراض النساء و التوليد · المدينة الجديدة، فاس",
          name: "الدكتورة سناء ملايم",
          bio: "خريجة كلية الطب والصيدلة فاس وطبيبة سابقة بالمستشفى الجامعي الحسن الثاني – فاس. تستقبل مريضاتها بعيادتها (مكاتب منارة فاس، شارع للا عائشة) لأمراض النساء والتوليد، الفحص بالصدى للمرأة والجنين، علاج العقم والمساعدة على الإنجاب، والتنظير المهبلي.",
          credentials: [
            "خريجة كلية الطب و الصيدلة فاس",
            "طبيبة سابقة بالمستشفى الجامعي الحسن الثاني – فاس",
            "حاصلة على دبلوم في الفحص بالصدى للمرأة و الجنين (جامعة باريس سيتي – فرنسا)",
            "حاصلة على دبلوم في علاج العقم و المساعدة على الإنجاب (جامعة باريس سيتي – فرنسا)",
            "حاصلة على دبلوم في التنظير المهبلي و أمراض عنق الرحم و المهبل (فاس)"
          ]
        },
        {
          role: "العيادة · المدينة الجديدة، فاس",
          name: "عيادة الدكتورة سناء ملايم — فاس",
          bio: "تُجرى الاستشارات المبرمجة، الفحوصات بالصدى، تقييمات الخصوبة والتنظير المهبلي في العيادة بالمدينة الجديدة، في فضاء هادئ وعصري يحترم خصوصيتكِ.",
          credentials: [
            "العنوان: مكتب 2، الطابق الأول، مكاتب منارة فاس، شارع للا عائشة، المدينة الجديدة، فاس",
            "الفحص بالصدى للمرأة والجنين والتنظير المهبلي داخل العيادة",
            "متابعة شاملة للحمل والولادة والتدخلات الجراحية",
            "للمواعيد والاستفسار — الهاتف: \u206605 35 65 65 65\u2069"
          ]
        }
      ],
      highlights: [
        {
          image: "assets/images/logo-chu-hassan-ii.png",
          mediaMode: "logo",
          number: "المستشفى الجامعي الحسن الثاني",
          label: "طبيبة سابقة بالمستشفى الجامعي الحسن الثاني – فاس"
        },
        {
          image: "assets/images/logo-universite-paris-cite.png",
          mediaMode: "logo",
          number: "دبلومات بين جامعية",
          label: "جامعة باريس سيتي (فرنسا) وفاس"
        },
        {
          image: "assets/images/makatib-manarat-fes.jpg",
          mediaMode: "photo",
          position: "center 20%",
          number: "مكاتب منارة فاس",
          label: "شارع للا عائشة · المدينة الجديدة، فاس"
        }
      ]
    },

    specialties: {
      eyebrow: "التخصصات والعلاجات",
      title: "رعاية شاملة مدعومة بدبلومات جامعية متخصصة.",
      subtitle: "تصفحي مجالات التخصص. نشرح كل استشارة وكل فحص بوضوح وهدوء تام.",
      filters: [
        { id: "all", label: "جميع التخصصات" },
        { id: "echo", label: "الفحص بالصدى" },
        { id: "fertilite", label: "العقم والمساعدة على الإنجاب" },
        { id: "gyneco", label: "طب النساء والتنظير المهبلي" },
        { id: "obstetrique", label: "الحمل والتوليد" }
      ],
      durationLabel: "مجال التخصص",
      bookThisCta: "احجزي لهذا السبب",
      items: [
        {
          id: "echographie-obs",
          category: "echo",
          categoryLabel: "الفحص بالصدى",
          title: "الفحص بالصدى للمرأة و الجنين",
          duration: "دبلوم باريس سيتي",
          desc: "تحديد عمر الحمل، الفحص التشكلي المفصل للجنين، متابعة النمو والدوبلر، بالإضافة إلى الفحص بالصدى عالي الدقة للرحم والمبيضين.",
          points: [
            "فحوصات الصدى للفصل الأول والثاني والثالث من الحمل",
            "تشخيص الألياف الرحمية والأكياس والبطانة المهاجرة",
            "تقرير طبي واضح وشرح مفصل في عين المكان"
          ]
        },
        {
          id: "fertilite-amp",
          category: "fertilite",
          categoryLabel: "العقم والمساعدة على الإنجاب",
          title: "علاج العقم و المساعدة على الإنجاب",
          duration: "دبلوم باريس سيتي",
          desc: "تقييم شامل لتأخر الإنجاب لدى الزوجين، فحص المخزون المبيضي، تحفيز ومراقبة الإباضة بالصدى، والمرافقة المتخصصة في مسار المساعدة الطبية على الإنجاب.",
          points: [
            "تحاليل هرمونية وتقييم شامل لخصوبة الزوجين",
            "مراقبة الإباضة بالموجات فوق الصوتية",
            "مرافقة متفهمة ومنظمة في علاجات المساعدة على الإنجاب"
          ]
        },
        {
          id: "colposcopie",
          category: "gyneco",
          categoryLabel: "طب النساء والتنظير المهبلي",
          title: "التنظير المهبلي و أمراض عنق الرحم و المهبل",
          duration: "دبلوم فاس",
          desc: "فحص دقيق ومكبر لعنق الرحم والمهبل بعد مسحة غير طبيعية أو فحص HPV إيجابي، مع الكشف المبكر والمتابعة المنتظمة.",
          points: [
            "مسحة عنق الرحم والكشف عن فيروس HPV",
            "تنظير مهبلي تشخيصي لطيف داخل العيادة",
            "علاج ومتابعة أمراض عنق الرحم والمهبل"
          ]
        },
        {
          id: "grossesse",
          category: "obstetrique",
          categoryLabel: "الحمل والتوليد",
          title: "متابعة الحمل و التوليد",
          duration: "متابعة الحمل والولادة",
          desc: "مواكبة شهرية للحمل الطبيعي والحمل عالي الخطورة (سكري الحمل، ارتفاع الضغط، حمل التوأم) حتى الولادة وفترة ما بعد الولادة.",
          points: [
            "فحص شهري ومتابعة التحاليل المخبرية",
            "رعاية دقيقة لحالات الحمل عالي الخطورة",
            "التحضير للولادة ومتابعة ما بعد الولادة"
          ]
        },
        {
          id: "suivi-gyneco",
          category: "gyneco",
          categoryLabel: "طب النساء والتنظير المهبلي",
          title: "المتابعة النسائية و الوقاية",
          duration: "استشارة طبية",
          desc: "الفحص الدوري السنوي، فحص الثدي، علاج اضطرابات الدورة الشهرية، تكيس المبايض، الآلام الحوضية والالتهابات النسائية.",
          points: [
            "استشارة أولى مطمئنة للشابات",
            "الكشف الوقائي لأمراض الثدي والحوض",
            "علاج الاضطرابات الهرمونية والدورة الشهرية"
          ]
        },
        {
          id: "contraception",
          category: "gyneco",
          categoryLabel: "طب النساء والتنظير المهبلي",
          title: "تنظيم الأسرة و وسائل منع الحمل",
          duration: "استشارة طبية",
          desc: "استشارة مخصصة لاختيار وسيلة منع الحمل الأنسب، وتركيب وإزالة اللولب بلطف وأمان، ومواكبة تنظيم النسل بعد الولادة.",
          points: [
            "اختيار الوسيلة الملائمة لوضعكِ الصحي",
            "تركيب وإزالة اللولب بعناية وراحة",
            "مرافقة تنظيم الأسرة بعد الولادة"
          ]
        },
        {
          id: "endometriose",
          category: "echo",
          categoryLabel: "الفحص بالصدى",
          title: "البطانة المهاجرة، الألياف و آلام الحوض",
          duration: "تقييم متخصص",
          desc: "تشخيص دقيق بالصدى وخطة علاجية مخصصة لتخفيف آلام الدورة الشهرية، البطانة المهاجرة (الإندومتريوز)، العضال الغدي والألياف الرحمية.",
          points: [
            "إنصات دقيق لآلام الحوض المزمنة",
            "فحص بالصدى الحوضي المتخصص",
            "علاج طبي أو جراحي متوافق مع رغبتكِ في الإنجاب"
          ]
        },
        {
          id: "menopause",
          category: "fertilite",
          categoryLabel: "العقم والمساعدة على الإنجاب",
          title: "مرافقة مرحلة انقطاع الطمث",
          duration: "متابعة شاملة",
          desc: "مواكبة هادئة للتغيرات الهرمونية والهبات الساخنة واضطرابات النوم، مع الوقاية من هشاشة العظام وتحسين جودة الحياة.",
          points: [
            "تقييم هرموني وفحوصات وقائية شاملة",
            "حلول علاجية مخصصة لكل مريضة",
            "الحفاظ على صحة العظام والراحة اليومية"
          ]
        }
      ]
    },

    booking: {
      eyebrow: "حجز المواعيد",
      title: "تواصلي مع عيادة الدكتورة سناء ملايم.",
      subtitle: "لحجز موعدكِ بالعيادة (مكاتب منارة فاس، شارع للا عائشة، المدينة الجديدة)، أرسلي طلبكِ عبر الاستمارة أدناه، أو اتصلي مباشرة بالرقم \u206605 35 65 65 65\u2069 أو عبر واتساب.",
      channelsTitle: "قنوات التواصل السريع",
      phoneTitle: "هاتف العيادة",
      phoneSub: "\u206605 35 65 65 65\u2069 · حجز المواعيد",
      whatsappTitle: "إرسال رسالة عبر واتساب",
      whatsappSub: "أرسلي تفاصيل موعدكِ بضغطة زر",
      locationTitle: "مكاتب منارة فاس — المدينة الجديدة",
      locationSub: "مكتب 2، الطابق الأول، شارع للا عائشة · عرض الاتجاهات",
      instagramTitle: "تابعونا على إنستغرام",
      instagramSub: "@sanae.melaim · نصائح وأخبار العيادة",
      noteFirstVisit: "نستقبل المريضات الجدد للاستشارات النسائية، متابعة الحمل، الفحص بالصدى، التنظير المهبلي، وتقييم الخصوبة.",
      formTitle: "طلب حجز موعد عبر الإنترنت",
      formSubtitle: "املئي هذه المعلومات المختصرة وستتواصل معكِ السكرتارية بسرعة لتأكيد الموعد.",
      fieldPatientType: "أنتِ:",
      patientNew: "مريضة جديدة",
      patientExisting: "مريضة متابعة بالعيادة",
      fieldName: "الاسم الكامل *",
      placeholderName: "مثال: سلمى بن علي",
      fieldPhone: "رقم الهاتف المحمول *",
      placeholderPhone: "مثال: 06 12 34 56 78",
      fieldEmail: "البريد الإلكتروني",
      placeholderEmail: "مثال: salma.benali@email.com",
      fieldMotif: "سبب الاستشارة *",
      fieldMotifOptional: "سبب الاستشارة (اختياري)",
      defaultExistingMotif: "استشارة متابعة",
      motifPlaceholder: "اختاري سبب الزيارة...",
      motifs: [
        "استشارة متابعة نسائية",
        "متابعة الحمل",
        "الفحص بالصدى للمرأة أو الجنين",
        "علاج العقم والمساعدة على الإنجاب",
        "التنظير المهبلي وأمراض عنق الرحم",
        "تنظيم الأسرة / تركيب أو إزالة اللولب",
        "البطانة المهاجرة / آلام الحوض",
        "مرافقة مرحلة انقطاع الطمث",
        "استشارة نسائية سريعة"
      ],
      fieldDate: "التاريخ المفضل (تقريبي)",
      fieldSlot: "الفترة الزمنية المفضلة",
      slots: [
        { id: "matin", label: "الصباح (09:00 – 12:30)" },
        { id: "apresmidi", label: "بعد الظهر (14:30 – 18:00)" },
        { id: "samedi", label: "صباح السبت (09:00 – 13:00)" },
        { id: "urgent", label: "في أقرب وقت ممكن" }
      ],
      fieldNotes: "ملاحظات مفيدة (اختياري)",
      placeholderNotes: "مثال: شهر الحمل التقريبي أو أول استشارة خصوبة... يرجى عدم إرسال ملفات طبية سرية هنا.",
      consentLabel: "أوافق على استخدام بيانات التواصل الخاصة بي حصرياً من طرف سكرتارية الدكتورة سناء ملايم لتنظيم موعدي (بسرية تامة).",
      submitBtn: "تأكيد طلب الموعد",
      submitWhatsappBtn: "الإرسال عبر واتساب",
      errRequired: "يرجى ملء جميع الحقول الإلزامية والموافقة على سياسة السرية.",
      errPhone: "يرجى إدخال رقم هاتف صحيح.",
      successTitle: "طلب الموعد جاهز للتأكيد",
      successBody: "شكراً لكِ {name}. تم تجهيز طلبكِ لـ « {motif} » ({slot}). للتأكيد الفوري يمكنكِ الاتصال بالرقم \u206605 35 65 65 65\u2069 أو إرسال الطلب مباشرة عبر واتساب.",
      successDemoBadge: "تأكيد سريع عبر الهاتف (\u206605 35 65 65 65\u2069) أو واتساب",
      successNewBtn: "طلب جديد",
      successWhatsappCta: "إرسال عبر واتساب"
    },

    articles: {
      eyebrow: "نصائح وإرشادات للمريضات",
      title: "معلومات واضحة لتحضير زيارتكِ باطمئنان.",
      subtitle: "إرشادات عملية ومطمئنة للاستعداد للاستشارة النسائية أو الفحص بالصدى أو استشارة الخصوبة.",
      readMore: "اقرئي الدليل",
      closeModal: "إغلاق",
      readingTime: "دقائق للقراءة",
      items: [
        {
          id: "premiere-consultation",
          tag: "طب النساء",
          readTime: "3",
          title: "كيف تستعدين للاستشارة النسائية بكل طمأنينة؟",
          excerpt: "الوثائق المفيدة، سير الزيارة، واحترام راحتكِ وموافقتكِ في كل خطوة.",
          content: [
            {
              heading: "استشارة تقوم على الإصغاء والهدوء",
              text: "تبدأ كل زيارة بحوار هادئ حول صحتكِ العامة ودورتكِ الشهرية وأي أعراض تشعرين بها. ولا يُقترح أي فحص سريري إلا عند الحاجة الطبية وبموافقتكِ التامة."
            },
            {
              heading: "ما يُفضل إحضاره معكِ",
              bullets: [
                "التاريخ التقريبي لآخر دورة شهرية.",
                "نتائج التحاليل المخبرية السابقة، مسحات عنق الرحم، أو تقارير الصدى.",
                "قائمة الأدوية الحالية وأهم السوابق الطبية أو الجراحية.",
                "بطاقة التغطية الصحية أو التعاضدية (AMO، CNSS، CNOPS أو التأمين الخاص)."
              ]
            },
            {
              heading: "دوّني أسئلتكِ مسبقاً",
              text: "اكتبي كل ما يشغل بالكِ على هاتفكِ قبل الموعد؛ كل سؤال يستحق إجابة واضحة ومطمئنة."
            }
          ]
        },
        {
          id: "calendrier-grossesse",
          tag: "الحمل",
          readTime: "4",
          title: "متابعة الحمل شهراً بشهر: الفحوصات الأساسية والصدى",
          excerpt: "من أول فحص لتحديد عمر الحمل حتى الولادة، إليكِ أهم المحطات.",
          content: [
            {
              heading: "الفصل الأول (من الأسبوع 1 إلى 14)",
              bullets: [
                "أول استشارة حمل مع التحاليل الدموية الأساسية (فصيلة الدم، الفحوصات الفيروسية، نسبة السكر).",
                "فحص الصدى المبكر للتأكد من نبض الجنين وتحديد عمر الحمل بدقة.",
                "الفحص بالصدى للفصل الأول (بين الأسبوع 11 و13+6 أيام) لقياس الشفافية القفوية."
              ]
            },
            {
              heading: "الفصل الثاني (الأشهر 4 إلى 6)",
              bullets: [
                "زيارات شهرية لمراقبة ضغط الدم والوزن وتحاليل البول.",
                "الفحص التشكلي المفصل (بين الأسبوع 21 و24) للاطمئنان على أعضاء ونمو الجنين.",
                "فحص سكري الحمل وفق التوصيات الطبية."
              ]
            },
            {
              heading: "الفصل الثالث والولادة",
              bullets: [
                "فحص الصدى للفصل الثالث (بين الأسبوع 31 و34) لتقييم نمو الجنين ووضعيته والمشيمة.",
                "تقييم ما قبل التخدير وتحضير ملف الولادة.",
                "استشارة ما بعد الولادة للاطمئنان على تعافيكِ واختيار وسيلة تنظيم أسرة مناسبة."
              ]
            }
          ]
        },
        {
          id: "preparer-echographie",
          tag: "الصدى والخصوبة",
          readTime: "3",
          title: "كيف تحضرين للفحص بالصدى أو استشارة الخصوبة؟",
          excerpt: "نصائح بسيطة حول الكريمات وملفات الزوجين وتوقيت التنظير المهبلي لأفضل نتائج.",
          content: [
            {
              heading: "قبل الفحص بالصدى للحمل",
              bullets: [
                "تجنبي وضع الزيوت أو كريمات البطن قبل 48 ساعة من الفحص لضمان أعلى وضوح للصورة.",
                "أحضري دائماً ملف الحمل وجميع تقارير الصدى السابقة.",
                "نرحب بحضور الزوج لمشاركة هذه اللحظة."
              ]
            },
            {
              heading: "قبل استشارة تأخر الإنجاب والمساعدة على الإنجاب",
              bullets: [
                "أحضري جميع الفحوصات السابقة للزوجين (التحاليل الهرمونية، الأشعة، الصدى، تحليل السائل المنوي).",
                "يُستحسن حضور الزوجين معاً في الاستشارة الأولى لوضع خطة واضحة ومطمئنة."
              ]
            },
            {
              heading: "قبل التنظير المهبلي",
              text: "يفضل برمجة التنظير المهبلي خارج أيام الدورة الشهرية مع إحضار نتيجة آخر مسحة لعنق الرحم أو فحص HPV."
            }
          ]
        }
      ]
    },

    faq: {
      eyebrow: "الأسئلة الشائعة",
      title: "إجابات واضحة عن أكثر التساؤلات تكراراً.",
      subtitle: "معلومات عملية حول حجز المواعيد، التغطية الصحية، والفحوصات المتخصصة في العيادة.",
      categories: [
        { id: "all", label: "الكل" },
        { id: "consultation", label: "الاستشارات" },
        { id: "grossesse", label: "الحمل والخصوبة" },
        { id: "pratique", label: "التأمين والوصول" }
      ],
      items: [
        {
          cat: "consultation",
          q: "كيف يمكنني حجز موعد مع الدكتورة سناء ملايم؟",
          a: "يمكنكِ الاتصال مباشرة بالسكرتارية على الرقم \u206605 35 65 65 65\u2069، أو ملء استمارة طلب الموعد في صفحة حجز المواعيد، أو التواصل عبر واتساب."
        },
        {
          cat: "consultation",
          q: "هل يمكنني الحضور للاستشارة أثناء الدورة الشهرية؟",
          a: "نعم في أغلب الحالات (الآلام، تنظيم الأسرة، تقييم الخصوبة، أو صدى الحوض في بداية الدورة). فقط مسحة عنق الرحم والتنظير المهبلي يُفضل برمجتهما خارج أيام النزيف."
        },
        {
          cat: "consultation",
          q: "ما هو التنظير المهبلي وهل هو مؤلم؟",
          a: "التنظير المهبلي هو فحص دقيق ومكبر لعنق الرحم والمهبل يُجرى عادة بعد مسحة غير طبيعية أو فحص HPV إيجابي. يستغرق حوالي عشر دقائق في العيادة وهو في الغالب غير مؤلم."
        },
        {
          cat: "grossesse",
          q: "متى يجب حجز أول موعد عند اكتشاف الحمل؟",
          a: "بمجرد إيجابية اختبار الحمل يُنصح بحجز موعد حول الأسبوع 6 إلى 8 من انقطاع الطمث لتحديد عمر الحمل وإجراء التحاليل الأساسية (أو أبكر في حال وجود آلام أو نزيف)."
        },
        {
          cat: "grossesse",
          q: "هل تعالج الدكتورة سناء ملايم حالات تأخر الإنجاب والعقم؟",
          a: "نعم، فالدكتورة سناء ملايم حاصلة على دبلوم جامعي في علاج العقم والمساعدة على الإنجاب من جامعة باريس سيتي – فرنسا، وتقوم بتقييم خصوبة الزوجين ومراقبة الإباضة والمرافقة في المساعدة الطبية على الإنجاب."
        },
        {
          cat: "pratique",
          q: "هل تُسلم أوراق العلاج للتعويض لدى CNSS و CNOPS و AMO؟",
          a: "نعم، تُسلم ورقة العلاج مملوءة ومختومة للاستفادة من التعويض لدى CNSS أو CNOPS أو AMO أو شركات التأمين والتعاضديات الخاصة."
        },
        {
          cat: "pratique",
          q: "أين تقع عيادة الدكتورة سناء ملايم بالتحديد؟",
          a: "تقع عيادة الدكتورة سناء ملايم في مكتب 2، الطابق الأول، مكاتب منارة فاس، شارع للا عائشة، المدينة الجديدة، فاس. الهاتف: \u206605 35 65 65 65\u2069."
        }
      ]
    },

    practical: {
      eyebrow: "معلومات عملية والوصول",
      title: "موقع العيادة (المدينة الجديدة، فاس) وإرشادات الطوارئ.",
      addressTitle: "عنوان العيادة",
      accessDetails: [
        "مكتب 2، الطابق الأول، مكاتب منارة فاس — شارع للا عائشة، المدينة الجديدة، فاس",
        "موقع مركزي بالمدينة الجديدة سهل الولوج بالسيارة أو سيارة الأجرة الصغيرة",
        "متابعة الحمل، الفحص بالصدى، التنظير المهبلي والتوجيه في حالات الطوارئ"
      ],
      directionsBtn: "الاتجاهات عبر خرائط Google",
      hoursTitle: "أوقات الاستشارة التقريبية",
      hours: [
        { day: "الإثنين", time: "09:00 – 18:00" },
        { day: "الثلاثاء", time: "09:00 – 18:00" },
        { day: "الأربعاء", time: "09:00 – 18:00" },
        { day: "الخميس", time: "09:00 – 18:00" },
        { day: "الجمعة", time: "09:00 – 18:00" },
        { day: "السبت", time: "09:00 – 13:00" },
        { day: "الأحد", time: "مغلق (الطوارئ 24/24)" }
      ],
      feesTitle: "التغطية الصحية والتعويض",
      feesText: "تسليم أوراق العلاج والملفات الطبية لدى AMO، CNSS، CNOPS والتأمينات الخاصة. للاستفسار: \u206605 35 65 65 65\u2069.",
      emergencyBadge: "إرشادات حالات الطوارئ",
      emergencyTitle: "متى يجب التوجه إلى المستعجلات فوراً دون انتظار؟",
      emergencyIntro: "خارج أوقات الاستشارة أو عند ملاحظة أي من علامات الإنذار التالية، يُرجى التوجه فوراً إلى أقرب قسم لمستعجلات الولادة.",
      emergencySignsTitle: "علامات تستدعي الفحص الطبي العاجل فوراً:",
      emergencySigns: [
        "نزيف مهبلي غزير (أثناء الحمل أو خارجه)",
        "ألم حوضي أو بطني مفاجئ وشديد أو غير معتاد",
        "أثناء الحمل: نزول سائل (اشتباه تمزق كيس الماء)، انقباضات منتظمة قبل أوان الولادة، انخفاض واضح في حركة الجنين، حمى تفوق 38 درجة، صداع شديد أو اضطراب في الرؤية",
        "إغماء، ضيق تنفس مفاجئ، أو حمى مرتفعة بعد الولادة أو بعد إجراء نسائي"
      ],
      callSamu: "الإسعاف الطبي SAMU (141)",
      callAmbulance: "الوقاية المدنية (15)",
      callMaternity: "مستعجلات الولادة"
    },

    footer: {
      addressTitle: "العنوان",
      contactTitle: "التواصل والطوارئ",
      btnWhatsapp: "واتساب",
      btnCabinetFixe: "ثابت العيادة",
      btnPerso: "الهاتف النقال",
      btnClinicUrgence: "الطوارئ",
      btnDirections: "Maps",
      labelWhatsapp: "واتساب العيادة",
      labelCabinetFixe: "الهاتف الثابت للعيادة",
      labelPerso: "الهاتف الشخصي (GSM)",
      labelClinicUrgence: "الهاتف الثابت – الطوارئ",
      actionCall: "اتصال",
      actionWhatsapp: "فتح واتساب",
      actionCopy: "نسخ",
      actionCopied: "تم النسخ ✓",
      qrTitle: "إنستغرام",
      qrHint: "امسحوا الرمز لمتابعة @sanae.melaim",
      hoursShort: "الإثنين – الجمعة: 09:00 – 18:00 · السبت: 09:00 – 13:00",
      linksTitle: "روابط مفيدة",
      whatsappTooltip: "تواصلوا عبر واتساب",
      rights: "جميع الحقوق محفوظة."
    },

    actePage: {
      breadcrumbHome: "الرئيسية",
      breadcrumbActs: "تخصصاتنا",
      whatHeading: "ما الذي تشمله هذه الرعاية الطبية؟",
      pointsHeading: "الفحوصات والخدمات المقدمة في العيادة",
      stepsHeading: "كيف تجري الاستشارة الطبية؟",
      steps: [
        {
          title: "1. استقبال وإنصات في سرية تامة",
          text: "تبدأ الاستشارة بالاستماع الهادئ لتاريخكِ الطبي وأعراضكِ وأسئلتكِ."
        },
        {
          title: "2. فحص سريري أو بالصدى بدقة ولطف",
          text: "يُشرح كل فحص أو كشف بالصدى بوضوح قبل إجرائه مع احترام راحتكِ."
        },
        {
          title: "3. تقرير طبي وخطة متابعة مخصصة",
          text: "تحصلين على شرح مبسط للنتائج وتقرير طبي وخطة علاج أو متابعة واضحة."
        },
        {
          title: "4. مواكبة مستمرة",
          text: "تظل الدكتورة سناء ملايم والسكرتارية رهن إشارتكِ لمتابعة النتائج وتنظيم المواعيد المقبلة."
        }
      ],
      faqHeading: "الأسئلة الشائعة",
      otherActsHeading: "اكتشفي باقي التخصصات",
      bookCta: "استشارة بموعد"
    },

    reviews: {
      eyebrow: "آراء المريضات",
      title: "انطباعات مريضات العيادة",
      clinicLabel: "عيادة الدكتورة سناء ملايم",
      summaryNote: "آراء وتجارب المريضات · المدينة الجديدة، فاس",
      writeCta: "اكتبي تقييماً",
      prevLabel: "الرأي السابق",
      nextLabel: "الرأي التالي",
      /* أمثلة للعرض تُستبدل لاحقاً بالتقييمات الحقيقية للمريضات على خرائط غوغل */
      items: [
        {
          initials: "س.ب",
          author: "سلمى ب.",
          context: "متابعة الحمل",
          text: "طبيبة منصتة ولطيفة ومطمئنة طوال فترة متابعة حملي. تشرح كل فحص بالصدى بوضوح وهدوء، والعيادة مريحة ونظيفة جداً."
        },
        {
          initials: "م.أ",
          author: "مريم أ.",
          context: "الفحص بالصدى والاستشارة",
          text: "استقبال ممتاز من السكرتارية ورعاية طبية مهنية عالية. الدكتورة سناء ملايم تمنح الوقت الكافي للإجابة عن كل التساؤلات."
        },
        {
          initials: "ك.ع",
          author: "كنزة ع.",
          context: "متابعة نسائية",
          text: "استشارة في الموعد المحدد بالمدينة الجديدة في أجواء هادئة تحترم الخصوصية، مع تجهيزات حديثة واهتمام كبير."
        },
        {
          initials: "ن.ح",
          author: "نادية ح.",
          context: "التنظير المهبلي والوقاية",
          text: "كنت متخوفة قبل فحص التنظير المهبلي، لكن الدكتورة ملايم طمأنتني منذ اللحظة الأولى بلطفها ودقتها."
        }
      ]
    },

    floatingCta: "حجز موعد"
  }
};
