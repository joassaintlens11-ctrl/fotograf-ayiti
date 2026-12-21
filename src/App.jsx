import React, { useEffect, useState } from "react";
import {
  Camera,
  MapPin,
  Phone,
  PlusCircle,
  LogOut,
  CheckCircle,
  Send,
  Trash2,
  Radio,
  Share2,
  ArrowLeft,
  Bell,
  UserPlus,
  UserCheck,
  BadgeCheck,
  ShieldCheck,
  Heart,
  Eye,
  Globe,
  Search,
  Calendar,
  Flame,
  Star,
  Plus,
} from "lucide-react";
import { supabase } from "./supabase";
import AuthPage from "./AuthPage";
import "./styles.css";

const UI_COPY = {
  fr: {
    langNames: { fr: "FR", en: "EN", es: "ES" },
    nav: {
      explore: "Explorer les photographes",
      worksByCategory: "Travaux par catégorie",
      photoShop: "Boutique Photos",
      news: "Nouvelles",
      updates: "Actus & Appareils",
      marketplace: "Matériel à vendre",
      myLiveSpace: "Mon Espace Live",
      signOut: "Se déconnecter",
      photographerSpace: "Espace Photographe",
      toggleMenu: "Ouvrir ou fermer le menu",
    },
    notifications: {
      title: "Notifications",
      markAllRead: "Tout marquer lu",
      empty:
        "Aucune notification pour le moment. Cliquez sur « Suivre » sur un photographe pour recevoir ses nouveautés.",
    },
    footer: {
      tagline:
        "Le réseau mondial des photographes haïtiens — répertoire en temps réel, portfolios, boutique photos et marché matériel en Haïti et dans la diaspora.",
      contactLabel: "Contact :",
      quickNav: "Navigation rapide",
      officialNetworks: "Réseaux officiels",
      rights: "Haïti & Diaspora. Tous droits réservés.",
      ipNotice:
        "Les œuvres et photographies restent la propriété intellectuelle de leurs auteurs respectifs — reproduction non autorisée interdite.",
    },
    countries: {
      "Haïti": "Haïti",
      "États-Unis": "États-Unis",
      Canada: "Canada",
      France: "France",
      "République dominicaine": "République dominicaine",
      "Chili / Brésil / Autre": "Chili / Brésil / Autre",
      "Diaspora / International": "Diaspora / International",
    },
    cities: {
      "Port-au-Prince": "Port-au-Prince",
      "Pétion-Ville": "Pétion-Ville",
      Delmas: "Delmas",
      Tabarre: "Tabarre",
      Carrefour: "Carrefour",
      "Léogâne": "Léogâne",
      Jacmel: "Jacmel",
      "Cap-Haïtien": "Cap-Haïtien",
      "Les Cayes": "Les Cayes",
      "Gonaïves": "Gonaïves",
      "Saint-Marc": "Saint-Marc",
      "Jérémie": "Jérémie",
      Hinche: "Hinche",
      "Fort-Liberté": "Fort-Liberté",
      Ouanaminthe: "Ouanaminthe",
      Miami: "Miami",
      "Fort Lauderdale": "Fort Lauderdale",
      "West Palm Beach": "West Palm Beach",
      Orlando: "Orlando",
      "New York": "New York",
      Brooklyn: "Brooklyn",
      Boston: "Boston",
      Atlanta: "Atlanta",
      "Washington D.C.": "Washington D.C.",
      Chicago: "Chicago",
      Houston: "Houston",
      "Los Angeles": "Los Angeles",
      "Montréal": "Montréal",
      Laval: "Laval",
      Ottawa: "Ottawa",
      Gatineau: "Gatineau",
      "Québec": "Québec",
      Toronto: "Toronto",
      Paris: "Paris",
      "Saint-Denis": "Saint-Denis",
      Lyon: "Lyon",
      Marseille: "Marseille",
      Bordeaux: "Bordeaux",
      "Guadeloupe / Martinique": "Guadeloupe / Martinique",
      "Saint-Domingue": "Saint-Domingue",
      Santiago: "Santiago",
      "Punta Cana": "Punta Cana",
      "Puerto Plata": "Puerto Plata",
      "Santiago (Chili)": "Santiago (Chili)",
      "São Paulo": "São Paulo",
      "Rio de Janeiro": "Rio de Janeiro",
      "Nassau (Bahamas)": "Nassau (Bahamas)",
      "Providenciales (Turks & Caicos)": "Providenciales (Turks & Caicos)",
    },
    genders: {
      Homme: "Homme",
      Femme: "Femme",
      "Non précisé": "Non précisé",
    },
    categories: {
      Tous: "Tous",
      Portrait: "Portrait",
      Mariage: "Mariage",
      "Événementiel": "Événementiel",
      "Mode / Studio": "Mode / Studio",
      "Produit / Business": "Produit / Business",
    },
    formats: {
      "Fichier numérique HD": "Fichier numérique HD",
      "Tirage photo (Print)": "Tirage photo (Print)",
      "Licence / Presse": "Licence / Presse",
    },
    postTypes: {
      portrait_photographe: "Photographe haïtien",
      activite_recente: "Activité récente",
      a_venir: "À venir",
    },
    blueBadgeOffer: "Abonnement Badge Bleu — 50 $ USD / an",
    moncashInfo:
      "MonCash / Zelle / PayPal — Confirmez votre référence de paiement sur WhatsApp",
    home: {
      heroTitlePrefix: "Le réseau mondial des photographes haïtiens",
      heroTitleAccent: "disponibles en temps réel",
      heroSubtitle:
        "En Haïti comme dans la diaspora (États-Unis, Canada, France, Caraïbes) : explorez les portfolios par ville et réservez un photographe sur place.",
      searchPlaceholder: "Nom, studio ou spécialité...",
      allCountries: "Tous les pays (Haïti & Monde)",
      otherDestinations: "Autres destinations",
      allCitiesCountry: "Toutes les villes",
      allCitiesRealtime: "Toutes les villes (Temps réel)",
      eventTypePlaceholder: "Type d'événement...",
      availableNow: "Disponibles maintenant",
      searchBtn: "Rechercher",
      trendingTitle: "Tendances & Réservations Rapides",
      storiesTitle: "Stories en direct (Haïti & Diaspora)",
      createStory: "Créer Story",
      publish: "Publier",
      login: "Connexion",
      featuredTitle: "Photographes haïtiens à la une",
      onlineAvailable: "En ligne / Disponible",
      busy: "Occupé",
      onlineDot: "En ligne / Disponible",
      busyDot: "Occupé",
      startingAt: "À partir de",
      subscriberSingle: "abonné",
      subscriberPlural: "abonnés",
      defaultSpecialty: "Portrait & Événementiel",
      defaultStatusNote: "Disponible pour shooting",
      addressZone: "Adresse / Zone :",
      blueBadgeVerified: "Badge Bleu Vérifié",
      activeShop: "Boutique active",
      shopBtn: "Boutique",
      viewPage: "Voir page",
      follow: "Suivre",
      following: "Abonné",
      unfollowTitle: "Ne plus suivre",
      followTitle: "Suivre ce photographe",
      whatsappTitle: "Contacter sur WhatsApp",
      shareTitle: "Partager ce profil",
      bookBtn: "Réserver",
      waGreetingPrefix: "Bonjour",
      waGreetingMiddle: ", j'ai vu votre profil sur FotografAyiti (présent à",
      waGreetingSuffix: ") et j'aimerais réserver une prestation photo.",
      shareProfileTextPrefix: "Découvrez",
      shareProfileTextSuffix: "sur FotografAyiti",
    },
    profile: {
      back: "Retour",
      notFound: "Profil photographe introuvable.",
      coverAltPrefix: "Couverture de",
      blueBadgeVerified: "Badge Bleu Vérifié",
      addressLabel: "Adresse :",
      startingAt: "À partir de",
      reviewSingle: "avis",
      reviewPlural: "avis",
      follow: "Suivre",
      following: "Abonné",
      whatsappDirect: "WhatsApp direct",
      share: "Partager",
      bankLabel: "Banque / Virement :",
      mobilePayLabel: "MonCash / Zelle / PayPal :",
      portfolioTitle: "Portfolio",
      noWorksCategory: "Aucune photo dans cette catégorie pour ce photographe.",
      likeSingle: "Like",
      likePlural: "Likes",
      viewSingle: "vue",
      viewPlural: "vues",
      photosForSaleTitle: "Photos en vente",
      noPhotosForSale: "Aucune photo mise en vente pour le moment.",
      sold: "Vendu",
      buyWhatsapp: "Acheter via WhatsApp",
      gearForSaleTitle: "Matériel en vente",
      noGearForSale: "Aucun matériel en vente publié par ce photographe.",
      contactWhatsapp: "Contacter sur WhatsApp",
      bookThisPhotographer: "Réserver ce photographe",
      bookingSent: "Votre demande a bien été envoyée au photographe !",
      yourName: "Votre nom",
      yourWhatsapp: "Votre numéro WhatsApp (avec indicatif pays)",
      bookingDetails: "Détails (type de shooting, ville, lieu, heure...)",
      sendRequest: "Envoyer la demande",
      clientReviewsTitle: "Avis des clients",
      noReviews:
        "Aucun avis pour le moment. Soyez le premier à partager votre expérience.",
      leaveReviewTitle: "Laisser un avis",
      rating5: "★★★★★ (5/5 - Excellent)",
      rating4: "★★★★☆ (4/5 - Très bien)",
      rating3: "★★★☆☆ (3/5 - Bien)",
      rating2: "★★☆☆☆ (2/5 - Moyen)",
      rating1: "★☆☆☆☆ (1/5 - Insuffisant)",
      reviewCommentPlaceholder: "Votre avis sur la prestation...",
      sending: "Envoi...",
      publishReview: "Publier l'avis",
      reviewSuccess: "Merci ! Votre avis est maintenant visible.",
    },
    worksPage: {
      title: "Travaux des photographes par catégorie",
      subtitle:
        "Les œuvres des photographes avec Badge Bleu sont mises en avant en tête du fil.",
      featuredPrefix: "À la une",
      byPrefix: "Par",
      viewAndBook: "Voir page & Réserver",
    },
    shopPage: {
      title: "Boutique Photos — Images en vente par nos photographes",
      subtitle:
        "Achetez des fichiers HD, tirages ou licences par paiement direct (MonCash, Zelle, PayPal ou virement) avec confirmation sur WhatsApp.",
      allFormats: "Tous les formats",
      allCities: "Toutes les villes (Haïti & Monde)",
      activeOnly: "Photographes actifs uniquement",
      sold: "Vendu",
      featuredPrefix: "À la une",
      byPrefix: "Par",
      activePhotographer: "Photographe actif",
      bankShort: "Banque :",
      mobileShort: "MonCash / Zelle / PayPal :",
      buyWhatsapp: "Acheter via WhatsApp",
      relist: "Remettre dispo",
      markSold: "Marquer vendu",
    },
    newsPage: {
      title: "Nouvelles & Médias — Photographie Haïtienne",
      subtitle:
        "Portraits de photographes haïtiens d’Haïti et de la diaspora, activités récentes et événements à venir.",
      proposeNews: "Proposer une nouvelle",
      closeForm: "Fermer le formulaire",
      filterAll: "Tous",
      filterPhotographers: "Photographes haïtiens",
      filterRecent: "Activités récentes",
      filterUpcoming: "À venir",
      assistantLabel:
        "Assistant de rédaction rapide (notes brutes → mise en forme automatisée)",
      assistantPlaceholder:
        "Ex: expo photo jacmel ou miami samedi 15h, entrée gratuite, tirages disponibles...",
      structureBtn: "Structurer mes notes en 1 clic",
      titlePlaceholder: "Titre de la nouvelle ou de l'activité",
      recentActivityOpt: "Activité récente",
      upcomingOpt: "À venir (Événement / Agenda)",
      portraitOpt: "Photographe haïtien",
      writerPlaceholder: "Votre nom (contributeur / rédacteur)",
      creditPlaceholder: "Crédit photo (optionnel)",
      contentPlaceholder: "Texte complet de votre proposition...",
      sending: "Envoi...",
      submitProposal: "Envoyer la proposition",
      proposalSuccess:
        "Merci ! Votre proposition a bien été envoyée pour validation avant publication.",
      dateLabel: "Date :",
      editorialBy: "Rédaction :",
      creditLabel: "Crédit :",
      defaultNewsBadge: "Nouvelle",
    },
    updatesPage: {
      title: "Nouveaux Appareils & Mises à Jour",
      subtitle:
        "Veille automatique conservée pour les visiteurs et les photographes.",
      all: "Tous",
      newDevice: "Nouvel appareil",
      update: "Mise à jour",
      readMore: "Lire l'annonce complète",
    },
    marketPage: {
      title: "Marketplace Matériel Photo",
      subtitle:
        "Achetez ou vendez du matériel photo entre photographes haïtiens en Haïti et dans la diaspora.",
      itemTitlePlaceholder: "Nom du matériel (ex: Canon EOS R6, Godox V1...)",
      catBody: "Boîtier",
      catLens: "Objectif",
      catLighting: "Éclairage / Flash",
      catTripod: "Trépied / Stabilisateur",
      catAccessories: "Accessoires",
      condNew: "Neuf",
      condLikeNew: "Comme neuf",
      condGood: "Bon état",
      condHeavy: "Usage intensif",
      pricePlaceholder: "Prix en USD (ex: 450)",
      whatsappPlaceholder: "Votre WhatsApp (ex: 50937000000 ou 1305...)",
      descPlaceholder: "Description (état, accessoires inclus...)",
      publishing: "Publication...",
      publishAd: "Publier l'annonce",
      loginToSell: "Se connecter pour vendre un matériel",
      allCategories: "Toutes les catégories",
      allCities: "Toutes les villes (Haïti & Monde)",
      sellerLabel: "Vendeur :",
      contactWhatsapp: "Contacter sur WhatsApp",
      relist: "Remettre dispo",
      markSold: "Marquer vendu",
    },
    authPage: {
      signUpTitle: "Créer un compte Photographe",
      signInTitle: "Connexion Photographe",
      signUpSubtitle:
        "Rejoignez le réseau mondial des photographes haïtiens (en Haïti ou dans la diaspora) et vérifiez votre identité par selfie.",
      signInSubtitle:
        "Partagez vos réalisations et indiquez votre ville en temps réel aux clients.",
      fullNamePlaceholder: "Votre nom complet ou nom de studio",
      genderPrefix: "Sexe :",
      whatsappPlaceholder:
        "WhatsApp avec indicatif pays (ex: 50937000000 ou 1305...)",
      countryPrefix: "Pays :",
      otherCityOpt: "Autre ville (Préciser)",
      customCityPlaceholder: "Nom de votre ville actuelle",
      selfieLabel:
        "Scan / Selfie caméra anti-usurpation d'identité (obligatoire)",
      emailPlaceholder: "Adresse email",
      passwordPlaceholder: "Mot de passe",
      processing: "Traitement...",
      createAndVerify: "Créer mon profil & vérifier mon selfie",
      signInBtn: "Se connecter",
      alreadyRegistered: "Déjà inscrit ? Se connecter",
      noAccount: "Pas encore de compte ? Créer un profil",
    },
    dashboard: {
      loading: "Chargement de votre espace photographe...",
      modBadgeTitle:
        "Vérification d'identité (Selfie) & Abonnements Badge Bleu",
      modBadgeSubtitle:
        "Vérifiez le selfie de chaque photographe avant d'activer son Badge Bleu (1 an) ou de le retirer.",
      noBadgeCandidates: "Aucune demande ou selfie à vérifier pour le moment.",
      genderUnspecified: "Sexe non précisé",
      blueBadgeStatusLabel: "Statut Badge Bleu :",
      statusActive: "Actif",
      statusPending: "En attente de validation",
      statusInactive: "Inactif",
      selfieProvided: "Selfie fourni",
      noSelfie: "Pas de selfie",
      activateBadge1y: "Activer Badge Bleu (1 an)",
      removeBadge: "Retirer Badge",
      pendingPostsTitle: "Propositions de nouvelles en attente de validation",
      pendingPostsSubtitle:
        "Relisez les propositions envoyées par les visiteurs et publiez-les en 1 clic.",
      approvePublish: "Publier",
      delete: "Supprimer",
      badgeSectionTitle: "Badge Bleu Vérifié & Mise en Avant Prioritaire",
      badgeSectionDescPrefix: "Avec le Badge Bleu, votre profil et vos œuvres passent en tête du fil et de la boutique (Haïti & Diaspora).",
      paymentLabel: "Paiement :",
      currentStatusLabel: "Statut actuel :",
      statusBadgeActive: "Badge Bleu ACTIF (Mis en avant dans le fil)",
      statusBadgePending: "Demande envoyée (en attente de confirmation paiement)",
      statusBadgeStandard: "Compte standard",
      badgeActiveBtn: "Badge Bleu Actif",
      requestAlreadySentBtn: "Demande déjà envoyée",
      requestBadgeBtn: "Demander mon Badge Bleu (50 $ / an)",
      confirmWhatsappBtn: "Confirmer le paiement sur WhatsApp",
      selfieVerifyLabel:
        "Selfie de vérification d'identité (anti-usurpation d'identité)",
      uploadingSelfie: "Envoi selfie...",
      updateSelfieBtn: "Mettre à jour mon selfie",
      personalInfoTitle:
        "Informations Personnelles, Sexe & Paiements (MonCash / Zelle / PayPal / Banque)",
      personalInfoSubtitle:
        "Renseignez vos informations et vos moyens de paiement locaux ou internationaux pour vos clients en Haïti et dans la diaspora.",
      fullNameLabel: "Nom complet",
      studioNameLabel: "Nom du studio",
      genderLabel: "Sexe",
      whatsappLabel: "WhatsApp (avec indicatif pays)",
      specialtyLabel: "Spécialité",
      bankLabel: "Banque / Virement (Haïti ou International)",
      mobilePayLabel:
        "Paiement mobile / Diaspora (MonCash, Zelle, PayPal, CashApp, Interac)",
      saving: "Enregistrement...",
      savePersonalInfoBtn: "Enregistrer mes informations",
      liveStatusTitle: "Statut & Localisation en Temps Réel (Haïti & Monde)",
      liveStatusSubtitle:
        "Mettez à jour votre ville actuelle (que vous soyez en Haïti ou en déplacement dans la diaspora) pour apparaître en temps réel.",
      currentCityLabel: "Ville actuelle",
      otherWorldCityLabel: "Ou saisir une autre ville du monde",
      otherWorldCityPlaceholder: "Ex: Tampa, Lyon, Santiago...",
      availabilityLabel: "Disponibilité",
      availableNowOpt: "Disponible maintenant (En direct)",
      busyOpt: "Occupé / Indisponible",
      quickNoteLabel: "Message rapide",
      addressLabel: "Adresse / Quartier",
      startingPriceLabel: "Tarif de départ (USD)",
      avatarLabel: "Photo de profil",
      saveAvatarBtn: "Enregistrer la photo de profil",
      coverLabel: "Photo de couverture du profil",
      saveCoverBtn: "Enregistrer la photo de couverture",
      uploadWorkTitle: "Publier une photo dans mon portfolio",
      workTitlePlaceholder: "Titre ou style de la photo (ex: Studio lumière douce)",
      sendingWork: "Envoi...",
      addToPortfolioBtn: "Ajouter au portfolio",
      sellPhotoTitle: "Mettre une image en vente (Boutique Photos)",
      sellPhotoSubtitle:
        "Proposez vos photos à l'achat (fichier numérique HD, tirage ou licence) avec paiement local ou international et confirmation sur WhatsApp.",
      saleTitlePlaceholder: "Titre de l'image (ex: Coucher de soleil à Jacmel)",
      salePricePlaceholder: "Prix en USD (ex: 25)",
      saleDescPlaceholder: "Détails (résolution, dimensions, usage...)",
      putPhotoOnSaleBtn: "Mettre l'image en vente",
      editorialTitle: "Rédaction & Publication — Nouvelles / Activités / Flyers",
      editorialSubtitle:
        "Utilisez l'assistant en 1 clic à partir de vos notes brutes, puis ajoutez vos photos ou flyers et publiez.",
      editorialAssistantLabel:
        "Assistant de rédaction rapide (notes brutes → article structuré en 1 clic)",
      editorialNotesPlaceholder: "Collez vos idées ou notes brutes ici...",
      transformNotesBtn: "Transformer mes notes en 1 clic",
      editorialTitlePlaceholder:
        "Titre de la nouvelle, du portrait ou de l'événement",
      portraitOptLong: "Photographe haïtien (Haïti ou Diaspora)",
      recentOpt: "Activité récente",
      upcomingOptLong: "À venir (Événement / Agenda)",
      writerNamePlaceholder: "Nom du rédacteur",
      outletPlaceholder: "Média / Rubrique (optionnel)",
      editorialContentPlaceholder:
        "Texte complet de la nouvelle, informations sur le photographe ou détails de l'activité...",
      editorialMediaLabel:
        "Photo(s) de l'activité ou flyer (1 photo ou sélection multiple)",
      creditPlaceholder: "Crédit photo / flyer (ex: Photo : ... / Flyer : ...)",
      uploadingMedia: "Envoi des images/flyers en cours...",
      removeImageTitle: "Retirer cette image",
      publishImmediately: "Publier immédiatement (Admin)",
      publishNewsBtn: "Publier la nouvelle",
      saveDraftBtn: "Enregistrer en brouillon",
      writerPrefix: "Rédacteur :",
      photoSingle: "photo",
      photoPlural: "photos",
      publishedLabel: "Publié",
      draftLabel: "Brouillon",
      inquiriesTitle: "Demandes de prestations reçues",
      noInquiries: "Aucune demande pour le moment.",
      whatsappShort: "WhatsApp :",
      cityShort: "Ville :",
      dateShort: "Date :",
    },
  },
  en: {
    langNames: { fr: "FR", en: "EN", es: "ES" },
    nav: {
      explore: "Explore Photographers",
      worksByCategory: "Works by Category",
      photoShop: "Photo Shop",
      news: "News",
      updates: "Gear & Updates",
      marketplace: "Gear Marketplace",
      myLiveSpace: "My Live Space",
      signOut: "Sign out",
      photographerSpace: "Photographer Space",
      toggleMenu: "Toggle navigation menu",
    },
    notifications: {
      title: "Notifications",
      markAllRead: "Mark all read",
      empty:
        "No notifications yet. Click “Follow” on a photographer to get their latest updates.",
    },
    footer: {
      tagline:
        "The global network of Haitian photographers — real-time directory, portfolios, photo shop, and gear marketplace in Haiti and the diaspora.",
      contactLabel: "Contact:",
      quickNav: "Quick Navigation",
      officialNetworks: "Official Channels",
      rights: "Haiti & Diaspora. All rights reserved.",
      ipNotice:
        "Artworks and photographs remain the intellectual property of their respective authors — unauthorized reproduction is prohibited.",
    },
    countries: {
      "Haïti": "Haiti",
      "États-Unis": "United States",
      Canada: "Canada",
      France: "France",
      "République dominicaine": "Dominican Republic",
      "Chili / Brésil / Autre": "Chile / Brazil / Other",
      "Diaspora / International": "Diaspora / International",
    },
    cities: {
      "Port-au-Prince": "Port-au-Prince",
      "Pétion-Ville": "Pétion-Ville",
      Delmas: "Delmas",
      Tabarre: "Tabarre",
      Carrefour: "Carrefour",
      "Léogâne": "Léogâne",
      Jacmel: "Jacmel",
      "Cap-Haïtien": "Cap-Haïtien",
      "Les Cayes": "Les Cayes",
      "Gonaïves": "Gonaïves",
      "Saint-Marc": "Saint-Marc",
      "Jérémie": "Jérémie",
      Hinche: "Hinche",
      "Fort-Liberté": "Fort-Liberté",
      Ouanaminthe: "Ouanaminthe",
      Miami: "Miami",
      "Fort Lauderdale": "Fort Lauderdale",
      "West Palm Beach": "West Palm Beach",
      Orlando: "Orlando",
      "New York": "New York",
      Brooklyn: "Brooklyn",
      Boston: "Boston",
      Atlanta: "Atlanta",
      "Washington D.C.": "Washington D.C.",
      Chicago: "Chicago",
      Houston: "Houston",
      "Los Angeles": "Los Angeles",
      "Montréal": "Montreal",
      Laval: "Laval",
      Ottawa: "Ottawa",
      Gatineau: "Gatineau",
      "Québec": "Quebec City",
      Toronto: "Toronto",
      Paris: "Paris",
      "Saint-Denis": "Saint-Denis",
      Lyon: "Lyon",
      Marseille: "Marseille",
      Bordeaux: "Bordeaux",
      "Guadeloupe / Martinique": "Guadeloupe / Martinique",
      "Saint-Domingue": "Santo Domingo",
      Santiago: "Santiago",
      "Punta Cana": "Punta Cana",
      "Puerto Plata": "Puerto Plata",
      "Santiago (Chili)": "Santiago (Chile)",
      "São Paulo": "São Paulo",
      "Rio de Janeiro": "Rio de Janeiro",
      "Nassau (Bahamas)": "Nassau (Bahamas)",
      "Providenciales (Turks & Caicos)": "Providenciales (Turks & Caicos)",
    },
    genders: {
      Homme: "Male",
      Femme: "Female",
      "Non précisé": "Unspecified",
    },
    categories: {
      Tous: "All",
      Portrait: "Portrait",
      Mariage: "Wedding",
      "Événementiel": "Events",
      "Mode / Studio": "Fashion / Studio",
      "Produit / Business": "Product / Business",
    },
    formats: {
      "Fichier numérique HD": "HD Digital File",
      "Tirage photo (Print)": "Photo Print",
      "Licence / Presse": "License / Press",
    },
    postTypes: {
      portrait_photographe: "Haitian Photographer",
      activite_recente: "Recent Activity",
      a_venir: "Upcoming",
    },
    blueBadgeOffer: "Blue Badge Subscription — $50 USD / year",
    moncashInfo:
      "MonCash / Zelle / PayPal — Confirm your payment reference on WhatsApp",
    home: {
      heroTitlePrefix: "The global network of Haitian photographers",
      heroTitleAccent: "available in real time",
      heroSubtitle:
        "In Haiti and across the diaspora (United States, Canada, France, Caribbean): explore portfolios by city and book a photographer locally.",
      searchPlaceholder: "Name, studio, or specialty...",
      allCountries: "All countries (Haiti & World)",
      otherDestinations: "Other destinations",
      allCitiesCountry: "All cities",
      allCitiesRealtime: "All cities (Real time)",
      eventTypePlaceholder: "Event type...",
      availableNow: "Available now",
      searchBtn: "Search",
      trendingTitle: "Trending & Quick Bookings",
      storiesTitle: "Live Stories (Haiti & Diaspora)",
      createStory: "Create Story",
      publish: "Post",
      login: "Sign in",
      featuredTitle: "Featured Haitian Photographers",
      onlineAvailable: "Online / Available",
      busy: "Busy",
      onlineDot: "Online / Available",
      busyDot: "Busy",
      startingAt: "Starting at",
      subscriberSingle: "follower",
      subscriberPlural: "followers",
      defaultSpecialty: "Portrait & Events",
      defaultStatusNote: "Available for shoots",
      addressZone: "Address / Area:",
      blueBadgeVerified: "Verified Blue Badge",
      activeShop: "Active shop",
      shopBtn: "Shop",
      viewPage: "View page",
      follow: "Follow",
      following: "Following",
      unfollowTitle: "Unfollow",
      followTitle: "Follow this photographer",
      whatsappTitle: "Message on WhatsApp",
      shareTitle: "Share this profile",
      bookBtn: "Book",
      waGreetingPrefix: "Hello",
      waGreetingMiddle: ", I saw your profile on FotografAyiti (in",
      waGreetingSuffix: ") and would like to book a photo session.",
      shareProfileTextPrefix: "Discover",
      shareProfileTextSuffix: "on FotografAyiti",
    },
    profile: {
      back: "Back",
      notFound: "Photographer profile not found.",
      coverAltPrefix: "Cover of",
      blueBadgeVerified: "Verified Blue Badge",
      addressLabel: "Address:",
      startingAt: "Starting at",
      reviewSingle: "review",
      reviewPlural: "reviews",
      follow: "Follow",
      following: "Following",
      whatsappDirect: "Direct WhatsApp",
      share: "Share",
      bankLabel: "Bank / Wire:",
      mobilePayLabel: "MonCash / Zelle / PayPal:",
      portfolioTitle: "Portfolio",
      noWorksCategory: "No photos in this category for this photographer.",
      likeSingle: "Like",
      likePlural: "Likes",
      viewSingle: "view",
      viewPlural: "views",
      photosForSaleTitle: "Photos for Sale",
      noPhotosForSale: "No photos listed for sale right now.",
      sold: "Sold",
      buyWhatsapp: "Buy via WhatsApp",
      gearForSaleTitle: "Gear for Sale",
      noGearForSale: "No gear listed for sale by this photographer.",
      contactWhatsapp: "Contact on WhatsApp",
      bookThisPhotographer: "Book this photographer",
      bookingSent: "Your request has been sent to the photographer!",
      yourName: "Your name",
      yourWhatsapp: "Your WhatsApp number (with country code)",
      bookingDetails: "Details (shoot type, city, venue, time...)",
      sendRequest: "Send request",
      clientReviewsTitle: "Client Reviews",
      noReviews: "No reviews yet. Be the first to share your experience.",
      leaveReviewTitle: "Leave a review",
      rating5: "★★★★★ (5/5 - Excellent)",
      rating4: "★★★★☆ (4/5 - Very good)",
      rating3: "★★★☆☆ (3/5 - Good)",
      rating2: "★★☆☆☆ (2/5 - Fair)",
      rating1: "★☆☆☆☆ (1/5 - Poor)",
      reviewCommentPlaceholder: "Your review of the service...",
      sending: "Sending...",
      publishReview: "Publish review",
      reviewSuccess: "Thank you! Your review is now live.",
    },
    worksPage: {
      title: "Photographers' Works by Category",
      subtitle:
        "Works from Blue Badge photographers are highlighted at the top of the feed.",
      featuredPrefix: "Featured",
      byPrefix: "By",
      viewAndBook: "View page & Book",
    },
    shopPage: {
      title: "Photo Shop — Images for Sale by Our Photographers",
      subtitle:
        "Buy HD digital files, prints, or licenses via direct payment (MonCash, Zelle, PayPal, or wire) with confirmation on WhatsApp.",
      allFormats: "All formats",
      allCities: "All cities (Haiti & World)",
      activeOnly: "Active photographers only",
      sold: "Sold",
      featuredPrefix: "Featured",
      byPrefix: "By",
      activePhotographer: "Active photographer",
      bankShort: "Bank:",
      mobileShort: "MonCash / Zelle / PayPal:",
      buyWhatsapp: "Buy via WhatsApp",
      relist: "Relist",
      markSold: "Mark sold",
    },
    newsPage: {
      title: "News & Media — Haitian Photography",
      subtitle:
        "Profiles of Haitian photographers in Haiti and the diaspora, recent activities, and upcoming events.",
      proposeNews: "Submit news",
      closeForm: "Close form",
      filterAll: "All",
      filterPhotographers: "Haitian photographers",
      filterRecent: "Recent activities",
      filterUpcoming: "Upcoming",
      assistantLabel:
        "Quick writing assistant (raw notes → automated formatting)",
      assistantPlaceholder:
        "Ex: photo exhibit in Jacmel or Miami Saturday 3pm, free entry, prints available...",
      structureBtn: "Structure notes in 1 click",
      titlePlaceholder: "Title of the news item or activity",
      recentActivityOpt: "Recent activity",
      upcomingOpt: "Upcoming (Event / Schedule)",
      portraitOpt: "Haitian photographer",
      writerPlaceholder: "Your name (contributor / writer)",
      creditPlaceholder: "Photo credit (optional)",
      contentPlaceholder: "Full text of your submission...",
      sending: "Sending...",
      submitProposal: "Submit proposal",
      proposalSuccess:
        "Thank you! Your proposal has been submitted for review before publication.",
      dateLabel: "Date:",
      editorialBy: "Written by:",
      creditLabel: "Credit:",
      defaultNewsBadge: "News",
    },
    updatesPage: {
      title: "New Gear & Updates",
      subtitle:
        "Automated watch kept available for visitors and photographers.",
      all: "All",
      newDevice: "New gear",
      update: "Update",
      readMore: "Read full announcement",
    },
    marketPage: {
      title: "Photo Gear Marketplace",
      subtitle:
        "Buy or sell camera gear among Haitian photographers in Haiti and the diaspora.",
      itemTitlePlaceholder: "Gear name (e.g., Canon EOS R6, Godox V1...)",
      catBody: "Camera Body",
      catLens: "Lens",
      catLighting: "Lighting / Flash",
      catTripod: "Tripod / Gimbal",
      catAccessories: "Accessories",
      condNew: "New",
      condLikeNew: "Like new",
      condGood: "Good condition",
      condHeavy: "Heavy use",
      pricePlaceholder: "Price in USD (e.g., 450)",
      whatsappPlaceholder: "Your WhatsApp (e.g., 50937000000 or 1305...)",
      descPlaceholder: "Description (condition, included accessories...)",
      publishing: "Publishing...",
      publishAd: "Publish listing",
      loginToSell: "Sign in to sell gear",
      allCategories: "All categories",
      allCities: "All cities (Haiti & World)",
      sellerLabel: "Seller:",
      contactWhatsapp: "Contact on WhatsApp",
      relist: "Relist",
      markSold: "Mark sold",
    },
    authPage: {
      signUpTitle: "Create a Photographer Account",
      signInTitle: "Photographer Sign In",
      signUpSubtitle:
        "Join the global network of Haitian photographers (in Haiti or the diaspora) and verify your identity with a selfie.",
      signInSubtitle:
        "Share your work and show your real-time city to clients.",
      fullNamePlaceholder: "Your full name or studio name",
      genderPrefix: "Gender:",
      whatsappPlaceholder:
        "WhatsApp with country code (e.g., 50937000000 or 1305...)",
      countryPrefix: "Country:",
      otherCityOpt: "Other city (Specify)",
      customCityPlaceholder: "Name of your current city",
      selfieLabel:
        "Anti-impersonation camera scan / selfie (required)",
      emailPlaceholder: "Email address",
      passwordPlaceholder: "Password",
      processing: "Processing...",
      createAndVerify: "Create profile & verify selfie",
      signInBtn: "Sign in",
      alreadyRegistered: "Already registered? Sign in",
      noAccount: "Don't have an account? Create a profile",
    },
    dashboard: {
      loading: "Loading your photographer space...",
      modBadgeTitle:
        "Identity Verification (Selfie) & Blue Badge Subscriptions",
      modBadgeSubtitle:
        "Review each photographer's selfie before activating their Blue Badge (1 year) or removing it.",
      noBadgeCandidates: "No requests or selfies to review right now.",
      genderUnspecified: "Gender unspecified",
      blueBadgeStatusLabel: "Blue Badge status:",
      statusActive: "Active",
      statusPending: "Pending approval",
      statusInactive: "Inactive",
      selfieProvided: "Selfie provided",
      noSelfie: "No selfie",
      activateBadge1y: "Activate Blue Badge (1 yr)",
      removeBadge: "Remove Badge",
      pendingPostsTitle: "News submissions pending approval",
      pendingPostsSubtitle:
        "Review visitor submissions and publish them in 1 click.",
      approvePublish: "Publish",
      delete: "Delete",
      badgeSectionTitle: "Verified Blue Badge & Priority Spotlight",
      badgeSectionDescPrefix:
        "With the Blue Badge, your profile and work appear at the top of the feed and shop (Haiti & Diaspora).",
      paymentLabel: "Payment:",
      currentStatusLabel: "Current status:",
      statusBadgeActive: "Blue Badge ACTIVE (Featured in feed)",
      statusBadgePending: "Request sent (awaiting payment confirmation)",
      statusBadgeStandard: "Standard account",
      badgeActiveBtn: "Blue Badge Active",
      requestAlreadySentBtn: "Request already sent",
      requestBadgeBtn: "Request Blue Badge ($50 / yr)",
      confirmWhatsappBtn: "Confirm payment on WhatsApp",
      selfieVerifyLabel:
        "Identity verification selfie (anti-impersonation)",
      uploadingSelfie: "Uploading selfie...",
      updateSelfieBtn: "Update my selfie",
      personalInfoTitle:
        "Personal Info, Gender & Payments (MonCash / Zelle / PayPal / Bank)",
      personalInfoSubtitle:
        "Add your details and local or international payment methods for clients in Haiti and the diaspora.",
      fullNameLabel: "Full name",
      studioNameLabel: "Studio name",
      genderLabel: "Gender",
      whatsappLabel: "WhatsApp (with country code)",
      specialtyLabel: "Specialty",
      bankLabel: "Bank / Wire (Haiti or International)",
      mobilePayLabel:
        "Mobile payment / Diaspora (MonCash, Zelle, PayPal, CashApp, Interac)",
      saving: "Saving...",
      savePersonalInfoBtn: "Save my information",
      liveStatusTitle: "Real-Time Status & Location (Haiti & World)",
      liveStatusSubtitle:
        "Update your current city (whether in Haiti or traveling in the diaspora) to appear in real time.",
      currentCityLabel: "Current city",
      otherWorldCityLabel: "Or enter another city worldwide",
      otherWorldCityPlaceholder: "E.g., Tampa, Lyon, Santiago...",
      availabilityLabel: "Availability",
      availableNowOpt: "Available now (Live)",
      busyOpt: "Busy / Unavailable",
      quickNoteLabel: "Quick status note",
      addressLabel: "Address / Neighborhood",
      startingPriceLabel: "Starting price (USD)",
      avatarLabel: "Profile photo",
      saveAvatarBtn: "Save profile photo",
      coverLabel: "Profile cover photo",
      saveCoverBtn: "Save cover photo",
      uploadWorkTitle: "Publish a photo to my portfolio",
      workTitlePlaceholder: "Photo title or style (e.g., Soft light studio)",
      sendingWork: "Uploading...",
      addToPortfolioBtn: "Add to portfolio",
      sellPhotoTitle: "List an image for sale (Photo Shop)",
      sellPhotoSubtitle:
        "Offer your photos for purchase (HD digital file, print, or license) with local or international payment and WhatsApp confirmation.",
      saleTitlePlaceholder: "Image title (e.g., Sunset in Jacmel)",
      salePricePlaceholder: "Price in USD (e.g., 25)",
      saleDescPlaceholder: "Details (resolution, dimensions, usage...)",
      putPhotoOnSaleBtn: "List image for sale",
      editorialTitle: "Writing & Publishing — News / Activities / Flyers",
      editorialSubtitle:
        "Use the 1-click assistant from your raw notes, then add photos or flyers and publish.",
      editorialAssistantLabel:
        "Quick writing assistant (raw notes → structured article in 1 click)",
      editorialNotesPlaceholder: "Paste your ideas or raw notes here...",
      transformNotesBtn: "Transform notes in 1 click",
      editorialTitlePlaceholder:
        "Title of the news item, profile, or event",
      portraitOptLong: "Haitian photographer (Haiti or Diaspora)",
      recentOpt: "Recent activity",
      upcomingOptLong: "Upcoming (Event / Schedule)",
      writerNamePlaceholder: "Writer name",
      outletPlaceholder: "Outlet / Section (optional)",
      editorialContentPlaceholder:
        "Full text of the news item, photographer details, or activity details...",
      editorialMediaLabel:
        "Activity photo(s) or flyer (1 photo or multiple selection)",
      creditPlaceholder: "Photo / flyer credit (e.g., Photo: ... / Flyer: ...)",
      uploadingMedia: "Uploading images/flyers...",
      removeImageTitle: "Remove this image",
      publishImmediately: "Publish immediately (Admin)",
      publishNewsBtn: "Publish news",
      saveDraftBtn: "Save as draft",
      writerPrefix: "Writer:",
      photoSingle: "photo",
      photoPlural: "photos",
      publishedLabel: "Published",
      draftLabel: "Draft",
      inquiriesTitle: "Booking inquiries received",
      noInquiries: "No inquiries yet.",
      whatsappShort: "WhatsApp:",
      cityShort: "City:",
      dateShort: "Date:",
    },
  },
  es: {
    langNames: { fr: "FR", en: "EN", es: "ES" },
    nav: {
      explore: "Explorar fotógrafos",
      worksByCategory: "Trabajos por categoría",
      photoShop: "Tienda de Fotos",
      news: "Noticias",
      updates: "Equipo y Novedades",
      marketplace: "Mercado de Equipo",
      myLiveSpace: "Mi Espacio en Vivo",
      signOut: "Cerrar sesión",
      photographerSpace: "Espacio Fotógrafo",
      toggleMenu: "Abrir o cerrar el menú",
    },
    notifications: {
      title: "Notificaciones",
      markAllRead: "Marcar todo leído",
      empty:
        "Sin notificaciones por ahora. Haz clic en « Seguir » en un fotógrafo para recibir sus novedades.",
    },
    footer: {
      tagline:
        "La red mundial de fotógrafos haitianos — directorio en tiempo real, portafolios, tienda de fotos y mercado de equipo en Haití y la diáspora.",
      contactLabel: "Contacto:",
      quickNav: "Navegación rápida",
      officialNetworks: "Redes oficiales",
      rights: "Haití y Diáspora. Todos los derechos reservados.",
      ipNotice:
        "Las obras y fotografías siguen siendo propiedad intelectual de sus respectivos autores — queda prohibida la reproducción no autorizada.",
    },
    countries: {
      "Haïti": "Haití",
      "États-Unis": "Estados Unidos",
      Canada: "Canadá",
      France: "Francia",
      "République dominicaine": "República Dominicana",
      "Chili / Brésil / Autre": "Chile / Brasil / Otro",
      "Diaspora / International": "Diáspora / Internacional",
    },
    cities: {
      "Port-au-Prince": "Puerto Príncipe",
      "Pétion-Ville": "Pétion-Ville",
      Delmas: "Delmas",
      Tabarre: "Tabarre",
      Carrefour: "Carrefour",
      "Léogâne": "Léogâne",
      Jacmel: "Jacmel",
      "Cap-Haïtien": "Cabo Haitiano",
      "Les Cayes": "Los Cayos",
      "Gonaïves": "Gonaïves",
      "Saint-Marc": "Saint-Marc",
      "Jérémie": "Jérémie",
      Hinche: "Hinche",
      "Fort-Liberté": "Fort-Liberté",
      Ouanaminthe: "Ouanaminthe",
      Miami: "Miami",
      "Fort Lauderdale": "Fort Lauderdale",
      "West Palm Beach": "West Palm Beach",
      Orlando: "Orlando",
      "New York": "Nueva York",
      Brooklyn: "Brooklyn",
      Boston: "Boston",
      Atlanta: "Atlanta",
      "Washington D.C.": "Washington D.C.",
      Chicago: "Chicago",
      Houston: "Houston",
      "Los Angeles": "Los Ángeles",
      "Montréal": "Montreal",
      Laval: "Laval",
      Ottawa: "Ottawa",
      Gatineau: "Gatineau",
      "Québec": "Quebec",
      Toronto: "Toronto",
      Paris: "París",
      "Saint-Denis": "Saint-Denis",
      Lyon: "Lyon",
      Marseille: "Marsella",
      Bordeaux: "Burdeos",
      "Guadeloupe / Martinique": "Guadalupe / Martinica",
      "Saint-Domingue": "Santo Domingo",
      Santiago: "Santiago",
      "Punta Cana": "Punta Cana",
      "Puerto Plata": "Puerto Plata",
      "Santiago (Chili)": "Santiago (Chile)",
      "São Paulo": "São Paulo",
      "Rio de Janeiro": "Río de Janeiro",
      "Nassau (Bahamas)": "Nasáu (Bahamas)",
      "Providenciales (Turks & Caicos)": "Providenciales (Turcas y Caicos)",
    },
    genders: {
      Homme: "Hombre",
      Femme: "Mujer",
      "Non précisé": "No especificado",
    },
    categories: {
      Tous: "Todos",
      Portrait: "Retrato",
      Mariage: "Boda",
      "Événementiel": "Eventos",
      "Mode / Studio": "Moda / Estudio",
      "Produit / Business": "Producto / Negocios",
    },
    formats: {
      "Fichier numérique HD": "Archivo digital HD",
      "Tirage photo (Print)": "Impresión fotográfica",
      "Licence / Presse": "Licencia / Prensa",
    },
    postTypes: {
      portrait_photographe: "Fotógrafo haitiano",
      activite_recente: "Actividad reciente",
      a_venir: "Próximamente",
    },
    blueBadgeOffer: "Suscripción Insignia Azul — $50 USD / año",
    moncashInfo:
      "MonCash / Zelle / PayPal — Confirma tu referencia de pago por WhatsApp",
    home: {
      heroTitlePrefix: "La red mundial de fotógrafos haitianos",
      heroTitleAccent: "disponibles en tiempo real",
      heroSubtitle:
        "En Haití y en la diáspora (Estados Unidos, Canadá, Francia, Caribe): explora portafolios por ciudad y reserva un fotógrafo local.",
      searchPlaceholder: "Nombre, estudio o especialidad...",
      allCountries: "Todos los países (Haití y Mundo)",
      otherDestinations: "Otros destinos",
      allCitiesCountry: "Todas las ciudades",
      allCitiesRealtime: "Todas las ciudades (Tiempo real)",
      eventTypePlaceholder: "Tipo de evento...",
      availableNow: "Disponibles ahora",
      searchBtn: "Buscar",
      trendingTitle: "Tendencias y Reservas Rápidas",
      storiesTitle: "Historias en vivo (Haití y Diáspora)",
      createStory: "Crear Historia",
      publish: "Publicar",
      login: "Iniciar sesión",
      featuredTitle: "Fotógrafos haitianos destacados",
      onlineAvailable: "En línea / Disponible",
      busy: "Ocupado",
      onlineDot: "En línea / Disponible",
      busyDot: "Ocupado",
      startingAt: "Desde",
      subscriberSingle: "seguidor",
      subscriberPlural: "seguidores",
      defaultSpecialty: "Retrato y Eventos",
      defaultStatusNote: "Disponible para sesiones",
      addressZone: "Dirección / Zona:",
      blueBadgeVerified: "Insignia Azul Verificada",
      activeShop: "Tienda activa",
      shopBtn: "Tienda",
      viewPage: "Ver página",
      follow: "Seguir",
      following: "Siguiendo",
      unfollowTitle: "Dejar de seguir",
      followTitle: "Seguir a este fotógrafo",
      whatsappTitle: "Contactar por WhatsApp",
      shareTitle: "Compartir este perfil",
      bookBtn: "Reservar",
      waGreetingPrefix: "Hola",
      waGreetingMiddle: ", vi tu perfil en FotografAyiti (en",
      waGreetingSuffix: ") y me gustaría reservar una sesión de fotos.",
      shareProfileTextPrefix: "Descubre a",
      shareProfileTextSuffix: "en FotografAyiti",
    },
    profile: {
      back: "Volver",
      notFound: "Perfil de fotógrafo no encontrado.",
      coverAltPrefix: "Portada de",
      blueBadgeVerified: "Insignia Azul Verificada",
      addressLabel: "Dirección:",
      startingAt: "Desde",
      reviewSingle: "reseña",
      reviewPlural: "reseñas",
      follow: "Seguir",
      following: "Siguiendo",
      whatsappDirect: "WhatsApp directo",
      share: "Compartir",
      bankLabel: "Banco / Transferencia:",
      mobilePayLabel: "MonCash / Zelle / PayPal:",
      portfolioTitle: "Portafolio",
      noWorksCategory: "No hay fotos en esta categoría para este fotógrafo.",
      likeSingle: "Me gusta",
      likePlural: "Me gusta",
      viewSingle: "vista",
      viewPlural: "vistas",
      photosForSaleTitle: "Fotos en venta",
      noPhotosForSale: "No hay fotos a la venta por el momento.",
      sold: "Vendido",
      buyWhatsapp: "Comprar por WhatsApp",
      gearForSaleTitle: "Equipo en venta",
      noGearForSale: "No hay equipo publicado a la venta por este fotógrafo.",
      contactWhatsapp: "Contactar por WhatsApp",
      bookThisPhotographer: "Reservar a este fotógrafo",
      bookingSent: "¡Tu solicitud se ha enviado al fotógrafo!",
      yourName: "Tu nombre",
      yourWhatsapp: "Tu número de WhatsApp (con código de país)",
      bookingDetails: "Detalles (tipo de sesión, ciudad, lugar, hora...)",
      sendRequest: "Enviar solicitud",
      clientReviewsTitle: "Reseñas de clientes",
      noReviews: "Aún no hay reseñas. Sé el primero en compartir tu experiencia.",
      leaveReviewTitle: "Dejar una reseña",
      rating5: "★★★★★ (5/5 - Excelente)",
      rating4: "★★★★☆ (4/5 - Muy bien)",
      rating3: "★★★☆☆ (3/5 - Bien)",
      rating2: "★★☆☆☆ (2/5 - Regular)",
      rating1: "★☆☆☆☆ (1/5 - Deficiente)",
      reviewCommentPlaceholder: "Tu opinión sobre el servicio...",
      sending: "Enviando...",
      publishReview: "Publicar reseña",
      reviewSuccess: "¡Gracias! Tu reseña ya es visible.",
    },
    worksPage: {
      title: "Trabajos de fotógrafos por categoría",
      subtitle:
        "Las obras de los fotógrafos con Insignia Azul se destacan al inicio del feed.",
      featuredPrefix: "Destacado",
      byPrefix: "Por",
      viewAndBook: "Ver página y Reservar",
    },
    shopPage: {
      title: "Tienda de Fotos — Imágenes en venta por nuestros fotógrafos",
      subtitle:
        "Compra archivos HD, impresiones o licencias mediante pago directo (MonCash, Zelle, PayPal o transferencia) con confirmación por WhatsApp.",
      allFormats: "Todos los formatos",
      allCities: "Todas las ciudades (Haití y Mundo)",
      activeOnly: "Solo fotógrafos activos",
      sold: "Vendido",
      featuredPrefix: "Destacado",
      byPrefix: "Por",
      activePhotographer: "Fotógrafo activo",
      bankShort: "Banco:",
      mobileShort: "MonCash / Zelle / PayPal:",
      buyWhatsapp: "Comprar por WhatsApp",
      relist: "Volver a publicar",
      markSold: "Marcar vendido",
    },
    newsPage: {
      title: "Noticias y Medios — Fotografía Haitiana",
      subtitle:
        "Perfiles de fotógrafos haitianos en Haití y la diáspora, actividades recientes y próximos eventos.",
      proposeNews: "Proponer noticia",
      closeForm: "Cerrar formulario",
      filterAll: "Todos",
      filterPhotographers: "Fotógrafos haitianos",
      filterRecent: "Actividades recientes",
      filterUpcoming: "Próximamente",
      assistantLabel:
        "Asistente de redacción rápida (notas en borrador → formato automático)",
      assistantPlaceholder:
        "Ej: expo foto Jacmel o Miami sábado 15h, entrada gratis, copias disponibles...",
      structureBtn: "Estructurar notas en 1 clic",
      titlePlaceholder: "Título de la noticia o actividad",
      recentActivityOpt: "Actividad reciente",
      upcomingOpt: "Próximamente (Evento / Agenda)",
      portraitOpt: "Fotógrafo haitiano",
      writerPlaceholder: "Tu nombre (colaborador / redactor)",
      creditPlaceholder: "Crédito de foto (opcional)",
      contentPlaceholder: "Texto completo de tu propuesta...",
      sending: "Enviando...",
      submitProposal: "Enviar propuesta",
      proposalSuccess:
        "¡Gracias! Tu propuesta se envió para revisión antes de publicarse.",
      dateLabel: "Fecha:",
      editorialBy: "Redacción:",
      creditLabel: "Crédito:",
      defaultNewsBadge: "Noticia",
    },
    updatesPage: {
      title: "Nuevo Equipo y Novedades",
      subtitle:
        "Seguimiento automático disponible para visitantes y fotógrafos.",
      all: "Todos",
      newDevice: "Nuevo equipo",
      update: "Actualización",
      readMore: "Leer anuncio completo",
    },
    marketPage: {
      title: "Mercado de Equipo Fotográfico",
      subtitle:
        "Compra o vende equipo fotográfico entre fotógrafos haitianos en Haití y la diáspora.",
      itemTitlePlaceholder: "Nombre del equipo (ej: Canon EOS R6, Godox V1...)",
      catBody: "Cámara",
      catLens: "Lente",
      catLighting: "Iluminación / Flash",
      catTripod: "Trípode / Estabilizador",
      catAccessories: "Accesorios",
      condNew: "Nuevo",
      condLikeNew: "Como nuevo",
      condGood: "Buen estado",
      condHeavy: "Uso intensivo",
      pricePlaceholder: "Precio en USD (ej: 450)",
      whatsappPlaceholder: "Tu WhatsApp (ej: 50937000000 o 1305...)",
      descPlaceholder: "Descripción (estado, accesorios incluidos...)",
      publishing: "Publicando...",
      publishAd: "Publicar anuncio",
      loginToSell: "Iniciar sesión para vender equipo",
      allCategories: "Todas las categorías",
      allCities: "Todas las ciudades (Haití y Mundo)",
      sellerLabel: "Vendedor:",
      contactWhatsapp: "Contactar por WhatsApp",
      relist: "Volver a publicar",
      markSold: "Marcar vendido",
    },
    authPage: {
      signUpTitle: "Crear cuenta de Fotógrafo",
      signInTitle: "Iniciar sesión de Fotógrafo",
      signUpSubtitle:
        "Únete a la red mundial de fotógrafos haitianos (en Haití o la diáspora) y verifica tu identidad con una selfie.",
      signInSubtitle:
        "Comparte tu trabajo e indica tu ciudad en tiempo real a los clientes.",
      fullNamePlaceholder: "Tu nombre completo o nombre de estudio",
      genderPrefix: "Sexo:",
      whatsappPlaceholder:
        "WhatsApp con código de país (ej: 50937000000 o 1305...)",
      countryPrefix: "País:",
      otherCityOpt: "Otra ciudad (Especificar)",
      customCityPlaceholder: "Nombre de tu ciudad actual",
      selfieLabel:
        "Escaneo / Selfie con cámara anti-suplantación (obligatorio)",
      emailPlaceholder: "Correo electrónico",
      passwordPlaceholder: "Contraseña",
      processing: "Procesando...",
      createAndVerify: "Crear perfil y verificar selfie",
      signInBtn: "Iniciar sesión",
      alreadyRegistered: "¿Ya estás registrado? Inicia sesión",
      noAccount: "¿No tienes cuenta? Crea un perfil",
    },
    dashboard: {
      loading: "Cargando tu espacio de fotógrafo...",
      modBadgeTitle:
        "Verificación de identidad (Selfie) y Suscripciones Insignia Azul",
      modBadgeSubtitle:
        "Revisa la selfie de cada fotógrafo antes de activar su Insignia Azul (1 año) o retirarla.",
      noBadgeCandidates: "No hay solicitudes ni selfies por revisar ahora.",
      genderUnspecified: "Sexo no especificado",
      blueBadgeStatusLabel: "Estado Insignia Azul:",
      statusActive: "Activo",
      statusPending: "Pendiente de aprobación",
      statusInactive: "Inactivo",
      selfieProvided: "Selfie enviada",
      noSelfie: "Sin selfie",
      activateBadge1y: "Activar Insignia Azul (1 año)",
      removeBadge: "Quitar Insignia",
      pendingPostsTitle: "Propuestas de noticias pendientes de aprobación",
      pendingPostsSubtitle:
        "Revisa las propuestas enviadas por visitantes y publícalas en 1 clic.",
      approvePublish: "Publicar",
      delete: "Eliminar",
      badgeSectionTitle: "Insignia Azul Verificada y Destacado Prioritario",
      badgeSectionDescPrefix:
        "Con la Insignia Azul, tu perfil y tus obras aparecen primero en el feed y la tienda (Haití y Diáspora).",
      paymentLabel: "Pago:",
      currentStatusLabel: "Estado actual:",
      statusBadgeActive: "Insignia Azul ACTIVA (Destacado en el feed)",
      statusBadgePending: "Solicitud enviada (pendiente de confirmar pago)",
      statusBadgeStandard: "Cuenta estándar",
      badgeActiveBtn: "Insignia Azul Activa",
      requestAlreadySentBtn: "Solicitud ya enviada",
      requestBadgeBtn: "Solicitar Insignia Azul ($50 / año)",
      confirmWhatsappBtn: "Confirmar pago por WhatsApp",
      selfieVerifyLabel:
        "Selfie de verificación de identidad (anti-suplantación)",
      uploadingSelfie: "Subiendo selfie...",
      updateSelfieBtn: "Actualizar mi selfie",
      personalInfoTitle:
        "Información Personal, Sexo y Pagos (MonCash / Zelle / PayPal / Banco)",
      personalInfoSubtitle:
        "Completa tus datos y métodos de pago locales o internacionales para clientes en Haití y la diáspora.",
      fullNameLabel: "Nombre completo",
      studioNameLabel: "Nombre del estudio",
      genderLabel: "Sexo",
      whatsappLabel: "WhatsApp (con código de país)",
      specialtyLabel: "Especialidad",
      bankLabel: "Banco / Transferencia (Haití o Internacional)",
      mobilePayLabel:
        "Pago móvil / Diáspora (MonCash, Zelle, PayPal, CashApp, Interac)",
      saving: "Guardando...",
      savePersonalInfoBtn: "Guardar mi información",
      liveStatusTitle: "Estado y Ubicación en Tiempo Real (Haití y Mundo)",
      liveStatusSubtitle:
        "Actualiza tu ciudad actual (en Haití o de viaje en la diáspora) para aparecer en tiempo real.",
      currentCityLabel: "Ciudad actual",
      otherWorldCityLabel: "O escribe otra ciudad del mundo",
      otherWorldCityPlaceholder: "Ej: Tampa, Lyon, Santiago...",
      availabilityLabel: "Disponibilidad",
      availableNowOpt: "Disponible ahora (En vivo)",
      busyOpt: "Ocupado / No disponible",
      quickNoteLabel: "Nota rápida",
      addressLabel: "Dirección / Barrio",
      startingPriceLabel: "Tarifa inicial (USD)",
      avatarLabel: "Foto de perfil",
      saveAvatarBtn: "Guardar foto de perfil",
      coverLabel: "Foto de portada del perfil",
      saveCoverBtn: "Guardar foto de portada",
      uploadWorkTitle: "Publicar una foto en mi portafolio",
      workTitlePlaceholder: "Título o estilo de la foto (ej: Estudio luz suave)",
      sendingWork: "Subiendo...",
      addToPortfolioBtn: "Agregar al portafolio",
      sellPhotoTitle: "Poner una imagen en venta (Tienda de Fotos)",
      sellPhotoSubtitle:
        "Ofrece tus fotos a la venta (archivo digital HD, impresión o licencia) con pago local o internacional y confirmación por WhatsApp.",
      saleTitlePlaceholder: "Título de la imagen (ej: Atardecer en Jacmel)",
      salePricePlaceholder: "Precio en USD (ej: 25)",
      saleDescPlaceholder: "Detalles (resolución, dimensiones, uso...)",
      putPhotoOnSaleBtn: "Poner imagen en venta",
      editorialTitle: "Redacción y Publicación — Noticias / Actividades / Flyers",
      editorialSubtitle:
        "Usa el asistente en 1 clic desde tus notas en borrador, luego agrega fotos o flyers y publica.",
      editorialAssistantLabel:
        "Asistente de redacción rápida (notas en borrador → artículo estructurado en 1 clic)",
      editorialNotesPlaceholder: "Pega tus ideas o notas aquí...",
      transformNotesBtn: "Transformar notas en 1 clic",
      editorialTitlePlaceholder:
        "Título de la noticia, perfil o evento",
      portraitOptLong: "Fotógrafo haitiano (Haití o Diáspora)",
      recentOpt: "Actividad reciente",
      upcomingOptLong: "Próximamente (Evento / Agenda)",
      writerNamePlaceholder: "Nombre del redactor",
      outletPlaceholder: "Medio / Sección (opcional)",
      editorialContentPlaceholder:
        "Texto completo de la noticia, información del fotógrafo o detalles de la actividad...",
      editorialMediaLabel:
        "Foto(s) de la actividad o flyer (1 foto o selección múltiple)",
      creditPlaceholder: "Crédito de foto / flyer (ej: Foto: ... / Flyer: ...)",
      uploadingMedia: "Subiendo imágenes/flyers...",
      removeImageTitle: "Quitar esta imagen",
      publishImmediately: "Publicar inmediatamente (Admin)",
      publishNewsBtn: "Publicar noticia",
      saveDraftBtn: "Guardar como borrador",
      writerPrefix: "Redactor:",
      photoSingle: "foto",
      photoPlural: "fotos",
      publishedLabel: "Publicado",
      draftLabel: "Borrador",
      inquiriesTitle: "Solicitudes de servicios recibidas",
      noInquiries: "Sin solicitudes por ahora.",
      whatsappShort: "WhatsApp:",
      cityShort: "Ciudad:",
      dateShort: "Fecha:",
    },
  },
};

const COUNTRIES_AND_CITIES = {
  "Haïti": [
    "Port-au-Prince",
    "Pétion-Ville",
    "Delmas",
    "Tabarre",
    "Carrefour",
    "Léogâne",
    "Jacmel",
    "Cap-Haïtien",
    "Les Cayes",
    "Gonaïves",
    "Saint-Marc",
    "Jérémie",
    "Hinche",
    "Fort-Liberté",
    "Ouanaminthe",
  ],
  "États-Unis": [
    "Miami",
    "Fort Lauderdale",
    "West Palm Beach",
    "Orlando",
    "New York",
    "Brooklyn",
    "Boston",
    "Atlanta",
    "Washington D.C.",
    "Chicago",
    "Houston",
    "Los Angeles",
  ],
  Canada: [
    "Montréal",
    "Laval",
    "Ottawa",
    "Gatineau",
    "Québec",
    "Toronto",
  ],
  France: [
    "Paris",
    "Saint-Denis",
    "Lyon",
    "Marseille",
    "Bordeaux",
    "Guadeloupe / Martinique",
  ],
  "République dominicaine": [
    "Saint-Domingue",
    "Santiago",
    "Punta Cana",
    "Puerto Plata",
  ],
  "Chili / Brésil / Autre": [
    "Santiago (Chili)",
    "São Paulo",
    "Rio de Janeiro",
    "Nassau (Bahamas)",
    "Providenciales (Turks & Caicos)",
  ],
};

const COUNTRY_LIST = Object.keys(COUNTRIES_AND_CITIES);

const ALL_WORLD_CITIES = Object.values(COUNTRIES_AND_CITIES).flat();

function getCountryFromCity(cityName) {
  if (!cityName) return "Haïti";
  const normalized = cityName.trim().toLowerCase();
  for (const [country, cities] of Object.entries(COUNTRIES_AND_CITIES)) {
    if (cities.some((c) => c.toLowerCase() === normalized)) {
      return country;
    }
  }
  return "Diaspora / International";
}

const GENDER_OPTIONS = ["Homme", "Femme", "Non précisé"];

const WORK_CATEGORIES = [
  "Portrait",
  "Mariage",
  "Événementiel",
  "Mode / Studio",
  "Produit / Business",
];

const PHOTO_SALE_FORMATS = [
  "Fichier numérique HD",
  "Tirage photo (Print)",
  "Licence / Presse",
];

const POST_TYPE_LABELS = {
  portrait_photographe: "Photographe haïtien",
  activite_recente: "Activité récente",
  a_venir: "À venir",
};

const BLUE_BADGE_OFFER_TEXT = "Abonnement Badge Bleu — 50 $ USD / an";
const ADMIN_PAYMENT_WHATSAPP = "50937000000";
const ADMIN_MONCASH_INFO =
  "MonCash / Zelle / PayPal — Confirmez votre référence de paiement sur WhatsApp";

const DEFAULT_COVER_IMAGE =
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=80";

const DEFAULT_AVATAR_IMAGE =
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=200&q=80";

const HERO_PHOTOGRAPHER_IMAGE =
  "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=1600&q=85";

function getOrCreateVisitorToken() {
  const key = "fotografayiti_visitor_token";
  let token = localStorage.getItem(key);
  if (!token) {
    token =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `visitor_${Date.now()}_${Math.random().toString(36).slice(2, 11)}`;
    localStorage.setItem(key, token);
  }
  return token;
}

function getInitialLanguage() {
  const saved = localStorage.getItem("fotografayiti_lang");
  if (saved && ["fr", "en", "es"].includes(saved)) return saved;
  const navLang = (navigator.language || "fr").slice(0, 2).toLowerCase();
  if (navLang === "en") return "en";
  if (navLang === "es") return "es";
  return "fr";
}

function isBlueBadgeActive(photographer) {
  if (!photographer?.has_blue_badge) return false;
  if (!photographer.blue_badge_expires_at) return true;
  return new Date(photographer.blue_badge_expires_at).getTime() > Date.now();
}

function formatNotesToArticle({
  rawNotes,
  postType,
  writerName,
  city,
  eventDate,
  currentTitle,
  lang = "fr",
}) {
  const cleanNotes = (rawNotes || "").trim();
  if (!cleanNotes) {
    return {
      title: currentTitle || "",
      content: "",
    };
  }

  const lines = cleanNotes
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const firstSentence =
    cleanNotes.split(/[.!?\n]/)[0]?.trim() ||
    (lang === "en"
      ? "Haitian photography news"
      : lang === "es"
        ? "Noticias de fotografía haitiana"
        : "Actualité photographie haïtienne");

  const defaultArea =
    lang === "en"
      ? "Haiti & Diaspora"
      : lang === "es"
        ? "Haití y Diáspora"
        : "Haïti & Diaspora";

  const generatedTitle =
    currentTitle?.trim() ||
    (lang === "en"
      ? postType === "portrait_photographe"
        ? `Spotlight — ${firstSentence.slice(0, 75)}`
        : postType === "a_venir"
          ? `Upcoming (${city || defaultArea}): ${firstSentence.slice(0, 65)}`
          : `Recent Activity (${city || defaultArea}): ${firstSentence.slice(0, 65)}`
      : lang === "es"
        ? postType === "portrait_photographe"
          ? `Retrato — ${firstSentence.slice(0, 75)}`
          : postType === "a_venir"
            ? `Próximamente (${city || defaultArea}): ${firstSentence.slice(0, 65)}`
            : `Actividad reciente (${city || defaultArea}): ${firstSentence.slice(0, 65)}`
        : postType === "portrait_photographe"
          ? `Portrait — ${firstSentence.slice(0, 75)}`
          : postType === "a_venir"
            ? `À venir (${city || defaultArea}) : ${firstSentence.slice(0, 65)}`
            : `Activité récente (${city || defaultArea}) : ${firstSentence.slice(0, 65)}`);

  const intro =
    lang === "en"
      ? postType === "portrait_photographe"
        ? `Spotlight on the journey and visual approach${city ? ` connected to ${city}` : ""}:`
        : postType === "a_venir"
          ? `Save the date${city ? ` in ${city}` : ""}${eventDate ? ` on ${eventDate}` : ""}:`
          : `Highlights from recent news${city ? ` in ${city}` : ""}${eventDate ? ` (${eventDate})` : ""}:`
      : lang === "es"
        ? postType === "portrait_photographe"
          ? `Enfoque en la trayectoria y mirada visual${city ? ` vinculada a ${city}` : ""}:`
          : postType === "a_venir"
            ? `Próxima cita${city ? ` en ${city}` : ""}${eventDate ? ` el ${eventDate}` : ""}:`
            : `Resumen de la actividad reciente${city ? ` en ${city}` : ""}${eventDate ? ` (${eventDate})` : ""}:`
        : postType === "portrait_photographe"
          ? `Focus sur le parcours et la démarche visuelle${city ? ` lié(e) à ${city}` : ""} :`
          : postType === "a_venir"
            ? `Rendez-vous à noter${city ? ` à ${city}` : ""}${eventDate ? ` le ${eventDate}` : ""} :`
            : `Retour sur l'actualité récente${city ? ` à ${city}` : ""}${eventDate ? ` (${eventDate})` : ""} :`;

  const bodyParagraphs = lines.join("\n\n");
  const signature = writerName?.trim()
    ? lang === "en"
      ? `\n\nContribution / Editorial: ${writerName.trim()}.`
      : lang === "es"
        ? `\n\nContribución / Redacción: ${writerName.trim()}.`
        : `\n\nContribution / Rédaction : ${writerName.trim()}.`
    : "";

  return {
    title: generatedTitle,
    content: `${intro}\n\n${bodyParagraphs}${signature}`,
  };
}

function LanguageSwitcher({ lang, onChangeLang }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "4px",
        background: "var(--surface-2)",
        border: "1px solid var(--border)",
        borderRadius: "8px",
        padding: "3px",
      }}
      aria-label="Language selector"
    >
      {["fr", "en", "es"].map((code) => (
        <button
          key={code}
          type="button"
          className={`btn ${lang === code ? "btn-primary" : ""}`}
          style={{
            padding: "4px 8px",
            fontSize: "0.75rem",
            fontWeight: 700,
            minWidth: "unset",
          }}
          onClick={() => onChangeLang(code)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function SiteFooter({ onNavigate, t }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        marginTop: "48px",
        borderTop: "1px solid var(--border)",
        background: "var(--surface, #16181d)",
        color: "var(--muted)",
      }}
    >
      <div className="container" style={{ padding: "36px 20px 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
          }}
        >
          <div>
            <h3 style={{ margin: "0 0 8px", color: "var(--text, #fff)" }}>
              Fotograf<span style={{ color: "var(--accent)" }}>Ayiti</span>
            </h3>
            <p style={{ fontSize: "0.88rem", lineHeight: 1.5, margin: 0 }}>
              {t.footer.tagline}
            </p>
            <p
              style={{
                fontSize: "0.88rem",
                marginTop: "10px",
                marginBottom: 0,
              }}
            >
              {t.footer.contactLabel}{" "}
              <a
                href="mailto:fotografayiti@gmail.com"
                style={{ color: "var(--accent)", textDecoration: "none" }}
              >
                fotografayiti@gmail.com
              </a>
            </p>
          </div>

          <div>
            <h4
              style={{
                margin: "0 0 10px",
                color: "var(--text, #fff)",
                fontSize: "0.95rem",
              }}
            >
              {t.footer.quickNav}
            </h4>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                fontSize: "0.88rem",
              }}
            >
              <button
                type="button"
                className="btn"
                style={{ justifyContent: "flex-start", padding: "6px 10px" }}
                onClick={() => onNavigate("home")}
              >
                {t.nav.explore}
              </button>
              <button
                type="button"
                className="btn"
                style={{ justifyContent: "flex-start", padding: "6px 10px" }}
                onClick={() => onNavigate("photo_shop")}
              >
                {t.nav.photoShop}
              </button>
              <button
                type="button"
                className="btn"
                style={{ justifyContent: "flex-start", padding: "6px 10px" }}
                onClick={() => onNavigate("news")}
              >
                {t.nav.news}
              </button>
              <button
                type="button"
                className="btn"
                style={{ justifyContent: "flex-start", padding: "6px 10px" }}
                onClick={() => onNavigate("marketplace")}
              >
                {t.nav.marketplace}
              </button>
            </div>
          </div>

          <div>
            <h4
              style={{
                margin: "0 0 10px",
                color: "var(--text, #fff)",
                fontSize: "0.95rem",
              }}
            >
              {t.footer.officialNetworks}
            </h4>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontSize: "0.88rem",
              }}
            >
              <a
                href="https://www.instagram.com/fotografayiti/"
                target="_blank"
                rel="noreferrer"
                className="btn"
                style={{ justifyContent: "flex-start", textDecoration: "none" }}
              >
                <Globe size={15} /> Instagram (@fotografayiti)
              </a>
              <a
                href="https://web.facebook.com/profile.php?id=61597477499778"
                target="_blank"
                rel="noreferrer"
                className="btn"
                style={{ justifyContent: "flex-start", textDecoration: "none" }}
              >
                <Globe size={15} /> Facebook FotografAyiti
              </a>
              <a
                href="https://x.com/fotografayiti"
                target="_blank"
                rel="noreferrer"
                className="btn"
                style={{ justifyContent: "flex-start", textDecoration: "none" }}
              >
                <Globe size={15} /> X (@fotografayiti)
              </a>
              <a
                href="mailto:fotografayiti@gmail.com"
                className="btn"
                style={{ justifyContent: "flex-start", textDecoration: "none" }}
              >
                <Send size={15} /> fotografayiti@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: "24px",
            paddingTop: "16px",
            borderTop: "1px solid var(--border)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "10px",
            fontSize: "0.8rem",
          }}
        >
          <span>
            © {currentYear} FotografAyiti — {t.footer.rights}
          </span>
          <span>{t.footer.ipNotice}</span>
        </div>
      </div>
    </footer>
  );
}

const STORY_TTL_MS = 24 * 60 * 60 * 1000; // une story disparaît après 24 h
const FREE_LIMIT = 20;
const PRO_LIMIT = 80; // pour les comptes vérifiés
const MAX_WIDTH = 1800; // px
const WEBP_QUALITY = 0.8;

// Réduit et convertit les photos en WebP avant l'envoi (économise stockage et bande passante)
async function compressImage(file, maxSide = MAX_WIDTH, quality = WEBP_QUALITY) {
  try {
    if (!file || !file.type || !file.type.startsWith("image/")) return file;
    if (file.type === "image/gif" || file.type === "image/svg+xml") return file;

    const bitmap = await createImageBitmap(file, {
      imageOrientation: "from-image",
    });
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
    const width = Math.max(1, Math.round(bitmap.width * scale));
    const height = Math.max(1, Math.round(bitmap.height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    canvas.getContext("2d").drawImage(bitmap, 0, 0, width, height);
    if (bitmap.close) bitmap.close();

    const blob = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/webp", quality),
    );
    // Navigateur sans export WebP, ou résultat plus lourd : on garde l'original
    if (!blob || blob.type !== "image/webp" || blob.size >= file.size) {
      return file;
    }
    const baseName = (file.name || "photo").replace(/\.[^.]+$/, "");
    return new File([blob], `${baseName}.webp`, { type: "image/webp" });
  } catch {
    return file;
  }
}

// Les fichiers ne changent jamais de nom : le navigateur peut les garder 1 an en cache
const STORAGE_CACHE = "31536000";
const PAY_LABELS = {
  fr: {
    payPaypal: "Payer avec PayPal",
    copy: "Copier",
    copied: "Copié ✓",
    bank: "Banque",
    other: "Paiement",
    zelleGuide: (value, name) =>
      `Envoyez via Zelle depuis votre banque vers ${value}${name ? ` (${name})` : ""}, puis envoyez la capture sur WhatsApp.`,
    disclaimer: "Paiement direct : vérifiez le nom du bénéficiaire avant envoi.",
  },
  en: {
    payPaypal: "Pay with PayPal",
    copy: "Copy",
    copied: "Copied ✓",
    bank: "Bank",
    other: "Payment",
    zelleGuide: (value, name) =>
      `Send via Zelle in your banking app to ${value}${name ? ` (${name})` : ""}, then share the receipt on WhatsApp.`,
    disclaimer: "Direct payment: verify the recipient name before sending.",
  },
  es: {
    payPaypal: "Pagar con PayPal",
    copy: "Copiar",
    copied: "Copiado ✓",
    bank: "Banco",
    other: "Pago",
    zelleGuide: (value, name) =>
      `Envía por Zelle desde tu banco a ${value}${name ? ` (${name})` : ""} y manda el comprobante por WhatsApp.`,
    disclaimer: "Pago directo: verifica el nombre del titular antes de enviar.",
  },
};

const PAY_METHODS = [
  { key: "paypal", name: "PayPal", re: /paypal/i },
  { key: "zelle", name: "Zelle", re: /zelle/i },
  { key: "moncash", name: "MonCash", re: /mon\s?cash/i },
  { key: "cashapp", name: "CashApp", re: /cash\s?app/i },
  { key: "interac", name: "Interac", re: /interac/i },
];

// Sépare le champ libre « MonCash 509… | Zelle … | PayPal … » en moyens de paiement distincts
function parseMobileMethods(raw) {
  const methods = [];
  raw
    .split(/\n|\|/)
    .map((seg) => seg.trim())
    .filter(Boolean)
    .forEach((seg) => {
      const matched = PAY_METHODS.filter((m) => m.re.test(seg));
      const urlMatch = seg.match(/https?:\/\/[^\s|]+/i);
      const paypalMe = seg.match(/paypal\.me\/[^\s|]+/i);
      const emailMatch = seg.match(/[\w.+-]+@[\w-]+\.[\w.-]+/);
      const phoneMatch = seg.match(/\+?\d[\d\s\-().]{6,}\d/);
      const url = urlMatch
        ? urlMatch[0]
        : paypalMe
          ? `https://${paypalMe[0]}`
          : "";
      const value = url
        ? url
        : emailMatch
          ? emailMatch[0]
          : phoneMatch
            ? phoneMatch[0].trim()
            : seg;

      if (matched.length === 0) {
        methods.push({ key: "other", name: "", value, url });
        return;
      }
      matched.forEach((m) => {
        if (!methods.some((x) => x.key === m.key && x.value === value)) {
          methods.push({ key: m.key, name: m.name, value, url });
        }
      });
    });
  return methods;
}

function cleanCopyValue(value) {
  return /^\+?[\d\s().-]+$/.test(value) ? value.replace(/[\s().-]/g, "") : value;
}

function PaymentActionBar({ bankInfo, mobileInfo, recipientName, lang = "fr" }) {
  const [copiedKey, setCopiedKey] = useState("");
  const [zelleGuideFor, setZelleGuideFor] = useState("");

  const L = PAY_LABELS[lang] || PAY_LABELS.fr;
  const rawBank = (bankInfo || "").trim();
  const methods = parseMobileMethods((mobileInfo || "").trim());
  if (!rawBank && methods.length === 0) return null;

  const copyToClipboard = async (key, text) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 2200);
    } catch {
      setCopiedKey("");
    }
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {methods.map((m, idx) => {
          const id = `${m.key}-${idx}`;
          const label = m.name || L.other;

          if (m.key === "paypal" && m.url) {
            return (
              <a
                key={id}
                href={m.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ textDecoration: "none", fontSize: "0.84rem" }}
                onClick={(e) => e.stopPropagation()}
              >
                {L.payPaypal}
              </a>
            );
          }

          return (
            <button
              key={id}
              type="button"
              className="btn"
              style={{ fontSize: "0.84rem" }}
              onClick={(e) => {
                e.stopPropagation();
                copyToClipboard(id, cleanCopyValue(m.value));
                if (m.key === "zelle") {
                  setZelleGuideFor((prev) => (prev === id ? "" : id));
                }
              }}
            >
              {copiedKey === id ? `${label} ${L.copied}` : `${L.copy} ${label}`}
            </button>
          );
        })}

        {rawBank && (
          <button
            type="button"
            className="btn"
            style={{ fontSize: "0.84rem" }}
            onClick={(e) => {
              e.stopPropagation();
              copyToClipboard("bank", rawBank);
            }}
          >
            {copiedKey === "bank" ? `${L.bank} ${L.copied}` : `${L.copy} ${L.bank}`}
          </button>
        )}
      </div>

      {methods.map((m, idx) =>
        m.key === "zelle" && zelleGuideFor === `${m.key}-${idx}` ? (
          <p
            key={`guide-${idx}`}
            style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: "8px" }}
          >
            {L.zelleGuide(m.value, recipientName)}
          </p>
        ) : null,
      )}

      <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "6px" }}>
        {L.disclaimer}
      </p>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState(() => getInitialLanguage());
  const t = UI_COPY[lang] || UI_COPY.fr;

  const translateCountry = (c) => t.countries[c] || c;
  const translateCity = (c) => t.cities[c] || c;
  const translateGender = (g) => t.genders[g] || g;
  const translateCategory = (cat) => t.categories[cat] || cat;
  const translateFormat = (fmt) => t.formats[fmt] || fmt;
  const translatePostType = (pt) => t.postTypes[pt] || pt;

  const handleChangeLang = (nextLang) => {
    setLang(nextLang);
    localStorage.setItem("fotografayiti_lang", nextLang);
  };

  const [workLikesList, setWorkLikesList] = useState([]);
  const [togglingWorkLikeId, setTogglingWorkLikeId] = useState(null);

  const [viewedWorkIds, setViewedWorkIds] = useState([]);
  const [session, setSession] = useState(null);
  const [visitorToken] = useState(() => getOrCreateVisitorToken());
  const [view, setView] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [photographers, setPhotographers] = useState([]);
  const [worksByPhotographer, setWorksByPhotographer] = useState({});
  const [allWorks, setAllWorks] = useState([]);
  const [visitorWorkCategory, setVisitorWorkCategory] = useState("Tous");
  const [myWorkFilterCategory, setMyWorkFilterCategory] = useState("Tous");
  const [profileWorkCategory, setProfileWorkCategory] = useState("Tous");
  const [gearUpdates, setGearUpdates] = useState([]);
  const [marketItems, setMarketItems] = useState([]);
  const [photoSales, setPhotoSales] = useState([]);
  const [editorialPosts, setEditorialPosts] = useState([]);
  const [pendingPosts, setPendingPosts] = useState([]);
  const [myEditorialPosts, setMyEditorialPosts] = useState([]);
  const [postFilter, setPostFilter] = useState("Tous");
  const [shareToast, setShareToast] = useState("");

  // Abonnements & notifications
  const [followsList, setFollowsList] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [togglingFollowId, setTogglingFollowId] = useState(null);

  const [marketCity, setMarketCity] = useState("");
  const [marketCategory, setMarketCategory] = useState("Tous");
  const [itemTitle, setItemTitle] = useState("");
  const [itemCategory, setItemCategory] = useState("Boîtier");
  const [itemCondition, setItemCondition] = useState("Bon état");
  const [itemPrice, setItemPrice] = useState("");
  const [itemCity, setItemCity] = useState("Port-au-Prince");
  const [itemWhatsapp, setItemWhatsapp] = useState("");
  const [itemDesc, setItemDesc] = useState("");
  const [itemFile, setItemFile] = useState(null);
  const [marketMsg, setMarketMsg] = useState("");
  const [marketError, setMarketError] = useState("");
  const [postingItem, setPostingItem] = useState(false);

  const [saleFilterCategory, setSaleFilterCategory] = useState("Tous");
  const [saleFilterFormat, setSaleFilterFormat] = useState("Tous");
  const [saleFilterCity, setSaleFilterCity] = useState("");
  const [onlyActiveShopPhotographers, setOnlyActiveShopPhotographers] =
    useState(false);
  const [saleTitle, setSaleTitle] = useState("");
  const [saleCategory, setSaleCategory] = useState("Portrait");
  const [saleFormat, setSaleFormat] = useState("Fichier numérique HD");
  const [salePrice, setSalePrice] = useState("");
  const [saleDesc, setSaleDesc] = useState("");
  const [saleFile, setSaleFile] = useState(null);
  const [postingSale, setPostingSale] = useState(false);
  const [saleMsg, setSaleMsg] = useState("");
  const [saleError, setSaleError] = useState("");

  const [updateCategory, setUpdateCategory] = useState("Tous");
  const [activePhotographerId, setActivePhotographerId] = useState(null);
  const [previousView, setPreviousView] = useState("home");

  const [postTitle, setPostTitle] = useState("");
  const [postType, setPostType] = useState("activite_recente");
  const [writerName, setWriterName] = useState("");
  const [mediaOutlet, setMediaOutlet] = useState("");
  const [postCity, setPostCity] = useState("Port-au-Prince");
  const [eventPostDate, setEventPostDate] = useState("");
  const [rawDraftNotes, setRawDraftNotes] = useState("");
  const [postContent, setPostContent] = useState("");
  const [postImageUrls, setPostImageUrls] = useState([]);
  const [imageCredit, setImageCredit] = useState("");
  const [publishNow, setPublishNow] = useState(true);
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [savingPost, setSavingPost] = useState(false);
  const [postMsg, setPostMsg] = useState("");
  const [postError, setPostError] = useState("");

  const [showPublicSubmitForm, setShowPublicSubmitForm] = useState(false);
  const [pubTitle, setPubTitle] = useState("");
  const [pubType, setPubType] = useState("activite_recente");
  const [pubWriter, setPubWriter] = useState("");
  const [pubCity, setPubCity] = useState("Port-au-Prince");
  const [pubEventDate, setPubEventDate] = useState("");
  const [pubRawNotes, setPubRawNotes] = useState("");
  const [pubContent, setPubContent] = useState("");
  const [pubCredit, setPubCredit] = useState("");
  const [submittingPublicPost, setSubmittingPublicPost] = useState(false);
  const [pubMsg, setPubMsg] = useState("");
  const [pubError, setPubError] = useState("");

  // Filtres d'accueil (Pays + Ville + Catégorie)
  const [searchTerm, setSearchTerm] = useState("");
  const [countryFilter, setCountryFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [eventTypeFilter, setEventTypeFilter] = useState("");
  const [searchDateFilter, setSearchDateFilter] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  // Inscription (Pays + Ville ou ville personnalisée)
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState("Homme");
  const [whatsapp, setWhatsapp] = useState("");
  const [signUpCountry, setSignUpCountry] = useState("Haïti");
  const [city, setCity] = useState("Port-au-Prince");
  const [customSignUpCity, setCustomSignUpCity] = useState("");
  const [signUpSelfieFile, setSignUpSelfieFile] = useState(null);
  const [authMsg, setAuthMsg] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [myProfile, setMyProfile] = useState(null);
  const [customDashboardCity, setCustomDashboardCity] = useState("");
  const [profileFullName, setProfileFullName] = useState("");
  const [profileStudioName, setProfileStudioName] = useState("");
  const [profileGender, setProfileGender] = useState("Homme");
  const [profileWhatsapp, setProfileWhatsapp] = useState("");
  const [profileSpecialty, setProfileSpecialty] = useState("");
  const [profileBankInfo, setProfileBankInfo] = useState("");
  const [profileMoncashInfo, setProfileMoncashInfo] = useState("");
  const [profileMsg, setProfileMsg] = useState("");
  const [badgeMsg, setBadgeMsg] = useState("");

  const [selfieFile, setSelfieFile] = useState(null);
  const [uploadingSelfie, setUploadingSelfie] = useState(false);

  const [myWorks, setMyWorks] = useState([]);
  const [myInquiries, setMyInquiries] = useState([]);
  const [workTitle, setWorkTitle] = useState("");
  const [workCategory, setWorkCategory] = useState("Portrait");
  const [workFile, setWorkFile] = useState(null);
  const [workMsg, setWorkMsg] = useState("");
  const [workError, setWorkError] = useState("");
  const [saving, setSaving] = useState(false);

  const [avatarFile, setAvatarFile] = useState(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [coverFile, setCoverFile] = useState(null);
  const [uploadingCover, setUploadingCover] = useState(false);

  const [clientName, setClientName] = useState("");
  const [clientWhatsapp, setClientWhatsapp] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [projectDetails, setProjectDetails] = useState("");
  const [bookingSent, setBookingSent] = useState(false);

  const [reviewsByPhotographer, setReviewsByPhotographer] = useState({});
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewMsg, setReviewMsg] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  // Stories
  const [storiesList, setStoriesList] = useState([]);
  const [storyComposerOpen, setStoryComposerOpen] = useState(false);
  const [storyFile, setStoryFile] = useState(null);
  const [storyCaption, setStoryCaption] = useState("");
  const [storyCity, setStoryCity] = useState("");
  const [uploadingStory, setUploadingStory] = useState(false);
  const [activeStory, setActiveStory] = useState(null);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [nowTick, setNowTick] = useState(() => Date.now());

  // Horloge : retire les stories de plus de 24 h sans recharger la page
  useEffect(() => {
    const timer = setInterval(() => setNowTick(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setSession(session);
        if (event === "PASSWORD_RECOVERY") {
          setRecoveryMode(true);
          setView("auth");
        }
      },
    );

    fetchDirectory();
    fetchFollows();
    fetchStories();
    fetchWorkLikes();

    const realtimeChannel = supabase
      .channel("public:photographers")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "photographers" },
        () => {
          fetchDirectory();
        },
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "photographer_follows" },
        () => {
          fetchFollows();
        },
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "photographer_stories" },
        () => {
          fetchStories();
        },
      )
      .subscribe();

    return () => {
      listener.subscription.unsubscribe();
      supabase.removeChannel(realtimeChannel);
    };
  }, []);

  useEffect(() => {
    fetchNotifications();

    const notifChannel = supabase
      .channel(`public:user_notifications:${session?.user?.id || visitorToken}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "user_notifications" },
        () => {
          fetchNotifications();
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(notifChannel);
    };
  }, [session?.user?.id, visitorToken]);

  useEffect(() => {
    if (session?.user) {
      loadMyDashboard(session.user.id, session.user.email);
    } else {
      setMyProfile(null);
      setMyEditorialPosts([]);
      setPendingPosts([]);
    }
  }, [session]);

  useEffect(() => {
    if (myProfile) {
      setProfileFullName(myProfile.full_name || "");
      setProfileStudioName(myProfile.studio_name || "");
      setProfileGender(myProfile.gender || "Homme");
      setProfileWhatsapp(myProfile.whatsapp || "");
      setProfileSpecialty(myProfile.specialty || "");
      setProfileBankInfo(myProfile.bank_info || "");
      setProfileMoncashInfo(myProfile.moncash_info || "");
    }
  }, [myProfile]);

  const fetchWorkLikes = async () => {
    const { data, error } = await supabase
      .from("portfolio_work_likes")
      .select("work_id, liker_user_id, visitor_token");

    if (!error && data) {
      setWorkLikesList(data);
    }
  };

  const getWorkLikesCount = (workId) =>
    workLikesList.filter((item) => item.work_id === workId).length;

  const hasLikedWork = (workId) => {
    const userId = session?.user?.id || null;
    return workLikesList.some(
      (item) =>
        item.work_id === workId &&
        ((userId && item.liker_user_id === userId) ||
          (!userId && item.visitor_token === visitorToken)),
    );
  };

  const handleToggleWorkLike = async (e, work) => {
    e.stopPropagation();
    if (!work?.id || togglingWorkLikeId === work.id) return;

    setTogglingWorkLikeId(work.id);
    const userId = session?.user?.id || null;
    const alreadyLiked = hasLikedWork(work.id);

    try {
      if (alreadyLiked) {
        let query = supabase
          .from("portfolio_work_likes")
          .delete()
          .eq("work_id", work.id);

        if (userId) {
          query = query.eq("liker_user_id", userId);
        } else {
          query = query.eq("visitor_token", visitorToken).is("liker_user_id", null);
        }

        const { error } = await query;
        if (!error) {
          setWorkLikesList((prev) =>
            prev.filter(
              (item) =>
                !(
                  item.work_id === work.id &&
                  ((userId && item.liker_user_id === userId) ||
                    (!userId && item.visitor_token === visitorToken))
                ),
            ),
          );
        }
      } else {
        const payload = userId
          ? { work_id: work.id, liker_user_id: userId, visitor_token: visitorToken }
          : { work_id: work.id, liker_user_id: null, visitor_token: visitorToken };

        const { data, error } = await supabase
          .from("portfolio_work_likes")
          .insert(payload)
          .select("work_id, liker_user_id, visitor_token")
          .single();

        if (!error && data) {
          setWorkLikesList((prev) => [...prev, data]);
        }
      }
    } finally {
      setTogglingWorkLikeId(null);
    }
  };

  const handleRecordWorkView = async (work) => {
    if (!work?.id || viewedWorkIds.includes(work.id)) return;

    setViewedWorkIds((prev) => [...prev, work.id]);

    const { data, error } = await supabase.rpc(
      "increment_portfolio_work_view",
      {
        p_work_id: work.id,
      },
    );

    if (!error) {
      const nextViews =
        typeof data === "number" ? data : (work.views_count || 0) + 1;

      setAllWorks((prev) =>
        prev.map((item) =>
          item.id === work.id ? { ...item, views_count: nextViews } : item,
        ),
      );

      setWorksByPhotographer((prev) => {
        const updated = { ...prev };
        Object.keys(updated).forEach((pid) => {
          updated[pid] = (updated[pid] || []).map((item) =>
            item.id === work.id ? { ...item, views_count: nextViews } : item,
          );
        });
        return updated;
      });
    }
  };

  async function fetchFollows() {
    const { data, error } = await supabase
      .from("photographer_follows")
      .select("*");
    if (!error && data) {
      setFollowsList(data);
    }
  }

  async function fetchNotifications() {
    let query = supabase
      .from("user_notifications")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(25);

    if (session?.user?.id) {
      query = query.or(
        `recipient_user_id.eq.${session.user.id},recipient_visitor_token.eq.${visitorToken}`,
      );
    } else {
      query = query.eq("recipient_visitor_token", visitorToken);
    }

    const { data } = await query;
    if (data) setNotifications(data);
  }

  function isFollowingPhotographer(photographerId) {
    const currentUserId = session?.user?.id || null;
    return followsList.some((f) => {
      if (f.photographer_id !== photographerId) return false;
      if (currentUserId) {
        return (
          f.follower_user_id === currentUserId ||
          f.visitor_token === visitorToken
        );
      }
      return f.visitor_token === visitorToken;
    });
  }

  function getFollowersCount(photographerId) {
    return followsList.filter((f) => f.photographer_id === photographerId)
      .length;
  }

  async function handleToggleFollow(e, photographer) {
    if (e) e.stopPropagation();
    if (!photographer || togglingFollowId === photographer.id) return;

    setTogglingFollowId(photographer.id);

    try {
      const currentUserId = session?.user?.id || null;

      const existingRows = followsList.filter((f) => {
        if (f.photographer_id !== photographer.id) return false;
        if (currentUserId) {
          return (
            f.follower_user_id === currentUserId ||
            f.visitor_token === visitorToken
          );
        }
        return f.visitor_token === visitorToken;
      });

      if (existingRows.length > 0) {
        const idsToDelete = existingRows.map((r) => r.id);
        const { error: delError } = await supabase
          .from("photographer_follows")
          .delete()
          .in("id", idsToDelete);

        if (delError) {
          setShareToast(
            lang === "en"
              ? `Unfollow error: ${delError.message}`
              : lang === "es"
                ? `Error al dejar de seguir: ${delError.message}`
                : `Erreur désabonnement : ${delError.message}`,
          );
          setTimeout(() => setShareToast(""), 4000);
          return;
        }

        setFollowsList((prev) =>
          prev.filter((row) => !idsToDelete.includes(row.id)),
        );
        const targetLabel = photographer.studio_name || photographer.full_name;
        setShareToast(
          lang === "en"
            ? `Unfollowed ${targetLabel}`
            : lang === "es"
              ? `Dejaste de seguir a ${targetLabel}`
              : `Abonnement retiré pour ${targetLabel}`,
        );
      } else {
        const payload = {
          photographer_id: photographer.id,
          follower_user_id: currentUserId,
          visitor_token: visitorToken,
        };

        const { data: insertedRow, error: insError } = await supabase
          .from("photographer_follows")
          .insert(payload)
          .select()
          .single();

        if (insError) {
          setShareToast(
            lang === "en"
              ? `Follow error: ${insError.message}`
              : lang === "es"
                ? `Error al seguir: ${insError.message}`
                : `Erreur abonnement : ${insError.message}`,
          );
          setTimeout(() => setShareToast(""), 4000);
          return;
        }

        if (insertedRow) {
          setFollowsList((prev) => [insertedRow, ...prev]);
        }

        const targetLabel = photographer.studio_name || photographer.full_name;
        setShareToast(
          lang === "en"
            ? `You are now following ${targetLabel}!`
            : lang === "es"
              ? `¡Ahora sigues a ${targetLabel}!`
              : `Vous suivez maintenant ${targetLabel} !`,
        );
      }

      setTimeout(() => setShareToast(""), 3000);
      await fetchFollows();
    } finally {
      setTogglingFollowId(null);
    }
  }

  async function handleMarkNotificationRead(notif) {
    if (!notif.is_read) {
      await supabase
        .from("user_notifications")
        .update({ is_read: true })
        .eq("id", notif.id);
      await fetchNotifications();
    }

    const target = photographersById[notif.photographer_id];
    setNotifOpen(false);
    if (target) {
      openPhotographerPage(target);
    }
  }

  async function handleMarkAllNotificationsRead() {
    const unreadIds = notifications.filter((n) => !n.is_read).map((n) => n.id);
    if (!unreadIds.length) return;

    await supabase
      .from("user_notifications")
      .update({ is_read: true })
      .in("id", unreadIds);
    await fetchNotifications();
  }

  function openPhotographerPage(photographer, scrollToBooking = false) {
    if (!photographer) return;
    if (view !== "photographer_profile") {
      setPreviousView(view);
    }
    setActivePhotographerId(photographer.id);
    setProfileWorkCategory("Tous");
    setBookingSent(false);
    setReviewMsg("");
    if (searchDateFilter) {
      setEventDate(searchDateFilter);
    }
    setView("photographer_profile");
    setMenuOpen(false);
    setNotifOpen(false);
    setTimeout(() => {
      if (scrollToBooking) {
        const bookingSection = document.getElementById("booking-section");
        if (bookingSection) {
          bookingSection.scrollIntoView({ behavior: "smooth" });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 80);
  }

  async function fetchDirectory() {
    const { data: reviewsList } = await supabase
      .from("photographer_reviews")
      .select("*")
      .order("created_at", { ascending: false });

    if (reviewsList) {
      const groupedReviews = {};
      reviewsList.forEach((rev) => {
        if (!groupedReviews[rev.photographer_id]) {
          groupedReviews[rev.photographer_id] = [];
        }
        groupedReviews[rev.photographer_id].push(rev);
      });
      setReviewsByPhotographer(groupedReviews);
    }

    const { data: photosList } = await supabase
      .from("photographers")
      .select("*")
      .order("has_blue_badge", { ascending: false })
      .order("is_available_now", { ascending: false })
      .order("updated_at", { ascending: false });

    const { data: worksList } = await supabase
      .from("portfolio_works")
      .select("*")
      .order("created_at", { ascending: false });

    if (photosList) setPhotographers(photosList);

    const { data: updatesList } = await supabase
      .from("gear_updates")
      .select("*")
      .order("published_at", { ascending: false });
    if (updatesList) setGearUpdates(updatesList);

    const { data: itemsList } = await supabase
      .from("marketplace_items")
      .select("*")
      .order("created_at", { ascending: false });
    if (itemsList) setMarketItems(itemsList);

    const { data: salesList } = await supabase
      .from("photo_sales")
      .select("*")
      .order("created_at", { ascending: false });
    if (salesList) setPhotoSales(salesList);

    const { data: postsList } = await supabase
      .from("editorial_posts")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false });
    if (postsList) setEditorialPosts(postsList);

    if (worksList) {
      setAllWorks(worksList);
      const grouped = {};
      worksList.forEach((w) => {
        if (!grouped[w.photographer_id]) grouped[w.photographer_id] = [];
        grouped[w.photographer_id].push(w);
      });
      setWorksByPhotographer(grouped);
    }
  }

  async function loadMyDashboard(userId, userEmail = "") {
    const { data: profile } = await supabase
      .from("photographers")
      .select("*")
      .eq("id", userId)
      .maybeSingle();

    let activeProfile = profile;
    if (profile) {
      setMyProfile(profile);
    } else {
      const meta = session?.user?.user_metadata || {};
      const resolvedInitialCity =
        meta.current_city ||
        (city === "__custom__"
          ? customSignUpCity.trim() || "Port-au-Prince"
          : city || "Port-au-Prince");

      const { data: created } = await supabase
        .from("photographers")
        .insert({
          id: userId,
          full_name:
            meta.full_name ||
            fullName ||
            meta.name ||
            userEmail.split("@")[0] ||
            "Photographe",
          gender: meta.gender || gender || "Homme",
          whatsapp: meta.whatsapp || whatsapp || "",
          current_city: resolvedInitialCity,
          is_available_now: true,
        })
        .select()
        .maybeSingle();
      if (created) {
        setMyProfile(created);
        activeProfile = created;
      }
    }

    const { data: works } = await supabase
      .from("portfolio_works")
      .select("*")
      .eq("photographer_id", userId)
      .order("created_at", { ascending: false });
    if (works) setMyWorks(works);

    const { data: inquiries } = await supabase
      .from("booking_inquiries")
      .select("*")
      .eq("photographer_id", userId)
      .order("created_at", { ascending: false });
    if (inquiries) setMyInquiries(inquiries);

    const { data: ownPosts } = await supabase
      .from("editorial_posts")
      .select("*")
      .eq("created_by", userId)
      .order("created_at", { ascending: false });
    if (ownPosts) setMyEditorialPosts(ownPosts);

    if (activeProfile?.is_verified || activeProfile?.can_moderate_posts) {
      const { data: drafts } = await supabase
        .from("editorial_posts")
        .select("*")
        .eq("is_published", false)
        .order("created_at", { ascending: false });
      setPendingPosts(drafts || []);
    } else {
      setPendingPosts([]);
    }
  }

  async function handleShareLink(title, text) {
    const url = window.location.origin;
    const fullText = `${text} — ${url}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url });
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(fullText);
        setShareToast(
          lang === "en"
            ? `Link copied: ${title}`
            : lang === "es"
              ? `Enlace copiado: ${title}`
              : `Lien copié : ${title}`,
        );
        setTimeout(() => setShareToast(""), 3000);
        return;
      }
    } catch {
      // Ignorer si l'utilisateur annule le partage
    }
    window.open(
      `https://wa.me/?text=${encodeURIComponent(fullText)}`,
      "_blank",
      "noreferrer",
    );
  }

  async function handleApprovePendingPost(postId) {
    const { error } = await supabase
      .from("editorial_posts")
      .update({ is_published: true })
      .eq("id", postId);

    if (!error && session?.user) {
      await loadMyDashboard(session.user.id, session.user.email);
      await fetchDirectory();
    }
  }

  async function handleAuth(e) {
    e.preventDefault();
    setAuthMsg("");
    setAuthSuccess("");
    setAuthLoading(true);

    try {
      if (isSignUp) {
        const resolvedCity =
          city === "__custom__"
            ? customSignUpCity.trim() || "Port-au-Prince"
            : city || "Port-au-Prince";

        const { data: signUpData, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: {
              full_name: fullName,
              gender: gender,
              whatsapp: whatsapp,
              current_city: resolvedCity,
            },
          },
        });
        if (error) {
          setAuthMsg(error.message);
          return;
        }

        let selfieSaved = false;
        if (signUpData?.session && signUpData?.user && signUpSelfieFile) {
          const ext = signUpSelfieFile.name.split(".").pop() || "jpg";
          const selfiePath = `verifications/${signUpData.user.id}/selfie-${Date.now()}.${ext}`;
          const { error: upErr } = await supabase.storage
            .from("portfolios")
            .upload(selfiePath, signUpSelfieFile, { upsert: true });

          let selfieUrl = null;
          if (!upErr) {
            const { data: pub } = supabase.storage
              .from("portfolios")
              .getPublicUrl(selfiePath);
            selfieUrl = `${pub.publicUrl}?t=${Date.now()}`;
          }

          await supabase.from("photographers").upsert({
            id: signUpData.user.id,
            full_name: fullName,
            gender: gender,
            whatsapp: whatsapp,
            current_city: resolvedCity,
            verification_selfie_url: selfieUrl,
            is_available_now: true,
          });
          selfieSaved = Boolean(selfieUrl);
        }

        setSignUpSelfieFile(null);
        setAuthSuccess(
          !selfieSaved
            ? lang === "en"
              ? `Account created! A confirmation email was sent to ${email} (check spam too). Once confirmed, sign in and add your verification selfie in your Photographer Space.`
              : lang === "es"
                ? `¡Cuenta creada! Se envió un correo de confirmación a ${email} (revisa también el correo no deseado). Una vez confirmado, inicia sesión y añade tu selfie de verificación en tu Espacio de Fotógrafo.`
                : `Compte créé ! Un e-mail de confirmation a été envoyé à ${email} (vérifiez aussi les spams). Une fois confirmé, connectez-vous et ajoutez votre selfie de vérification dans votre Espace Photographe.`
            : lang === "en"
            ? `Account created and selfie saved for identity verification! A confirmation email was sent to ${email}.`
            : lang === "es"
              ? `¡Cuenta creada y selfie guardada para verificación de identidad! Se envió un correo de confirmación a ${email}.`
              : `Compte créé et selfie enregistré pour vérification d'identité ! Un email de validation a été envoyé à ${email}.`,
        );
        setIsSignUp(false);
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) {
          if (error.message.toLowerCase().includes("email not confirmed")) {
            setAuthMsg(
              lang === "en"
                ? "Your email is not confirmed yet. Check your inbox (and spam folder)."
                : lang === "es"
                  ? "Tu correo aún no está confirmado. Revisa tu bandeja de entrada (y correo no deseado)."
                  : "Votre email n’est pas encore confirmé. Vérifiez votre boîte mail (et les spams).",
            );
            return;
          }
          setAuthMsg(error.message);
          return;
        }
        setView("dashboard");
      }
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleUploadSelfie() {
    if (!selfieFile || !myProfile) return;
    setUploadingSelfie(true);
    setBadgeMsg("");

    try {
      const selfieToSend = await compressImage(selfieFile, 1200);
      const ext = selfieToSend.name.split(".").pop() || "jpg";
      const filePath = `verifications/${myProfile.id}/selfie-${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolios")
        .upload(filePath, selfieToSend, {
          upsert: true,
          contentType: selfieToSend.type,
          cacheControl: STORAGE_CACHE,
        });

      if (uploadError) {
        setBadgeMsg(
          lang === "en"
            ? `Selfie upload error: ${uploadError.message}`
            : lang === "es"
              ? `Error al subir selfie: ${uploadError.message}`
              : `Erreur upload selfie : ${uploadError.message}`,
        );
        return;
      }

      const { data: pubUrl } = supabase.storage
        .from("portfolios")
        .getPublicUrl(filePath);

      const selfieUrl = `${pubUrl.publicUrl}?t=${Date.now()}`;

      const { data: updated, error: updateError } = await supabase
        .from("photographers")
        .update({
          verification_selfie_url: selfieUrl,
          updated_at: new Date().toISOString(),
        })
        .eq("id", myProfile.id)
        .select()
        .single();

      if (updateError) {
        setBadgeMsg(
          lang === "en"
            ? `Selfie save error: ${updateError.message}`
            : lang === "es"
              ? `Error al guardar selfie: ${updateError.message}`
              : `Erreur enregistrement selfie : ${updateError.message}`,
        );
        return;
      }

      if (updated) {
        setMyProfile(updated);
        setSelfieFile(null);
        setBadgeMsg(
          lang === "en"
            ? "Identity verification selfie saved!"
            : lang === "es"
              ? "¡Selfie de verificación de identidad guardada!"
              : "Selfie de vérification d'identité enregistré !",
        );
        await fetchDirectory();
      }
    } finally {
      setUploadingSelfie(false);
    }
  }

  async function handleRequestBlueBadge() {
    if (!myProfile) return;
    setBadgeMsg("");
    setSaving(true);

    try {
      const { data, error } = await supabase
        .from("photographers")
        .update({
          blue_badge_status: "pending",
          blue_badge_requested_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        })
        .eq("id", myProfile.id)
        .select()
        .single();

      if (error) {
        setBadgeMsg(
          lang === "en"
            ? `Blue Badge request error: ${error.message}`
            : lang === "es"
              ? `Error de solicitud de Insignia Azul: ${error.message}`
              : `Erreur demande Badge Bleu : ${error.message}`,
        );
        return;
      }

      if (data) {
        setMyProfile(data);
        setBadgeMsg(
          lang === "en"
            ? "Request sent! Confirm your $50 USD / year payment on WhatsApp (MonCash, Zelle, PayPal, or wire) to activate your Blue Badge."
            : lang === "es"
              ? "¡Solicitud enviada! Confirma tu pago de $50 USD / año por WhatsApp (MonCash, Zelle, PayPal o transferencia) para activar tu Insignia Azul."
              : "Demande envoyée ! Confirmez votre paiement de 50 $ USD / an sur WhatsApp (MonCash, Zelle, PayPal ou virement) pour activer votre Badge Bleu.",
        );
        await fetchDirectory();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleModerationBadgeDecision(targetId, approve) {
    const expiresAt = approve
      ? new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString()
      : null;

    const { data, error } = await supabase
      .from("photographers")
      .update({
        has_blue_badge: approve,
        blue_badge_status: approve ? "active" : "none",
        blue_badge_expires_at: expiresAt,
        updated_at: new Date().toISOString(),
      })
      .eq("id", targetId)
      .select("id");

    if (error || !data || data.length === 0) {
      alert(
        lang === "en"
          ? "Unable to update this badge. Only moderators can do this."
          : lang === "es"
            ? "No se pudo actualizar esta insignia. Solo los moderadores pueden hacerlo."
            : "Impossible de modifier ce badge. Seuls les modérateurs peuvent le faire.",
      );
      return;
    }

    await fetchDirectory();
    if (session?.user) {
      await loadMyDashboard(session.user.id, session.user.email);
    }
  }

  async function updateLiveStatus(updates) {
    if (!myProfile) return;
    setSaving(true);
    const payload = { ...updates, updated_at: new Date().toISOString() };
    const { data, error } = await supabase
      .from("photographers")
      .update(payload)
      .eq("id", myProfile.id)
      .select()
      .single();

    if (!error && data) {
      setMyProfile(data);
      fetchDirectory();
    }
    setSaving(false);
  }

  async function handleSavePersonalInfo(e) {
    e.preventDefault();
    if (!myProfile) return;
    setProfileMsg("");
    setSaving(true);

    const { data, error } = await supabase
      .from("photographers")
      .update({
        full_name: profileFullName.trim() || myProfile.full_name,
        studio_name: profileStudioName.trim() || null,
        gender: profileGender || null,
        whatsapp: profileWhatsapp.trim(),
        specialty: profileSpecialty.trim() || null,
        bank_info: profileBankInfo.trim() || null,
        moncash_info: profileMoncashInfo.trim() || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", myProfile.id)
      .select()
      .single();

    setSaving(false);

    if (error) {
      setProfileMsg(
        lang === "en"
          ? `Error: ${error.message}`
          : lang === "es"
            ? `Error: ${error.message}`
            : `Erreur : ${error.message}`,
      );
      return;
    }

    if (data) {
      setMyProfile(data);
      setProfileMsg(
        lang === "en"
          ? "Personal info, gender, and payment methods saved!"
          : lang === "es"
            ? "¡Información personal, sexo y métodos de pago guardados!"
            : "Informations personnelles, sexe et moyens de paiement enregistrés !",
      );
      await fetchDirectory();
    }
  }

  async function handleUploadAvatar() {
    if (!avatarFile || !myProfile) return;
    setUploadingAvatar(true);

    try {
      const avatarToSend = await compressImage(avatarFile, 800);
      const fileExt = avatarToSend.name.split(".").pop();
      const filePath = `${myProfile.id}/avatar-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolios")
        .upload(filePath, avatarToSend, {
          upsert: true,
          contentType: avatarToSend.type,
          cacheControl: STORAGE_CACHE,
        });

      if (uploadError) {
        alert(
          lang === "en"
            ? `Profile photo upload error: ${uploadError.message}`
            : lang === "es"
              ? `Error al subir foto de perfil: ${uploadError.message}`
              : `Erreur upload photo de profil : ${uploadError.message}`,
        );
        return;
      }

      const { data: pubUrl } = supabase.storage
        .from("portfolios")
        .getPublicUrl(filePath);

      const cacheBustedUrl = `${pubUrl.publicUrl}?t=${Date.now()}`;

      const { data: updated, error: updateError } = await supabase
        .from("photographers")
        .update({
          avatar_url: cacheBustedUrl,
          updated_at: new Date().toISOString(),
        })
        .eq("id", myProfile.id)
        .select()
        .single();

      if (updateError) {
        alert(
          lang === "en"
            ? `Profile update error: ${updateError.message}`
            : lang === "es"
              ? `Error al actualizar perfil: ${updateError.message}`
              : `Erreur mise à jour profil : ${updateError.message}`,
        );
        return;
      }

      if (updated) {
        setMyProfile(updated);
        setAvatarFile(null);
        await fetchDirectory();
        alert(
          lang === "en"
            ? "Profile photo saved successfully!"
            : lang === "es"
              ? "¡Foto de perfil guardada con éxito!"
              : "Photo de profil enregistrée avec succès !",
        );
      }
    } catch (err) {
      alert(
        lang === "en"
          ? `Unexpected error: ${err.message || err}`
          : lang === "es"
            ? `Error inesperado: ${err.message || err}`
            : `Erreur inattendue : ${err.message || err}`,
      );
    } finally {
      setUploadingAvatar(false);
    }
  }

  async function handleUploadCover() {
    if (!coverFile || !myProfile) return;
    setUploadingCover(true);

    try {
      const coverToSend = await compressImage(coverFile, 1600);
      const fileExt = coverToSend.name.split(".").pop();
      const filePath = `${myProfile.id}/cover-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolios")
        .upload(filePath, coverToSend, {
          upsert: true,
          contentType: coverToSend.type,
          cacheControl: STORAGE_CACHE,
        });

      if (uploadError) {
        alert(
          lang === "en"
            ? `Cover photo upload error: ${uploadError.message}`
            : lang === "es"
              ? `Error al subir foto de portada: ${uploadError.message}`
              : `Erreur upload photo de couverture : ${uploadError.message}`,
        );
        return;
      }

      const { data: pubUrl } = supabase.storage
        .from("portfolios")
        .getPublicUrl(filePath);

      const cacheBustedUrl = `${pubUrl.publicUrl}?t=${Date.now()}`;

      const { data: updated, error: updateError } = await supabase
        .from("photographers")
        .update({
          cover_url: cacheBustedUrl,
          updated_at: new Date().toISOString(),
        })
        .eq("id", myProfile.id)
        .select()
        .single();

      if (updateError) {
        alert(
          lang === "en"
            ? `Cover update error: ${updateError.message}`
            : lang === "es"
              ? `Error al actualizar portada: ${updateError.message}`
              : `Erreur mise à jour couverture : ${updateError.message}`,
        );
        return;
      }

      if (updated) {
        setMyProfile(updated);
        setCoverFile(null);
        await fetchDirectory();
        alert(
          lang === "en"
            ? "Cover photo saved successfully!"
            : lang === "es"
              ? "¡Foto de portada guardada con éxito!"
              : "Photo de couverture enregistrée avec succès !",
        );
      }
    } catch (err) {
      alert(
        lang === "en"
          ? `Unexpected error: ${err.message || err}`
          : lang === "es"
            ? `Error inesperado: ${err.message || err}`
            : `Erreur inattendue : ${err.message || err}`,
      );
    } finally {
      setUploadingCover(false);
    }
  }

  async function handleUploadWork(e) {
    e.preventDefault();
    setWorkMsg("");
    setWorkError("");

 if (!workFile || !myProfile) {
  setWorkError(
    lang === "en"
      ? "Select an image before publishing."
      : lang === "es"
        ? "Selecciona una imagen antes de publicar."
        : "Sélectionnez une image avant de publier."
  );
  return;
}

const isVerified = Boolean(
  myProfile?.is_verified || myProfile?.verified || myProfile?.badge_verified
);
const maxWorks = isVerified ? PRO_LIMIT : FREE_LIMIT;

if (myWorks.length >= maxWorks) {
  setWorkError(
    lang === "en"
      ? `Portfolio limit reached (${maxWorks} photos).`
      : lang === "es"
        ? `Límite de portafolio alcanzado (${maxWorks} fotos).`
        : `Limite du portfolio atteinte (${maxWorks} photos).`
  );
  return;
}

    setSaving(true);

    try {
      const workToSend = await compressImage(workFile);
      const fileExt = workToSend.name.split(".").pop();
      const filePath = `${myProfile.id}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolios")
        .upload(filePath, workToSend, {
          contentType: workToSend.type,
          cacheControl: STORAGE_CACHE,
        });

      if (uploadError) {
        setWorkError(
          lang === "en"
            ? `Image upload failed: ${uploadError.message}`
            : lang === "es"
              ? `Error al subir la imagen: ${uploadError.message}`
              : `Échec de l’envoi de l’image : ${uploadError.message}`,
        );
        return;
      }

      const { data: pubUrl } = supabase.storage
        .from("portfolios")
        .getPublicUrl(filePath);

      const { error: insertError } = await supabase
        .from("portfolio_works")
        .insert({
          photographer_id: myProfile.id,
          title:
            workTitle ||
            (lang === "en"
              ? "Photo work"
              : lang === "es"
                ? "Trabajo fotográfico"
                : "Réalisation photo"),
          category: workCategory,
          city_taken: myProfile.current_city,
          image_url: pubUrl.publicUrl,
        });

      if (insertError) {
        setWorkError(
          lang === "en"
            ? `Image uploaded but save error: ${insertError.message}`
            : lang === "es"
              ? `Imagen subida pero error al guardar: ${insertError.message}`
              : `Image envoyée mais erreur d’enregistrement : ${insertError.message}`,
        );
        return;
      }

      setWorkTitle("");
      setWorkFile(null);
      e.target.reset();
      setWorkMsg(
        lang === "en"
          ? "Photo added to portfolio successfully!"
          : lang === "es"
            ? "¡Foto añadida al portafolio con éxito!"
            : "Photo ajoutée au portfolio avec succès !",
      );
      await loadMyDashboard(myProfile.id);
      await fetchDirectory();
    } catch (err) {
      setWorkError(
        lang === "en"
          ? `Network or timeout error: ${err.message || err}`
          : lang === "es"
            ? `Error de red o tiempo de espera: ${err.message || err}`
            : `Erreur réseau ou timeout : ${err.message || err}`,
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteWork(workId) {
    await supabase.from("portfolio_works").delete().eq("id", workId);
    loadMyDashboard(myProfile.id);
    fetchDirectory();
  }

  const fetchStories = async () => {
    const { data, error } = await supabase
      .from("photographer_stories")
      .select("*")
      .gt("expires_at", new Date().toISOString())
      .order("created_at", { ascending: false });

    if (!error && data) {
      setStoriesList(data);
    }
  };

  const handlePublishStory = async (e) => {
    e.preventDefault();
    if (!session?.user?.id || !storyFile || uploadingStory) return;

    const isVideo = storyFile.type.startsWith("video/");
    const isImage = storyFile.type.startsWith("image/");

    if (!isImage && !isVideo) {
      alert(
        lang === "en"
          ? "Choose only a photo or video."
          : lang === "es"
            ? "Elige únicamente una foto o un video."
            : "Choisis uniquement une photo ou une vidéo.",
      );
      return;
    }

    const maxBytes = 20 * 1024 * 1024;
    if (storyFile.size > maxBytes) {
      alert(
        lang === "en"
          ? "The file is too large (20 MB max)."
          : lang === "es"
            ? "El archivo es demasiado pesado (máximo 20 MB)."
            : "Le fichier est trop lourd (maximum 20 Mo).",
      );
      return;
    }

    setUploadingStory(true);
    try {
      const storyToSend = isImage ? await compressImage(storyFile, 1280) : storyFile;
      const ext =
        storyToSend.name.split(".").pop()?.toLowerCase() ||
        (isVideo ? "mp4" : "jpg");
      const filePath = `${session.user.id}/${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("stories-media")
        .upload(filePath, storyToSend, {
          contentType: storyToSend.type,
          cacheControl: STORAGE_CACHE,
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from("stories-media")
        .getPublicUrl(filePath);

      const { data: inserted, error: insertError } = await supabase
        .from("photographer_stories")
        .insert({
          photographer_id: session.user.id,
          media_url: publicUrlData.publicUrl,
          media_type: isVideo ? "video" : "image",
          caption: storyCaption.trim(),
          city: (storyCity || myProfile?.current_city || "Haïti").trim(),
        })
        .select("*")
        .single();

      if (insertError) throw insertError;

      setStoriesList((prev) => [inserted, ...prev]);
      setStoryFile(null);
      setStoryCaption("");
      setStoryCity("");
      setStoryComposerOpen(false);
    } catch (err) {
      console.error("Erreur publication story:", err);
      alert(
        lang === "en"
          ? "Unable to publish story right now."
          : lang === "es"
            ? "No se puede publicar la historia por el momento."
            : "Impossible de publier la story pour le moment.",
      );
    } finally {
      setUploadingStory(false);
    }
  };

  const handleDeleteStory = async (story) => {
    if (!session?.user?.id || session.user.id !== story.photographer_id) return;

    const { error } = await supabase
      .from("photographer_stories")
      .delete()
      .eq("id", story.id)
      .eq("photographer_id", session.user.id);

    if (!error) {
      setStoriesList((prev) => prev.filter((item) => item.id !== story.id));
      if (activeStory?.id === story.id) setActiveStory(null);
    }
  };

  async function handleCreatePhotoSale(e) {
    e.preventDefault();
    setSaleMsg("");
    setSaleError("");

    if (!session?.user || !myProfile) {
      setSaleError(
        lang === "en"
          ? "Sign in as a photographer to list an image for sale."
          : lang === "es"
            ? "Inicia sesión como fotógrafo para poner una imagen a la venta."
            : "Connectez-vous en tant que photographe pour mettre une image en vente.",
      );
      return;
    }

    if (!saleFile) {
      setSaleError(
        lang === "en"
          ? "Select the image to list for sale."
          : lang === "es"
            ? "Selecciona la imagen para poner a la venta."
            : "Sélectionnez l'image à mettre en vente.",
      );
      return;
    }

    const numericPrice = Number(salePrice);
    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setSaleError(
        lang === "en"
          ? "Enter a valid price greater than 0 USD."
          : lang === "es"
            ? "Ingresa un precio válido mayor a 0 USD."
            : "Entrez un prix valide supérieur à 0 USD.",
      );
      return;
    }

    setPostingSale(true);

    try {
      const saleToSend = await compressImage(saleFile, 1600);
      const fileExt = saleToSend.name.split(".").pop();
      const filePath = `sales/${session.user.id}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolios")
        .upload(filePath, saleToSend, {
          contentType: saleToSend.type,
          cacheControl: STORAGE_CACHE,
        });

      if (uploadError) {
        setSaleError(
          lang === "en"
            ? `Image upload error: ${uploadError.message}`
            : lang === "es"
              ? `Error al subir imagen: ${uploadError.message}`
              : `Erreur upload image : ${uploadError.message}`,
        );
        return;
      }

      const { data: pubUrl } = supabase.storage
        .from("portfolios")
        .getPublicUrl(filePath);

      const payload = {
        photographer_id: myProfile.id,
        title: saleTitle.trim(),
        category: saleCategory,
        format_type: saleFormat,
        price: numericPrice,
        city: myProfile.current_city || "Port-au-Prince",
        image_url: pubUrl.publicUrl,
        status: "Disponible",
      };
      if (saleDesc.trim()) {
        payload.description = saleDesc.trim();
      }

      const { error: insertError } = await supabase
        .from("photo_sales")
        .insert(payload);

      if (insertError) {
        setSaleError(
          lang === "en"
            ? `Save error: ${insertError.message}`
            : lang === "es"
              ? `Error al guardar: ${insertError.message}`
              : `Erreur enregistrement : ${insertError.message}`,
        );
        return;
      }

      setSaleTitle("");
      setSalePrice("");
      setSaleDesc("");
      setSaleFile(null);
      e.target.reset();
      setSaleMsg(
        lang === "en"
          ? "Your image is now listed for sale on the site!"
          : lang === "es"
            ? "¡Tu imagen ya está a la venta en el sitio!"
            : "Votre image est maintenant mise en vente sur le site !",
      );
      await fetchDirectory();
    } catch (err) {
      setSaleError(
        lang === "en"
          ? `Unexpected error: ${err.message || err}`
          : lang === "es"
            ? `Error inesperado: ${err.message || err}`
            : `Erreur inattendue : ${err.message || err}`,
      );
    } finally {
      setPostingSale(false);
    }
  }

  async function handleTogglePhotoSaleStatus(sale) {
    const nextStatus = sale.status === "Disponible" ? "Vendu" : "Disponible";
    await supabase
      .from("photo_sales")
      .update({ status: nextStatus })
      .eq("id", sale.id);
    await fetchDirectory();
  }

  async function handleDeletePhotoSale(saleId) {
    await supabase.from("photo_sales").delete().eq("id", saleId);
    await fetchDirectory();
  }

  async function handleSendInquiry(e, targetPhotographer) {
    e.preventDefault();
    if (!targetPhotographer) return;

    const { error } = await supabase.from("booking_inquiries").insert({
      photographer_id: targetPhotographer.id,
      client_name: clientName,
      client_whatsapp: clientWhatsapp,
      event_city: targetPhotographer.current_city,
      event_date: eventDate || null,
      project_details: projectDetails,
    });

    if (!error) {
      setBookingSent(true);
      setClientName("");
      setClientWhatsapp("");
      setEventDate("");
      setProjectDetails("");
    }
  }

  async function handleAddReview(e, targetPhotographer) {
    e.preventDefault();
    if (!targetPhotographer) return;
    setReviewMsg("");
    setSubmittingReview(true);

    const { error } = await supabase.from("photographer_reviews").insert({
      photographer_id: targetPhotographer.id,
      client_name: reviewName.trim(),
      rating: Number(reviewRating),
      comment: reviewComment.trim(),
    });

    setSubmittingReview(false);

    if (error) {
      setReviewMsg(
        lang === "en"
          ? `Error: ${error.message}`
          : lang === "es"
            ? `Error: ${error.message}`
            : `Erreur : ${error.message}`,
      );
      return;
    }

    setReviewName("");
    setReviewRating(5);
    setReviewComment("");
    setReviewMsg(t.profile.reviewSuccess);
    await fetchDirectory();
  }

  async function handleEditorialMediaUpload(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length || !session?.user) return;

    setUploadingMedia(true);
    setPostError("");

    try {
      const uploadedUrls = [];

      for (let i = 0; i < files.length; i += 1) {
        const file = await compressImage(files[i], 1600);
        const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const filePath = `editorial/${session.user.id}/${Date.now()}-${i}-${cleanName}`;

        const { error: uploadError } = await supabase.storage
          .from("portfolios")
          .upload(filePath, file, {
            upsert: false,
            contentType: file.type,
            cacheControl: STORAGE_CACHE,
          });

        if (uploadError) {
          setPostError(
            lang === "en"
              ? `Image/flyer upload error (${file.name}): ${uploadError.message}`
              : lang === "es"
                ? `Error al subir imagen/flyer (${file.name}): ${uploadError.message}`
                : `Erreur upload image/flyer (${file.name}) : ${uploadError.message}`,
          );
          return;
        }

        const { data: pubUrl } = supabase.storage
          .from("portfolios")
          .getPublicUrl(filePath);

        if (pubUrl?.publicUrl) {
          uploadedUrls.push(pubUrl.publicUrl);
        }
      }

      setPostImageUrls((prev) => [...prev, ...uploadedUrls]);
    } catch (err) {
      setPostError(
        lang === "en"
          ? `Unexpected error: ${err.message || err}`
          : lang === "es"
            ? `Error inesperado: ${err.message || err}`
            : `Erreur inattendue : ${err.message || err}`,
      );
    } finally {
      setUploadingMedia(false);
      e.target.value = "";
    }
  }

  function handleRemoveSelectedPostImage(urlToRemove) {
    setPostImageUrls((prev) => prev.filter((url) => url !== urlToRemove));
  }

  function handleApplyAssistantInDashboard() {
    const built = formatNotesToArticle({
      rawNotes: rawDraftNotes,
      postType,
      writerName,
      city: postCity,
      eventDate: eventPostDate,
      currentTitle: postTitle,
      lang,
    });
    if (built.title) setPostTitle(built.title);
    if (built.content) setPostContent(built.content);
  }

  function handleApplyAssistantInPublicForm() {
    const built = formatNotesToArticle({
      rawNotes: pubRawNotes,
      postType: pubType,
      writerName: pubWriter,
      city: pubCity,
      eventDate: pubEventDate,
      currentTitle: pubTitle,
      lang,
    });
    if (built.title) setPubTitle(built.title);
    if (built.content) setPubContent(built.content);
  }

  async function handleCreateEditorialPost(e) {
    e.preventDefault();
    setPostMsg("");
    setPostError("");

    if (!session?.user) {
      setPostError(
        lang === "en"
          ? "Sign in to save or submit a news item."
          : lang === "es"
            ? "Inicia sesión para guardar o enviar una noticia."
            : "Connectez-vous pour enregistrer ou soumettre une nouvelle.",
      );
      return;
    }

    setSavingPost(true);

    try {
      const trimmed = postContent.trim();
      const summary =
        trimmed.length > 180 ? `${trimmed.slice(0, 177).trim()}...` : trimmed;
      const finalImages = postImageUrls.filter(Boolean);

      const { error } = await supabase.from("editorial_posts").insert({
        title: postTitle.trim(),
        post_type: postType,
        writer_name: writerName.trim(),
        media_outlet: mediaOutlet.trim() || null,
        city: postCity || null,
        event_date: eventPostDate || null,
        summary,
        content: trimmed,
        image_url: finalImages[0] || null,
        image_urls: finalImages,
        image_credit: imageCredit.trim() || null,
        is_published: Boolean(publishNow),
        created_by: session.user.id,
      });

      if (error) {
        setPostError(
          lang === "en"
            ? `Error: ${error.message}`
            : lang === "es"
              ? `Error: ${error.message}`
              : `Erreur : ${error.message}`,
        );
        return;
      }

      setPostTitle("");
      setWriterName("");
      setMediaOutlet("");
      setEventPostDate("");
      setRawDraftNotes("");
      setPostContent("");
      setPostImageUrls([]);
      setImageCredit("");
      setPostMsg(
        publishNow
          ? lang === "en"
            ? "News item published in the News section!"
            : lang === "es"
              ? "¡Noticia publicada en la sección Noticias!"
              : "Nouvelle publiée dans l'espace Nouvelles !"
          : lang === "en"
            ? "Draft saved awaiting admin publication."
            : lang === "es"
              ? "Borrador guardado pendiente de publicación por el administrador."
              : "Brouillon enregistré en attente de publication admin.",
      );

      await loadMyDashboard(session.user.id, session.user.email);
      await fetchDirectory();
    } catch (err) {
      setPostError(
        lang === "en"
          ? `Unexpected error: ${err.message || err}`
          : lang === "es"
            ? `Error inesperado: ${err.message || err}`
            : `Erreur inattendue : ${err.message || err}`,
      );
    } finally {
      setSavingPost(false);
    }
  }

  async function handleSubmitPublicEditorialPost(e) {
    e.preventDefault();
    setPubMsg("");
    setPubError("");
    setSubmittingPublicPost(true);

    try {
      const trimmed = pubContent.trim();
      const summary =
        trimmed.length > 180 ? `${trimmed.slice(0, 177).trim()}...` : trimmed;

      const { error } = await supabase.from("editorial_posts").insert({
        title: pubTitle.trim(),
        post_type: pubType,
        writer_name: pubWriter.trim(),
        media_outlet:
          lang === "en"
            ? "Community submission"
            : lang === "es"
              ? "Contribución comunitaria"
              : "Contribution communautaire",
        city: pubCity || null,
        event_date: pubEventDate || null,
        summary,
        content: trimmed,
        image_url: null,
        image_urls: [],
        image_credit: pubCredit.trim() || null,
        is_published: false,
        created_by: session?.user?.id || null,
      });

      if (error) {
        setPubError(
          lang === "en"
            ? `Submission error: ${error.message}`
            : lang === "es"
              ? `Error al enviar: ${error.message}`
              : `Erreur lors de l'envoi : ${error.message}`,
        );
        return;
      }

      setPubTitle("");
      setPubWriter("");
      setPubEventDate("");
      setPubRawNotes("");
      setPubContent("");
      setPubCredit("");
      setPubMsg(t.newsPage.proposalSuccess);
    } catch (err) {
      setPubError(
        lang === "en"
          ? `Unexpected error: ${err.message || err}`
          : lang === "es"
            ? `Error inesperado: ${err.message || err}`
            : `Erreur inattendue : ${err.message || err}`,
      );
    } finally {
      setSubmittingPublicPost(false);
    }
  }

  async function handleDeleteEditorialPost(postId) {
    await supabase.from("editorial_posts").delete().eq("id", postId);
    if (session?.user) {
      await loadMyDashboard(session.user.id, session.user.email);
    }
    await fetchDirectory();
  }

  async function handleCreateMarketItem(e) {
    e.preventDefault();
    setMarketMsg("");
    setMarketError("");

    if (!session?.user) {
      setMarketError(
        lang === "en"
          ? "Sign in to list gear."
          : lang === "es"
            ? "Inicia sesión para publicar equipo."
            : "Connectez-vous pour publier un matériel.",
      );
      return;
    }

    const numericPrice = Number(itemPrice);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      setMarketError(
        lang === "en"
          ? "Enter a valid price in USD."
          : lang === "es"
            ? "Ingresa un precio válido en USD."
            : "Entrez un prix valide en USD.",
      );
      return;
    }

    setPostingItem(true);

    try {
      let publicImageUrl = null;

      if (itemFile) {
        const itemToSend = await compressImage(itemFile, 1400);
        const fileExt = itemToSend.name.split(".").pop();
        const filePath = `marketplace/${session.user.id}/${Date.now()}.${fileExt}`;
        const { error: uploadErr } = await supabase.storage
          .from("portfolios")
          .upload(filePath, itemToSend, {
            contentType: itemToSend.type,
            cacheControl: STORAGE_CACHE,
          });

        if (uploadErr) {
          setMarketError(
            lang === "en"
              ? `Photo upload error: ${uploadErr.message}`
              : lang === "es"
                ? `Error al subir foto: ${uploadErr.message}`
                : `Erreur upload photo : ${uploadErr.message}`,
          );
          return;
        }

        const { data: pubUrl } = supabase.storage
          .from("portfolios")
          .getPublicUrl(filePath);
        publicImageUrl = pubUrl.publicUrl;
      }

      const { error: insertErr } = await supabase
        .from("marketplace_items")
        .insert({
          seller_id: session.user.id,
          title: itemTitle.trim(),
          category: itemCategory,
          condition: itemCondition,
          price: numericPrice,
          city: itemCity,
          whatsapp: itemWhatsapp.trim(),
          description: itemDesc.trim(),
          image_url: publicImageUrl,
          status: "Disponible",
        });

      if (insertErr) {
        setMarketError(
          lang === "en"
            ? `Publish error: ${insertErr.message}`
            : lang === "es"
              ? `Error al publicar: ${insertErr.message}`
              : `Erreur publication : ${insertErr.message}`,
        );
        return;
      }

      setItemTitle("");
      setItemPrice("");
      setItemWhatsapp("");
      setItemDesc("");
      setItemFile(null);
      e.target.reset();
      setMarketMsg(
        lang === "en"
          ? "Your gear is now live!"
          : lang === "es"
            ? "¡Tu equipo ya está en línea!"
            : "Votre matériel est maintenant en ligne !",
      );
      await fetchDirectory();
    } catch (err) {
      setMarketError(
        lang === "en"
          ? `Unexpected error: ${err.message || err}`
          : lang === "es"
            ? `Error inesperado: ${err.message || err}`
            : `Erreur inattendue : ${err.message || err}`,
      );
    } finally {
      setPostingItem(false);
    }
  }

  async function handleToggleSold(item) {
    const nextStatus = item.status === "Disponible" ? "Vendu" : "Disponible";
    await supabase
      .from("marketplace_items")
      .update({ status: nextStatus })
      .eq("id", item.id);
    await fetchDirectory();
  }

  async function handleDeleteMarketItem(itemId) {
    await supabase.from("marketplace_items").delete().eq("id", itemId);
    await fetchDirectory();
  }

  function navigateTo(nextView) {
    setView(nextView);
    setMenuOpen(false);
    setNotifOpen(false);
  }

  const photographersById = {};
  photographers.forEach((p) => {
    photographersById[p.id] = p;
  });

  const unreadNotifCount = notifications.filter((n) => !n.is_read).length;

  const visibleStories = storiesList.filter((st) => {
    const expiresAt = st.expires_at
      ? new Date(st.expires_at).getTime()
      : new Date(st.created_at).getTime() + STORY_TTL_MS;
    return !expiresAt || nowTick < expiresAt;
  });

  const profilePhotographer = activePhotographerId
    ? photographersById[activePhotographerId] ||
      (myProfile?.id === activePhotographerId ? myProfile : null)
    : null;

  // Villes dynamiques selon le pays sélectionné dans la barre de recherche
  const availableFilterCities = countryFilter
    ? Array.from(
        new Set([
          ...(COUNTRIES_AND_CITIES[countryFilter] || []),
          ...photographers
            .filter((p) => getCountryFromCity(p.current_city) === countryFilter)
            .map((p) => p.current_city)
            .filter(Boolean),
        ]),
      )
    : Array.from(
        new Set([
          ...ALL_WORLD_CITIES,
          ...photographers.map((p) => p.current_city).filter(Boolean),
        ]),
      );

  // Compteurs dynamiques par catégorie pour "Tendances & Réservations Rapides"
  const categoryCounts = {};
  WORK_CATEGORIES.forEach((cat) => {
    const matchingPhotographerIds = new Set(
      photographers
        .filter((p) => {
          const specMatch = p.specialty
            ?.toLowerCase()
            .includes(cat.split(" ")[0].toLowerCase());
          const workMatch = (worksByPhotographer[p.id] || []).some(
            (w) => w.category === cat,
          );
          return specMatch || workMatch;
        })
        .map((p) => p.id),
    );
    categoryCounts[cat] = matchingPhotographerIds.size;
  });

  const filteredPhotographers = photographers
    .filter((p) => {
      const pCountry = getCountryFromCity(p.current_city);
      const matchesSearch =
        p.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.studio_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.specialty?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.current_city?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCountry = countryFilter ? pCountry === countryFilter : true;
      const matchesCity = cityFilter ? p.current_city === cityFilter : true;
      const matchesLive = onlyAvailable ? p.is_available_now : true;
      const matchesEventType = eventTypeFilter
        ? p.specialty
            ?.toLowerCase()
            .includes(eventTypeFilter.split(" ")[0].toLowerCase()) ||
          (worksByPhotographer[p.id] || []).some(
            (w) => w.category === eventTypeFilter,
          )
        : true;
      return (
        matchesSearch &&
        matchesCountry &&
        matchesCity &&
        matchesLive &&
        matchesEventType
      );
    })
    .sort((a, b) => {
      const aBlue = isBlueBadgeActive(a);
      const bBlue = isBlueBadgeActive(b);
      if (aBlue !== bBlue) return aBlue ? -1 : 1;
      if (Boolean(a.is_available_now) !== Boolean(b.is_available_now)) {
        return a.is_available_now ? -1 : 1;
      }
      return 0;
    });

  const filteredVisitorWorks = allWorks
    .filter((w) =>
      visitorWorkCategory === "Tous"
        ? true
        : w.category === visitorWorkCategory,
    )
    .sort((a, b) => {
      const aBlue = isBlueBadgeActive(photographersById[a.photographer_id]);
      const bBlue = isBlueBadgeActive(photographersById[b.photographer_id]);
      if (aBlue !== bBlue) return aBlue ? -1 : 1;
      return 0;
    });

  const visibleMyWorks = myWorks.filter((w) =>
    myWorkFilterCategory === "Tous"
      ? true
      : w.category === myWorkFilterCategory,
  );

  const filteredPhotoSales = photoSales
    .filter((s) => {
      const owner = photographersById[s.photographer_id];
      const matchesCat =
        saleFilterCategory === "Tous" || s.category === saleFilterCategory;
      const matchesFmt =
        saleFilterFormat === "Tous" || s.format_type === saleFilterFormat;
      const matchesCity = !saleFilterCity || s.city === saleFilterCity;
      const matchesActive =
        !onlyActiveShopPhotographers || Boolean(owner?.is_available_now);
      return matchesCat && matchesFmt && matchesCity && matchesActive;
    })
    .sort((a, b) => {
      const aBlue = isBlueBadgeActive(photographersById[a.photographer_id]);
      const bBlue = isBlueBadgeActive(photographersById[b.photographer_id]);
      if (aBlue !== bBlue) return aBlue ? -1 : 1;
      return 0;
    });

  const filteredEditorialPosts = editorialPosts.filter((post) => {
    if (postFilter === "Tous") return true;
    if (postFilter === "Photographes haïtiens")
      return post.post_type === "portrait_photographe";
    if (postFilter === "Activités récentes")
      return post.post_type === "activite_recente";
    if (postFilter === "À venir") return post.post_type === "a_venir";
    return true;
  });

  const profileWorksAll = profilePhotographer
    ? worksByPhotographer[profilePhotographer.id] || []
    : [];

  const profileWorksFiltered =
    profileWorkCategory === "Tous"
      ? profileWorksAll
      : profileWorksAll.filter((w) => w.category === profileWorkCategory);

  const profileShopPhotos = profilePhotographer
    ? photoSales.filter((s) => s.photographer_id === profilePhotographer.id)
    : [];

  const profileMarketItems = profilePhotographer
    ? marketItems.filter((item) => item.seller_id === profilePhotographer.id)
    : [];

  const profileReviews = profilePhotographer
    ? reviewsByPhotographer[profilePhotographer.id] || []
    : [];

  const profileAvgRating = profileReviews.length
    ? (
        profileReviews.reduce((acc, r) => acc + Number(r.rating || 0), 0) /
        profileReviews.length
      ).toFixed(1)
    : null;

  const profileBannerUrl = profilePhotographer
    ? profilePhotographer.cover_url ||
      profileWorksAll[0]?.image_url ||
      DEFAULT_COVER_IMAGE
    : DEFAULT_COVER_IMAGE;

  const canModerate = Boolean(
    myProfile?.is_verified || myProfile?.can_moderate_posts,
  );
  const badgeCandidates = photographers.filter(
    (p) =>
      p.blue_badge_status === "pending" ||
      p.verification_selfie_url ||
      p.has_blue_badge,
  );

  return (
    <div>
      <header className="navbar">
        <div className="container nav-inner">
          <span className="nav-spacer" aria-hidden="true" />

          <div className="logo" onClick={() => navigateTo("home")}>
            Fotograf<span>Ayiti</span>
          </div>

          <button
            type="button"
            className="burger-btn"
            aria-label={t.nav.toggleMenu}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="burger-bar" />
            <span className="burger-bar" />
            <span className="burger-bar" />
          </button>

          <div className={`nav-actions ${menuOpen ? "open" : ""}`}>
            <button className="btn" onClick={() => navigateTo("home")}>
              {t.nav.explore}
            </button>
            <button
              className="btn"
              onClick={() => navigateTo("works_by_category")}
            >
              {t.nav.worksByCategory}
            </button>
            <button className="btn" onClick={() => navigateTo("photo_shop")}>
              {t.nav.photoShop}
            </button>
            <button className="btn" onClick={() => navigateTo("news")}>
              {t.nav.news}
            </button>
            <button className="btn" onClick={() => navigateTo("updates")}>
              {t.nav.updates}
            </button>
            <button className="btn" onClick={() => navigateTo("marketplace")}>
              {t.nav.marketplace}
            </button>

            <LanguageSwitcher lang={lang} onChangeLang={handleChangeLang} />

            <div style={{ position: "relative" }}>
              <button
                type="button"
                className="btn"
                title={t.notifications.title}
                onClick={() => setNotifOpen((prev) => !prev)}
                style={{ position: "relative" }}
              >
                <Bell size={16} />
                {unreadNotifCount > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "-6px",
                      right: "-6px",
                      background: "var(--red, #ef4444)",
                      color: "#fff",
                      borderRadius: "999px",
                      padding: "1px 6px",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      lineHeight: 1.4,
                    }}
                  >
                    {unreadNotifCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "calc(100% + 8px)",
                    width: "330px",
                    maxWidth: "90vw",
                    maxHeight: "420px",
                    overflowY: "auto",
                    background: "var(--surface, #16181d)",
                    border: "1px solid var(--border)",
                    borderRadius: "12px",
                    padding: "12px",
                    boxShadow: "0 14px 36px rgba(0,0,0,0.45)",
                    zIndex: 1000,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "8px",
                      paddingBottom: "8px",
                      marginBottom: "8px",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    <strong style={{ fontSize: "0.9rem" }}>
                      {t.notifications.title} ({notifications.length})
                    </strong>
                    {unreadNotifCount > 0 && (
                      <button
                        type="button"
                        className="btn"
                        style={{ padding: "3px 8px", fontSize: "0.75rem" }}
                        onClick={handleMarkAllNotificationsRead}
                      >
                        {t.notifications.markAllRead}
                      </button>
                    )}
                  </div>

                  {notifications.length === 0 ? (
                    <p
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--muted)",
                        margin: 0,
                      }}
                    >
                      {t.notifications.empty}
                    </p>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                      }}
                    >
                      {notifications.map((n) => (
                        <div
                          key={n.id}
                          onClick={() => handleMarkNotificationRead(n)}
                          style={{
                            padding: "10px",
                            borderRadius: "8px",
                            background: n.is_read
                              ? "var(--surface-2)"
                              : "rgba(245, 158, 11, 0.12)",
                            border: n.is_read
                              ? "1px solid var(--border)"
                              : "1px solid var(--accent)",
                            cursor: "pointer",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              gap: "6px",
                              fontSize: "0.82rem",
                              fontWeight: 600,
                            }}
                          >
                            <span>{n.title}</span>
                            {!n.is_read && (
                              <span
                                style={{
                                  width: "8px",
                                  height: "8px",
                                  borderRadius: "50%",
                                  background: "var(--accent)",
                                  flexShrink: 0,
                                }}
                              />
                            )}
                          </div>
                          <p
                            style={{
                              fontSize: "0.8rem",
                              color: "var(--muted)",
                              marginTop: "4px",
                              marginBottom: 0,
                            }}
                          >
                            {n.message}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {session ? (
              <>
                <button
                  className="btn btn-primary"
                  onClick={() => navigateTo("dashboard")}
                >
                  <Radio size={16} /> {t.nav.myLiveSpace}
                </button>
                <button
                  className="btn"
                  title={t.nav.signOut}
                  onClick={async () => {
                    await supabase.auth.signOut();
                    navigateTo("home");
                  }}
                >
                  <LogOut size={16} />
                </button>
              </>
            ) : (
              <button
                className="btn btn-primary"
                onClick={() => navigateTo("auth")}
              >
                <Camera size={16} /> {t.nav.photographerSpace}
              </button>
            )}
          </div>
        </div>
      </header>

      {shareToast && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            background: "var(--accent)",
            color: "#111",
            padding: "10px 16px",
            borderRadius: "10px",
            fontWeight: 600,
            zIndex: 9999,
            boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
          }}
        >
          {shareToast}
        </div>
      )}

      {view === "photographer_profile" && (
        <main className="container" style={{ padding: "32px 20px" }}>
          <div style={{ marginBottom: "18px" }}>
            <button
              type="button"
              className="btn"
              onClick={() => navigateTo(previousView || "home")}
            >
              <ArrowLeft size={16} /> {t.profile.back}
            </button>
          </div>

          {!profilePhotographer ? (
            <div className="dashboard-box">
              <p style={{ color: "var(--muted)" }}>{t.profile.notFound}</p>
            </div>
          ) : (
            <>
              <section
                className="dashboard-box"
                style={{ marginBottom: "24px", padding: 0, overflow: "hidden" }}
              >
                <div
                  style={{
                    width: "100%",
                    maxHeight: "300px",
                    background: "#0d0f14",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <img loading="lazy" decoding="async"
                    src={profileBannerUrl}
                    alt={`${t.profile.coverAltPrefix} ${profilePhotographer.studio_name || profilePhotographer.full_name}`}
                    style={{
                      width: "100%",
                      maxHeight: "300px",
                      objectFit: "contain",
                      display: "block",
                    }}
                  />
                </div>

                <div style={{ padding: "20px" }}>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "16px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                        flexWrap: "wrap",
                        flex: 1,
                        minWidth: "240px",
                      }}
                    >
                      <img loading="lazy" decoding="async"
                        src={
                          profilePhotographer.avatar_url || DEFAULT_AVATAR_IMAGE
                        }
                        alt={profilePhotographer.full_name}
                        style={{
                          width: "80px",
                          height: "80px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          objectPosition: "top center",
                          border: "3px solid var(--accent)",
                          flexShrink: 0,
                          background: "var(--surface-2)",
                        }}
                      />

                      <div style={{ flex: 1, minWidth: "200px" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            flexWrap: "wrap",
                          }}
                        >
                          <h1 style={{ margin: 0, fontSize: "1.5rem" }}>
                            {profilePhotographer.studio_name ||
                              profilePhotographer.full_name}
                          </h1>
                          {isBlueBadgeActive(profilePhotographer) && (
                            <span
                              title={t.profile.blueBadgeVerified}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "4px",
                                color: "#3b82f6",
                                fontWeight: 600,
                                fontSize: "0.85rem",
                              }}
                            >
                              <BadgeCheck size={20} color="#3b82f6" />{" "}
                              {t.profile.blueBadgeVerified}
                            </span>
                          )}
                          {profilePhotographer.is_verified && (
                            <CheckCircle size={20} color="#f59e0b" />
                          )}
                          <span
                            className="live-badge"
                            style={{ position: "static" }}
                          >
                            <span
                              className={`dot ${
                                profilePhotographer.is_available_now
                                  ? "dot-online"
                                  : "dot-busy"
                              }`}
                            />
                            {profilePhotographer.is_available_now
                              ? t.home.onlineAvailable
                              : t.home.busy}
                          </span>
                        </div>

                        <p
                          style={{
                            color: "var(--muted)",
                            marginTop: "6px",
                            fontSize: "0.92rem",
                          }}
                        >
                          {profilePhotographer.full_name}
                          {profilePhotographer.gender
                            ? ` • ${translateGender(profilePhotographer.gender)}`
                            : ""}
                          {profilePhotographer.specialty
                            ? ` • ${profilePhotographer.specialty}`
                            : ""}
                          {profileAvgRating
                            ? ` • ★ ${profileAvgRating} (${profileReviews.length} ${
                                profileReviews.length > 1
                                  ? t.profile.reviewPlural
                                  : t.profile.reviewSingle
                              })`
                            : ""}
                          {` • ${getFollowersCount(profilePhotographer.id)} ${
                            getFollowersCount(profilePhotographer.id) > 1
                              ? t.home.subscriberPlural
                              : t.home.subscriberSingle
                          }`}
                        </p>

                        <div
                          style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "8px",
                            marginTop: "10px",
                            alignItems: "center",
                          }}
                        >
                          <span className="city-pill">
                            <MapPin size={14} />{" "}
                            {translateCity(profilePhotographer.current_city)} (
                            {translateCountry(
                              getCountryFromCity(
                                profilePhotographer.current_city,
                              ),
                            )}
                            )
                          </span>
                          {profilePhotographer.address && (
                            <span className="meta-row">
                              {t.profile.addressLabel}{" "}
                              {profilePhotographer.address}
                            </span>
                          )}
                          {typeof profilePhotographer.starting_price ===
                            "number" && (
                            <span className="meta-row">
                              {t.profile.startingAt} $
                              {profilePhotographer.starting_price} USD
                            </span>
                          )}
                        </div>

                        {profilePhotographer.status_note && (
                          <p
                            style={{
                              color: "var(--muted)",
                              marginTop: "8px",
                              fontSize: "0.9rem",
                            }}
                          >
                            {profilePhotographer.status_note}
                          </p>
                        )}
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        gap: "10px",
                        flexWrap: "wrap",
                        width: "100%",
                      }}
                    >
                      <button
                        type="button"
                        className={`btn ${
                          isFollowingPhotographer(profilePhotographer.id)
                            ? "btn-primary"
                            : ""
                        }`}
                        disabled={togglingFollowId === profilePhotographer.id}
                        onClick={(e) =>
                          handleToggleFollow(e, profilePhotographer)
                        }
                      >
                        {isFollowingPhotographer(profilePhotographer.id) ? (
                          <>
                            <UserCheck size={16} /> {t.profile.following} (
                            {getFollowersCount(profilePhotographer.id)})
                          </>
                        ) : (
                          <>
                            <UserPlus size={16} /> {t.profile.follow} (
                            {getFollowersCount(profilePhotographer.id)})
                          </>
                        )}
                      </button>

                      {profilePhotographer.whatsapp && (
                        <a
                          className="btn btn-whatsapp"
                          href={`https://wa.me/${profilePhotographer.whatsapp.replace(
                            /\D/g,
                            "",
                          )}?text=${encodeURIComponent(
                            `${t.home.waGreetingPrefix} ${profilePhotographer.full_name}${t.home.waGreetingMiddle} ${translateCity(profilePhotographer.current_city)}${t.home.waGreetingSuffix}`,
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Phone size={16} /> {t.profile.whatsappDirect}
                        </a>
                      )}

                      <button
                        type="button"
                        className="btn"
                        onClick={() =>
                          handleShareLink(
                            profilePhotographer.studio_name ||
                              profilePhotographer.full_name,
                            `${t.home.shareProfileTextPrefix} ${
                              profilePhotographer.studio_name ||
                              profilePhotographer.full_name
                            } (${translateCity(profilePhotographer.current_city)}) ${t.home.shareProfileTextSuffix}`,
                          )
                        }
                      >
                        <Share2 size={16} /> {t.profile.share}
                      </button>
                    </div>
                  </div>

                  {(profilePhotographer.bank_info ||
                    profilePhotographer.moncash_info) && (
                    <div
                      style={{
                        marginTop: "18px",
                        padding: "12px 14px",
                        borderRadius: "10px",
                        background: "var(--surface-2)",
                        border: "1px solid var(--border)",
                        fontSize: "0.85rem",
                        color: "var(--muted)",
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "20px",
                      }}
                    >
                      {profilePhotographer.bank_info && (
                        <div style={{ whiteSpace: "pre-line" }}>
                          <strong>{t.profile.bankLabel}</strong>{" "}
                          {profilePhotographer.bank_info}
                        </div>
                      )}
                      {profilePhotographer.moncash_info && (
                        <div style={{ whiteSpace: "pre-line" }}>
                          <strong>{t.profile.mobilePayLabel}</strong>{" "}
                          {profilePhotographer.moncash_info}
                        </div>
                      )}
                      <div style={{ flexBasis: "100%" }}>
                        <PaymentActionBar
                          bankInfo={profilePhotographer.bank_info}
                          mobileInfo={profilePhotographer.moncash_info}
                          recipientName={
                            profilePhotographer.studio_name ||
                            profilePhotographer.full_name
                          }
                          lang={lang}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </section>

              <section
                className="dashboard-box"
                style={{ marginBottom: "24px" }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "12px",
                    marginBottom: "16px",
                  }}
                >
                  <h2 style={{ margin: 0 }}>
                    {t.profile.portfolioTitle} ({profileWorksFiltered.length})
                  </h2>
                  <div
                    style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}
                  >
                    {["Tous", ...WORK_CATEGORIES].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        className={`btn ${profileWorkCategory === cat ? "btn-primary" : ""}`}
                        onClick={() => setProfileWorkCategory(cat)}
                      >
                        {translateCategory(cat)}
                      </button>
                    ))}
                  </div>
                </div>

                {profileWorksFiltered.length === 0 ? (
                  <p style={{ color: "var(--muted)" }}>
                    {t.profile.noWorksCategory}
                  </p>
                ) : (
                  <div className="grid">
                    {profileWorksFiltered.map((w) => (
                      <article key={w.id} className="card">
                        <div className="card-cover">
                          <img loading="lazy" decoding="async" src={w.image_url} alt={w.title} />
                          <div className="live-badge">
                            {translateCategory(w.category)}
                          </div>
                        </div>
                        <div className="card-body">
                          <h3>{w.title}</h3>
                          <span className="city-pill">
                            <MapPin size={14} />{" "}
                            {translateCity(
                              w.city_taken ||
                                profilePhotographer.current_city ||
                                "Haïti",
                            )}
                          </span>
                          {(() => {
                            const likesCount = getWorkLikesCount(w.id);
                            const liked = hasLikedWork(w.id);
                            const isWorkOwner =
                              session?.user?.id === w.photographer_id;

                            return (
                              <div
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  gap: "8px",
                                  flexWrap: "wrap",
                                  marginTop: "6px",
                                }}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                  }}
                                >
                                  <button
                                    type="button"
                                    className={`btn ${liked ? "btn-primary" : ""}`}
                                    disabled={togglingWorkLikeId === w.id}
                                    onClick={(e) => handleToggleWorkLike(e, w)}
                                  >
                                    <Heart size={15} /> {likesCount}{" "}
                                    {likesCount > 1
                                      ? t.profile.likePlural
                                      : t.profile.likeSingle}
                                  </button>

                                  <button
                                    type="button"
                                    className="btn"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRecordWorkView(w);
                                      handleShareLink(
                                        w.title,
                                        `${w.title} (${translateCategory(w.category)}) — FotografAyiti`,
                                      );
                                    }}
                                  >
                                    <Share2 size={15} /> {t.profile.share}
                                  </button>
                                </div>

                                {isWorkOwner && (
                                  <span
                                    className="meta-row"
                                    style={{
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "4px",
                                    }}
                                  >
                                    <Eye size={15} /> {w.views_count || 0}{" "}
                                    {(w.views_count || 0) > 1
                                      ? t.profile.viewPlural
                                      : t.profile.viewSingle}
                                  </span>
                                )}
                              </div>
                            );
                          })()}
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>

              <section
                className="dashboard-box"
                style={{ marginBottom: "24px" }}
              >
                <h2>
                  {t.profile.photosForSaleTitle} ({profileShopPhotos.length})
                </h2>
                {profileShopPhotos.length === 0 ? (
                  <p style={{ color: "var(--muted)" }}>
                    {t.profile.noPhotosForSale}
                  </p>
                ) : (
                  <div className="grid" style={{ marginTop: "14px" }}>
                    {profileShopPhotos.map((sale) => {
                      const cleanPhone = (
                        profilePhotographer.whatsapp || ""
                      ).replace(/\D/g, "");
                      const isSold = sale.status === "Vendu";
                      const waText = encodeURIComponent(
                        `${t.home.waGreetingPrefix} ${profilePhotographer.full_name}, "${sale.title}" (${translateFormat(sale.format_type)}) — $${sale.price} USD — FotografAyiti.`,
                      );

                      return (
                        <article key={sale.id} className="card">
                          <div className="card-cover">
                            <img loading="lazy" decoding="async" src={sale.image_url} alt={sale.title} />
                            <div className="live-badge">
                              {isSold
                                ? t.profile.sold
                                : `$${sale.price} USD`}
                            </div>
                          </div>
                          <div className="card-body">
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              <h3>{sale.title}</h3>
                              {!isSold && <strong>${sale.price} USD</strong>}
                            </div>
                            <span className="meta-row">
                              {translateCategory(sale.category)} •{" "}
                              {translateFormat(sale.format_type)}
                            </span>
                            {sale.description && (
                              <p
                                style={{
                                  fontSize: "0.9rem",
                                  color: "var(--muted)",
                                }}
                              >
                                {sale.description}
                              </p>
                            )}
                            {cleanPhone && !isSold && (
                              <div className="card-actions">
                                <a
                                  className="btn btn-whatsapp"
                                  style={{ flex: 1, justifyContent: "center" }}
                                  href={`https://wa.me/${cleanPhone}?text=${waText}`}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <Phone size={16} /> {t.profile.buyWhatsapp}
                                </a>
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              <section
                className="dashboard-box"
                style={{ marginBottom: "24px" }}
              >
                <h2>
                  {t.profile.gearForSaleTitle} ({profileMarketItems.length})
                </h2>
                {profileMarketItems.length === 0 ? (
                  <p style={{ color: "var(--muted)" }}>
                    {t.profile.noGearForSale}
                  </p>
                ) : (
                  <div className="grid" style={{ marginTop: "14px" }}>
                    {profileMarketItems.map((item) => {
                      const cleanWa = (
                        item.whatsapp ||
                        profilePhotographer.whatsapp ||
                        ""
                      ).replace(/\D/g, "");
                      const isSold = item.status === "Vendu";
                      const waMsg = encodeURIComponent(
                        `${t.home.waGreetingPrefix} — FotografAyiti : ${item.title} ($${item.price} USD, ${translateCity(item.city)}).`,
                      );

                      return (
                        <article key={item.id} className="card">
                          <div className="card-cover">
                            <img loading="lazy" decoding="async"
                              src={item.image_url || DEFAULT_AVATAR_IMAGE}
                              alt={item.title}
                            />
                            <div className="live-badge">
                              {isSold ? t.profile.sold : item.status || "OK"}
                            </div>
                          </div>
                          <div className="card-body">
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "8px",
                              }}
                            >
                              <h3>{item.title}</h3>
                              <strong>${item.price} USD</strong>
                            </div>
                            <div
                              style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "8px",
                              }}
                            >
                              <span className="city-pill">
                                <MapPin size={14} /> {translateCity(item.city)}
                              </span>
                              <span className="meta-row">
                                {item.category} • {item.condition}
                              </span>
                            </div>
                            {item.description && (
                              <p
                                style={{
                                  fontSize: "0.9rem",
                                  color: "var(--muted)",
                                }}
                              >
                                {item.description}
                              </p>
                            )}
                            {cleanWa && !isSold && (
                              <div className="card-actions">
                                <a
                                  className="btn btn-whatsapp"
                                  style={{ flex: 1, justifyContent: "center" }}
                                  href={`https://wa.me/${cleanWa}?text=${waMsg}`}
                                  target="_blank"
                                  rel="noreferrer"
                                >
                                  <Phone size={16} />{" "}
                                  {t.profile.contactWhatsapp}
                                </a>
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              <section
                id="booking-section"
                className="dashboard-box"
                style={{ marginBottom: "24px" }}
              >
                <h2>{t.profile.bookThisPhotographer}</h2>
                {bookingSent ? (
                  <p style={{ color: "var(--green)", marginTop: "10px" }}>
                    {t.profile.bookingSent}
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => handleSendInquiry(e, profilePhotographer)}
                    className="form-grid"
                    style={{ marginTop: "12px" }}
                  >
                    <input
                      type="text"
                      placeholder={t.profile.yourName}
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      placeholder={t.profile.yourWhatsapp}
                      value={clientWhatsapp}
                      onChange={(e) => setClientWhatsapp(e.target.value)}
                      required
                    />
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                    />
                    <input
                      type="text"
                      placeholder={t.profile.bookingDetails}
                      value={projectDetails}
                      onChange={(e) => setProjectDetails(e.target.value)}
                      required
                    />
                    <button type="submit" className="btn btn-primary">
                      <Send size={16} /> {t.profile.sendRequest}
                    </button>
                  </form>
                )}
              </section>

              <section className="dashboard-box">
                <h2>
                  {t.profile.clientReviewsTitle} ({profileReviews.length})
                </h2>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    marginTop: "12px",
                    marginBottom: "18px",
                  }}
                >
                  {profileReviews.length === 0 ? (
                    <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                      {t.profile.noReviews}
                    </p>
                  ) : (
                    profileReviews.map((rev) => (
                      <div
                        key={rev.id}
                        style={{
                          padding: "12px",
                          borderRadius: "10px",
                          background: "var(--surface-2)",
                          border: "1px solid var(--border)",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: "8px",
                          }}
                        >
                          <strong>{rev.client_name}</strong>
                          <span>
                            {"★".repeat(rev.rating)}
                            {"☆".repeat(5 - rev.rating)}
                          </span>
                        </div>
                        <p
                          style={{
                            color: "var(--muted)",
                            fontSize: "0.9rem",
                            marginTop: "6px",
                          }}
                        >
                          {rev.comment}
                        </p>
                      </div>
                    ))
                  )}
                </div>

                <h3 style={{ marginBottom: "10px" }}>
                  {t.profile.leaveReviewTitle}
                </h3>
                <form
                  onSubmit={(e) => handleAddReview(e, profilePhotographer)}
                  className="form-grid"
                >
                  <input
                    type="text"
                    placeholder={t.profile.yourName}
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    required
                  />
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                  >
                    <option value={5}>{t.profile.rating5}</option>
                    <option value={4}>{t.profile.rating4}</option>
                    <option value={3}>{t.profile.rating3}</option>
                    <option value={2}>{t.profile.rating2}</option>
                    <option value={1}>{t.profile.rating1}</option>
                  </select>
                  <input
                    type="text"
                    placeholder={t.profile.reviewCommentPlaceholder}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    required
                    style={{ gridColumn: "1 / -1" }}
                  />
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={submittingReview}
                  >
                    {submittingReview
                      ? t.profile.sending
                      : t.profile.publishReview}
                  </button>
                </form>
                {reviewMsg && (
                  <p
                    style={{
                      color: "var(--green)",
                      fontSize: "0.9rem",
                      marginTop: "8px",
                    }}
                  >
                    {reviewMsg}
                  </p>
                )}
              </section>
            </>
          )}
        </main>
      )}

      {view === "home" && (
        <main className="container">
          <section className="hero hero-editorial">
            <div
              className="hero-bg"
              style={{
                backgroundImage: `url('${HERO_PHOTOGRAPHER_IMAGE}')`,
                backgroundPosition: "right center",
              }}
            />
            <div className="hero-overlay" />
            <div className="hero-content">
              <h1>
                {t.home.heroTitlePrefix}{" "}
                <span className="hero-accent">{t.home.heroTitleAccent}</span>
              </h1>
              <p>{t.home.heroSubtitle}</p>
            </div>
          </section>

          <div className="search-bar-enhanced">
            <div className="search-input-wrap">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder={t.home.searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="search-input-wrap">
              <Globe size={16} className="search-icon" />
              <select
                value={countryFilter}
                onChange={(e) => {
                  setCountryFilter(e.target.value);
                  setCityFilter("");
                }}
              >
                <option value="">{t.home.allCountries}</option>
                {COUNTRY_LIST.map((country) => (
                  <option key={country} value={country}>
                    {translateCountry(country)}
                  </option>
                ))}
                <option value="Diaspora / International">
                  {t.home.otherDestinations}
                </option>
              </select>
            </div>

            <div className="search-input-wrap">
              <MapPin size={16} className="search-icon" />
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
              >
                <option value="">
                  {countryFilter
                    ? `${t.home.allCitiesCountry} (${translateCountry(countryFilter)})`
                    : t.home.allCitiesRealtime}
                </option>
                {availableFilterCities.map((c) => (
                  <option key={c} value={c}>
                    {translateCity(c)}
                  </option>
                ))}
              </select>
            </div>

            <div className="search-input-wrap search-date-event-wrap">
              <Calendar size={16} className="search-icon" />
              <select
                value={eventTypeFilter}
                onChange={(e) => setEventTypeFilter(e.target.value)}
                aria-label={t.home.eventTypePlaceholder}
              >
                <option value="">{t.home.eventTypePlaceholder}</option>
                {WORK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {translateCategory(cat)}
                  </option>
                ))}
              </select>
              <span className="badge-new">NEW</span>
            </div>

            <label className="switch-label">
              <input
                type="checkbox"
                className="switch-input"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
              />
              <span className="switch-slider" />
              <span>{t.home.availableNow}</span>
            </label>

            <button
              type="button"
              className="btn btn-primary search-submit-btn"
              onClick={() => {
                const gridEl = document.getElementById("photographers-grid");
                if (gridEl) gridEl.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {t.home.searchBtn}
            </button>
          </div>

          <section className="trending-section">
            <div className="section-heading-row">
              <Flame size={18} color="var(--accent)" />
              <h2>{t.home.trendingTitle}</h2>
            </div>
            <div className="trending-pills">
              {eventTypeFilter && (
                <button
                  type="button"
                  className="trend-pill"
                  onClick={() => setEventTypeFilter("")}
                >
                  {translateCategory("Tous")} ({photographers.length})
                </button>
              )}
              {WORK_CATEGORIES.map((cat) => {
                const count = categoryCounts[cat] ?? 0;
                const active = eventTypeFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    className={`trend-pill ${active ? "active" : ""}`}
                    onClick={() =>
                      setEventTypeFilter((prev) => (prev === cat ? "" : cat))
                    }
                  >
                    {translateCategory(cat)} ({count})
                  </button>
                );
              })}
            </div>
          </section>

          <section className="stories-ring-section">
            <div className="section-heading-row">
              <Radio size={18} color="var(--accent)" />
              <h2>{t.home.storiesTitle}</h2>
            </div>

            <div className="stories-ring-track">
              <button
                type="button"
                className="story-ring-card create-story-btn"
                onClick={() => {
                  if (!session?.user) {
                    navigateTo("auth");
                  } else {
                    setStoryComposerOpen((prev) => !prev);
                  }
                }}
              >
                <div className="story-circle story-circle-add">
                  <Plus size={22} color="var(--accent)" />
                </div>
                <span className="story-circle-name">{t.home.createStory}</span>
                <span className="story-circle-city">
                  {session?.user ? t.home.publish : t.home.login}
                </span>
              </button>

              {visibleStories.map((st) => {
                const author = photographersById[st.photographer_id];
                const authorLabel =
                  author?.studio_name || author?.full_name || "Photographe";
                const thumbUrl =
                  st.media_type === "image"
                    ? st.media_url
                    : author?.avatar_url || DEFAULT_AVATAR_IMAGE;

                return (
                  <button
                    key={st.id}
                    type="button"
                    className="story-ring-card"
                    onClick={() => setActiveStory(st)}
                  >
                    <div className="story-circle">
                      <img loading="lazy" decoding="async" src={thumbUrl} alt={authorLabel} />
                      <span className="story-mini-badge">
                        <Camera size={10} />
                      </span>
                    </div>
                    <span className="story-circle-name">{authorLabel}</span>
                    <span className="story-circle-city">
                      {translateCity(
                        st.city || author?.current_city || "Haïti",
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {session?.user && storyComposerOpen && (
              <form
                onSubmit={handlePublishStory}
                className="form-grid"
                style={{
                  marginTop: "16px",
                  padding: "16px",
                  borderRadius: "14px",
                  background: "var(--surface)",
                  border: "1px solid var(--border)",
                }}
              >
                <input
                  type="file"
                  accept="image/*,video/*"
                  onChange={(e) => setStoryFile(e.target.files?.[0] || null)}
                  required
                />
                <input
                  type="text"
                  placeholder={t.dashboard.otherWorldCityPlaceholder}
                  value={storyCity}
                  onChange={(e) => setStoryCity(e.target.value)}
                />
                <input
                  type="text"
                  placeholder={t.home.createStory}
                  value={storyCaption}
                  onChange={(e) => setStoryCaption(e.target.value)}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={uploadingStory || !storyFile}
                >
                  <PlusCircle size={16} />
                  {uploadingStory ? t.dashboard.sendingWork : t.home.publish}
                </button>
              </form>
            )}

            {activeStory && (
              <div
                onClick={() => setActiveStory(null)}
                style={{
                  position: "fixed",
                  inset: 0,
                  background: "rgba(0, 0, 0, 0.85)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 2000,
                  padding: "20px",
                }}
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="dashboard-box"
                  style={{ maxWidth: "460px", width: "100%", margin: 0 }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "12px",
                    }}
                  >
                    <strong>
                      {photographersById[activeStory.photographer_id]
                        ?.studio_name ||
                        photographersById[activeStory.photographer_id]
                          ?.full_name ||
                        "Photographe"}{" "}
                      • {translateCity(activeStory.city || "Haïti")}
                    </strong>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => setActiveStory(null)}
                    >
                      {t.profile.back}
                    </button>
                  </div>

                  {activeStory.media_type === "video" ? (
                    <video
                      src={activeStory.media_url}
                      controls
                      autoPlay
                      style={{
                        width: "100%",
                        maxHeight: "65vh",
                        borderRadius: "10px",
                      }}
                    />
                  ) : (
                    <img loading="lazy" decoding="async"
                      src={activeStory.media_url}
                      alt={activeStory.caption || "Story"}
                      style={{
                        width: "100%",
                        maxHeight: "65vh",
                        objectFit: "contain",
                        borderRadius: "10px",
                      }}
                    />
                  )}

                  {activeStory.caption && (
                    <p style={{ marginTop: "10px", color: "var(--muted)" }}>
                      {activeStory.caption}
                    </p>
                  )}

                  {session?.user?.id === activeStory.photographer_id && (
                    <div style={{ marginTop: "12px" }}>
                      <button
                        type="button"
                        className="btn"
                        onClick={() => handleDeleteStory(activeStory)}
                      >
                        <Trash2 size={15} /> {t.dashboard.delete}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>

          <div className="section-heading-row" style={{ marginBottom: "16px" }}>
            <Star size={18} color="var(--accent)" />
            <h2>
              {t.home.featuredTitle} ({filteredPhotographers.length})
            </h2>
          </div>

          <div id="photographers-grid" className="grid">
  {filteredPhotographers.map((p) => {
    const works = worksByPhotographer[p.id] || [];
    const activeShopPhotos = p.is_available_now
      ? photoSales.filter(
          (s) => s.photographer_id === p.id && s.status !== "Vendu",
        )
      : [];
    const cleanPhone = (p.whatsapp || "").replace(/\D/g, "");
    const waText = encodeURIComponent(
      `${t.home.waGreetingPrefix} ${p.full_name}${t.home.waGreetingMiddle} ${translateCity(p.current_city)}${t.home.waGreetingSuffix}`,
    );
    const photographerReviews = reviewsByPhotographer[p.id] || [];
    const avgRating = photographerReviews.length
      ? (
          photographerReviews.reduce(
            (acc, r) => acc + Number(r.rating || 0),
            0,
          ) / photographerReviews.length
        ).toFixed(1)
      : null;
    const isFollowing = isFollowingPhotographer(p.id);
    const followersCount = getFollowersCount(p.id);
    const hasBlue = isBlueBadgeActive(p);
    const pCountry = getCountryFromCity(p.current_city);

    // Image de fond : couverture du profil, sinon 1re photo du portfolio, sinon image par défaut
    const cardCoverUrl =
      p.cover_url || works[0]?.image_url || DEFAULT_COVER_IMAGE;

    return (
      <article
        key={p.id}
        className="card featured-photographer-card"
        style={{ cursor: "pointer", overflow: "hidden" }}
        onClick={() => openPhotographerPage(p, false)}
      >
        {/* Background / Couverture + Photo de profil */}
        <div
          className="card-cover"
          style={{
            position: "relative",
            height: "145px",
            overflow: "visible",
            marginBottom: "28px",
          }}
        >
          <img loading="lazy" decoding="async"
            src={cardCoverUrl}
            alt={`Couverture ${p.studio_name || p.full_name}`}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          />

          {/* Photo de profil superposée en bas à gauche */}
          <img loading="lazy" decoding="async"
            src={p.avatar_url || DEFAULT_AVATAR_IMAGE}
            alt={p.full_name}
            style={{
              position: "absolute",
              left: "16px",
              bottom: "-24px",
              width: "56px",
              height: "56px",
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "top center",
              border: "3px solid var(--surface, #16181d)",
              boxShadow: "0 4px 12px rgba(0,0,0,0.45)",
              background: "var(--surface-2)",
            }}
          />

          {/* Badge statut en haut à droite */}
          <div className="live-badge">
            <span
              className={`dot ${p.is_available_now ? "dot-online" : "dot-busy"}`}
            />
            {p.is_available_now ? t.home.onlineDot : t.home.busyDot}
          </div>
        </div>

        <div className="card-body">
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "10px",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  flexWrap: "wrap",
                }}
              >
                <h3 style={{ margin: 0, fontSize: "1.05rem" }}>
                  {p.studio_name || p.full_name}
                </h3>
                {hasBlue && (
                  <BadgeCheck
                    size={17}
                    color="var(--accent)"
                    title={t.home.blueBadgeVerified}
                  />
                )}
              </div>
              {avgRating ? (
                <div
                  style={{
                    fontSize: "0.82rem",
                    color: "var(--accent)",
                    fontWeight: 600,
                    marginTop: "2px",
                  }}
                >
                  ★ {avgRating}{" "}
                  <span style={{ color: "var(--muted)" }}>
                    ({photographerReviews.length}{" "}
                    {photographerReviews.length > 1
                      ? t.profile.reviewPlural
                      : t.profile.reviewSingle}
                    )
                  </span>
                </div>
              ) : (
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--muted)",
                    marginTop: "2px",
                  }}
                >
                  {works.length}{" "}
                  {lang === "en"
                    ? works.length > 1
                      ? "photos in portfolio"
                      : "photo in portfolio"
                    : lang === "es"
                      ? works.length > 1
                        ? "fotos en el portafolio"
                        : "foto en el portafolio"
                      : works.length > 1
                        ? "photos au portfolio"
                        : "photo au portfolio"}
                </div>
              )}
            </div>

            {p.is_verified && (
              <CheckCircle size={18} color="var(--accent)" />
            )}
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              alignItems: "center",
            }}
          >
            <span className="city-pill">
              <MapPin size={14} /> {translateCity(p.current_city)} (
              {translateCountry(pCountry)})
            </span>
            {p.gender && (
              <span className="meta-row">
                • {translateGender(p.gender)}
              </span>
            )}
          </div>

          <div
            style={{
              fontSize: "0.84rem",
              color: "var(--muted)",
            }}
          >
            {t.home.startingAt} ${p.starting_price ?? 70} USD •{" "}
            {followersCount}{" "}
            {followersCount > 1
              ? t.home.subscriberPlural
              : t.home.subscriberSingle}
          </div>

          <p style={{ fontSize: "0.88rem", color: "var(--text)" }}>
            {p.specialty || t.home.defaultSpecialty} —{" "}
            {p.status_note || t.home.defaultStatusNote}
          </p>

          {p.address && (
            <div className="meta-row">
              <span>
                {t.home.addressZone} {p.address}
              </span>
            </div>
          )}

          {hasBlue && (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                color: "#3b82f6",
                fontSize: "0.84rem",
                fontWeight: 600,
              }}
            >
              <BadgeCheck size={16} color="#3b82f6" />{" "}
              {t.home.blueBadgeVerified}
            </div>
          )}

          {activeShopPhotos.length > 0 && (
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                padding: "10px",
                borderRadius: "10px",
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                }}
              >
                <span style={{ fontSize: "0.82rem", fontWeight: 600 }}>
                  {t.home.activeShop} ({activeShopPhotos.length})
                </span>
                <button
                  type="button"
                  className="btn"
                  style={{ padding: "3px 8px", fontSize: "0.75rem" }}
                  onClick={() => navigateTo("photo_shop")}
                >
                  {t.home.shopBtn}
                </button>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, 1fr)",
                  gap: "8px",
                }}
              >
                {activeShopPhotos.slice(0, 2).map((sale) => (
                  <div
                    key={sale.id}
                    style={{ cursor: "pointer" }}
                    onClick={() => openPhotographerPage(p)}
                  >
                    <img loading="lazy" decoding="async"
                      src={sale.image_url}
                      alt={sale.title}
                      style={{
                        width: "100%",
                        height: "66px",
                        objectFit: "cover",
                        borderRadius: "6px",
                        display: "block",
                      }}
                    />
                    <div
                      style={{
                        fontSize: "0.75rem",
                        marginTop: "4px",
                        fontWeight: 600,
                      }}
                    >
                      {sale.title} • ${sale.price}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Boutons d'action (sans "Voir page") */}
          <div
            className="card-actions"
            style={{ flexWrap: "wrap" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={`btn ${isFollowing ? "btn-primary" : ""}`}
              style={{ padding: "8px 11px", fontSize: "0.84rem" }}
              disabled={togglingFollowId === p.id}
              onClick={(e) => handleToggleFollow(e, p)}
              title={
                isFollowing ? t.home.unfollowTitle : t.home.followTitle
              }
            >
              {isFollowing ? (
                <UserCheck size={14} />
              ) : (
                <UserPlus size={14} />
              )}
              {isFollowing ? t.home.following : t.home.follow}
            </button>

            {cleanPhone && (
              <a
                className="btn btn-whatsapp"
                style={{ padding: "8px 10px" }}
                href={`https://wa.me/${cleanPhone}?text=${waText}`}
                target="_blank"
                rel="noreferrer"
                title={t.home.whatsappTitle}
              >
                <Phone size={15} />
              </a>
            )}

            <button
              type="button"
              className="btn"
              style={{ padding: "8px 10px" }}
              title={t.home.shareTitle}
              onClick={() =>
                handleShareLink(
                  p.studio_name || p.full_name,
                  `${t.home.shareProfileTextPrefix} ${p.studio_name || p.full_name} (${translateCity(p.current_city)}) ${t.home.shareProfileTextSuffix}`,
                )
              }
            >
              <Share2 size={14} />
            </button>

            <button
              type="button"
              className="btn"
              style={{
                padding: "8px 12px",
                fontSize: "0.84rem",
                marginLeft: "auto",
              }}
              onClick={() => openPhotographerPage(p, true)}
            >
              {t.home.bookBtn}
            </button>
          </div>
        </div>
      </article>
    );
  })}
</div>
        </main>
      )}

      {view === "works_by_category" && (
        <main className="container" style={{ padding: "32px 20px" }}>
          <div className="dashboard-box" style={{ marginBottom: "24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              <div>
                <h2>{t.worksPage.title}</h2>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  {t.worksPage.subtitle}
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {["Tous", ...WORK_CATEGORIES].map((cat) => (
                  <button
                    key={cat}
                    className={`btn ${visitorWorkCategory === cat ? "btn-primary" : ""}`}
                    onClick={() => setVisitorWorkCategory(cat)}
                  >
                    {translateCategory(cat)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid">
            {filteredVisitorWorks.map((w) => {
              const owner = photographersById[w.photographer_id];
              const ownerLabel =
                owner?.studio_name || owner?.full_name || "Photographe";
              const hasBlue = isBlueBadgeActive(owner);
              const cleanPhone = (owner?.whatsapp || "").replace(/\D/g, "");
              const waText = encodeURIComponent(
                `${t.home.waGreetingPrefix} ${owner?.full_name || ownerLabel}, "${w.title}" (${translateCategory(w.category)}) — FotografAyiti.`,
              );

              return (
                <article key={w.id} className="card">
                  <div className="card-cover">
                    <img loading="lazy" decoding="async" src={w.image_url} alt={w.title} />
                    <div className="live-badge">
                      {hasBlue
                        ? `${t.worksPage.featuredPrefix} • ${translateCategory(w.category)}`
                        : translateCategory(w.category)}
                    </div>
                  </div>

                  <div className="card-body">
                    <h3>{w.title}</h3>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                        alignItems: "center",
                      }}
                    >
                      <span className="city-pill">
                        <MapPin size={14} />{" "}
                        {translateCity(
                          w.city_taken || owner?.current_city || "Haïti",
                        )}
                      </span>
                      <span
                        className="meta-row"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        {t.worksPage.byPrefix} {ownerLabel}
                        {hasBlue && <BadgeCheck size={16} color="#3b82f6" />}
                      </span>
                    </div>

                    <div className="card-actions">
                      {owner && (
                        <button
                          className="btn"
                          style={{ flex: 1, justifyContent: "center" }}
                          onClick={() => openPhotographerPage(owner)}
                        >
                          {t.worksPage.viewAndBook}
                        </button>
                      )}
                      {cleanPhone && (
                        <a
                          className="btn btn-whatsapp"
                          href={`https://wa.me/${cleanPhone}?text=${waText}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Phone size={16} /> WhatsApp
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      )}

      {view === "photo_shop" && (
        <main className="container" style={{ padding: "32px 20px" }}>
          <div className="dashboard-box" style={{ marginBottom: "24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              <div>
                <h2>{t.shopPage.title}</h2>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  {t.shopPage.subtitle}
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {["Tous", ...WORK_CATEGORIES].map((cat) => (
                  <button
                    key={cat}
                    className={`btn ${saleFilterCategory === cat ? "btn-primary" : ""}`}
                    onClick={() => setSaleFilterCategory(cat)}
                  >
                    {translateCategory(cat)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="filters-bar">
            <select
              value={saleFilterFormat}
              onChange={(e) => setSaleFilterFormat(e.target.value)}
            >
              <option value="Tous">{t.shopPage.allFormats}</option>
              {PHOTO_SALE_FORMATS.map((fmt) => (
                <option key={fmt} value={fmt}>
                  {translateFormat(fmt)}
                </option>
              ))}
            </select>

            <select
              value={saleFilterCity}
              onChange={(e) => setSaleFilterCity(e.target.value)}
            >
              <option value="">{t.shopPage.allCities}</option>
              {Object.entries(COUNTRIES_AND_CITIES).map(([country, cities]) => (
                <optgroup key={country} label={translateCountry(country)}>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {translateCity(c)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>

            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
                padding: "0 8px",
              }}
            >
              <input
                type="checkbox"
                style={{ width: "auto" }}
                checked={onlyActiveShopPhotographers}
                onChange={(e) =>
                  setOnlyActiveShopPhotographers(e.target.checked)
                }
              />
              <span>{t.shopPage.activeOnly}</span>
            </label>
          </div>

          <div className="grid">
            {filteredPhotoSales.map((sale) => {
              const owner = photographersById[sale.photographer_id];
              const ownerLabel =
                owner?.studio_name || owner?.full_name || "Photographe";
              const isPhotographerActive = Boolean(owner?.is_available_now);
              const hasBlue = isBlueBadgeActive(owner);
              const cleanPhone = (owner?.whatsapp || "").replace(/\D/g, "");
              const isOwner = session?.user?.id === sale.photographer_id;
              const isSold = sale.status === "Vendu";
              const waText = encodeURIComponent(
                `${t.home.waGreetingPrefix} ${owner?.full_name || ownerLabel}, "${sale.title}" (${translateFormat(sale.format_type)}) — $${sale.price} USD — FotografAyiti.`,
              );

              return (
                <article key={sale.id} className="card">
                  <div className="card-cover">
                    <img loading="lazy" decoding="async" src={sale.image_url} alt={sale.title} />
                    <div className="live-badge">
                      {isSold
                        ? t.shopPage.sold
                        : hasBlue
                          ? `${t.shopPage.featuredPrefix} • $${sale.price} USD`
                          : `$${sale.price} USD`}
                    </div>
                  </div>

                  <div className="card-body">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <h3>{sale.title}</h3>
                      {!isSold && <strong>${sale.price} USD</strong>}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                        alignItems: "center",
                      }}
                    >
                      <span className="city-pill">
                        <MapPin size={14} />{" "}
                        {translateCity(
                          sale.city || owner?.current_city || "Haïti",
                        )}
                      </span>
                      <span className="meta-row">
                        {translateCategory(sale.category)} •{" "}
                        {translateFormat(sale.format_type)}
                      </span>
                    </div>

                    {sale.description && (
                      <p style={{ fontSize: "0.9rem", color: "var(--muted)" }}>
                        {sale.description}
                      </p>
                    )}

                    <div
                      className="meta-row"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        flexWrap: "wrap",
                      }}
                    >
                      <span
                        style={{
                          cursor: owner ? "pointer" : "default",
                          textDecoration: owner ? "underline" : "none",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                        onClick={() => owner && openPhotographerPage(owner)}
                      >
                        {t.shopPage.byPrefix} {ownerLabel}
                        {hasBlue && <BadgeCheck size={16} color="#3b82f6" />}
                      </span>
                      {isPhotographerActive && (
                        <span className="city-pill">
                          <span className="dot dot-online" />{" "}
                          {t.shopPage.activePhotographer}
                        </span>
                      )}
                    </div>

                    {(owner?.bank_info || owner?.moncash_info) && !isSold && (
                      <div
                        style={{
                          padding: "8px 10px",
                          borderRadius: "8px",
                          background: "var(--surface-2)",
                          border: "1px solid var(--border)",
                          fontSize: "0.8rem",
                          color: "var(--muted)",
                          display: "flex",
                          flexDirection: "column",
                          gap: "4px",
                        }}
                      >
                        {owner.bank_info && (
                          <div style={{ whiteSpace: "pre-line" }}>
                            <strong>{t.shopPage.bankShort}</strong>{" "}
                            {owner.bank_info}
                          </div>
                        )}
                        {owner.moncash_info && (
                          <div style={{ whiteSpace: "pre-line" }}>
                            <strong>{t.shopPage.mobileShort}</strong>{" "}
                            {owner.moncash_info}
                          </div>
                        )}
                      </div>
                    )}

                    <div className="card-actions">
                      {cleanPhone && !isSold && (
                        <a
                          className="btn btn-whatsapp"
                          style={{ flex: 1, justifyContent: "center" }}
                          href={`https://wa.me/${cleanPhone}?text=${waText}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Phone size={16} /> {t.shopPage.buyWhatsapp}
                        </a>
                      )}
                      <button
                        type="button"
                        className="btn"
                        title={t.home.shareTitle}
                        onClick={() =>
                          handleShareLink(
                            sale.title,
                            `${sale.title} (${ownerLabel}) — $${sale.price} USD — FotografAyiti`,
                          )
                        }
                      >
                        <Share2 size={15} />
                      </button>
                      {isOwner && (
                        <>
                          <button
                            type="button"
                            className="btn"
                            onClick={() => handleTogglePhotoSaleStatus(sale)}
                          >
                            {isSold
                              ? t.shopPage.relist
                              : t.shopPage.markSold}
                          </button>
                          <button
                            type="button"
                            className="btn"
                            onClick={() => handleDeletePhotoSale(sale.id)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      )}

      {view === "news" && (
        <main className="container" style={{ padding: "32px 20px" }}>
          <div className="dashboard-box" style={{ marginBottom: "24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              <div>
                <h2>{t.newsPage.title}</h2>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  {t.newsPage.subtitle}
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setShowPublicSubmitForm((prev) => !prev);
                    setPubMsg("");
                    setPubError("");
                  }}
                >
                  <PlusCircle size={16} />{" "}
                  {showPublicSubmitForm
                    ? t.newsPage.closeForm
                    : t.newsPage.proposeNews}
                </button>
                {[
                  { key: "Tous", label: t.newsPage.filterAll },
                  {
                    key: "Photographes haïtiens",
                    label: t.newsPage.filterPhotographers,
                  },
                  {
                    key: "Activités récentes",
                    label: t.newsPage.filterRecent,
                  },
                  { key: "À venir", label: t.newsPage.filterUpcoming },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    className={`btn ${postFilter === tab.key ? "btn-primary" : ""}`}
                    onClick={() => setPostFilter(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {showPublicSubmitForm && (
              <form
                onSubmit={handleSubmitPublicEditorialPost}
                className="form-grid"
                style={{
                  marginTop: "20px",
                  paddingTop: "18px",
                  borderTop: "1px solid var(--border)",
                }}
              >
                <div style={{ gridColumn: "1 / -1" }}>
                  <label
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--muted)",
                      display: "block",
                      marginBottom: "6px",
                    }}
                  >
                    {t.newsPage.assistantLabel}
                  </label>
                  <textarea
                    rows={2}
                    placeholder={t.newsPage.assistantPlaceholder}
                    value={pubRawNotes}
                    onChange={(e) => setPubRawNotes(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn"
                    style={{ marginTop: "8px" }}
                    onClick={handleApplyAssistantInPublicForm}
                  >
                    {t.newsPage.structureBtn}
                  </button>
                </div>

                <input
                  type="text"
                  placeholder={t.newsPage.titlePlaceholder}
                  value={pubTitle}
                  onChange={(e) => setPubTitle(e.target.value)}
                  required
                />

                <select
                  value={pubType}
                  onChange={(e) => setPubType(e.target.value)}
                >
                  <option value="activite_recente">
                    {t.newsPage.recentActivityOpt}
                  </option>
                  <option value="a_venir">{t.newsPage.upcomingOpt}</option>
                  <option value="portrait_photographe">
                    {t.newsPage.portraitOpt}
                  </option>
                </select>

                <input
                  type="text"
                  placeholder={t.newsPage.writerPlaceholder}
                  value={pubWriter}
                  onChange={(e) => setPubWriter(e.target.value)}
                  required
                />

                <select
                  value={pubCity}
                  onChange={(e) => setPubCity(e.target.value)}
                >
                  {Object.entries(COUNTRIES_AND_CITIES).map(
                    ([country, cities]) => (
                      <optgroup key={country} label={translateCountry(country)}>
                        {cities.map((c) => (
                          <option key={c} value={c}>
                            {translateCity(c)}
                          </option>
                        ))}
                      </optgroup>
                    ),
                  )}
                  <option value="Diaspora / International">
                    {translateCountry("Diaspora / International")}
                  </option>
                </select>

                <input
                  type="date"
                  value={pubEventDate}
                  onChange={(e) => setPubEventDate(e.target.value)}
                />

                <input
                  type="text"
                  placeholder={t.newsPage.creditPlaceholder}
                  value={pubCredit}
                  onChange={(e) => setPubCredit(e.target.value)}
                />

                <textarea
                  rows={4}
                  placeholder={t.newsPage.contentPlaceholder}
                  value={pubContent}
                  onChange={(e) => setPubContent(e.target.value)}
                  required
                  style={{ gridColumn: "1 / -1" }}
                />

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submittingPublicPost}
                  style={{ gridColumn: "1 / -1", justifyContent: "center" }}
                >
                  {submittingPublicPost
                    ? t.newsPage.sending
                    : t.newsPage.submitProposal}
                </button>

                {pubError && (
                  <p
                    style={{
                      color: "var(--red)",
                      fontSize: "0.9rem",
                      gridColumn: "1 / -1",
                    }}
                  >
                    {pubError}
                  </p>
                )}
                {pubMsg && (
                  <p
                    style={{
                      color: "var(--green)",
                      fontSize: "0.9rem",
                      gridColumn: "1 / -1",
                    }}
                  >
                    {pubMsg}
                  </p>
                )}
              </form>
            )}
          </div>

          <div className="grid">
            {filteredEditorialPosts.map((post) => {
              const postImages =
                Array.isArray(post.image_urls) && post.image_urls.length > 0
                  ? post.image_urls
                  : post.image_url
                    ? [post.image_url]
                    : [DEFAULT_COVER_IMAGE];

              return (
                <article key={post.id} className="card">
                  <div className="card-cover">
                    <img loading="lazy" decoding="async" src={postImages[0]} alt={post.title} />
                    <div className="live-badge">
                      {translatePostType(post.post_type) ||
                        t.newsPage.defaultNewsBadge}
                    </div>
                  </div>

                  <div className="card-body">
                    {postImages.length > 1 && (
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "repeat(3, 1fr)",
                          gap: "6px",
                        }}
                      >
                        {postImages.slice(1).map((imgUrl, idx) => (
                          <img loading="lazy" decoding="async"
                            key={`${post.id}-img-${idx}`}
                            src={imgUrl}
                            alt={`${post.title} ${idx + 2}`}
                            style={{
                              width: "100%",
                              height: "68px",
                              objectFit: "cover",
                              borderRadius: "6px",
                            }}
                          />
                        ))}
                      </div>
                    )}

                    <h3>{post.title}</h3>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                        alignItems: "center",
                      }}
                    >
                      {post.city && (
                        <span className="city-pill">
                          <MapPin size={14} /> {translateCity(post.city)}
                        </span>
                      )}
                      {post.event_date && (
                        <span className="meta-row">
                          {t.newsPage.dateLabel} {post.event_date}
                        </span>
                      )}
                    </div>

                    <p
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--muted)",
                        whiteSpace: "pre-line",
                      }}
                    >
                      {post.content}
                    </p>

                    <div className="meta-row" style={{ marginTop: "4px" }}>
                      <span>
                        {t.newsPage.editorialBy}{" "}
                        <strong>{post.writer_name}</strong>
                        {post.media_outlet ? ` (${post.media_outlet})` : ""}
                      </span>
                    </div>

                    {post.image_credit && (
                      <div className="meta-row">
                        <span>
                          {t.newsPage.creditLabel} {post.image_credit}
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </main>
      )}

      {view === "updates" && (
        <main className="container" style={{ padding: "32px 20px" }}>
          <div className="dashboard-box" style={{ marginBottom: "24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
              }}
            >
              <div>
                <h2>{t.updatesPage.title}</h2>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  {t.updatesPage.subtitle}
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {[
                  { key: "Tous", label: t.updatesPage.all },
                  { key: "Nouvel appareil", label: t.updatesPage.newDevice },
                  { key: "Mise à jour", label: t.updatesPage.update },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    className={`btn ${updateCategory === tab.key ? "btn-primary" : ""}`}
                    onClick={() => setUpdateCategory(tab.key)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid">
            {gearUpdates
              .filter(
                (u) =>
                  updateCategory === "Tous" || u.category === updateCategory,
              )
              .map((u) => (
                <article key={u.id} className="card">
                  <div className="card-cover">
                    <img loading="lazy" decoding="async"
                      src={u.image_url || DEFAULT_COVER_IMAGE}
                      alt={u.title}
                    />
                    <div className="live-badge">
                      {u.category === "Mise à jour"
                        ? t.updatesPage.update
                        : t.updatesPage.newDevice}
                    </div>
                  </div>
                  <div className="card-body">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: "8px",
                        alignItems: "center",
                      }}
                    >
                      <h3>{u.title}</h3>
                      {u.brand && <span className="city-pill">{u.brand}</span>}
                    </div>
                    <p style={{ fontSize: "0.9rem", color: "var(--muted)" }}>
                      {u.summary}
                    </p>
                    <div className="card-actions">
                      {u.source_url && (
                        <a
                          href={u.source_url}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-primary"
                          style={{ width: "100%", justifyContent: "center" }}
                        >
                          {t.updatesPage.readMore}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
          </div>
        </main>
      )}

      {view === "marketplace" && (
        <main className="container" style={{ padding: "32px 20px" }}>
          <div className="dashboard-box" style={{ marginBottom: "24px" }}>
            <h2>{t.marketPage.title}</h2>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
              {t.marketPage.subtitle}
            </p>

            {session?.user ? (
              <form
                onSubmit={handleCreateMarketItem}
                className="form-grid"
                style={{ marginTop: "18px" }}
              >
                <input
                  type="text"
                  placeholder={t.marketPage.itemTitlePlaceholder}
                  value={itemTitle}
                  onChange={(e) => setItemTitle(e.target.value)}
                  required
                />
                <select
                  value={itemCategory}
                  onChange={(e) => setItemCategory(e.target.value)}
                >
                  <option value="Boîtier">{t.marketPage.catBody}</option>
                  <option value="Objectif">{t.marketPage.catLens}</option>
                  <option value="Éclairage / Flash">
                    {t.marketPage.catLighting}
                  </option>
                  <option value="Trépied / Stabilisateur">
                    {t.marketPage.catTripod}
                  </option>
                  <option value="Accessoires">
                    {t.marketPage.catAccessories}
                  </option>
                </select>
                <select
                  value={itemCondition}
                  onChange={(e) => setItemCondition(e.target.value)}
                >
                  <option value="Neuf">{t.marketPage.condNew}</option>
                  <option value="Comme neuf">{t.marketPage.condLikeNew}</option>
                  <option value="Bon état">{t.marketPage.condGood}</option>
                  <option value="Usage intensif">
                    {t.marketPage.condHeavy}
                  </option>
                </select>
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder={t.marketPage.pricePlaceholder}
                  value={itemPrice}
                  onChange={(e) => setItemPrice(e.target.value)}
                  required
                />
                <select
                  value={itemCity}
                  onChange={(e) => setItemCity(e.target.value)}
                >
                  {Object.entries(COUNTRIES_AND_CITIES).map(
                    ([country, cities]) => (
                      <optgroup key={country} label={translateCountry(country)}>
                        {cities.map((c) => (
                          <option key={c} value={c}>
                            {translateCity(c)}
                          </option>
                        ))}
                      </optgroup>
                    ),
                  )}
                </select>
                <input
                  type="text"
                  placeholder={t.marketPage.whatsappPlaceholder}
                  value={itemWhatsapp}
                  onChange={(e) => setItemWhatsapp(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder={t.marketPage.descPlaceholder}
                  value={itemDesc}
                  onChange={(e) => setItemDesc(e.target.value)}
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setItemFile(e.target.files?.[0] || null)}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={postingItem}
                >
                  <PlusCircle size={16} />{" "}
                  {postingItem
                    ? t.marketPage.publishing
                    : t.marketPage.publishAd}
                </button>
              </form>
            ) : (
              <div style={{ marginTop: "14px" }}>
                <button
                  className="btn btn-primary"
                  onClick={() => navigateTo("auth")}
                >
                  {t.marketPage.loginToSell}
                </button>
              </div>
            )}

            {marketError && (
              <p
                style={{
                  color: "var(--red)",
                  fontSize: "0.9rem",
                  marginTop: "10px",
                }}
              >
                {marketError}
              </p>
            )}
            {marketMsg && (
              <p
                style={{
                  color: "var(--green)",
                  fontSize: "0.9rem",
                  marginTop: "10px",
                }}
              >
                {marketMsg}
              </p>
            )}
          </div>

          <div className="filters-bar">
            <select
              value={marketCategory}
              onChange={(e) => setMarketCategory(e.target.value)}
            >
              <option value="Tous">{t.marketPage.allCategories}</option>
              <option value="Boîtier">{t.marketPage.catBody}</option>
              <option value="Objectif">{t.marketPage.catLens}</option>
              <option value="Éclairage / Flash">
                {t.marketPage.catLighting}
              </option>
              <option value="Trépied / Stabilisateur">
                {t.marketPage.catTripod}
              </option>
              <option value="Accessoires">
                {t.marketPage.catAccessories}
              </option>
            </select>

            <select
              value={marketCity}
              onChange={(e) => setMarketCity(e.target.value)}
            >
              <option value="">{t.marketPage.allCities}</option>
              {Object.entries(COUNTRIES_AND_CITIES).map(([country, cities]) => (
                <optgroup key={country} label={translateCountry(country)}>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {translateCity(c)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div className="grid">
            {marketItems
              .filter(
                (item) =>
                  (marketCategory === "Tous" ||
                    item.category === marketCategory) &&
                  (!marketCity || item.city === marketCity),
              )
              .map((item) => {
                const cleanWa = (item.whatsapp || "").replace(/\D/g, "");
                const isOwner = session?.user?.id === item.seller_id;
                const seller = photographersById[item.seller_id];
                const waMsg = encodeURIComponent(
                  `${t.home.waGreetingPrefix} — FotografAyiti : ${item.title} ($${item.price} USD, ${translateCity(item.city)}).`,
                );

                return (
                  <article key={item.id} className="card">
                    <div className="card-cover">
                      <img loading="lazy" decoding="async"
                        src={item.image_url || DEFAULT_COVER_IMAGE}
                        alt={item.title}
                      />
                      <div className="live-badge">
                        {item.status === "Vendu"
                          ? t.shopPage.sold
                          : item.status || "OK"}
                      </div>
                    </div>

                    <div className="card-body">
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <h3>{item.title}</h3>
                        <strong>${item.price} USD</strong>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexWrap: "wrap",
                          gap: "8px",
                        }}
                      >
                        <span className="city-pill">
                          <MapPin size={14} /> {translateCity(item.city)}
                        </span>
                        <span className="meta-row">
                          {item.category} • {item.condition}
                        </span>
                      </div>

                      {seller && (
                        <div className="meta-row">
                          <span
                            style={{
                              cursor: "pointer",
                              textDecoration: "underline",
                            }}
                            onClick={() => openPhotographerPage(seller)}
                          >
                            {t.marketPage.sellerLabel}{" "}
                            {seller.studio_name || seller.full_name}
                          </span>
                        </div>
                      )}

                      {item.description && (
                        <p
                          style={{ fontSize: "0.9rem", color: "var(--muted)" }}
                        >
                          {item.description}
                        </p>
                      )}

                      <div className="card-actions">
                        {cleanWa && item.status !== "Vendu" && (
                          <a
                            className="btn btn-whatsapp"
                            style={{ flex: 1, justifyContent: "center" }}
                            href={`https://wa.me/${cleanWa}?text=${waMsg}`}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Phone size={16} />{" "}
                            {t.marketPage.contactWhatsapp}
                          </a>
                        )}

                        {isOwner && (
                          <>
                            <button
                              className="btn"
                              onClick={() => handleToggleSold(item)}
                            >
                              {item.status === "Vendu"
                                ? t.marketPage.relist
                                : t.marketPage.markSold}
                            </button>
                            <button
                              className="btn"
                              onClick={() => handleDeleteMarketItem(item.id)}
                            >
                              <Trash2 size={14} />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
          </div>
        </main>
      )}

      {view === "auth" && (
        <AuthPage
          t={t}
          lang={lang}
          isSignUp={isSignUp}
          setIsSignUp={setIsSignUp}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          fullName={fullName}
          setFullName={setFullName}
          gender={gender}
          setGender={setGender}
          whatsapp={whatsapp}
          setWhatsapp={setWhatsapp}
          signUpCountry={signUpCountry}
          setSignUpCountry={setSignUpCountry}
          city={city}
          setCity={setCity}
          customSignUpCity={customSignUpCity}
          setCustomSignUpCity={setCustomSignUpCity}
          setSignUpSelfieFile={setSignUpSelfieFile}
          authMsg={authMsg}
          authSuccess={authSuccess}
          authLoading={authLoading}
          onSubmit={handleAuth}
          onClearMessages={() => {
            setAuthMsg("");
            setAuthSuccess("");
          }}
          recovery={recoveryMode}
          onRecoveryDone={() => {
            setRecoveryMode(false);
            setTimeout(() => navigateTo("dashboard"), 1500);
          }}
          countriesAndCities={COUNTRIES_AND_CITIES}
          genderOptions={GENDER_OPTIONS}
          showSelfie={false}
          translateCountry={translateCountry}
          translateCity={translateCity}
          translateGender={translateGender}
          heroImage={HERO_PHOTOGRAPHER_IMAGE}
        />
      )}

      {view === "dashboard" && !myProfile && (
        <main className="container" style={{ padding: "48px 20px" }}>
          <div className="dashboard-box">
            <p style={{ color: "var(--muted)" }}>{t.dashboard.loading}</p>
          </div>
        </main>
      )}

      {view === "dashboard" && myProfile && (
        <main className="container" style={{ padding: "32px 20px" }}>
          {myProfile?.can_moderate_posts && (
            <div
              className="dashboard-box"
              style={{ borderColor: "#3b82f6", marginBottom: "24px" }}
            >
              <h3>
                <ShieldCheck
                  size={18}
                  style={{ verticalAlign: "middle", marginRight: "6px" }}
                />
                {t.dashboard.modBadgeTitle} ({badgeCandidates.length})
              </h3>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: "0.9rem",
                  marginBottom: "14px",
                }}
              >
                {t.dashboard.modBadgeSubtitle}
              </p>

              {badgeCandidates.length === 0 ? (
                <p style={{ color: "var(--muted)", fontSize: "0.88rem" }}>
                  {t.dashboard.noBadgeCandidates}
                </p>
              ) : (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                  }}
                >
                  {badgeCandidates.map((cand) => {
                    const activeBlue = isBlueBadgeActive(cand);
                    return (
                      <div
                        key={cand.id}
                        style={{
                          padding: "12px",
                          borderRadius: "10px",
                          background: "var(--surface-2)",
                          border: "1px solid var(--border)",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "12px",
                          flexWrap: "wrap",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                          }}
                        >
                          {cand.verification_selfie_url && (
                            <img loading="lazy" decoding="async"
                              src={cand.verification_selfie_url}
                              alt={`Selfie ${cand.full_name}`}
                              style={{
                                width: "54px",
                                height: "54px",
                                borderRadius: "8px",
                                objectFit: "cover",
                                objectPosition: "top center",
                                border: "1px solid var(--border)",
                              }}
                            />
                          )}
                          <div>
                            <strong>
                              {cand.studio_name || cand.full_name}
                            </strong>{" "}
                            <span
                              style={{
                                fontSize: "0.84rem",
                                color: "var(--muted)",
                              }}
                            >
                              (
                              {cand.gender
                                ? translateGender(cand.gender)
                                : t.dashboard.genderUnspecified}{" "}
                              • {translateCity(cand.current_city)})
                            </span>
                            <div
                              style={{
                                fontSize: "0.82rem",
                                color: "var(--muted)",
                                marginTop: "2px",
                              }}
                            >
                              {t.dashboard.blueBadgeStatusLabel}{" "}
                              <strong>
                                {activeBlue
                                  ? t.dashboard.statusActive
                                  : cand.blue_badge_status === "pending"
                                    ? t.dashboard.statusPending
                                    : t.dashboard.statusInactive}
                              </strong>
                              {cand.verification_selfie_url
                                ? ` • ${t.dashboard.selfieProvided}`
                                : ` • ${t.dashboard.noSelfie}`}
                            </div>
                          </div>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            gap: "8px",
                            flexWrap: "wrap",
                          }}
                        >
                          <button
                            type="button"
                            className="btn btn-primary"
                            onClick={() =>
                              handleModerationBadgeDecision(cand.id, true)
                            }
                          >
                            <BadgeCheck size={15} />{" "}
                            {t.dashboard.activateBadge1y}
                          </button>
                          {activeBlue && (
                            <button
                              type="button"
                              className="btn"
                              onClick={() =>
                                handleModerationBadgeDecision(cand.id, false)
                              }
                            >
                              {t.dashboard.removeBadge}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {canModerate && pendingPosts.length > 0 && (
            <div
              className="dashboard-box"
              style={{ borderColor: "var(--accent)" }}
            >
              <h3>
                {t.dashboard.pendingPostsTitle} ({pendingPosts.length})
              </h3>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: "0.9rem",
                  marginBottom: "14px",
                }}
              >
                {t.dashboard.pendingPostsSubtitle}
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {pendingPosts.map((post) => (
                  <div
                    key={post.id}
                    style={{
                      padding: "14px",
                      borderRadius: "10px",
                      background: "var(--surface-2)",
                      border: "1px solid var(--border)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "10px",
                        flexWrap: "wrap",
                      }}
                    >
                      <div>
                        <strong>{post.title}</strong> —{" "}
                        <span
                          style={{ fontSize: "0.85rem", color: "var(--muted)" }}
                        >
                          {translatePostType(post.post_type) || post.post_type}{" "}
                          • {post.writer_name} (
                          {translateCity(post.city || "Haïti")})
                        </span>
                      </div>

                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => handleApprovePendingPost(post.id)}
                        >
                          <CheckCircle size={15} />{" "}
                          {t.dashboard.approvePublish}
                        </button>
                        {canModerate && (
                          <button
                            type="button"
                            className="btn"
                            onClick={() => handleDeleteEditorialPost(post.id)}
                          >
                            <Trash2 size={14} /> {t.dashboard.delete}
                          </button>
                        )}
                      </div>
                    </div>

                    <p
                      style={{
                        fontSize: "0.88rem",
                        color: "var(--muted)",
                        whiteSpace: "pre-line",
                      }}
                    >
                      {post.content}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="dashboard-box">
            <h3>
              <BadgeCheck
                size={18}
                color="#3b82f6"
                style={{ verticalAlign: "middle", marginRight: "6px" }}
              />
              {t.dashboard.badgeSectionTitle}
            </h3>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9rem",
                marginBottom: "12px",
              }}
            >
              {t.blueBadgeOffer}. {t.dashboard.badgeSectionDescPrefix}
            </p>
            <p
              style={{
                fontSize: "0.86rem",
                color: "var(--muted)",
                marginBottom: "14px",
              }}
            >
              <strong>{t.dashboard.paymentLabel}</strong> {t.moncashInfo} •{" "}
              <strong>{t.dashboard.currentStatusLabel}</strong>{" "}
              {isBlueBadgeActive(myProfile)
                ? t.dashboard.statusBadgeActive
                : myProfile.blue_badge_status === "pending"
                  ? t.dashboard.statusBadgePending
                  : t.dashboard.statusBadgeStandard}
            </p>

            <div
              style={{
                display: "flex",
                gap: "10px",
                flexWrap: "wrap",
                alignItems: "center",
                marginBottom: "14px",
              }}
            >
              <button
                type="button"
                className="btn btn-primary"
                disabled={saving || isBlueBadgeActive(myProfile)}
                onClick={handleRequestBlueBadge}
              >
                {isBlueBadgeActive(myProfile)
                  ? t.dashboard.badgeActiveBtn
                  : myProfile.blue_badge_status === "pending"
                    ? t.dashboard.requestAlreadySentBtn
                    : t.dashboard.requestBadgeBtn}
              </button>

              <a
                className="btn btn-whatsapp"
                href={`https://wa.me/${ADMIN_PAYMENT_WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent(
                  `${t.home.waGreetingPrefix} ${myProfile.full_name} (${translateCity(myProfile.current_city)}) — ${t.blueBadgeOffer} — FotografAyiti.`,
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <Phone size={16} /> {t.dashboard.confirmWhatsappBtn}
              </a>
            </div>

            <div
              style={{
                paddingTop: "12px",
                borderTop: "1px solid var(--border)",
              }}
            >
              <label
                style={{
                  fontSize: "0.85rem",
                  color: "var(--muted)",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                {t.dashboard.selfieVerifyLabel}
              </label>
              {!myProfile.verification_selfie_url && (
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--accent)",
                    marginBottom: "8px",
                  }}
                >
                  {lang === "en"
                    ? "Add your selfie to get your identity verified."
                    : lang === "es"
                      ? "Añade tu selfie para verificar tu identidad."
                      : "Ajoutez votre selfie pour faire vérifier votre identité."}
                </p>
              )}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                {myProfile.verification_selfie_url && (
                  <img loading="lazy" decoding="async"
                    src={myProfile.verification_selfie_url}
                    alt={myProfile.full_name}
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "8px",
                      objectFit: "cover",
                      objectPosition: "top center",
                      border: "1px solid var(--border)",
                    }}
                  />
                )}
                <input
                  type="file"
                  accept="image/*"
                  capture="user"
                  onChange={(e) => setSelfieFile(e.target.files?.[0] || null)}
                  disabled={uploadingSelfie}
                />
                <button
                  type="button"
                  className="btn"
                  disabled={!selfieFile || uploadingSelfie}
                  onClick={handleUploadSelfie}
                >
                  {uploadingSelfie
                    ? t.dashboard.uploadingSelfie
                    : t.dashboard.updateSelfieBtn}
                </button>
              </div>
            </div>

            {badgeMsg && (
              <p
                style={{
                  color: "var(--green)",
                  fontSize: "0.9rem",
                  marginTop: "10px",
                }}
              >
                {badgeMsg}
              </p>
            )}
          </div>

          <div className="dashboard-box">
            <h2>{t.dashboard.personalInfoTitle}</h2>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9rem",
                marginBottom: "16px",
              }}
            >
              {t.dashboard.personalInfoSubtitle}
            </p>

            <form onSubmit={handleSavePersonalInfo} className="form-grid">
              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.fullNameLabel}
                </label>
                <input
                  type="text"
                  value={profileFullName}
                  onChange={(e) => setProfileFullName(e.target.value)}
                  placeholder={t.dashboard.fullNameLabel}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.studioNameLabel}
                </label>
                <input
                  type="text"
                  value={profileStudioName}
                  onChange={(e) => setProfileStudioName(e.target.value)}
                  placeholder="MP Studio"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.genderLabel}
                </label>
                <select
                  value={profileGender}
                  onChange={(e) => setProfileGender(e.target.value)}
                >
                  {GENDER_OPTIONS.map((g) => (
                    <option key={g} value={g}>
                      {translateGender(g)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.whatsappLabel}
                </label>
                <input
                  type="text"
                  value={profileWhatsapp}
                  onChange={(e) => setProfileWhatsapp(e.target.value)}
                  placeholder="50937000000"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.specialtyLabel}
                </label>
                <input
                  type="text"
                  value={profileSpecialty}
                  onChange={(e) => setProfileSpecialty(e.target.value)}
                  placeholder={t.home.defaultSpecialty}
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.bankLabel}
                </label>
                <textarea
                  rows={2}
                  value={profileBankInfo}
                  onChange={(e) => setProfileBankInfo(e.target.value)}
                  placeholder="Unibank / Sogebank / Bank of America / IBAN..."
                />
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.mobilePayLabel}
                </label>
                <textarea
                  rows={2}
                  value={profileMoncashInfo}
                  onChange={(e) => setProfileMoncashInfo(e.target.value)}
                  placeholder="MonCash 509 37XX XXXX | Zelle / PayPal..."
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
                style={{ gridColumn: "1 / -1", justifyContent: "center" }}
              >
                {saving
                  ? t.dashboard.saving
                  : t.dashboard.savePersonalInfoBtn}
              </button>
            </form>

            {profileMsg && (
              <p
                style={{
                  color: "var(--green)",
                  fontSize: "0.9rem",
                  marginTop: "10px",
                }}
              >
                {profileMsg}
              </p>
            )}
          </div>

          <div className="dashboard-box">
            <h2>{t.dashboard.liveStatusTitle}</h2>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9rem",
                marginBottom: "16px",
              }}
            >
              {t.dashboard.liveStatusSubtitle}
            </p>

            <div className="form-grid">
              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.currentCityLabel} (
                  {translateCountry(getCountryFromCity(myProfile.current_city))})
                </label>
                <select
                  value={
                    ALL_WORLD_CITIES.includes(myProfile.current_city)
                      ? myProfile.current_city
                      : "__custom_current__"
                  }
                  onChange={(e) => {
                    if (e.target.value !== "__custom_current__") {
                      updateLiveStatus({ current_city: e.target.value });
                    }
                  }}
                >
                  {Object.entries(COUNTRIES_AND_CITIES).map(
                    ([country, cities]) => (
                      <optgroup key={country} label={translateCountry(country)}>
                        {cities.map((c) => (
                          <option key={c} value={c}>
                            {translateCity(c)}
                          </option>
                        ))}
                      </optgroup>
                    ),
                  )}
                  {!ALL_WORLD_CITIES.includes(myProfile.current_city) && (
                    <option value="__custom_current__">
                      {translateCity(myProfile.current_city)}
                    </option>
                  )}
                </select>
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.otherWorldCityLabel}
                </label>
                <div style={{ display: "flex", gap: "8px" }}>
                  <input
                    type="text"
                    placeholder={t.dashboard.otherWorldCityPlaceholder}
                    value={customDashboardCity}
                    onChange={(e) => setCustomDashboardCity(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn"
                    disabled={!customDashboardCity.trim() || saving}
                    onClick={() => {
                      updateLiveStatus({
                        current_city: customDashboardCity.trim(),
                      });
                      setCustomDashboardCity("");
                    }}
                  >
                    OK
                  </button>
                </div>
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.availabilityLabel}
                </label>
                <select
                  value={myProfile.is_available_now ? "true" : "false"}
                  onChange={(e) =>
                    updateLiveStatus({
                      is_available_now: e.target.value === "true",
                    })
                  }
                >
                  <option value="true">
                    {t.dashboard.availableNowOpt}
                  </option>
                  <option value="false">{t.dashboard.busyOpt}</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.quickNoteLabel}
                </label>
                <input
                  type="text"
                  defaultValue={myProfile.status_note}
                  onBlur={(e) =>
                    updateLiveStatus({ status_note: e.target.value })
                  }
                  placeholder={t.home.defaultStatusNote}
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.addressLabel}
                </label>
                <input
                  type="text"
                  defaultValue={myProfile.address || ""}
                  onBlur={(e) => updateLiveStatus({ address: e.target.value })}
                  placeholder="Pétion-Ville / Miami / Montréal"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  {t.dashboard.startingPriceLabel}
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  defaultValue={myProfile?.starting_price ?? 70}
                  onBlur={(e) => {
                    const val = Number(e.target.value);
                    if (!Number.isNaN(val) && val >= 0) {
                      updateLiveStatus({ starting_price: val });
                    }
                  }}
                  placeholder="70"
                />
              </div>

              <div>
                <label
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  {t.dashboard.avatarLabel}
                </label>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <img loading="lazy" decoding="async"
                    src={myProfile.avatar_url || DEFAULT_AVATAR_IMAGE}
                    alt={myProfile.full_name}
                    style={{
                      width: "56px",
                      height: "56px",
                      borderRadius: "50%",
                      objectFit: "cover",
                      objectPosition: "top center",
                      border: "2px solid var(--accent)",
                    }}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setAvatarFile(e.target.files?.[0] || null)}
                    disabled={uploadingAvatar}
                  />
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={!avatarFile || uploadingAvatar}
                    onClick={handleUploadAvatar}
                  >
                    {uploadingAvatar
                      ? t.dashboard.sendingWork
                      : t.dashboard.saveAvatarBtn}
                  </button>
                </div>
              </div>

              <div>
                <label
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  {t.dashboard.coverLabel}
                </label>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <img loading="lazy" decoding="async"
                    src={myProfile.cover_url || DEFAULT_COVER_IMAGE}
                    alt={`${t.profile.coverAltPrefix} ${myProfile.full_name}`}
                    style={{
                      width: "96px",
                      height: "56px",
                      borderRadius: "8px",
                      objectFit: "cover",
                      border: "1px solid var(--border)",
                    }}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
                    disabled={uploadingCover}
                  />
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={!coverFile || uploadingCover}
                    onClick={handleUploadCover}
                  >
                    {uploadingCover
                      ? t.dashboard.sendingWork
                      : t.dashboard.saveCoverBtn}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="dashboard-box">
            <h3>{t.dashboard.uploadWorkTitle}</h3>
            <form
              onSubmit={handleUploadWork}
              className="form-grid"
              style={{ marginTop: "14px" }}
            >
              <input
                type="text"
                placeholder={t.dashboard.workTitlePlaceholder}
                value={workTitle}
                onChange={(e) => setWorkTitle(e.target.value)}
              />
              <select
                value={workCategory}
                onChange={(e) => setWorkCategory(e.target.value)}
              >
                {WORK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {translateCategory(cat)}
                  </option>
                ))}
              </select>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setWorkFile(e.target.files?.[0] || null)}
                required
              />
              <button type="submit" className="btn btn-primary" disabled={saving}>
                <PlusCircle size={16} />{" "}
                {saving
                  ? t.dashboard.sendingWork
                  : t.dashboard.addToPortfolioBtn}
              </button>
            </form>

            {workError && (
              <p
                style={{
                  color: "var(--red)",
                  fontSize: "0.9rem",
                  marginTop: "10px",
                }}
              >
                {workError}
              </p>
            )}
            {workMsg && (
              <p
                style={{
                  color: "var(--green)",
                  fontSize: "0.9rem",
                  marginTop: "10px",
                }}
              >
                {workMsg}
              </p>
            )}

            <div
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                marginTop: "18px",
              }}
            >
              {["Tous", ...WORK_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`btn ${myWorkFilterCategory === cat ? "btn-primary" : ""}`}
                  onClick={() => setMyWorkFilterCategory(cat)}
                >
                  {translateCategory(cat)}
                </button>
              ))}
            </div>

            <div className="grid" style={{ marginTop: "14px" }}>
              {visibleMyWorks.map((w) => (
                <article key={w.id} className="card">
                  <div className="card-cover">
                    <img loading="lazy" decoding="async" src={w.image_url} alt={w.title} />
                  </div>
                  <div className="card-body">
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <strong>{w.title}</strong>
                      <button
                        className="btn"
                        onClick={() => handleDeleteWork(w.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                    <span className="meta-row">
                      {translateCategory(w.category)}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="dashboard-box">
            <h3>{t.dashboard.sellPhotoTitle}</h3>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9rem",
                marginBottom: "14px",
              }}
            >
              {t.dashboard.sellPhotoSubtitle}
            </p>

            <form onSubmit={handleCreatePhotoSale} className="form-grid">
              <input
                type="text"
                placeholder={t.dashboard.saleTitlePlaceholder}
                value={saleTitle}
                onChange={(e) => setSaleTitle(e.target.value)}
                required
              />
              <select
                value={saleCategory}
                onChange={(e) => setSaleCategory(e.target.value)}
              >
                {WORK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {translateCategory(cat)}
                  </option>
                ))}
              </select>
              <select
                value={saleFormat}
                onChange={(e) => setSaleFormat(e.target.value)}
              >
                {PHOTO_SALE_FORMATS.map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {translateFormat(fmt)}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min="1"
                step="1"
                placeholder={t.dashboard.salePricePlaceholder}
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder={t.dashboard.saleDescPlaceholder}
                value={saleDesc}
                onChange={(e) => setSaleDesc(e.target.value)}
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setSaleFile(e.target.files?.[0] || null)}
                required
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={postingSale}
              >
                <PlusCircle size={16} />{" "}
                {postingSale
                  ? t.dashboard.sendingWork
                  : t.dashboard.putPhotoOnSaleBtn}
              </button>
            </form>

            {saleError && (
              <p
                style={{
                  color: "var(--red)",
                  fontSize: "0.9rem",
                  marginTop: "10px",
                }}
              >
                {saleError}
              </p>
            )}
            {saleMsg && (
              <p
                style={{
                  color: "var(--green)",
                  fontSize: "0.9rem",
                  marginTop: "10px",
                }}
              >
                {saleMsg}
              </p>
            )}
          </div>

          <div className="dashboard-box">
            <h3>{t.dashboard.editorialTitle}</h3>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9rem",
                marginBottom: "14px",
              }}
            >
              {t.dashboard.editorialSubtitle}
            </p>

            <div
              style={{
                marginBottom: "16px",
                padding: "12px",
                borderRadius: "10px",
                background: "var(--surface-2)",
                border: "1px solid var(--border)",
              }}
            >
              <label
                style={{
                  fontSize: "0.85rem",
                  color: "var(--muted)",
                  display: "block",
                  marginBottom: "6px",
                }}
              >
                {t.dashboard.editorialAssistantLabel}
              </label>
              <textarea
                rows={2}
                placeholder={t.dashboard.editorialNotesPlaceholder}
                value={rawDraftNotes}
                onChange={(e) => setRawDraftNotes(e.target.value)}
              />
              <button
                type="button"
                className="btn"
                style={{ marginTop: "8px" }}
                onClick={handleApplyAssistantInDashboard}
              >
                {t.dashboard.transformNotesBtn}
              </button>
            </div>

            <form onSubmit={handleCreateEditorialPost} className="form-grid">
              <input
                type="text"
                placeholder={t.dashboard.editorialTitlePlaceholder}
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                required
              />
              <select
                value={postType}
                onChange={(e) => setPostType(e.target.value)}
              >
                <option value="portrait_photographe">
                  {t.dashboard.portraitOptLong}
                </option>
                <option value="activite_recente">
                  {t.dashboard.recentOpt}
                </option>
                <option value="a_venir">{t.dashboard.upcomingOptLong}</option>
              </select>
              <input
                type="text"
                placeholder={t.dashboard.writerNamePlaceholder}
                value={writerName}
                onChange={(e) => setWriterName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder={t.dashboard.outletPlaceholder}
                value={mediaOutlet}
                onChange={(e) => setMediaOutlet(e.target.value)}
              />
              <select
                value={postCity}
                onChange={(e) => setPostCity(e.target.value)}
              >
                {Object.entries(COUNTRIES_AND_CITIES).map(
                  ([country, cities]) => (
                    <optgroup key={country} label={translateCountry(country)}>
                      {cities.map((c) => (
                        <option key={c} value={c}>
                          {translateCity(c)}
                        </option>
                      ))}
                    </optgroup>
                  ),
                )}
                <option value="Diaspora / International">
                  {translateCountry("Diaspora / International")}
                </option>
              </select>
              <input
                type="date"
                value={eventPostDate}
                onChange={(e) => setEventPostDate(e.target.value)}
              />

              <textarea
                rows={4}
                placeholder={t.dashboard.editorialContentPlaceholder}
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                required
                style={{ gridColumn: "1 / -1" }}
              />

              <div style={{ gridColumn: "1 / -1" }}>
                <label
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  {t.dashboard.editorialMediaLabel}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleEditorialMediaUpload}
                  disabled={uploadingMedia}
                />
                {uploadingMedia && (
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--muted)",
                      marginTop: "6px",
                    }}
                  >
                    {t.dashboard.uploadingMedia}
                  </p>
                )}

                {postImageUrls.length > 0 && (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fill, minmax(110px, 1fr))",
                      gap: "10px",
                      marginTop: "12px",
                    }}
                  >
                    {postImageUrls.map((url, idx) => (
                      <div
                        key={`${url}-${idx}`}
                        style={{ position: "relative" }}
                      >
                        <img loading="lazy" decoding="async"
                          src={url}
                          alt={`Aperçu ${idx + 1}`}
                          style={{
                            width: "100%",
                            height: "84px",
                            objectFit: "cover",
                            borderRadius: "8px",
                            border: "1px solid var(--border)",
                          }}
                        />
                        <button
                          type="button"
                          className="btn"
                          style={{
                            position: "absolute",
                            top: "4px",
                            right: "4px",
                            padding: "2px 6px",
                            fontSize: "0.75rem",
                          }}
                          onClick={() => handleRemoveSelectedPostImage(url)}
                          title={t.dashboard.removeImageTitle}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <input
                type="text"
                placeholder={t.dashboard.creditPlaceholder}
                value={imageCredit}
                onChange={(e) => setImageCredit(e.target.value)}
              />

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="checkbox"
                  style={{ width: "auto" }}
                  checked={publishNow}
                  onChange={(e) => setPublishNow(e.target.checked)}
                />
                <span>{t.dashboard.publishImmediately}</span>
              </label>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={savingPost || uploadingMedia}
                style={{ gridColumn: "1 / -1", justifyContent: "center" }}
              >
                {savingPost
                  ? t.dashboard.saving
                  : publishNow
                    ? t.dashboard.publishNewsBtn
                    : t.dashboard.saveDraftBtn}
              </button>
            </form>

            {postError && (
              <p
                style={{
                  color: "var(--red)",
                  fontSize: "0.9rem",
                  marginTop: "10px",
                }}
              >
                {postError}
              </p>
            )}
            {postMsg && (
              <p
                style={{
                  color: "var(--green)",
                  fontSize: "0.9rem",
                  marginTop: "10px",
                }}
              >
                {postMsg}
              </p>
            )}

            {myEditorialPosts.length > 0 && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  marginTop: "18px",
                }}
              >
                {myEditorialPosts.map((p) => {
                  const countImgs = Array.isArray(p.image_urls)
                    ? p.image_urls.length
                    : p.image_url
                      ? 1
                      : 0;

                  return (
                    <div
                      key={p.id}
                      style={{
                        padding: "12px",
                        borderRadius: "10px",
                        background: "var(--surface-2)",
                        border: "1px solid var(--border)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "10px",
                        flexWrap: "wrap",
                      }}
                    >
                      <div>
                        <strong>{p.title}</strong>
                        <div
                          style={{ fontSize: "0.82rem", color: "var(--muted)" }}
                        >
                          {translatePostType(p.post_type) || p.post_type} •{" "}
                          {t.dashboard.writerPrefix} {p.writer_name}
                          {countImgs > 0
                            ? ` • ${countImgs} ${
                                countImgs > 1
                                  ? t.dashboard.photoPlural
                                  : t.dashboard.photoSingle
                              }`
                            : ""}{" "}
                          •{" "}
                          {p.is_published
                            ? t.dashboard.publishedLabel
                            : t.dashboard.draftLabel}
                        </div>
                      </div>
                      <button
                        type="button"
                        className="btn"
                        onClick={() => handleDeleteEditorialPost(p.id)}
                      >
                        <Trash2 size={14} /> {t.dashboard.delete}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="dashboard-box">
            <h3>
              {t.dashboard.inquiriesTitle} ({myInquiries.length})
            </h3>
            {myInquiries.length === 0 ? (
              <p
                style={{
                  color: "var(--muted)",
                  marginTop: "10px",
                  fontSize: "0.9rem",
                }}
              >
                {t.dashboard.noInquiries}
              </p>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  marginTop: "14px",
                }}
              >
                {myInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    style={{
                      padding: "14px",
                      borderRadius: "10px",
                      background: "var(--surface-2)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <strong>{inq.client_name}</strong> —{" "}
                    <span style={{ color: "var(--muted)" }}>
                      {t.dashboard.whatsappShort} {inq.client_whatsapp}
                    </span>
                    <div
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--muted)",
                        marginTop: "4px",
                      }}
                    >
                      {t.dashboard.cityShort} {translateCity(inq.event_city)}{" "}
                      {inq.event_date
                        ? `| ${t.dashboard.dateShort} ${inq.event_date}`
                        : ""}
                    </div>
                    <p style={{ marginTop: "6px", fontSize: "0.9rem" }}>
                      {inq.project_details}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      )}

      <SiteFooter onNavigate={navigateTo} t={t} />
    </div>
  );
}
