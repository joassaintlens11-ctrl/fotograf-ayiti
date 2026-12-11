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
} from "lucide-react";
import { supabase } from "./supabase";
import "./styles.css";

const HAITI_CITIES = [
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
];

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
const ADMIN_PAYMENT_WHATSAPP = "50937000000"; // Remplace par ton numéro WhatsApp de confirmation
const ADMIN_MONCASH_INFO =
  "MonCash — Confirmez votre référence de paiement sur WhatsApp";

const DEFAULT_COVER_IMAGE =
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1400&q=80";

const DEFAULT_AVATAR_IMAGE =
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=200&q=80";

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
    cleanNotes.split(/[.!?\n]/)[0]?.trim() || "Actualité photographie en Haïti";

  const generatedTitle =
    currentTitle?.trim() ||
    (postType === "portrait_photographe"
      ? `Portrait — ${firstSentence.slice(0, 75)}`
      : postType === "a_venir"
        ? `À venir (${city || "Haïti"}) : ${firstSentence.slice(0, 68)}`
        : `Activité récente (${city || "Haïti"}) : ${firstSentence.slice(0, 68)}`);

  const intro =
    postType === "portrait_photographe"
      ? `Focus sur le parcours et la démarche visuelle${city ? ` lié(e) à ${city}` : ""} :`
      : postType === "a_venir"
        ? `Rendez-vous à noter${city ? ` à ${city}` : ""}${eventDate ? ` le ${eventDate}` : ""} :`
        : `Retour sur l'actualité récente${city ? ` à ${city}` : ""}${eventDate ? ` (${eventDate})` : ""} :`;

  const bodyParagraphs = lines.join("\n\n");
  const signature = writerName?.trim()
    ? `\n\nContribution / Rédaction : ${writerName.trim()}.`
    : "";

  return {
    title: generatedTitle,
    content: `${intro}\n\n${bodyParagraphs}${signature}`,
  };
}
function StorySection({ onSelectStoryAction }) {


  const [stories, setStories] = useState([]);
  const [loadingStories, setLoadingStories] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [viewedIds, setViewedIds] = useState(() => {
    try {
      const saved = localStorage.getItem("mp_viewed_stories");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Charger les stories depuis Supabase si la table existe et contient des lignes
  useEffect(() => {
    let isMounted = true;

    async function fetchStories() {
      if (!supabase) return;
      setLoadingStories(true);
      try {
        const nowIso = new Date().toISOString();
        const { data, error } = await supabase
          .from("stories")
          .select("*")
          .eq("is_active", true)
          .or(`expires_at.is.null,expires_at.gt.${nowIso}`)
          .order("created_at", { ascending: false });

        if (!error && Array.isArray(data) && data.length > 0 && isMounted) {
          setStories(data);
        }
      } catch {
        // Garde fallbackStories si la table n'est pas encore créée
      } finally {
        if (isMounted) setLoadingStories(false);
      }
    }

    fetchStories();
    return () => {
      isMounted = false;
    };
  }, []);

  // Sauvegarder les stories déjà vues dans localStorage
  useEffect(() => {
    try {
      localStorage.setItem("mp_viewed_stories", JSON.stringify(viewedIds));
    } catch {
      // Ignorer les erreurs de stockage privé
    }
  }, [viewedIds]);

  const currentStory = activeIndex !== null ? stories[activeIndex] : null;

  const openStory = (index) => {
    setActiveIndex(index);
    setProgress(0);
    setIsPaused(false);
    const story = stories[index];
    if (story && !viewedIds.includes(story.id)) {
      setViewedIds((prev) => [...prev, story.id]);
    }
  };

  const closeStory = () => {
    setActiveIndex(null);
    setProgress(0);
    setIsPaused(false);
  };

  const handleNext = () => {
    if (activeIndex === null) return;
    if (activeIndex < stories.length - 1) {
      openStory(activeIndex + 1);
    } else {
      closeStory();
    }
  };

  const handlePrev = () => {
    if (activeIndex === null) return;
    if (activeIndex > 0) {
      openStory(activeIndex - 1);
    } else {
      setProgress(0);
    }
  };

  // Progression automatique de la story active
  useEffect(() => {
    if (activeIndex === null || !currentStory || isPaused) return;

    const duration = Number(currentStory.duration_ms) || 5000;
    const stepMs = 50;
    const increment = (stepMs / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + increment >= 100) {
          clearInterval(timer);
          if (activeIndex < stories.length - 1) {
            const nextIdx = activeIndex + 1;
            setActiveIndex(nextIdx);
            const nextStory = stories[nextIdx];
            if (nextStory) {
              setViewedIds((v) => (v.includes(nextStory.id) ? v : [...v, nextStory.id]));
            }
            return 0;
          } else {
            setActiveIndex(null);
            return 0;
          }
        }
        return prev + increment;
      });
    }, stepMs);

    return () => clearInterval(timer);
  }, [activeIndex, currentStory, isPaused, stories.length]);

  // Navigation clavier (Échap, Flèche gauche/droite)
  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeStory();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  if (!stories.length) return null;

  return (
    <section className="story-bar-section" aria-label="Stories">
      <div className="story-bar-header">
        <span className="story-bar-title">Stories</span>
        {loadingStories && <span className="story-bar-status">Chargement...</span>}
      </div>

      <div className="story-ring-list">
        {stories.map((story, index) => {
          const isViewed = viewedIds.includes(story.id);
          return (
            <button
              key={story.id}
              type="button"
              className={`story-item ${isViewed ? "is-viewed" : "is-unseen"}`}
              onClick={() => openStory(index)}
            >
              <div className="story-avatar-ring">
                <div className="story-avatar-inner">
                  {story.media_type === "video" ? (
                    <video
                      src={story.media_url}
                      muted
                      playsInline
                      preload="metadata"
                      className="story-avatar-media"
                    />
                  ) : (
                    <img
                      src={story.media_url}
                      alt={story.title}
                      className="story-avatar-media"
                      loading="lazy"
                    />
                  )}
                </div>
              </div>
              <span className="story-item-label">{story.title}</span>
            </button>
          );
        })}
      </div>

      {currentStory && (
        <div
          className="story-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={currentStory.title}
          onClick={closeStory}
        >
          <div className="story-modal-card" onClick={(e) => e.stopPropagation()}>
            {/* Barres de progression */}
            <div className="story-progress-row">
              {stories.map((s, idx) => {
                let widthPct = "0%";
                if (idx < activeIndex) widthPct = "100%";
                else if (idx === activeIndex) widthPct = `${Math.min(100, progress)}%`;

                return (
                  <div key={s.id} className="story-progress-track">
                    <div className="story-progress-fill" style={{ width: widthPct }} />
                  </div>
                );
              })}
            </div>

            {/* En-tête de la story */}
            <div className="story-modal-header">
              <div className="story-modal-meta">
                <strong>{currentStory.title}</strong>
                <span>
                  {[currentStory.category, currentStory.city].filter(Boolean).join(" • ")}
                </span>
              </div>
              <div className="story-modal-controls">
                <button
                  type="button"
                  className="story-control-btn"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? "Reprendre" : "Pause"}
                >
                  {isPaused ? "▶" : "❚❚"}
                </button>
                <button
                  type="button"
                  className="story-control-btn"
                  onClick={closeStory}
                  aria-label="Fermer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Média principal + zones cliquables gauche / droite */}
            <div
              className="story-media-stage"
              onMouseDown={() => setIsPaused(true)}
              onMouseUp={() => setIsPaused(false)}
              onTouchStart={() => setIsPaused(true)}
              onTouchEnd={() => setIsPaused(false)}
            >
              {currentStory.media_type === "video" ? (
                <video
                  src={currentStory.media_url}
                  autoPlay
                  playsInline
                  muted={false}
                  onEnded={handleNext}
                  className="story-stage-media"
                />
              ) : (
                <img
                  src={currentStory.media_url}
                  alt={currentStory.title}
                  className="story-stage-media"
                />
              )}

              <button
                type="button"
                className="story-tap-zone story-tap-left"
                onClick={handlePrev}
                aria-label="Story précédente"
              />
              <button
                type="button"
                className="story-tap-zone story-tap-right"
                onClick={handleNext}
                aria-label="Story suivante"
              />
            </div>

            {/* Pied de story + bouton d'action */}
            <div className="story-modal-footer">
              {currentStory.subtitle && (
                <p className="story-caption">{currentStory.subtitle}</p>
              )}
              {currentStory.cta_label && (
                <button
                  type="button"
                  className="story-cta-btn"
                  onClick={() => {
                    const selected = currentStory;
                    closeStory();
                    if (typeof onSelectStoryAction === "function") {
                      onSelectStoryAction(selected);
                    } else if (selected.cta_url) {
                      window.location.hash = selected.cta_url.replace(/^#/, "");
                    }
                  }}
                >
                  {currentStory.cta_label}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
function SiteFooter({ onNavigate }) {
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
              Répertoire en temps réel, portfolios, boutique photos et marché
              matériel pour la communauté photographique en Haïti.
            </p>
            <p style={{ fontSize: "0.88rem", marginTop: "10px", marginBottom: 0 }}>
              Contact :{" "}
              <a
                href="mailto:fotografayiti@gmail.com"
                style={{ color: "var(--accent)", textDecoration: "none" }}
              >
                fotografayiti@gmail.com
              </a>
            </p>
          </div>

          <div>
            <h4 style={{ margin: "0 0 10px", color: "var(--text, #fff)", fontSize: "0.95rem" }}>
              Navigation rapide
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.88rem" }}>
              <button
                type="button"
                className="btn"
                style={{ justifyContent: "flex-start", padding: "6px 10px" }}
                onClick={() => onNavigate("home")}
              >
                Explorer les photographes
              </button>
              <button
                type="button"
                className="btn"
                style={{ justifyContent: "flex-start", padding: "6px 10px" }}
                onClick={() => onNavigate("photo_shop")}
              >
                Boutique Photos
              </button>
              <button
                type="button"
                className="btn"
                style={{ justifyContent: "flex-start", padding: "6px 10px" }}
                onClick={() => onNavigate("news")}
              >
                Nouvelles & Médias
              </button>
              <button
                type="button"
                className="btn"
                style={{ justifyContent: "flex-start", padding: "6px 10px" }}
                onClick={() => onNavigate("marketplace")}
              >
                Matériel à vendre
              </button>
            </div>
          </div>

          <div>
            <h4 style={{ margin: "0 0 10px", color: "var(--text, #fff)", fontSize: "0.95rem" }}>
              Réseaux officiels
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.88rem" }}>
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
            © {currentYear} FotografAyiti — Port-au-Prince, Haïti. Tous droits
            réservés.
          </span>
          <span>
            Les œuvres et photographies restent la propriété intellectuelle de
            leurs auteurs respectifs — reproduction non autorisée interdite.
          </span>
        </div>
      </div>
    </footer>
  );
}
export default function App() {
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

  const [searchTerm, setSearchTerm] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState("Homme");
  const [whatsapp, setWhatsapp] = useState("");
  const [city, setCity] = useState("Port-au-Prince");
  const [signUpSelfieFile, setSignUpSelfieFile] = useState(null);
  const [authMsg, setAuthMsg] = useState("");
  const [authSuccess, setAuthSuccess] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [myProfile, setMyProfile] = useState(null);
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

  const [storiesList, setStoriesList] = useState([]);
  const [storyFile, setStoryFile] = useState(null);
  const [storyCaption, setStoryCaption] = useState("");
  const [storyCity, setStoryCity] = useState("");
  const [uploadingStory, setUploadingStory] = useState(false);
  const [activeStory, setActiveStory] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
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
      .select("work_id, user_id, visitor_token");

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
        ((userId && item.user_id === userId) ||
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
          query = query.eq("user_id", userId);
        } else {
          query = query.eq("visitor_token", visitorToken).is("user_id", null);
        }

        const { error } = await query;
        if (!error) {
          setWorkLikesList((prev) =>
            prev.filter(
              (item) =>
                !(
                  item.work_id === work.id &&
                  ((userId && item.user_id === userId) ||
                    (!userId && item.visitor_token === visitorToken))
                ),
            ),
          );
        }
      } else {
        const payload = userId
          ? { work_id: work.id, user_id: userId, visitor_token: visitorToken }
          : { work_id: work.id, user_id: null, visitor_token: visitorToken };

        const { data, error } = await supabase
          .from("portfolio_work_likes")
          .insert(payload)
          .select("work_id, user_id, visitor_token")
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
  function AdminStoryForm({ onStoryCreated, categories = [], cities = [] }) {
  const defaultCategories = categories.length
    ? categories
    : ["Portrait", "Mariage", "Événementiel", "Mode / Studio", "Produit / Business"];

  const defaultCities = cities.length
    ? cities
    : ["Port-au-Prince", "Pétion-Ville", "Léogâne", "Jacmel", "Cap-Haïtien"];

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [category, setCategory] = useState(defaultCategories[0]);
  const [city, setCity] = useState(defaultCities[0]);
  const [mediaType, setMediaType] = useState("image");
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaFile, setMediaFile] = useState(null);
  const [ctaLabel, setCtaLabel] = useState("Réserver");
  const [ctaUrl, setCtaUrl] = useState("#booking");
  const [durationSec, setDurationSec] = useState(5);
  const [expiresHours, setExpiresHours] = useState(24);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;
    setMediaFile(file);
    if (!file) return;

    if (file.type.startsWith("video/")) {
      setMediaType("video");
    } else if (file.type.startsWith("image/")) {
      setMediaType("image");
    }
  };

  const uploadMediaToStorage = async (file) => {
    const fileExt = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${fileExt}`;
    const filePath = `items/${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from("stories")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      throw new Error(`Upload Storage impossible : ${uploadError.message}`);
    }

    const { data: publicUrlData } = supabase.storage
      .from("stories")
      .getPublicUrl(filePath);

    if (!publicUrlData?.publicUrl) {
      throw new Error("Impossible de récupérer l'URL publique du fichier.");
    }

    return publicUrlData.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFeedback(null);

    if (!title.trim()) {
      setFeedback({ type: "error", text: "Veuillez renseigner un titre pour la story." });
      return;
    }

    if (!mediaFile && !mediaUrl.trim()) {
      setFeedback({
        type: "error",
        text: "Ajoutez un fichier image/vidéo ou collez une URL média.",
      });
      return;
    }

    setSubmitting(true);
    try {
      let finalMediaUrl = mediaUrl.trim();

      if (mediaFile) {
        finalMediaUrl = await uploadMediaToStorage(mediaFile);
      }

      const hours = Number(expiresHours);
      const expiresAt =
        hours > 0 ? new Date(Date.now() + hours * 3600 * 1000).toISOString() : null;

      const payload = {
        title: title.trim(),
        subtitle: subtitle.trim() || null,
        category,
        city,
        media_url: finalMediaUrl,
        media_type: mediaType,
        cta_label: ctaLabel.trim() || "Réserver",
        cta_url: ctaUrl.trim() || "#booking",
        duration_ms: Math.max(2, Number(durationSec) || 5) * 1000,
        is_active: true,
        expires_at: expiresAt,
      };

      const { data, error } = await supabase
        .from("stories")
        .insert([payload])
        .select()
        .single();

      if (error) {
        throw new Error(`Enregistrement impossible : ${error.message}`);
      }

      setTitle("");
      setSubtitle("");
      setMediaUrl("");
      setMediaFile(null);
      setFeedback({ type: "success", text: "Story publiée avec succès !" });

      if (typeof onStoryCreated === "function") {
        onStoryCreated(data);
      }
    } catch (err) {
      setFeedback({
        type: "error",
        text: err?.message || "Une erreur est survenue lors de la publication.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="dashboard-box" style={{ marginTop: "16px" }}>
      <h3>Publier une Story</h3>
      <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginTop: "4px" }}>
        Ajoutez une story active sans passer par l'éditeur SQL.
      </p>
<AdminStoryForm
  categories={typeof WORK_CATEGORIES !== "undefined" ? WORK_CATEGORIES : []}
  cities={typeof HAITI_CITIES !== "undefined" ? HAITI_CITIES : []}
  onStoryCreated={(newStory) => {
    setStories((prev) => [newStory, ...prev]);
  }}
/>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "12px" }}
      >
        <input
          type="text"
          placeholder="Titre de la story (ex: Séance Studio)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Sous-titre / légende (optionnel)"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {defaultCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select value={city} onChange={(e) => setCity(e.target.value)}>
            {defaultCities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <select value={mediaType} onChange={(e) => setMediaType(e.target.value)}>
            <option value="image">Image</option>
            <option value="video">Vidéo</option>
          </select>

          <input
            type="number"
            min="2"
            max="30"
            value={durationSec}
            onChange={(e) => setDurationSec(e.target.value)}
            placeholder="Durée (sec)"
            title="Durée d'affichage en secondes"
          />
        </div>

        <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
          Fichier image ou vidéo (bucket <code>stories</code>) :
          <input
            type="file"
            accept="image/*,video/*"
            onChange={handleFileChange}
            style={{ display: "block", marginTop: "4px" }}
          />
        </label>

        <input
          type="url"
          placeholder="Ou collez directement une URL média (https://...)"
          value={mediaUrl}
          onChange={(e) => setMediaUrl(e.target.value)}
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          <input
            type="text"
            placeholder="Texte du bouton (ex: Réserver)"
            value={ctaLabel}
            onChange={(e) => setCtaLabel(e.target.value)}
          />

          <input
            type="number"
            min="0"
            max="720"
            value={expiresHours}
            onChange={(e) => setExpiresHours(e.target.value)}
            placeholder="Expiration (heures, 0 = sans limite)"
            title="Durée de vie en heures (0 pour ne jamais expirer)"
          />
        </div>

        <input
          type="text"
          placeholder="Lien ou ancre du bouton (ex: #booking)"
          value={ctaUrl}
          onChange={(e) => setCtaUrl(e.target.value)}
        />

        <button type="submit" disabled={submitting}>
          {submitting ? "Publication en cours..." : "Publier la Story"}
        </button>

        {feedback && (
          <p
            style={{
              margin: "4px 0 0",
              fontSize: "0.9rem",
              color: feedback.type === "error" ? "#ef4444" : "#22c55e",
            }}
          >
            {feedback.text}
          </p>
        )}
      </form>
    </div>
  );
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
          setShareToast(`Erreur désabonnement : ${delError.message}`);
          setTimeout(() => setShareToast(""), 4000);
          return;
        }

        setFollowsList((prev) =>
          prev.filter((row) => !idsToDelete.includes(row.id)),
        );
        setShareToast(
          `Abonnement retiré pour ${photographer.studio_name || photographer.full_name}`,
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
          setShareToast(`Erreur abonnement : ${insError.message}`);
          setTimeout(() => setShareToast(""), 4000);
          return;
        }

        if (insertedRow) {
          setFollowsList((prev) => [insertedRow, ...prev]);
        }

        setShareToast(
          `Vous suivez maintenant ${photographer.studio_name || photographer.full_name} !`,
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

  function openPhotographerPage(photographer) {
    if (!photographer) return;
    if (view !== "photographer_profile") {
      setPreviousView(view);
    }
    setActivePhotographerId(photographer.id);
    setProfileWorkCategory("Tous");
    setBookingSent(false);
    setReviewMsg("");
    setView("photographer_profile");
    setMenuOpen(false);
    setNotifOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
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
      const { data: created } = await supabase
        .from("photographers")
        .insert({
          id: userId,
          full_name: fullName || userEmail.split("@")[0] || "Photographe",
          gender: gender || "Homme",
          whatsapp: whatsapp || "",
          current_city: city || "Port-au-Prince",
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
        setShareToast(`Lien copié : ${title}`);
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
        if (!signUpSelfieFile) {
          setAuthMsg(
            "Veuillez prendre ou sélectionner un selfie en direct pour vérifier votre identité.",
          );
          return;
        }

        const { data: signUpData, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              gender: gender,
              whatsapp: whatsapp,
              current_city: city,
            },
          },
        });

        if (error) {
          setAuthMsg(error.message);
          return;
        }

        if (signUpData?.user) {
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
            current_city: city,
            verification_selfie_url: selfieUrl,
            is_available_now: true,
          });
        }

        setSignUpSelfieFile(null);
        setAuthSuccess(
          `Compte créé et selfie enregistré pour vérification d'identité ! Un email de validation a été envoyé à ${email}.`,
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
              "Votre email n’est pas encore confirmé. Vérifiez votre boîte mail (et les spams).",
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
      const ext = selfieFile.name.split(".").pop() || "jpg";
      const filePath = `verifications/${myProfile.id}/selfie-${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolios")
        .upload(filePath, selfieFile, { upsert: true });

      if (uploadError) {
        setBadgeMsg(`Erreur upload selfie : ${uploadError.message}`);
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
        setBadgeMsg(`Erreur enregistrement selfie : ${updateError.message}`);
        return;
      }

      if (updated) {
        setMyProfile(updated);
        setSelfieFile(null);
        setBadgeMsg("Selfie de vérification d'identité enregistré !");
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
        setBadgeMsg(`Erreur demande Badge Bleu : ${error.message}`);
        return;
      }

      if (data) {
        setMyProfile(data);
        setBadgeMsg(
          "Demande envoyée ! Confirmez votre paiement de 50 $ USD / an sur WhatsApp pour activer votre Badge Bleu.",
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

    const { error } = await supabase
      .from("photographers")
      .update({
        has_blue_badge: approve,
        blue_badge_status: approve ? "active" : "none",
        blue_badge_expires_at: expiresAt,
        updated_at: new Date().toISOString(),
      })
      .eq("id", targetId);

    if (!error) {
      await fetchDirectory();
      if (session?.user) {
        await loadMyDashboard(session.user.id, session.user.email);
      }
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
      setProfileMsg(`Erreur : ${error.message}`);
      return;
    }

    if (data) {
      setMyProfile(data);
      setProfileMsg(
        "Informations personnelles, sexe, Banque et MonCash enregistrés !",
      );
      await fetchDirectory();
    }
  }

  async function handleUploadAvatar() {
    if (!avatarFile || !myProfile) return;
    setUploadingAvatar(true);

    try {
      const fileExt = avatarFile.name.split(".").pop();
      const filePath = `${myProfile.id}/avatar-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolios")
        .upload(filePath, avatarFile, { upsert: true });

      if (uploadError) {
        alert(`Erreur upload photo de profil : ${uploadError.message}`);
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
        alert(`Erreur mise à jour profil : ${updateError.message}`);
        return;
      }

      if (updated) {
        setMyProfile(updated);
        setAvatarFile(null);
        await fetchDirectory();
        alert("Photo de profil enregistrée avec succès !");
      }
    } catch (err) {
      alert(`Erreur inattendue : ${err.message || err}`);
    } finally {
      setUploadingAvatar(false);
    }
  }

  async function handleUploadCover() {
    if (!coverFile || !myProfile) return;
    setUploadingCover(true);

    try {
      const fileExt = coverFile.name.split(".").pop();
      const filePath = `${myProfile.id}/cover-${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolios")
        .upload(filePath, coverFile, { upsert: true });

      if (uploadError) {
        alert(`Erreur upload photo de couverture : ${uploadError.message}`);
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
        alert(`Erreur mise à jour couverture : ${updateError.message}`);
        return;
      }

      if (updated) {
        setMyProfile(updated);
        setCoverFile(null);
        await fetchDirectory();
        alert("Photo de couverture enregistrée avec succès !");
      }
    } catch (err) {
      alert(`Erreur inattendue : ${err.message || err}`);
    } finally {
      setUploadingCover(false);
    }
  }

  async function handleUploadWork(e) {
    e.preventDefault();
    setWorkMsg("");
    setWorkError("");

    if (!workFile || !myProfile) {
      setWorkError("Sélectionnez une image avant de publier.");
      return;
    }

    setSaving(true);

    try {
      const fileExt = workFile.name.split(".").pop();
      const filePath = `${myProfile.id}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolios")
        .upload(filePath, workFile);

      if (uploadError) {
        setWorkError(`Échec de l’envoi de l’image : ${uploadError.message}`);
        return;
      }

      const { data: pubUrl } = supabase.storage
        .from("portfolios")
        .getPublicUrl(filePath);

      const { error: insertError } = await supabase
        .from("portfolio_works")
        .insert({
          photographer_id: myProfile.id,
          title: workTitle || "Réalisation photo",
          category: workCategory,
          city_taken: myProfile.current_city,
          image_url: pubUrl.publicUrl,
        });

      if (insertError) {
        setWorkError(
          `Image envoyée mais erreur d’enregistrement : ${insertError.message}`,
        );
        return;
      }

      setWorkTitle("");
      setWorkFile(null);
      e.target.reset();
      setWorkMsg("Photo ajoutée au portfolio avec succès !");
      await loadMyDashboard(myProfile.id);
      await fetchDirectory();
    } catch (err) {
      setWorkError(`Erreur réseau ou timeout : ${err.message || err}`);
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
      alert("Choisis uniquement une photo ou une vidéo.");
      return;
    }

    const maxBytes = 40 * 1024 * 1024;
    if (storyFile.size > maxBytes) {
      alert("Le fichier est trop lourd (maximum 40 Mo).");
      return;
    }

    setUploadingStory(true);
    try {
      const ext =
        storyFile.name.split(".").pop()?.toLowerCase() ||
        (isVideo ? "mp4" : "jpg");
      const filePath = `${session.user.id}/${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("stories-media")
        .upload(filePath, storyFile, {
          contentType: storyFile.type,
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
    } catch (err) {
      console.error("Erreur publication story:", err);
      alert("Impossible de publier la story pour le moment.");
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
        "Connectez-vous en tant que photographe pour mettre une image en vente.",
      );
      return;
    }

    if (!saleFile) {
      setSaleError("Sélectionnez l'image à mettre en vente.");
      return;
    }

    const numericPrice = Number(salePrice);
    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setSaleError("Entrez un prix valide supérieur à 0 USD.");
      return;
    }

    setPostingSale(true);

    try {
      const fileExt = saleFile.name.split(".").pop();
      const filePath = `sales/${session.user.id}/${Date.now()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from("portfolios")
        .upload(filePath, saleFile);

      if (uploadError) {
        setSaleError(`Erreur upload image : ${uploadError.message}`);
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
        setSaleError(`Erreur enregistrement : ${insertError.message}`);
        return;
      }

      setSaleTitle("");
      setSalePrice("");
      setSaleDesc("");
      setSaleFile(null);
      e.target.reset();
      setSaleMsg("Votre image est maintenant mise en vente sur le site !");
      await fetchDirectory();
    } catch (err) {
      setSaleError(`Erreur inattendue : ${err.message || err}`);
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
      setReviewMsg(`Erreur : ${error.message}`);
      return;
    }

    setReviewName("");
    setReviewRating(5);
    setReviewComment("");
    setReviewMsg("Merci ! Votre avis est maintenant visible.");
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
        const file = files[i];
        const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
        const filePath = `editorial/${session.user.id}/${Date.now()}-${i}-${cleanName}`;

        const { error: uploadError } = await supabase.storage
          .from("portfolios")
          .upload(filePath, file, { upsert: false });

        if (uploadError) {
          setPostError(
            `Erreur upload image/flyer (${file.name}) : ${uploadError.message}`,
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
      setPostError(`Erreur inattendue : ${err.message || err}`);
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
        "Connectez-vous pour enregistrer ou soumettre une nouvelle.",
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
        setPostError(`Erreur : ${error.message}`);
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
          ? "Nouvelle publiée dans l'espace Nouvelles !"
          : "Brouillon enregistré en attente de publication admin.",
      );

      await loadMyDashboard(session.user.id, session.user.email);
      await fetchDirectory();
    } catch (err) {
      setPostError(`Erreur inattendue : ${err.message || err}`);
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
        media_outlet: "Contribution communautaire",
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
        setPubError(`Erreur lors de l'envoi : ${error.message}`);
        return;
      }

      setPubTitle("");
      setPubWriter("");
      setPubEventDate("");
      setPubRawNotes("");
      setPubContent("");
      setPubCredit("");
      setPubMsg(
        "Merci ! Votre proposition a bien été envoyée pour validation avant publication.",
      );
    } catch (err) {
      setPubError(`Erreur inattendue : ${err.message || err}`);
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
      setMarketError("Connectez-vous pour publier un matériel.");
      return;
    }

    const numericPrice = Number(itemPrice);
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      setMarketError("Entrez un prix valide en USD.");
      return;
    }

    setPostingItem(true);

    try {
      let publicImageUrl = null;

      if (itemFile) {
        const fileExt = itemFile.name.split(".").pop();
        const filePath = `marketplace/${session.user.id}/${Date.now()}.${fileExt}`;
        const { error: uploadErr } = await supabase.storage
          .from("portfolios")
          .upload(filePath, itemFile);

        if (uploadErr) {
          setMarketError(`Erreur upload photo : ${uploadErr.message}`);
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
        setMarketError(`Erreur publication : ${insertErr.message}`);
        return;
      }

      setItemTitle("");
      setItemPrice("");
      setItemWhatsapp("");
      setItemDesc("");
      setItemFile(null);
      e.target.reset();
      setMarketMsg("Votre matériel est maintenant en ligne !");
      await fetchDirectory();
    } catch (err) {
      setMarketError(`Erreur inattendue : ${err.message || err}`);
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

  const profilePhotographer = activePhotographerId
    ? photographersById[activePhotographerId] ||
      (myProfile?.id === activePhotographerId ? myProfile : null)
    : null;

  const filteredPhotographers = photographers
    .filter((p) => {
      const matchesSearch =
        p.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.studio_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.specialty?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCity = cityFilter ? p.current_city === cityFilter : true;
      const matchesLive = onlyAvailable ? p.is_available_now : true;
      return matchesSearch && matchesCity && matchesLive;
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
            aria-label="Ouvrir ou fermer le menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="burger-bar" />
            <span className="burger-bar" />
            <span className="burger-bar" />
          </button>

          <div className={`nav-actions ${menuOpen ? "open" : ""}`}>
            <button className="btn" onClick={() => navigateTo("home")}>
              Explorer les photographes
            </button>
            <button
              className="btn"
              onClick={() => navigateTo("works_by_category")}
            >
              Travaux par catégorie
            </button>
            <button className="btn" onClick={() => navigateTo("photo_shop")}>
              Boutique Photos
            </button>
            <button className="btn" onClick={() => navigateTo("news")}>
              Nouvelles
            </button>
            <button className="btn" onClick={() => navigateTo("updates")}>
              Actus & Appareils
            </button>
            <button className="btn" onClick={() => navigateTo("marketplace")}>
              Matériel à vendre
            </button>

            <div style={{ position: "relative" }}>
              <button
                type="button"
                className="btn"
                title="Notifications des photographes suivis"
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
                      Notifications ({notifications.length})
                    </strong>
                    {unreadNotifCount > 0 && (
                      <button
                        type="button"
                        className="btn"
                        style={{ padding: "3px 8px", fontSize: "0.75rem" }}
                        onClick={handleMarkAllNotificationsRead}
                      >
                        Tout marquer lu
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
                      Aucune notification pour le moment. Cliquez sur « Suivre »
                      sur un photographe pour recevoir ses nouveautés.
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
                  <Radio size={16} /> Mon Espace Live
                </button>
                <button
                  className="btn"
                  title="Se déconnecter"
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
                <Camera size={16} /> Espace Photographe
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
<StorySection
  onSelectStoryAction={(story) => {
    // Exemple : faire défiler vers la section réservation ou pré-remplir la catégorie
    const bookingEl = document.getElementById("booking") || document.querySelector(".dashboard-box");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth" });
    }
  }}
/>
      {view === "photographer_profile" && (
        <main className="container" style={{ padding: "32px 20px" }}>
          <div style={{ marginBottom: "18px" }}>
            <button
              type="button"
              className="btn"
              onClick={() => navigateTo(previousView || "home")}
            >
              <ArrowLeft size={16} /> Retour
            </button>
          </div>

          {!profilePhotographer ? (
            <div className="dashboard-box">
              <p style={{ color: "var(--muted)" }}>
                Profil photographe introuvable.
              </p>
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
                  <img
                    src={profileBannerUrl}
                    alt={`Couverture de ${profilePhotographer.studio_name || profilePhotographer.full_name}`}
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
                      <img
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
                              title="Photographe Vérifié • Badge Bleu"
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "4px",
                                color: "#3b82f6",
                                fontWeight: 600,
                                fontSize: "0.85rem",
                              }}
                            >
                              <BadgeCheck size={20} color="#3b82f6" /> Vérifié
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
                              ? "En ligne / Disponible"
                              : "Occupé"}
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
                            ? ` • ${profilePhotographer.gender}`
                            : ""}
                          {profilePhotographer.specialty
                            ? ` • ${profilePhotographer.specialty}`
                            : ""}
                          {profileAvgRating
                            ? ` • ★ ${profileAvgRating} (${profileReviews.length} avis)`
                            : ""}
                          {` • ${getFollowersCount(profilePhotographer.id)} abonné(s)`}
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
                            <MapPin size={14} /> Actuellement à :{" "}
                            {profilePhotographer.current_city}
                          </span>
                          {profilePhotographer.address && (
                            <span className="meta-row">
                              Adresse : {profilePhotographer.address}
                            </span>
                          )}
                          {typeof profilePhotographer.starting_price ===
                            "number" && (
                            <span className="meta-row">
                              À partir de ${profilePhotographer.starting_price}{" "}
                              USD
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
                            <UserCheck size={16} /> Abonné (
                            {getFollowersCount(profilePhotographer.id)})
                          </>
                        ) : (
                          <>
                            <UserPlus size={16} /> Suivre (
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
                            `Bonjour ${profilePhotographer.full_name}, j'ai visité votre page sur FotografAyiti et j'aimerais discuter avec vous.`,
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Phone size={16} /> WhatsApp direct
                        </a>
                      )}

                      <button
                        type="button"
                        className="btn"
                        onClick={() =>
                          handleShareLink(
                            profilePhotographer.studio_name ||
                              profilePhotographer.full_name,
                            `Page de ${
                              profilePhotographer.studio_name ||
                              profilePhotographer.full_name
                            } (${profilePhotographer.current_city}) sur FotografAyiti`,
                          )
                        }
                      >
                        <Share2 size={16} /> Partager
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
                          <strong>Coordonnées bancaires :</strong>{" "}
                          {profilePhotographer.bank_info}
                        </div>
                      )}
                      {profilePhotographer.moncash_info && (
                        <div style={{ whiteSpace: "pre-line" }}>
                          <strong>MonCash :</strong>{" "}
                          {profilePhotographer.moncash_info}
                        </div>
                      )}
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
                    Portfolio ({profileWorksFiltered.length})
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
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {profileWorksFiltered.length === 0 ? (
                  <p style={{ color: "var(--muted)" }}>
                    Aucune photo dans cette catégorie pour ce photographe.
                  </p>
                ) : (
                  <div className="grid">
                    {profileWorksFiltered.map((w) => (
                      <article key={w.id} className="card">
                        <div className="card-cover">
                          <img src={w.image_url} alt={w.title} />
                          <div className="live-badge">{w.category}</div>
                        </div>
                        <div className="card-body">
                          <h3>{w.title}</h3>
                          <span className="city-pill">
                            <MapPin size={14} />{" "}
                            {w.city_taken ||
                              profilePhotographer.current_city ||
                              "Haïti"}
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
                                    <Heart size={15} /> {likesCount} Like
                                    {likesCount > 1 ? "s" : ""}
                                  </button>

                                  <button
                                    type="button"
                                    className="btn"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleRecordWorkView(w);
                                      handleShareLink(
                                        w.title,
                                        `Découvrez la photo "${w.title}" (${w.category}) sur FotografAyiti`,
                                      );
                                    }}
                                  >
                                    <Share2 size={15} /> Partager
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
                                    <Eye size={15} /> {w.views_count || 0} vue
                                    {(w.views_count || 0) > 1 ? "s" : ""}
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
                <h2>Photos en vente ({profileShopPhotos.length})</h2>
                {profileShopPhotos.length === 0 ? (
                  <p style={{ color: "var(--muted)" }}>
                    Aucune photo mise en vente pour le moment.
                  </p>
                ) : (
                  <div className="grid" style={{ marginTop: "14px" }}>
                    {profileShopPhotos.map((sale) => {
                      const cleanPhone = (
                        profilePhotographer.whatsapp || ""
                      ).replace(/\D/g, "");
                      const isSold = sale.status === "Vendu";
                      const waText = encodeURIComponent(
                        `Bonjour ${profilePhotographer.full_name}, je souhaite acheter votre photo "${sale.title}" (${sale.format_type}) à $${sale.price} USD sur FotografAyiti.`,
                      );

                      return (
                        <article key={sale.id} className="card">
                          <div className="card-cover">
                            <img src={sale.image_url} alt={sale.title} />
                            <div className="live-badge">
                              {isSold ? "Vendu" : `$${sale.price} USD`}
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
                              {sale.category} • {sale.format_type}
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
                                  <Phone size={16} /> Acheter via WhatsApp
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
                <h2>Matériel en vente ({profileMarketItems.length})</h2>
                {profileMarketItems.length === 0 ? (
                  <p style={{ color: "var(--muted)" }}>
                    Aucun matériel en vente publié par ce photographe.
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
                        `Bonjour, je suis intéressé par votre matériel sur FotografAyiti : ${item.title} à ${item.price} USD (${item.city}).`,
                      );

                      return (
                        <article key={item.id} className="card">
                          <div className="card-cover">
                            <img
                              src={item.image_url || DEFAULT_AVATAR_IMAGE}
                              alt={item.title}
                            />
                            <div className="live-badge">
                              {item.status || "Disponible"}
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
                                <MapPin size={14} /> {item.city}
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
                                  <Phone size={16} /> Contacter sur WhatsApp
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
                <h2>Réserver ce photographe</h2>
                {bookingSent ? (
                  <p style={{ color: "var(--green)", marginTop: "10px" }}>
                    Votre demande a bien été envoyée au photographe !
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => handleSendInquiry(e, profilePhotographer)}
                    className="form-grid"
                    style={{ marginTop: "12px" }}
                  >
                    <input
                      type="text"
                      placeholder="Votre nom"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Votre numéro WhatsApp"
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
                      placeholder="Détails (type de shooting, lieu, heure...)"
                      value={projectDetails}
                      onChange={(e) => setProjectDetails(e.target.value)}
                      required
                    />
                    <button type="submit" className="btn btn-primary">
                      <Send size={16} /> Envoyer la demande
                    </button>
                  </form>
                )}
              </section>

              <section className="dashboard-box">
                <h2>Avis des clients ({profileReviews.length})</h2>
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
                      Aucun avis pour le moment. Soyez le premier à partager
                      votre expérience.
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

                <h3 style={{ marginBottom: "10px" }}>Laisser un avis</h3>
                <form
                  onSubmit={(e) => handleAddReview(e, profilePhotographer)}
                  className="form-grid"
                >
                  <input
                    type="text"
                    placeholder="Votre nom"
                    value={reviewName}
                    onChange={(e) => setReviewName(e.target.value)}
                    required
                  />
                  <select
                    value={reviewRating}
                    onChange={(e) => setReviewRating(Number(e.target.value))}
                  >
                    <option value={5}>★★★★★ (5/5 - Excellent)</option>
                    <option value={4}>★★★★☆ (4/5 - Très bien)</option>
                    <option value={3}>★★★☆☆ (3/5 - Bien)</option>
                    <option value={2}>★★☆☆☆ (2/5 - Moyen)</option>
                    <option value={1}>★☆☆☆☆ (1/5 - Insuffisant)</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Votre avis sur la prestation..."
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
                    {submittingReview ? "Envoi..." : "Publier l'avis"}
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
          <section className="hero">
            <div
              className="hero-bg"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1600&q=85')",
              }}
            />
            <div className="hero-overlay" />
            <div className="hero-content">
              <div className="hero-badge">
                <Radio size={14} /> Studio & Terrain • Haïti en Temps Réel
              </div>
              <h1>Trouvez un photographe disponible en temps réel en Haïti</h1>
              <p>
                Découvrez les portfolios des photographes par ville, vérifiez
                qui est sur place en ce moment et contactez-les directement pour
                vos shootings et événements.
              </p>
            </div>
          </section>

          <div className="filters-bar">
            <input
              type="text"
              placeholder="Nom, studio ou spécialité..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
            >
              <option value="">Toutes les villes (Temps réel)</option>
              {HAITI_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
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
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
              />
              <span>Disponibles maintenant uniquement</span>
            </label>
          </div>

          {/* Bandeau Stories */}
          <section className="dashboard-box" style={{ marginBottom: "24px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                flexWrap: "wrap",
                marginBottom: "14px",
              }}
            >
              <div>
                <h2 style={{ margin: 0 }}>Stories en direct</h2>
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: "0.9rem",
                    margin: "4px 0 0",
                  }}
                >
                  Photos et vidéos rapides partagées par les photographes.
                </p>
              </div>
            </div>

            {session?.user && (
              <form
                onSubmit={handlePublishStory}
                className="form-grid"
                style={{
                  marginBottom: "18px",
                  paddingBottom: "16px",
                  borderBottom: "1px solid var(--border)",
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
                  placeholder="Ville (ex: Port-au-Prince)"
                  value={storyCity}
                  onChange={(e) => setStoryCity(e.target.value)}
                />
                <input
                  type="text"
                  placeholder="Légende de la story..."
                  value={storyCaption}
                  onChange={(e) => setStoryCaption(e.target.value)}
                />
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={uploadingStory || !storyFile}
                >
                  <PlusCircle size={16} />
                  {uploadingStory ? "Publication..." : "Publier la story"}
                </button>
              </form>
            )}

            {storiesList.length === 0 ? (
              <p style={{ color: "var(--muted)", fontSize: "0.9rem", margin: 0 }}>
                Aucune story publiée pour le moment.
              </p>
            ) : (
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                  overflowX: "auto",
                  paddingBottom: "6px",
                }}
              >
                {storiesList.map((st) => {
                  const author = photographersById[st.photographer_id];
                  const authorLabel =
                    author?.studio_name || author?.full_name || "Photographe";

                  return (
                    <div
                      key={st.id}
                      onClick={() => setActiveStory(st)}
                      style={{
                        minWidth: "150px",
                        maxWidth: "150px",
                        cursor: "pointer",
                        borderRadius: "12px",
                        overflow: "hidden",
                        border: "2px solid var(--accent)",
                        background: "var(--surface-2)",
                        flexShrink: 0,
                      }}
                    >
                      <div style={{ height: "190px", background: "#0d0f14" }}>
                        {st.media_type === "video" ? (
                          <video
                            src={st.media_url}
                            muted
                            playsInline
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        ) : (
                          <img
                            src={st.media_url}
                            alt={st.caption || authorLabel}
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                            }}
                          />
                        )}
                      </div>
                      <div style={{ padding: "8px" }}>
                        <div style={{ fontWeight: 600, fontSize: "0.82rem" }}>
                          {authorLabel}
                        </div>
                        <div style={{ color: "var(--muted)", fontSize: "0.75rem" }}>
                          {st.city || "Haïti"}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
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
                      • {activeStory.city || "Haïti"}
                    </strong>
                    <button
                      type="button"
                      className="btn"
                      onClick={() => setActiveStory(null)}
                    >
                      Fermer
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
                    <img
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
                        <Trash2 size={15} /> Supprimer cette story
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </section>

          <div className="grid">
            {filteredPhotographers.map((p) => {
              const works = worksByPhotographer[p.id] || [];
              const activeShopPhotos = p.is_available_now
                ? photoSales.filter(
                    (s) => s.photographer_id === p.id && s.status !== "Vendu",
                  )
                : [];
              const cover =
                p.cover_url ||
                works[0]?.image_url ||
                activeShopPhotos[0]?.image_url ||
                DEFAULT_COVER_IMAGE;
              const cleanPhone = (p.whatsapp || "").replace(/\D/g, "");
              const waText = encodeURIComponent(
                `Bonjour ${p.full_name}, j'ai vu votre profil sur FotografAyiti (présent à ${p.current_city}) et j'aimerais réserver une prestation photo.`,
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

              return (
                <article key={p.id} className="card">
                  <div
                    className="card-cover"
                    style={{ cursor: "pointer" }}
                    onClick={() => openPhotographerPage(p)}
                  >
                    <img src={cover} alt={p.full_name} />
                    <div className="live-badge">
                      <span
                        className={`dot ${p.is_available_now ? "dot-online" : "dot-busy"}`}
                      />
                      {hasBlue
                        ? "À la une • Badge Bleu"
                        : p.is_available_now
                          ? "En ligne / Disponible"
                          : "Occupé"}
                    </div>
                  </div>

                  <div className="card-body">
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <img
                        src={p.avatar_url || DEFAULT_AVATAR_IMAGE}
                        alt={p.full_name}
                        style={{
                          width: "40px",
                          height: "40px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          objectPosition: "top center",
                          flexShrink: 0,
                          cursor: "pointer",
                        }}
                        onClick={() => openPhotographerPage(p)}
                      />
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flex: 1,
                          gap: "8px",
                        }}
                      >
                        <h3
                          style={{ cursor: "pointer" }}
                          onClick={() => openPhotographerPage(p)}
                        >
                          {p.studio_name || p.full_name}
                        </h3>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          {avgRating && (
                            <span className="meta-row">
                              ★ {avgRating} ({photographerReviews.length})
                            </span>
                          )}
                          {hasBlue && (
                            <BadgeCheck
                              size={19}
                              color="#3b82f6"
                              title="Badge Bleu Vérifié"
                            />
                          )}
                          {p.is_verified && (
                            <CheckCircle size={18} color="#f59e0b" />
                          )}
                        </div>
                      </div>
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
                        <MapPin size={14} /> Actuellement à : {p.current_city}
                      </span>
                      {p.gender && <span className="meta-row">{p.gender}</span>}
                      <span
                        style={{ fontSize: "0.85rem", color: "var(--muted)" }}
                      >
                        À partir de ${p.starting_price} USD
                      </span>
                      <span
                        style={{ fontSize: "0.82rem", color: "var(--muted)" }}
                      >
                        • {followersCount} abonné(s)
                      </span>
                    </div>

                    <p style={{ fontSize: "0.9rem", color: "var(--muted)" }}>
                      {p.specialty} — {p.status_note}
                    </p>

                    {p.address && (
                      <div className="meta-row">
                        <span>Adresse / Zone : {p.address}</span>
                      </div>
                    )}

                    {activeShopPhotos.length > 0 && (
                      <div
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
                          <span
                            style={{ fontSize: "0.82rem", fontWeight: 600 }}
                          >
                            Boutique active ({activeShopPhotos.length})
                          </span>
                          <button
                            type="button"
                            className="btn"
                            style={{ padding: "3px 8px", fontSize: "0.75rem" }}
                            onClick={() => navigateTo("photo_shop")}
                          >
                            Boutique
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
                              <img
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

                    <div className="card-actions">
                      <button
                        className="btn"
                        style={{ flex: 1, justifyContent: "center" }}
                        onClick={() => openPhotographerPage(p)}
                      >
                        Voir page ({works.length})
                      </button>

                      <button
                        type="button"
                        className={`btn ${isFollowing ? "btn-primary" : ""}`}
                        disabled={togglingFollowId === p.id}
                        onClick={(e) => handleToggleFollow(e, p)}
                        title={
                          isFollowing
                            ? "Ne plus suivre"
                            : "Suivre ce photographe"
                        }
                      >
                        {isFollowing ? (
                          <UserCheck size={15} />
                        ) : (
                          <UserPlus size={15} />
                        )}
                        {isFollowing ? "Abonné" : "Suivre"}
                      </button>

                      {cleanPhone && (
                        <a
                          className="btn btn-whatsapp"
                          href={`https://wa.me/${cleanPhone}?text=${waText}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Phone size={16} />
                        </a>
                      )}

                      <button
                        type="button"
                        className="btn"
                        title="Partager ce profil"
                        onClick={() =>
                          handleShareLink(
                            p.studio_name || p.full_name,
                            `Découvrez ${p.studio_name || p.full_name} (photographe à ${p.current_city}) sur FotografAyiti`,
                          )
                        }
                      >
                        <Share2 size={15} />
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
                <h2>Travaux des photographes par catégorie</h2>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  Les œuvres des photographes avec Badge Bleu sont mises en
                  avant en tête du fil.
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {["Tous", ...WORK_CATEGORIES].map((cat) => (
                  <button
                    key={cat}
                    className={`btn ${visitorWorkCategory === cat ? "btn-primary" : ""}`}
                    onClick={() => setVisitorWorkCategory(cat)}
                  >
                    {cat}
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
                `Bonjour ${owner?.full_name || ownerLabel}, j'ai aimé votre réalisation "${w.title}" (${w.category}) sur FotografAyiti.`,
              );

              return (
                <article key={w.id} className="card">
                  <div className="card-cover">
                    <img src={w.image_url} alt={w.title} />
                    <div className="live-badge">
                      {hasBlue ? `À la une • ${w.category}` : w.category}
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
                        {w.city_taken || owner?.current_city || "Haïti"}
                      </span>
                      <span
                        className="meta-row"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        Par {ownerLabel}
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
                          Voir page & Réserver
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
                <h2>Boutique Photos — Images en vente par nos photographes</h2>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  Achetez des fichiers HD, tirages ou licences par paiement
                  direct Banque ou MonCash avec confirmation sur WhatsApp.
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {["Tous", ...WORK_CATEGORIES].map((cat) => (
                  <button
                    key={cat}
                    className={`btn ${saleFilterCategory === cat ? "btn-primary" : ""}`}
                    onClick={() => setSaleFilterCategory(cat)}
                  >
                    {cat}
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
              <option value="Tous">Tous les formats</option>
              {PHOTO_SALE_FORMATS.map((fmt) => (
                <option key={fmt} value={fmt}>
                  {fmt}
                </option>
              ))}
            </select>

            <select
              value={saleFilterCity}
              onChange={(e) => setSaleFilterCity(e.target.value)}
            >
              <option value="">Toutes les villes</option>
              {HAITI_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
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
              <span>Photographes actifs uniquement</span>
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
                `Bonjour ${owner?.full_name || ownerLabel}, je souhaite acheter votre photo "${sale.title}" (${sale.format_type}) à $${sale.price} USD sur FotografAyiti (Banque / MonCash).`,
              );

              return (
                <article key={sale.id} className="card">
                  <div className="card-cover">
                    <img src={sale.image_url} alt={sale.title} />
                    <div className="live-badge">
                      {isSold
                        ? "Vendu"
                        : hasBlue
                          ? `À la une • $${sale.price} USD`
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
                        {sale.city || owner?.current_city || "Haïti"}
                      </span>
                      <span className="meta-row">
                        {sale.category} • {sale.format_type}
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
                        Par {ownerLabel}
                        {hasBlue && <BadgeCheck size={16} color="#3b82f6" />}
                      </span>
                      {isPhotographerActive && (
                        <span className="city-pill">
                          <span className="dot dot-online" /> Photographe actif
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
                            <strong>Banque :</strong> {owner.bank_info}
                          </div>
                        )}
                        {owner.moncash_info && (
                          <div style={{ whiteSpace: "pre-line" }}>
                            <strong>MonCash :</strong> {owner.moncash_info}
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
                          <Phone size={16} /> Acheter via WhatsApp
                        </a>
                      )}
                      <button
                        type="button"
                        className="btn"
                        title="Partager cette photo"
                        onClick={() =>
                          handleShareLink(
                            sale.title,
                            `Photo en vente par ${ownerLabel} : "${sale.title}" (${sale.price} USD) sur FotografAyiti`,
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
                            {isSold ? "Remettre dispo" : "Marquer vendu"}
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
                <h2>Nouvelles & Médias — Photographie Haïtienne</h2>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  Portraits de photographes haïtiens d’ici et d’ailleurs,
                  activités récentes, événements à venir et flux automatisés.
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
                    ? "Fermer le formulaire"
                    : "Proposer une nouvelle"}
                </button>
                {[
                  "Tous",
                  "Photographes haïtiens",
                  "Activités récentes",
                  "À venir",
                ].map((tab) => (
                  <button
                    key={tab}
                    className={`btn ${postFilter === tab ? "btn-primary" : ""}`}
                    onClick={() => setPostFilter(tab)}
                  >
                    {tab}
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
                    Assistant de rédaction rapide (notes brutes → mise en forme
                    automatique)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Ex: expo photo jacmel samedi 15h avec marc, entrée gratuite, tirages disponibles..."
                    value={pubRawNotes}
                    onChange={(e) => setPubRawNotes(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn"
                    style={{ marginTop: "8px" }}
                    onClick={handleApplyAssistantInPublicForm}
                  >
                    Structurer mes notes en 1 clic
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Titre de la nouvelle ou de l'activité"
                  value={pubTitle}
                  onChange={(e) => setPubTitle(e.target.value)}
                  required
                />

                <select
                  value={pubType}
                  onChange={(e) => setPubType(e.target.value)}
                >
                  <option value="activite_recente">Activité récente</option>
                  <option value="a_venir">À venir (Événement / Agenda)</option>
                  <option value="portrait_photographe">
                    Photographe haïtien
                  </option>
                </select>

                <input
                  type="text"
                  placeholder="Votre nom (contributeur / rédacteur)"
                  value={pubWriter}
                  onChange={(e) => setPubWriter(e.target.value)}
                  required
                />

                <select
                  value={pubCity}
                  onChange={(e) => setPubCity(e.target.value)}
                >
                  {HAITI_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                  <option value="Diaspora / International">
                    Diaspora / International
                  </option>
                </select>

                <input
                  type="date"
                  value={pubEventDate}
                  onChange={(e) => setPubEventDate(e.target.value)}
                />

                <input
                  type="text"
                  placeholder="Crédit photo (optionnel)"
                  value={pubCredit}
                  onChange={(e) => setPubCredit(e.target.value)}
                />

                <textarea
                  rows={4}
                  placeholder="Texte complet de votre proposition..."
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
                  {submittingPublicPost ? "Envoi..." : "Envoyer la proposition"}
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
                    <img src={postImages[0]} alt={post.title} />
                    <div className="live-badge">
                      {POST_TYPE_LABELS[post.post_type] || "Nouvelle"}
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
                          <img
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
                          <MapPin size={14} /> {post.city}
                        </span>
                      )}
                      {post.event_date && (
                        <span className="meta-row">
                          Date : {post.event_date}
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
                        Rédaction : <strong>{post.writer_name}</strong>
                        {post.media_outlet ? ` (${post.media_outlet})` : ""}
                      </span>
                    </div>

                    {post.image_credit && (
                      <div className="meta-row">
                        <span>Crédit : {post.image_credit}</span>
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
                <h2>Nouveaux Appareils & Mises à Jour</h2>
                <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
                  Veille automatique conservée pour les visiteurs et les
                  photographes.
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {["Tous", "Nouvel appareil", "Mise à jour"].map((cat) => (
                  <button
                    key={cat}
                    className={`btn ${updateCategory === cat ? "btn-primary" : ""}`}
                    onClick={() => setUpdateCategory(cat)}
                  >
                    {cat}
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
                    <img
                      src={u.image_url || DEFAULT_COVER_IMAGE}
                      alt={u.title}
                    />
                    <div className="live-badge">
                      {u.category || "Nouvel appareil"}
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
                          Lire l'annonce complète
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
            <h2>Marketplace Matériel Photo</h2>
            <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
              Achetez ou vendez du matériel photo entre photographes et membres
              de la communauté en Haïti.
            </p>

            {session?.user ? (
              <form
                onSubmit={handleCreateMarketItem}
                className="form-grid"
                style={{ marginTop: "18px" }}
              >
                <input
                  type="text"
                  placeholder="Nom du matériel (ex: Canon EOS R6, Godox V1...)"
                  value={itemTitle}
                  onChange={(e) => setItemTitle(e.target.value)}
                  required
                />
                <select
                  value={itemCategory}
                  onChange={(e) => setItemCategory(e.target.value)}
                >
                  <option value="Boîtier">Boîtier</option>
                  <option value="Objectif">Objectif</option>
                  <option value="Éclairage / Flash">Éclairage / Flash</option>
                  <option value="Trépied / Stabilisateur">
                    Trépied / Stabilisateur
                  </option>
                  <option value="Accessoires">Accessoires</option>
                </select>
                <select
                  value={itemCondition}
                  onChange={(e) => setItemCondition(e.target.value)}
                >
                  <option value="Neuf">Neuf</option>
                  <option value="Comme neuf">Comme neuf</option>
                  <option value="Bon état">Bon état</option>
                  <option value="Usage intensif">Usage intensif</option>
                </select>
                <input
                  type="number"
                  min="0"
                  step="1"
                  placeholder="Prix en USD (ex: 450)"
                  value={itemPrice}
                  onChange={(e) => setItemPrice(e.target.value)}
                  required
                />
                <select
                  value={itemCity}
                  onChange={(e) => setItemCity(e.target.value)}
                >
                  {HAITI_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Votre WhatsApp (ex: 50937000000)"
                  value={itemWhatsapp}
                  onChange={(e) => setItemWhatsapp(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Description (état, accessoires inclus...)"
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
                  {postingItem ? "Publication..." : "Publier l'annonce"}
                </button>
              </form>
            ) : (
              <div style={{ marginTop: "14px" }}>
                <button
                  className="btn btn-primary"
                  onClick={() => navigateTo("auth")}
                >
                  Se connecter pour vendre un matériel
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
              <option value="Tous">Toutes les catégories</option>
              <option value="Boîtier">Boîtier</option>
              <option value="Objectif">Objectif</option>
              <option value="Éclairage / Flash">Éclairage / Flash</option>
              <option value="Trépied / Stabilisateur">
                Trépied / Stabilisateur
              </option>
              <option value="Accessoires">Accessoires</option>
            </select>

            <select
              value={marketCity}
              onChange={(e) => setMarketCity(e.target.value)}
            >
              <option value="">Toutes les villes</option>
              {HAITI_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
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
                  `Bonjour, je suis intéressé par votre annonce sur FotografAyiti : ${item.title} à ${item.price} USD (${item.city}).`,
                );

                return (
                  <article key={item.id} className="card">
                    <div className="card-cover">
                      <img
                        src={item.image_url || DEFAULT_COVER_IMAGE}
                        alt={item.title}
                      />
                      <div className="live-badge">
                        {item.status || "Disponible"}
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
                          <MapPin size={14} /> {item.city}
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
                            Vendeur : {seller.studio_name || seller.full_name}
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
                            <Phone size={16} /> Contacter sur WhatsApp
                          </a>
                        )}

                        {isOwner && (
                          <>
                            <button
                              className="btn"
                              onClick={() => handleToggleSold(item)}
                            >
                              {item.status === "Vendu"
                                ? "Remettre dispo"
                                : "Marquer vendu"}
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
        <main
          className="container"
          style={{ maxWidth: "480px", padding: "48px 20px" }}
        >
          <div className="dashboard-box">
            <h2 style={{ marginBottom: "8px" }}>
              {isSignUp
                ? "Créer un compte Photographe"
                : "Connexion Photographe"}
            </h2>
            <p
              style={{
                color: "var(--muted)",
                marginBottom: "20px",
                fontSize: "0.9rem",
              }}
            >
              {isSignUp
                ? "Renseignez vos informations, votre sexe et prenez un selfie caméra pour éviter l'usurpation d'identité."
                : "Partagez vos réalisations et indiquez votre ville en temps réel aux clients."}
            </p>

            <form
              onSubmit={handleAuth}
              style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            >
              {isSignUp && (
                <>
                  <input
                    type="text"
                    placeholder="Votre nom complet ou nom de studio"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                  />
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                  >
                    {GENDER_OPTIONS.map((g) => (
                      <option key={g} value={g}>
                        Sexe : {g}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Numéro WhatsApp (ex: 50937000000)"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    required
                  />
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    {HAITI_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <div>
                    <label
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--muted)",
                        display: "block",
                        marginBottom: "6px",
                      }}
                    >
                      Scan / Selfie caméra anti-usurpation d'identité
                      (obligatoire)
                    </label>
                    <input
                      type="file"
                      accept="image/*"
                      capture="user"
                      onChange={(e) =>
                        setSignUpSelfieFile(e.target.files?.[0] || null)
                      }
                      required
                    />
                  </div>
                </>
              )}

              <input
                type="email"
                placeholder="Adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {authMsg && (
                <p style={{ color: "var(--red)", fontSize: "0.9rem" }}>
                  {authMsg}
                </p>
              )}
              {authSuccess && (
                <p style={{ color: "var(--green)", fontSize: "0.9rem" }}>
                  {authSuccess}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={authLoading}
                style={{ justifyContent: "center" }}
              >
                {authLoading
                  ? "Traitement..."
                  : isSignUp
                    ? "Créer mon profil & vérifier mon selfie"
                    : "Se connecter"}
              </button>
            </form>

            <p
              style={{
                marginTop: "16px",
                textAlign: "center",
                cursor: "pointer",
                color: "var(--accent)",
              }}
              onClick={() => {
                setAuthMsg("");
                setAuthSuccess("");
                setIsSignUp(!isSignUp);
              }}
            >
              {isSignUp
                ? "Déjà inscrit ? Se connecter"
                : "Pas encore de compte ? Créer un profil"}
            </p>
          </div>
        </main>
      )}

      {view === "dashboard" && !myProfile && (
        <main className="container" style={{ padding: "48px 20px" }}>
          <div className="dashboard-box">
            <p style={{ color: "var(--muted)" }}>
              Chargement de votre espace photographe...
            </p>
          </div>
        </main>
      )}

      {view === "dashboard" && myProfile && (
        <main className="container" style={{ padding: "32px 20px" }}>
          {canModerate && (
            <div
              className="dashboard-box"
              style={{ borderColor: "#3b82f6", marginBottom: "24px" }}
            >
              <h3>
                <ShieldCheck
                  size={18}
                  style={{ verticalAlign: "middle", marginRight: "6px" }}
                />
                Vérification d'identité (Selfie) & Abonnements Badge Bleu (
                {badgeCandidates.length})
              </h3>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: "0.9rem",
                  marginBottom: "14px",
                }}
              >
                Vérifiez le selfie de chaque photographe avant d'activer son
                Badge Bleu (1 an) ou de le retirer.
              </p>

              {badgeCandidates.length === 0 ? (
                <p style={{ color: "var(--muted)", fontSize: "0.88rem" }}>
                  Aucune demande ou selfie à vérifier pour le moment.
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
                            <img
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
                              ({cand.gender || "Sexe non précisé"} •{" "}
                              {cand.current_city})
                            </span>
                            <div
                              style={{
                                fontSize: "0.82rem",
                                color: "var(--muted)",
                                marginTop: "2px",
                              }}
                            >
                              Statut Badge Bleu :{" "}
                              <strong>
                                {activeBlue
                                  ? "Actif"
                                  : cand.blue_badge_status === "pending"
                                    ? "En attente de validation"
                                    : "Inactif"}
                              </strong>
                              {cand.verification_selfie_url
                                ? " • Selfie fourni"
                                : " • Pas de selfie"}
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
                            <BadgeCheck size={15} /> Activer Badge Bleu (1 an)
                          </button>
                          {activeBlue && (
                            <button
                              type="button"
                              className="btn"
                              onClick={() =>
                                handleModerationBadgeDecision(cand.id, false)
                              }
                            >
                              Retirer Badge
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
                Propositions de nouvelles en attente de validation (
                {pendingPosts.length})
              </h3>
              <p
                style={{
                  color: "var(--muted)",
                  fontSize: "0.9rem",
                  marginBottom: "14px",
                }}
              >
                Relisez les propositions envoyées par les visiteurs et
                publiez-les en 1 clic.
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
                          {POST_TYPE_LABELS[post.post_type] || post.post_type} •
                          Par {post.writer_name} ({post.city || "Haïti"})
                        </span>
                      </div>

                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          type="button"
                          className="btn btn-primary"
                          onClick={() => handleApprovePendingPost(post.id)}
                        >
                          <CheckCircle size={15} /> Publier
                        </button>
                        {canModerate && (
                          <button
                            type="button"
                            className="btn"
                            onClick={() => handleDeleteEditorialPost(post.id)}
                          >
                            <Trash2 size={14} /> Supprimer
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
              Badge Bleu Vérifié & Mise en Avant Prioritaire
            </h3>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9rem",
                marginBottom: "12px",
              }}
            >
              {BLUE_BADGE_OFFER_TEXT}. Avec le Badge Bleu, votre profil et vos
              œuvres passent en tête du fil et de la boutique.
            </p>
            <p
              style={{
                fontSize: "0.86rem",
                color: "var(--muted)",
                marginBottom: "14px",
              }}
            >
              <strong>Paiement :</strong> {ADMIN_MONCASH_INFO} •{" "}
              <strong>Statut actuel :</strong>{" "}
              {isBlueBadgeActive(myProfile)
                ? "Badge Bleu ACTIF (Mis en avant dans le fil)"
                : myProfile.blue_badge_status === "pending"
                  ? "Demande envoyée (en attente de confirmation paiement)"
                  : "Compte standard"}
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
                  ? "Badge Bleu Actif"
                  : myProfile.blue_badge_status === "pending"
                    ? "Demande déjà envoyée"
                    : "Demander mon Badge Bleu (50 $ / an)"}
              </button>

              <a
                className="btn btn-whatsapp"
                href={`https://wa.me/${ADMIN_PAYMENT_WHATSAPP.replace(/\D/g, "")}?text=${encodeURIComponent(
                  `Bonjour, je suis ${myProfile.full_name} (${myProfile.current_city}) et je souhaite activer mon abonnement Badge Bleu (50 $ USD / an) sur FotografAyiti.`,
                )}`}
                target="_blank"
                rel="noreferrer"
              >
                <Phone size={16} /> Confirmer le paiement sur WhatsApp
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
                Selfie de vérification d'identité (anti-usurpation d'identité)
              </label>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                {myProfile.verification_selfie_url && (
                  <img
                    src={myProfile.verification_selfie_url}
                    alt="Mon selfie de vérification"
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
                    ? "Envoi selfie..."
                    : "Mettre à jour mon selfie"}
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
            <h2>
              Informations Personnelles, Sexe & Paiements (Banque / MonCash)
            </h2>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9rem",
                marginBottom: "16px",
              }}
            >
              Modifiez votre nom, votre studio, votre sexe, votre WhatsApp,
              votre spécialité, vos coordonnées bancaires et votre MonCash.
            </p>

            <form onSubmit={handleSavePersonalInfo} className="form-grid">
              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  Nom complet
                </label>
                <input
                  type="text"
                  value={profileFullName}
                  onChange={(e) => setProfileFullName(e.target.value)}
                  placeholder="Votre nom complet"
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  Nom du studio
                </label>
                <input
                  type="text"
                  value={profileStudioName}
                  onChange={(e) => setProfileStudioName(e.target.value)}
                  placeholder="Ex: MP Haïti Studio"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  Sexe
                </label>
                <select
                  value={profileGender}
                  onChange={(e) => setProfileGender(e.target.value)}
                >
                  {GENDER_OPTIONS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  Numéro WhatsApp
                </label>
                <input
                  type="text"
                  value={profileWhatsapp}
                  onChange={(e) => setProfileWhatsapp(e.target.value)}
                  placeholder="Ex: 50937000000"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  Spécialité
                </label>
                <input
                  type="text"
                  value={profileSpecialty}
                  onChange={(e) => setProfileSpecialty(e.target.value)}
                  placeholder="Ex: Portrait, Studio, Événementiel, Mariage"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  Coordonnées bancaires (Banque, Compte, Titulaire)
                </label>
                <textarea
                  rows={2}
                  value={profileBankInfo}
                  onChange={(e) => setProfileBankInfo(e.target.value)}
                  placeholder="Ex: Unibank / Sogebank — Compte : XXXX — Titulaire : ..."
                />
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  MonCash (Numéro / Nom du compte)
                </label>
                <textarea
                  rows={2}
                  value={profileMoncashInfo}
                  onChange={(e) => setProfileMoncashInfo(e.target.value)}
                  placeholder="Ex: MonCash 509 37XX XXXX — Nom : ..."
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
                style={{ gridColumn: "1 / -1", justifyContent: "center" }}
              >
                {saving ? "Enregistrement..." : "Enregistrer mes informations"}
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
            <h2>Statut & Localisation en Temps Réel</h2>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9rem",
                marginBottom: "16px",
              }}
            >
              Dès que vous changez votre ville ou votre disponibilité, les
              visiteurs le voient instantanément.
            </p>

            <div className="form-grid">
              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  Ville actuelle
                </label>
                <select
                  value={myProfile.current_city}
                  onChange={(e) =>
                    updateLiveStatus({ current_city: e.target.value })
                  }
                >
                  {HAITI_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  Disponibilité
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
                    Disponible maintenant (En direct)
                  </option>
                  <option value="false">Occupé / Indisponible</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  Message rapide
                </label>
                <input
                  type="text"
                  defaultValue={myProfile.status_note}
                  onBlur={(e) =>
                    updateLiveStatus({ status_note: e.target.value })
                  }
                  placeholder="Ex: En shooting à Pétion-Ville jusqu'à 18h"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  Adresse / Quartier
                </label>
                <input
                  type="text"
                  defaultValue={myProfile.address || ""}
                  onBlur={(e) => updateLiveStatus({ address: e.target.value })}
                  placeholder="Ex: Pétion-Ville, Rue Panaméricaine"
                />
              </div>

              <div>
                <label style={{ fontSize: "0.85rem", color: "var(--muted)" }}>
                  Tarif de départ (USD)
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
                  placeholder="Ex: 70"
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
                  Photo de profil
                </label>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <img
                    src={myProfile?.avatar_url || DEFAULT_AVATAR_IMAGE}
                    alt={myProfile?.full_name || "Photographe"}
                    style={{
                      width: "52px",
                      height: "52px",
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
                    onClick={handleUploadAvatar}
                    disabled={!avatarFile || uploadingAvatar}
                  >
                    {uploadingAvatar
                      ? "Enregistrement..."
                      : "Enregistrer la photo de profil"}
                  </button>
                </div>
              </div>

              <div style={{ gridColumn: "1 / -1" }}>
                <label
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  Photo de couverture du profil
                </label>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}
                >
                  <img
                    src={myProfile?.cover_url || DEFAULT_COVER_IMAGE}
                    alt={`Couverture ${myProfile?.full_name || "Photographe"}`}
                    style={{
                      width: "140px",
                      height: "66px",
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
                    onClick={handleUploadCover}
                    disabled={!coverFile || uploadingCover}
                  >
                    {uploadingCover
                      ? "Enregistrement..."
                      : "Enregistrer la photo de couverture"}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="dashboard-box">
            <h3>Publier une photo dans mon portfolio</h3>
            <form onSubmit={handleUploadWork} className="form-grid">
              <input
                type="text"
                placeholder="Titre ou style de la photo (ex: Studio lumière douce)"
                value={workTitle}
                onChange={(e) => setWorkTitle(e.target.value)}
                required
              />
              <select
                value={workCategory}
                onChange={(e) => setWorkCategory(e.target.value)}
              >
                {WORK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setWorkFile(e.target.files?.[0] || null)}
                required
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={saving}
              >
                <PlusCircle size={16} />{" "}
                {saving ? "Envoi..." : "Ajouter au portfolio"}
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
                marginTop: "16px",
              }}
            >
              {["Tous", ...WORK_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`btn ${myWorkFilterCategory === cat ? "btn-primary" : ""}`}
                  onClick={() => setMyWorkFilterCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="portfolio-mini-grid">
              {visibleMyWorks.map((w) => (
                <div key={w.id} style={{ position: "relative" }}>
                  <img src={w.image_url} alt={w.title} />
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--muted)",
                      marginTop: "4px",
                    }}
                  >
                    {w.title} • <strong>{w.category}</strong>
                  </p>
                  <button
                    onClick={() => handleDeleteWork(w.id)}
                    style={{
                      position: "absolute",
                      top: "6px",
                      right: "6px",
                      background: "rgba(0,0,0,0.75)",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      padding: "4px",
                      cursor: "pointer",
                    }}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="dashboard-box">
            <h3>Mettre une image en vente (Boutique Photos)</h3>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9rem",
                marginBottom: "16px",
              }}
            >
              Proposez vos photos à l'achat (fichier numérique HD, tirage ou
              licence) avec paiement Banque / MonCash et confirmation sur
              WhatsApp.
            </p>

            <form onSubmit={handleCreatePhotoSale} className="form-grid">
              <input
                type="text"
                placeholder="Titre de l'image (ex: Coucher de soleil à Jacmel)"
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
                    {cat}
                  </option>
                ))}
              </select>
              <select
                value={saleFormat}
                onChange={(e) => setSaleFormat(e.target.value)}
              >
                {PHOTO_SALE_FORMATS.map((fmt) => (
                  <option key={fmt} value={fmt}>
                    {fmt}
                  </option>
                ))}
              </select>
              <input
                type="number"
                min="1"
                step="1"
                placeholder="Prix en USD (ex: 25)"
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Détails (résolution, dimensions, usage...)"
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
                style={{ gridColumn: "1 / -1", justifyContent: "center" }}
              >
                <PlusCircle size={16} />{" "}
                {postingSale ? "Publication..." : "Mettre l'image en vente"}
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
            <h3>Rédaction & Publication — Nouvelles / Activités / Flyers</h3>
            <p
              style={{
                color: "var(--muted)",
                fontSize: "0.9rem",
                marginBottom: "16px",
              }}
            >
              Utilisez l'assistant en 1 clic à partir de vos notes brutes, puis
              ajoutez vos photos ou flyers et publiez.
            </p>

            <form onSubmit={handleCreateEditorialPost} className="form-grid">
              <div style={{ gridColumn: "1 / -1" }}>
                <label
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  Assistant de rédaction rapide (notes brutes → article
                  structuré en 1 clic)
                </label>
                <textarea
                  rows={2}
                  placeholder="Collez vos idées ou notes brutes ici (ex: séance portrait à Cap-Haïtien, nouveaux tirages disponibles...)"
                  value={rawDraftNotes}
                  onChange={(e) => setRawDraftNotes(e.target.value)}
                />
                <button
                  type="button"
                  className="btn"
                  style={{ marginTop: "8px" }}
                  onClick={handleApplyAssistantInDashboard}
                >
                  Transformer mes notes en 1 clic
                </button>
              </div>

              <input
                type="text"
                placeholder="Titre de la nouvelle, du portrait ou de l'événement"
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                required
              />

              <select
                value={postType}
                onChange={(e) => setPostType(e.target.value)}
              >
                <option value="portrait_photographe">
                  Photographe haïtien (d’ici ou d’ailleurs)
                </option>
                <option value="activite_recente">Activité récente</option>
                <option value="a_venir">À venir (Événement / Agenda)</option>
              </select>

              <input
                type="text"
                placeholder="Nom du rédacteur"
                value={writerName}
                onChange={(e) => setWriterName(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Média / Rubrique (optionnel)"
                value={mediaOutlet}
                onChange={(e) => setMediaOutlet(e.target.value)}
              />

              <select
                value={postCity}
                onChange={(e) => setPostCity(e.target.value)}
              >
                {HAITI_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
                <option value="Diaspora / International">
                  Diaspora / International
                </option>
              </select>

              <input
                type="date"
                value={eventPostDate}
                onChange={(e) => setEventPostDate(e.target.value)}
              />

              <textarea
                rows={4}
                placeholder="Texte complet de la nouvelle, informations sur le photographe ou détails de l'activité..."
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
                required
                style={{ gridColumn: "1 / -1" }}
              />

              <div>
                <label
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    display: "block",
                    marginBottom: "6px",
                  }}
                >
                  Photo(s) de l'activité ou flyer (1 photo ou sélection
                  multiple)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleEditorialMediaUpload}
                  disabled={uploadingMedia}
                />
              </div>

              <input
                type="text"
                placeholder="Crédit photo / flyer (ex: Photo : ... / Flyer : ...)"
                value={imageCredit}
                onChange={(e) => setImageCredit(e.target.value)}
              />

              {uploadingMedia && (
                <p
                  style={{
                    fontSize: "0.85rem",
                    color: "var(--muted)",
                    gridColumn: "1 / -1",
                  }}
                >
                  Envoi des images/flyers en cours...
                </p>
              )}

              {postImageUrls.length > 0 && (
                <div
                  style={{
                    gridColumn: "1 / -1",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  {postImageUrls.map((url, idx) => (
                    <div key={`${url}-${idx}`} style={{ position: "relative" }}>
                      <img
                        src={url}
                        alt={`Aperçu ${idx + 1}`}
                        style={{
                          width: "120px",
                          height: "90px",
                          borderRadius: "8px",
                          objectFit: "cover",
                          display: "block",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveSelectedPostImage(url)}
                        title="Retirer cette image"
                        style={{
                          position: "absolute",
                          top: "4px",
                          right: "4px",
                          background: "rgba(0,0,0,0.75)",
                          color: "#fff",
                          border: "none",
                          borderRadius: "6px",
                          padding: "3px",
                          cursor: "pointer",
                        }}
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                  gridColumn: "1 / -1",
                }}
              >
                <input
                  type="checkbox"
                  style={{ width: "auto" }}
                  checked={publishNow}
                  onChange={(e) => setPublishNow(e.target.checked)}
                />
                <span>Publier immédiatement (Admin)</span>
              </label>

              <button
                type="submit"
                className="btn btn-primary"
                disabled={savingPost || uploadingMedia}
                style={{ gridColumn: "1 / -1", justifyContent: "center" }}
              >
                <PlusCircle size={16} />{" "}
                {savingPost
                  ? "Enregistrement..."
                  : publishNow
                    ? "Publier la nouvelle"
                    : "Enregistrer en brouillon"}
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
                  const countPhotos =
                    Array.isArray(p.image_urls) && p.image_urls.length > 0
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
                        gap: "12px",
                      }}
                    >
                      <div>
                        <strong>{p.title}</strong> —{" "}
                        <span
                          style={{ fontSize: "0.85rem", color: "var(--muted)" }}
                        >
                          {POST_TYPE_LABELS[p.post_type] || p.post_type} •
                          Rédacteur : {p.writer_name} • {countPhotos}{" "}
                          {countPhotos > 1 ? "photos" : "photo"} •{" "}
                          {p.is_published ? "Publié" : "Brouillon"}
                        </span>
                      </div>
                      <button
                        className="btn"
                        onClick={() => handleDeleteEditorialPost(p.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="dashboard-box">
            <h3>Demandes de prestations reçues ({myInquiries.length})</h3>
            {myInquiries.length === 0 ? (
              <p style={{ color: "var(--muted)", marginTop: "8px" }}>
                Aucune demande pour le moment.
              </p>
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                  marginTop: "12px",
                }}
              >
                {myInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    style={{
                      padding: "12px",
                      borderRadius: "10px",
                      background: "var(--surface-2)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <strong>{inq.client_name}</strong> — WhatsApp :{" "}
                    {inq.client_whatsapp} — Ville : {inq.event_city}
                    {inq.event_date && <span> | Date : {inq.event_date}</span>}
                    <p
                      style={{
                        color: "var(--muted)",
                        fontSize: "0.9rem",
                        marginTop: "4px",
                      }}
                    >
                      {inq.project_details}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      )}

      <SiteFooter onNavigate={navigateTo} />
    </div>
  );
}