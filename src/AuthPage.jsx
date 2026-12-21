import React, { useEffect, useState } from "react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Camera,
  User,
  Phone,
  MapPin,
  Globe,
} from "lucide-react";
import { supabase } from "./supabase";

const REMEMBER_KEY = "fotografayiti_remember_email";
const DEFAULT_HERO =
  "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&w=1600&q=85";

const AUTH_COPY = {
  fr: {
    welcome: "Bon retour",
    join: "Rejoignez le réseau",
    signInSub: "Connectez-vous pour continuer sur",
    signUpSub: "Créez votre profil photographe sur",
    remember: "Se souvenir de moi",
    forgot: "Mot de passe oublié ?",
    logIn: "Se connecter",
    createAccount: "Créer mon compte",
    orContinue: "Ou continuer avec",
    noAccount: "Pas encore de compte ?",
    haveAccount: "Déjà inscrit ?",
    signUpLink: "Créer un compte",
    signInLink: "Se connecter",
    forgotTitle: "Mot de passe oublié",
    forgotHelp: "Entrez votre e-mail, nous vous envoyons un lien pour choisir un nouveau mot de passe.",
    sendLink: "Envoyer le lien",
    back: "Retour à la connexion",
    needEmail: "Entrez d'abord votre adresse e-mail.",
    resetSent: "Lien envoyé ! Vérifiez votre boîte mail (et les spams).",
    resetTitle: "Nouveau mot de passe",
    resetHelp: "Choisissez un nouveau mot de passe pour votre compte.",
    newPassword: "Nouveau mot de passe",
    save: "Enregistrer",
    resetDone: "Mot de passe modifié. Vous êtes connecté.",
    short: "6 caractères minimum.",
    selfieHint: "Vous ajouterez votre selfie de vérification dans votre Espace Photographe, après la confirmation de votre e-mail.",
    show: "Afficher le mot de passe",
    hide: "Masquer le mot de passe",
    slides: [
      { title: "Explorez le talent haïtien", text: "Portfolios et photographes disponibles en temps réel, en Haïti et dans la diaspora." },
      { title: "Réservez en un clic", text: "Contactez un photographe sur WhatsApp et planifiez votre séance." },
      { title: "Vendez vos photos", text: "Boutique photos, matériel à vendre et Badge Bleu pour être mis en avant." },
    ],
  },
  en: {
    welcome: "Welcome back",
    join: "Join the network",
    signInSub: "Sign in to continue to",
    signUpSub: "Create your photographer profile on",
    remember: "Remember me",
    forgot: "Forgot password?",
    logIn: "Log In",
    createAccount: "Create my account",
    orContinue: "Or continue with",
    noAccount: "Don't have an account?",
    haveAccount: "Already registered?",
    signUpLink: "Sign Up",
    signInLink: "Sign In",
    forgotTitle: "Forgot password",
    forgotHelp: "Enter your email and we'll send you a link to choose a new password.",
    sendLink: "Send link",
    back: "Back to sign in",
    needEmail: "Enter your email address first.",
    resetSent: "Link sent! Check your inbox (and spam folder).",
    resetTitle: "New password",
    resetHelp: "Choose a new password for your account.",
    newPassword: "New password",
    save: "Save",
    resetDone: "Password updated. You are signed in.",
    short: "6 characters minimum.",
    selfieHint: "You will add your verification selfie in your Photographer Space, after confirming your email.",
    show: "Show password",
    hide: "Hide password",
    slides: [
      { title: "Explore Haitian talent", text: "Portfolios and photographers available in real time, in Haiti and the diaspora." },
      { title: "Book in one click", text: "Message a photographer on WhatsApp and plan your session." },
      { title: "Sell your photos", text: "Photo shop, gear marketplace and Blue Badge to get featured." },
    ],
  },
  es: {
    welcome: "Bienvenido de nuevo",
    join: "Únete a la red",
    signInSub: "Inicia sesión para continuar en",
    signUpSub: "Crea tu perfil de fotógrafo en",
    remember: "Recordarme",
    forgot: "¿Olvidaste tu contraseña?",
    logIn: "Iniciar sesión",
    createAccount: "Crear mi cuenta",
    orContinue: "O continuar con",
    noAccount: "¿No tienes cuenta?",
    haveAccount: "¿Ya estás registrado?",
    signUpLink: "Crear cuenta",
    signInLink: "Iniciar sesión",
    forgotTitle: "Contraseña olvidada",
    forgotHelp: "Escribe tu correo y te enviamos un enlace para elegir una nueva contraseña.",
    sendLink: "Enviar enlace",
    back: "Volver al inicio de sesión",
    needEmail: "Primero escribe tu correo electrónico.",
    resetSent: "¡Enlace enviado! Revisa tu bandeja (y el correo no deseado).",
    resetTitle: "Nueva contraseña",
    resetHelp: "Elige una nueva contraseña para tu cuenta.",
    newPassword: "Nueva contraseña",
    save: "Guardar",
    resetDone: "Contraseña actualizada. Has iniciado sesión.",
    short: "Mínimo 6 caracteres.",
    selfieHint: "Añadirás tu selfie de verificación en tu Espacio de Fotógrafo, tras confirmar tu correo.",
    show: "Mostrar contraseña",
    hide: "Ocultar contraseña",
    slides: [
      { title: "Explora el talento haitiano", text: "Portafolios y fotógrafos disponibles en tiempo real, en Haití y la diáspora." },
      { title: "Reserva en un clic", text: "Escribe a un fotógrafo por WhatsApp y planifica tu sesión." },
      { title: "Vende tus fotos", text: "Tienda de fotos, mercado de equipo e Insignia Azul para destacar." },
    ],
  },
};

function GoogleLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

function AppleLogo() {
  return (
    <svg width="17" height="17" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}

const WA_CSS = `
.wa-page{min-height:calc(100vh - 70px);display:flex;align-items:center;justify-content:center;padding:32px 16px;background:radial-gradient(1100px 480px at 85% -10%,#f1e0d2 0,transparent 60%),#f7f1ec}
.wa-card{width:min(980px,100%);display:grid;grid-template-columns:1fr 1fr;border-radius:28px;overflow:hidden;background:#fdf9f6;color:#2a1a12;box-shadow:0 30px 70px rgba(74,44,24,.18),0 0 0 1px rgba(120,80,50,.08)}
.wa-hero{position:relative;min-height:580px;background-size:cover;background-position:center;display:flex;flex-direction:column;justify-content:space-between;padding:28px;color:#fff}
.wa-hero-shade{position:absolute;inset:0;background:linear-gradient(to top,rgba(30,16,8,.88) 0%,rgba(30,16,8,.2) 55%,rgba(30,16,8,.4) 100%)}
.wa-hero>*:not(.wa-hero-shade){position:relative}
.wa-brand{display:flex;align-items:center;gap:8px;font-weight:700;font-size:1.1rem}
.wa-brand b{color:#f0b27a}
.wa-hero-text h2{margin:0 0 10px;font-size:2rem;line-height:1.15;color:#fff}
.wa-hero-text p{margin:0 0 18px;max-width:340px;line-height:1.5;font-size:.95rem;color:rgba(255,255,255,.9)}
.wa-dots{display:flex;gap:8px}
.wa-dot{all:unset;cursor:pointer;width:8px;height:8px;border-radius:99px;background:rgba(255,255,255,.5);transition:width .25s}
.wa-dot.on{width:34px;background:#fff}
.wa-panel{padding:44px 44px 30px;display:flex;flex-direction:column;justify-content:center}
.wa-panel h1{margin:0;font-size:2rem;line-height:1.1;color:#241209}
.wa-sub{margin:8px 0 22px;color:#6b5445;font-size:.95rem}
.wa-sub strong{color:#5b2f14}
.wa-form{display:flex;flex-direction:column;gap:12px}
.wa-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.wa-field{display:flex;align-items:center;gap:10px;padding:0 14px;height:48px;border-radius:14px;background:#fff;border:1px solid #e4d6cb;color:#6b5445;transition:border-color .15s,box-shadow .15s}
.wa-field:focus-within{border-color:#8a4b28;box-shadow:0 0 0 3px rgba(138,75,40,.15)}
.wa-card .wa-field input,.wa-card .wa-field select{flex:1;min-width:0;width:100%;height:100%;padding:0;margin:0;border:0;outline:0;background:transparent;color:#2a1a12;font:inherit;font-size:.92rem;box-shadow:none;appearance:none;-webkit-appearance:none}
.wa-card .wa-field input::placeholder{color:#9a8577}
.wa-card .wa-field option{color:#2a1a12;background:#fff}
.wa-eye{all:unset;cursor:pointer;display:flex;color:#6b5445}
.wa-eye:focus-visible{outline:2px solid #8a4b28;border-radius:6px}
.wa-meta{display:flex;justify-content:space-between;align-items:center;gap:10px;font-size:.88rem;color:#4a362a}
.wa-check{display:flex;align-items:center;gap:8px;cursor:pointer}
.wa-card .wa-check input{width:16px;height:16px;padding:0;margin:0;accent-color:#8a4b28}
.wa-link{all:unset;cursor:pointer;color:#7a3f1d;font-weight:600;font-size:.88rem}
.wa-link:hover{text-decoration:underline}
.wa-link:focus-visible{outline:2px solid #8a4b28;border-radius:4px}
.wa-upload{position:relative;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;border:1.5px dashed #c9a98f;background:#fff8f2;color:#6b5445;font-size:.86rem;cursor:pointer}
.wa-upload input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
.wa-hint{margin:0;font-size:.82rem;line-height:1.4;color:#7a6558;background:#fff8f2;border:1px dashed #c9a98f;border-radius:12px;padding:10px 12px}
.wa-msg{font-size:.88rem;padding:10px 12px;border-radius:10px;margin:0}
.wa-err{background:#fdecea;color:#a12a1f}
.wa-ok{background:#e8f4ea;color:#256b34}
.wa-submit{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;height:50px;border-radius:14px;margin-top:4px;background:linear-gradient(180deg,#8a4b28,#5f3015);color:#fff;font-weight:700;box-shadow:0 10px 22px rgba(95,48,21,.28);transition:transform .15s,box-shadow .15s}
.wa-submit:hover{transform:translateY(-1px);box-shadow:0 14px 26px rgba(95,48,21,.34)}
.wa-submit:focus-visible{outline:3px solid #e9c9ae;outline-offset:2px}
.wa-submit[disabled]{opacity:.6;cursor:not-allowed;transform:none}
.wa-sep{display:flex;align-items:center;gap:12px;margin:18px 0 14px;color:#8a7466;font-size:.82rem}
.wa-sep::before,.wa-sep::after{content:"";flex:1;height:1px;background:#e4d6cb}
.wa-social{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.wa-social button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;height:46px;border-radius:14px;background:#fff;border:1px solid #e4d6cb;font-weight:600;color:#2a1a12;transition:background .15s}
.wa-social button:hover{background:#f8efe8}
.wa-social button:focus-visible{outline:2px solid #8a4b28}
.wa-switch{margin:18px 0 0;text-align:center;font-size:.9rem;color:#4a362a}
@media (max-width:820px){
.wa-card{grid-template-columns:1fr}
.wa-hero{min-height:210px;padding:22px}
.wa-hero-text h2{font-size:1.45rem}
.wa-hero-text p{font-size:.88rem;margin-bottom:12px}
.wa-panel{padding:28px 22px 24px}
.wa-row{grid-template-columns:1fr}
}
`;

export default function AuthPage({
  t,
  lang = "fr",
  isSignUp,
  setIsSignUp,
  email,
  setEmail,
  password,
  setPassword,
  fullName,
  setFullName,
  gender,
  setGender,
  whatsapp,
  setWhatsapp,
  signUpCountry,
  setSignUpCountry,
  city,
  setCity,
  customSignUpCity,
  setCustomSignUpCity,
  setSignUpSelfieFile,
  authMsg,
  authSuccess,
  authLoading,
  onSubmit,
  onClearMessages,
  recovery = false,
  onRecoveryDone,
  countriesAndCities = {},
  genderOptions = [],
  translateCountry = (x) => x,
  translateCity = (x) => x,
  translateGender = (x) => x,
  heroImage = DEFAULT_HERO,
  showSelfie = true,
}) {
  const c = AUTH_COPY[lang] || AUTH_COPY.fr;
  const [mode, setMode] = useState("main"); // main | forgot
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(() => {
    try {
      return Boolean(localStorage.getItem(REMEMBER_KEY));
    } catch {
      return false;
    }
  });
  const [slide, setSlide] = useState(0);
  const [busy, setBusy] = useState(false);
  const [info, setInfo] = useState("");
  const [err, setErr] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [selfieName, setSelfieName] = useState("");

  // Pré-remplit l'e-mail si « Se souvenir de moi » avait été coché
  useEffect(() => {
    try {
      const saved = localStorage.getItem(REMEMBER_KEY);
      if (saved && !email) setEmail(saved);
    } catch {
      // stockage indisponible : on ignore
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Défilement automatique du texte sur la photo
  useEffect(() => {
    const timer = setInterval(
      () => setSlide((s) => (s + 1) % c.slides.length),
      5500,
    );
    return () => clearInterval(timer);
  }, [c.slides.length]);

  const resetLocal = () => {
    setInfo("");
    setErr("");
    if (typeof onClearMessages === "function") onClearMessages();
  };

  const handleSubmit = (e) => {
    try {
      if (remember && email.trim()) {
        localStorage.setItem(REMEMBER_KEY, email.trim());
      } else {
        localStorage.removeItem(REMEMBER_KEY);
      }
    } catch {
      // ignore
    }
    onSubmit(e);
  };

  const handleOAuth = async (provider) => {
    resetLocal();
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: window.location.origin },
    });
    if (error) setErr(error.message);
  };

  const sendResetLink = async (e) => {
    e.preventDefault();
    resetLocal();
    if (!email.trim()) {
      setErr(c.needEmail);
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: window.location.origin,
    });
    setBusy(false);
    if (error) setErr(error.message);
    else setInfo(c.resetSent);
  };

  const saveNewPassword = async (e) => {
    e.preventDefault();
    resetLocal();
    if (newPwd.length < 6) {
      setErr(c.short);
      return;
    }
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password: newPwd });
    setBusy(false);
    if (error) {
      setErr(error.message);
      return;
    }
    setNewPwd("");
    setInfo(c.resetDone);
    if (typeof onRecoveryDone === "function") onRecoveryDone();
  };

  const passwordField = (value, onChange, placeholder, autoComplete) => (
    <div className="wa-field">
      <Lock size={17} />
      <input
        type={showPwd ? "text" : "password"}
        placeholder={placeholder}
        aria-label={placeholder}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        minLength={isSignUp || recovery ? 6 : undefined}
        required
      />
      <button
        type="button"
        className="wa-eye"
        onClick={() => setShowPwd((v) => !v)}
        aria-label={showPwd ? c.hide : c.show}
      >
        {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );

  const messages = (
    <>
      {(err || authMsg) && <p className="wa-msg wa-err">{err || authMsg}</p>}
      {(info || authSuccess) && (
        <p className="wa-msg wa-ok">{info || authSuccess}</p>
      )}
    </>
  );

  const slideData = c.slides[slide] || c.slides[0];

  let panel;

  if (recovery) {
    panel = (
      <>
        <h1>{c.resetTitle}</h1>
        <p className="wa-sub">{c.resetHelp}</p>
        <form className="wa-form" onSubmit={saveNewPassword}>
          {passwordField(newPwd, setNewPwd, c.newPassword, "new-password")}
          {messages}
          <button type="submit" className="wa-submit" disabled={busy}>
            <span>{c.save}</span>
            <ArrowRight size={18} />
          </button>
        </form>
      </>
    );
  } else if (mode === "forgot") {
    panel = (
      <>
        <h1>{c.forgotTitle}</h1>
        <p className="wa-sub">{c.forgotHelp}</p>
        <form className="wa-form" onSubmit={sendResetLink}>
          <div className="wa-field">
            <Mail size={17} />
            <input
              type="email"
              placeholder={t.authPage.emailPlaceholder}
              aria-label={t.authPage.emailPlaceholder}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          {messages}
          <button type="submit" className="wa-submit" disabled={busy}>
            <span>{c.sendLink}</span>
            <ArrowRight size={18} />
          </button>
        </form>
        <p className="wa-switch">
          <button
            type="button"
            className="wa-link"
            onClick={() => {
              resetLocal();
              setMode("main");
            }}
          >
            {c.back}
          </button>
        </p>
      </>
    );
  } else {
    panel = (
      <>
        <h1>{isSignUp ? c.join : c.welcome}</h1>
        <p className="wa-sub">
          {isSignUp ? c.signUpSub : c.signInSub} <strong>FotografAyiti.</strong>
        </p>

        <form className="wa-form" onSubmit={handleSubmit}>
          {isSignUp && (
            <>
              <div className="wa-field">
                <User size={17} />
                <input
                  type="text"
                  placeholder={t.authPage.fullNamePlaceholder}
                  aria-label={t.authPage.fullNamePlaceholder}
                  autoComplete="name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                />
              </div>

              <div className="wa-row">
                <div className="wa-field">
                  <User size={17} />
                  <select
                    aria-label={t.authPage.genderPrefix}
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                  >
                    {genderOptions.map((g) => (
                      <option key={g} value={g}>
                        {translateGender(g)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="wa-field">
                  <Phone size={17} />
                  <input
                    type="text"
                    placeholder="WhatsApp (+509…)"
                    aria-label="WhatsApp"
                    autoComplete="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="wa-row">
                <div className="wa-field">
                  <Globe size={17} />
                  <select
                    aria-label={t.authPage.countryPrefix}
                    value={signUpCountry}
                    onChange={(e) => {
                      const next = e.target.value;
                      setSignUpCountry(next);
                      setCity(countriesAndCities[next]?.[0] || "");
                    }}
                  >
                    {Object.keys(countriesAndCities).map((country) => (
                      <option key={country} value={country}>
                        {translateCountry(country)}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="wa-field">
                  <MapPin size={17} />
                  <select
                    aria-label="Ville"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    {(countriesAndCities[signUpCountry] || []).map((ct) => (
                      <option key={ct} value={ct}>
                        {translateCity(ct)}
                      </option>
                    ))}
                    <option value="__custom__">{t.authPage.otherCityOpt}</option>
                  </select>
                </div>
              </div>

              {city === "__custom__" && (
                <div className="wa-field">
                  <MapPin size={17} />
                  <input
                    type="text"
                    placeholder={t.authPage.customCityPlaceholder}
                    aria-label={t.authPage.customCityPlaceholder}
                    value={customSignUpCity}
                    onChange={(e) => setCustomSignUpCity(e.target.value)}
                    required
                  />
                </div>
              )}

              {showSelfie ? (
              <label className="wa-upload">
                <Camera size={18} />
                <span>{selfieName || t.authPage.selfieLabel}</span>
                <input
                  type="file"
                  accept="image/*"
                  capture="user"
                  required
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setSignUpSelfieFile(file);
                    setSelfieName(file ? file.name : "");
                  }}
                />
              </label>
              ) : (
                <p className="wa-hint">{c.selfieHint}</p>
              )}
            </>
          )}

          <div className="wa-field">
            <Mail size={17} />
            <input
              type="email"
              placeholder={t.authPage.emailPlaceholder}
              aria-label={t.authPage.emailPlaceholder}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {passwordField(
            password,
            setPassword,
            t.authPage.passwordPlaceholder,
            isSignUp ? "new-password" : "current-password",
          )}

          {!isSignUp && (
            <div className="wa-meta">
              <label className="wa-check">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                <span>{c.remember}</span>
              </label>
              <button
                type="button"
                className="wa-link"
                onClick={() => {
                  resetLocal();
                  setMode("forgot");
                }}
              >
                {c.forgot}
              </button>
            </div>
          )}

          {messages}

          <button type="submit" className="wa-submit" disabled={authLoading}>
            <span>
              {authLoading
                ? t.authPage.processing
                : isSignUp
                  ? c.createAccount
                  : c.logIn}
            </span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="wa-sep">
          <span>{c.orContinue}</span>
        </div>

        <div className="wa-social">
          <button type="button" onClick={() => handleOAuth("google")}>
            <GoogleLogo /> Google
          </button>
          <button type="button" onClick={() => handleOAuth("apple")}>
            <AppleLogo /> Apple
          </button>
        </div>

        <p className="wa-switch">
          {isSignUp ? c.haveAccount : c.noAccount}{" "}
          <button
            type="button"
            className="wa-link"
            onClick={() => {
              resetLocal();
              setIsSignUp(!isSignUp);
            }}
          >
            {isSignUp ? c.signInLink : c.signUpLink}
          </button>
        </p>
      </>
    );
  }

  return (
    <main className="wa-page">
      <style>{WA_CSS}</style>
      <div className="wa-card">
        <aside
          className="wa-hero"
          style={{ backgroundImage: `url('${heroImage}')` }}
        >
          <div className="wa-hero-shade" />
          <div className="wa-brand">
            <Camera size={22} />
            <span>
              Fotograf<b>Ayiti</b>
            </span>
          </div>
          <div className="wa-hero-text">
            <h2>{slideData.title}</h2>
            <p>{slideData.text}</p>
            <div className="wa-dots">
              {c.slides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  className={`wa-dot ${i === slide ? "on" : ""}`}
                  onClick={() => setSlide(i)}
                  aria-label={s.title}
                />
              ))}
            </div>
          </div>
        </aside>

        <section className="wa-panel">{panel}</section>
      </div>
    </main>
  );
}
