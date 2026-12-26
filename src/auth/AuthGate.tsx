import {AcademyInfo} from '../components/AcademyInfo';
import './auth.css';
import './welcome.css';
import React, { useEffect, useState, useRef } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

type AccountOptions = { language: string; onLanguageChange: (value: 'de' | 'en' | 'fr') => void; dark: boolean; onThemeChange: () => void; onLearning: () => void };
const AccountIdContext = React.createContext<string | null>(null);
export function useAccountId() { return React.useContext(AccountIdContext); }
const AccountContext = React.createContext<((options: AccountOptions) => React.ReactNode) | null>(null);
export function AccountControl(options: AccountOptions) { return <>{React.useContext(AccountContext)?.(options)}</>; }

type Mode = 'login' | 'register' | 'forgot' | 'reset' | 'resend';
type Notice = { text: string; error?: boolean };
const redirect = 'https://language.michaeltech.ch/';
const registrationNotice = 'Falls diese E-Mail-Adresse noch nicht registriert ist, erhältst du eine Bestätigungs-E-Mail. Prüfe auch deinen Spam-Ordner. Hast du bereits ein Konto? Melde dich an oder setze dein Passwort zurück.';
function nameValue(value: unknown): string { return typeof value === 'string' ? value.trim().slice(0, 80) : ''; }
function errorText(error: unknown): string {
  const code = typeof error === 'object' && error !== null && 'code' in error ? error.code : '';
  switch (code) {
    case 'user_already_exists': case 'email_exists': return registrationNotice;
    case 'invalid_credentials': return 'E-Mail-Adresse oder Passwort ist ungültig.';
    case 'email_not_confirmed': return 'Bitte bestätige zuerst deine E-Mail-Adresse.';
    case 'over_email_send_rate_limit': case 'over_request_rate_limit': return 'Zu viele Anfragen. Bitte warte etwas und versuche es erneut.';
    case 'weak_password': return 'Bitte wähle ein stärkeres Passwort.';
    case 'same_password': return 'Bitte wähle ein anderes Passwort.';
    default: return 'Die Anfrage konnte nicht abgeschlossen werden. Bitte versuche es erneut.';
  }
}
const MIN_NEW_PASSWORD_LENGTH = 8;

function registrationEmailValid(email: string): boolean {
  // Match the single-address HTML email syntax, with a public-style dotted domain.
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(email.trim());
}

function registrationReady(first: string, last: string, email: string, password: string, confirm: string): boolean {
  return Boolean(first.trim() && last.trim()
    && first.length <= 80 && last.length <= 80
    && registrationEmailValid(email)
    && password.length >= MIN_NEW_PASSWORD_LENGTH && password === confirm);
}

// Reuse the same globe in the public welcome and the signed-in header.
export function BrandGlobe() {
  return <svg aria-hidden="true" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" focusable="false">
    <circle cx="24" cy="24" r="20"/>
    <ellipse cx="24" cy="24" rx="9" ry="20"/>
    <path d="M4 24h40M8 12.5c9 5 23 5 32 0M8 35.5c9-5 23-5 32 0"/>
  </svg>;
}

function WelcomeBrand() {
  return (
    <div className="mt-welcome-brand">
      <span className="mt-welcome-mark" aria-hidden="true"><BrandGlobe /></span>
      <div className="mt-welcome-wordmark">
        <span className="mt-welcome-name">MichaelTech</span>
        <p className="mt-welcome-academy">LANGUAGE ACADEMY</p>
      </div>
    </div>
  );
}

type PasswordFieldProps = {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete: 'current-password' | 'new-password';
  minLength?: number;
  describedBy?: string;
  markRequired?: boolean;
};

function PasswordField({id, label, value, onChange, autoComplete, minLength, describedBy, markRequired}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const visibilityLabel = visible ? `${label} verbergen` : `${label} anzeigen`;
  return (
    <div className="mt-password-field">
      <label htmlFor={id}>{label}{markRequired ? " *" : ""}</label>
      <div className="mt-password-control">
        <input id={id} name={id} type={visible ? 'text' : 'password'} value={value}
          autoComplete={autoComplete} autoCapitalize="none" spellCheck={false}
          minLength={minLength} aria-describedby={describedBy}
          onChange={e => onChange(e.target.value)} required />
        <button type="button" className="mt-password-visibility" aria-label={visibilityLabel}
          title={visibilityLabel} onClick={() => setVisible(v => !v)}>
          <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {visible ? <>
              <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A11 11 0 0 1 12 5c5.5 0 9 7 9 7a15 15 0 0 1-2 2.9M6.1 6.1C4.2 7.5 2.8 9.5 2 12c0 0 3.5 7 10 7a10 10 0 0 0 4.2-.9"/>
            </> : <>
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/>
              <circle cx="12" cy="12" r="3"/>
            </>}
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function AuthGate({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [first, setFirst] = useState('');
  const [last, setLast] = useState('');
  const [notice, setNotice] = useState<Notice | null>(null);
  const [busy, setBusy] = useState(false);
  const [editing, setEditing] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [section, setSection] = useState<"main" | "language" | "theme" | "security">("main");
  const [canResend, setCanResend] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const outside = (e: PointerEvent) => { if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false); };
    const escape = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenuOpen(false); settingsRef.current?.focus(); } };
    document.addEventListener("pointerdown", outside); document.addEventListener("keydown", escape);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("keydown", escape); };
  }, [menuOpen]);
  const profileDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = profileDialog.current;
    if (editing && dialog && !dialog.open) dialog.showModal();
    if (!editing && dialog?.open) { dialog.close(); settingsRef.current?.focus(); }
  }, [editing]);
  useEffect(() => {
    let active = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, current) => {
      if (!active) return;
      setSession(current);
      setLoading(false);
      if (event === 'PASSWORD_RECOVERY') { setMode('reset'); setPassword(''); setConfirm(''); setNotice(null); }
      if (event === 'SIGNED_OUT') { setMode('login'); setPassword(''); setConfirm(''); setFirst(''); setLast(''); setEmail(''); setEditing(false); setMenuOpen(false); setNotice(null); }
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);
  function changeMode(next: Mode) {
    setMode(next); setCanResend(false); setNotice(null); setPassword(''); setConfirm('');
  }
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setCanResend(false); setNotice(null);
    if ((mode === 'register' || mode === 'reset') && password.length < MIN_NEW_PASSWORD_LENGTH) {
      setNotice({text:`Das Passwort muss mindestens ${MIN_NEW_PASSWORD_LENGTH} Zeichen enthalten.`, error:true}); return;
    }
    if ((mode === 'register' || mode === 'reset') && password !== confirm) {
      setNotice({text:'Die Passwörter stimmen nicht überein.', error:true}); return;
    }
    if (mode === 'register' && (!first.trim() || !last.trim() || first.length > 80 || last.length > 80)) {
      setNotice({text:'Bitte gib Vor- und Nachname ein (jeweils höchstens 80 Zeichen).', error:true}); return;
    }
    if (mode === 'register' && !registrationEmailValid(email)) {
      setNotice({text:'Bitte gib eine gültige E-Mail-Adresse ein.', error:true}); return;
    }
    setBusy(true);
    try {
      if (mode === 'register') {
        const { data, error } = await supabase.auth.signUp({email:email.trim(), password, options:{emailRedirectTo:redirect, data:{first_name:first.trim(), last_name:last.trim()}}});
        if (error) throw error;
        if (!data.session) setNotice({text:registrationNotice});
        setPassword(''); setConfirm('');
      } else if (mode === 'forgot') {
        const {error} = await supabase.auth.resetPasswordForEmail(email.trim(), {redirectTo:redirect});
        if (error) throw error;
        setNotice({text:'Falls ein Konto existiert, erhältst du einen Link zum Zurücksetzen. Prüfe auch den Spam-Ordner.'});
      } else if (mode === 'resend') {
        const {error} = await supabase.auth.resend({type:'signup', email:email.trim(), options:{emailRedirectTo:redirect}});
        if (error) throw error;
        setNotice({text:'Falls eine Bestätigung erforderlich ist, erhältst du eine E-Mail. Prüfe auch den Spam-Ordner.'});
      } else if (mode === 'reset') {
        const {error} = await supabase.auth.updateUser({password});
        if (error) throw error;
        changeMode('login'); setNotice({text:'Dein neues Passwort wurde gespeichert.'});
      } else {
        const {error} = await supabase.auth.signInWithPassword({email:email.trim(), password});
        if (error) throw error;
        setPassword(''); setConfirm('');
      }
    } catch (error) { setCanResend(mode === "login" && typeof error === "object" && error !== null && "code" in error && error.code === "email_not_confirmed"); const text = errorText(error); setNotice({text, error:text !== registrationNotice}); }
    finally { setBusy(false); }
  }
  async function logout() {
    if (busy) return;
    setBusy(true);
    try { const {error} = await supabase.auth.signOut(); if (error) throw error; }
    catch (error) { setNotice({text:errorText(error),error:true}); }
    finally { setBusy(false); }
  }
  async function saveProfile(e: React.FormEvent) {
    e.preventDefault(); if (busy) return;
    if (!first.trim() || !last.trim()) { setNotice({text:'Bitte gib Vor- und Nachname ein.',error:true}); return; }
    setBusy(true); setNotice(null);
    try {
      const {error} = await supabase.auth.updateUser({data:{first_name:first.trim(),last_name:last.trim()}});
      if (error) throw error;
      setEditing(false); setNotice({text:'Dein Profil wurde gespeichert.'});
    } catch (error) { setNotice({text:errorText(error),error:true}); }
    finally { setBusy(false); }
  }
  const message = notice && <p className={`auth-message${notice.error ? ' auth-error' : ''}`} role={notice.error ? 'alert' : 'status'}>{notice.text}</p>;
  if (loading) return <p>Lernplattform wird geladen...</p>;
  if (session && mode !== 'reset') {
    const given = nameValue(session.user.user_metadata?.first_name);
    const family = nameValue(session.user.user_metadata?.last_name);
    const initials = (Array.from(given)[0] || '') + (Array.from(family)[0] || '');
    const account = (options: AccountOptions) => {
      const language = options.language === 'en' || options.language === 'fr' ? options.language : 'de';
      const accountText = ({
        de: { hello: 'Hallo', welcome: 'Willkommen!', settings: 'Kontoeinstellungen', storage: 'Lektionsfortschritt und Einstufungsergebnisse werden mit deinem Konto synchronisiert. Nicht synchronisierte Tests können vorübergehend auf diesem Gerät gespeichert sein.' },
        en: { hello: 'Hello', welcome: 'Welcome!', settings: 'Account settings', storage: 'Lesson progress and placement results sync with your account. Tests awaiting synchronization may be stored on this device temporarily.' },
        fr: { hello: 'Bonjour', welcome: 'Bienvenue !', settings: 'Paramètres du compte', storage: 'La progression des leçons et les résultats des tests sont synchronisés avec votre compte. Les tests en attente de synchronisation peuvent être enregistrés temporairement sur cet appareil.' },
      })[language];
      return <div className="mt-account" ref={menuRef}>
      <button ref={settingsRef} type="button" className="mt-account-trigger" aria-label={accountText.settings} aria-expanded={menuOpen} aria-controls="mt-account-menu" onClick={()=>{setSection("main");setMenuOpen(v=>!v);}}>
        <span className="auth-avatar" aria-hidden="true">{initials.toUpperCase() || 'M'}</span>
        <span className="mt-greeting">{given ? `${accountText.hello}, ${given}${language === 'fr' ? ' !' : '!'}` : accountText.welcome}</span>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m9 3-.6 2.3-2 .9-2.1-.9-2 3.4L4 10.4v2.3l-1.7 1.7 2 3.4 2.1-.9 2 .9L9 21h4l.6-2.3 2-.9 2.1.9 2-3.4-1.7-1.7v-2.3l1.7-1.7-2-3.4-2.1.9-2-.9L13 3Z"/></svg>
      </button>
      {menuOpen && <div className="mt-account-menu" id="mt-account-menu">
        <strong>Mein Konto</strong><small>Persönliche Einstellungen</small>
        {section !== "main" && <button type="button" onClick={()=>setSection("main")}>‹ Zurück</button>}
        {section === "main" && <>
        <button type="button" disabled={busy} onClick={()=>{setMenuOpen(false);setFirst(given);setLast(family);setEditing(true);setNotice(null);}}><span>♙ &nbsp; Mein Profil</span> <span aria-hidden="true">›</span></button>
        <button type="button" onClick={()=>setSection("security")}><span>♙ &nbsp; Passwort ändern</span><span>›</span></button>
        <button type="button" onClick={()=>setSection("language")}><span>◎ &nbsp; Sprache</span><span>›</span></button>
        <button type="button" onClick={()=>setSection("theme")}><span>◐ &nbsp; Erscheinungsbild</span><span>›</span></button>
        <button type="button" onClick={()=>{setMenuOpen(false);options.onLearning();}}><span>◎ &nbsp; Meine Lernziele</span><span>›</span></button>
        <button type="button" onClick={()=>{setMenuOpen(false);options.onLearning();}}><span>▥ &nbsp; Mein Lernfortschritt</span><span>›</span></button>
        <button type="button" onClick={()=>setSection("security")}><span>◇ &nbsp; Sicherheit &amp; Datenschutz</span><span>›</span></button>
        <button type="button" className="mt-logout" disabled={busy} onClick={logout}>Abmelden <span aria-hidden="true">↪</span></button></>}
        {section === "language" && ([['de','Deutsch'],['en','English'],['fr','Français']] as const).map(([code,label])=><button key={code} type="button" onClick={()=>options.onLanguageChange(code)}>{label}<span>{options.language===code?'✓':''}</span></button>)}
        {section === "theme" && <button type="button" onClick={options.onThemeChange}>{options.dark?'Helles Design aktivieren':'Dunkles Design aktivieren'}</button>}
        {section === "security" && <><small>{session.user.email}</small><small>{session.user.email_confirmed_at?'E-Mail bestätigt':'E-Mail nicht bestätigt'}</small><small>{accountText.storage}</small><button type="button" disabled={busy} onClick={async()=>{setBusy(true);setNotice(null);try {const {error}=await supabase.auth.resetPasswordForEmail(session.user.email || '',{redirectTo:redirect});if(error)throw error;setNotice({text:'Link zum Ändern des Passworts angefordert. Prüfe dein Postfach.'});}catch(error){setNotice({text:errorText(error),error:true});}finally{setBusy(false);setMenuOpen(false);}}}>Passwort-Link per E-Mail senden</button></>}
      </div>}
    </div>;
    };
    return <AccountContext.Provider value={account}>
      <dialog ref={profileDialog} className="auth-profile-dialog" aria-labelledby="auth-profile-title"
        onCancel={e => { e.preventDefault(); if (!busy) { setEditing(false); setNotice(null); } }}>
        <form className="auth-profile" onSubmit={saveProfile}>
          <div className="auth-profile-heading">
            <div><h2 id="auth-profile-title">Mein Profil</h2><p>Deine persönlichen Kontodaten</p></div>
            <button type="button" className="auth-close" aria-label="Profil schliessen" disabled={busy} onClick={()=>{setEditing(false);setNotice(null);}}>×</button>
          </div>
          <div className="mt-profile-identity"><span className="auth-avatar">{initials.toUpperCase() || 'M'}</span><strong>{[given,family].filter(Boolean).join(" ") || "Mein Konto"}</strong></div>
          <div className="auth-name-grid">
            <label>Vorname<input autoComplete="given-name" value={first} onChange={e=>setFirst(e.target.value)} required maxLength={80}/></label>
            <label>Nachname<input autoComplete="family-name" value={last} onChange={e=>setLast(e.target.value)} required maxLength={80}/></label>
          </div>
          <label>E-Mail-Adresse<input type="email" value={session.user.email || ''} readOnly /></label>
          <p className={`auth-verification${session.user.email_confirmed_at ? ' is-confirmed' : ''}`}>{session.user.email_confirmed_at ? '✓ E-Mail-Adresse bestätigt' : 'E-Mail-Adresse noch nicht bestätigt'}</p>
          {editing && message}
          <div className="auth-profile-actions">
            <button type="button" className="auth-outline" disabled={busy} onClick={()=>{setEditing(false);setNotice(null);}}>Abbrechen</button>
            <button type="submit" className="auth-primary" disabled={busy}>{busy ? 'Wird gespeichert…' : 'Profil speichern'}</button>
          </div>
        </form>
      </dialog>
      {!editing && notice && <div className="mt-account-notice">{message}</div>}
      <AccountIdContext.Provider key={session.user.id} value={session.user.id}>{children}</AccountIdContext.Provider>
    </AccountContext.Provider>;
  }
  const needsPassword = mode === 'login' || mode === 'register' || mode === 'reset';
  const showWelcome = mode === 'login' || mode === 'register';
  const FormHeading = showWelcome ? 'h2' : 'h1';
  const settingPassword = mode === 'register' || mode === 'reset';
  const lengthMet = password.length >= MIN_NEW_PASSWORD_LENGTH;
  const matchMet = password.length > 0 && password === confirm;
  const registerBlocked = mode === 'register' && !registrationReady(first, last, email, password, confirm);
  return <div className="auth-page mt-welcome-page" lang="de">
    <div className={`mt-welcome-shell${showWelcome ? '' : ' mt-welcome-compact'}`}>
      {showWelcome && (
        <section className="mt-welcome-intro" aria-labelledby="mt-welcome-title">
          <WelcomeBrand />
          <h1 id="mt-welcome-title">Was möchtest du morgen sagen können?</h1>
          <p className="mt-welcome-lead">Übe echte Gespräche für deinen Alltag und deinen Beruf. Höre zu, sprich mit und entdecke Schritt für Schritt die Grammatik dahinter.</p>
          <p className="mt-welcome-languages"><span lang="de">Deutsch</span><span aria-hidden="true">·</span><span lang="en">English</span><span aria-hidden="true">·</span><span lang="fr">Français</span></p>
          <ul className="mt-welcome-benefits">
            <li>Persönlicher Einstufungstest</li>
            <li>Dein persönlicher Lernfortschritt</li>
            <li>Intelligenter Vokabeltrainer</li>
            <li>Auf verschiedenen Geräten weiterlernen</li>
          </ul>
        </section>
      )}
      <div className="auth-card">
        {!showWelcome && <WelcomeBrand />}
        <FormHeading className="mt-welcome-form-title">{{login:'Willkommen zurück',register:'Konto erstellen',forgot:'Passwort vergessen',reset:'Neues Passwort',resend:'E-Mail erneut anfordern'}[mode]}</FormHeading>
        {showWelcome && <p className="mt-welcome-form-note">{mode === 'login' ? 'Setze deine Sprachreise fort.' : 'Beginne deine persönliche Sprachreise.'}</p>}
    <form onSubmit={handleSubmit}>
      {mode === 'register' && <div className="auth-name-grid"><label>Vorname *<input name="given-name" autoComplete="given-name" value={first} onChange={e=>setFirst(e.target.value)} required maxLength={80}/></label><label>Nachname *<input name="family-name" autoComplete="family-name" value={last} onChange={e=>setLast(e.target.value)} required maxLength={80}/></label></div>}
      {mode !== 'reset' && <label>{mode === 'register' ? 'E-Mail-Adresse *' : 'E-Mail-Adresse'}<input name="email" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>}
      {needsPassword && <PasswordField key={`${mode}-password`} id="auth-password" label="Passwort"
        value={password} onChange={setPassword} autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
        minLength={settingPassword ? MIN_NEW_PASSWORD_LENGTH : undefined}
        describedBy={settingPassword ? 'mt-password-rules' : undefined} markRequired={mode === 'register'} />}
      {settingPassword && <PasswordField key={`${mode}-confirmation`} id="auth-confirm-password" label="Passwort bestätigen"
        value={confirm} onChange={setConfirm} autoComplete="new-password"
        minLength={MIN_NEW_PASSWORD_LENGTH} describedBy="mt-password-rules" markRequired={mode === 'register'} />}
      {settingPassword && (
        <div id="mt-password-rules" className="mt-password-rules">
          <p>Passwortanforderungen</p>
          <ul>
            <li className={lengthMet ? 'is-met' : ''}><span aria-hidden="true">{lengthMet ? '✓' : '○'}</span>Mindestens {MIN_NEW_PASSWORD_LENGTH} Zeichen<span className="mt-visually-hidden">{lengthMet ? ' – erfüllt' : ' – noch nicht erfüllt'}</span></li>
            <li className={matchMet ? 'is-met' : ''}><span aria-hidden="true">{matchMet ? '✓' : '○'}</span>Beide Passwörter stimmen überein<span className="mt-visually-hidden">{matchMet ? ' – erfüllt' : ' – noch nicht erfüllt'}</span></li>
          </ul>
          <p className="mt-password-tip">Verwende ein Passwort, das du nur für dieses Konto nutzt.</p>
        </div>
      )}
      {mode === 'register' && <p id="mt-registration-hint" className="mt-registration-hint">* Pflichtfelder{registerBlocked ? ' – bitte vollständig und korrekt ausfüllen.' : ''}</p>}
      <button type="submit" className="auth-primary" disabled={busy || registerBlocked}
        aria-describedby={mode === 'register' ? 'mt-registration-hint' : undefined}>{busy?'Bitte warten...':{login:'Anmelden',register:'Konto erstellen',forgot:'Link senden',reset:'Passwort speichern',resend:'Bestätigung anfordern'}[mode]}</button>
    </form>
    {message}
    {mode==='login' && <button type="button" className="auth-link" disabled={busy} onClick={()=>changeMode('forgot')}>Passwort vergessen?</button>}
    {mode==='login' && canResend && <button className="auth-link" disabled={busy} onClick={()=>changeMode('resend')}>Bestätigungs-E-Mail erneut anfordern</button>}
    {showWelcome && (
      <div className="mt-auth-switch">
        <p>{mode === 'login' ? 'Neu bei MichaelTech?' : 'Bereits ein Konto?'}</p>
        <button type="button" className="mt-auth-switch-button" disabled={busy}
          onClick={() => changeMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Jetzt registrieren' : 'Jetzt anmelden'}
        </button>
      </div>
    )}
    {(mode==='forgot' || mode==='resend') && <button type="button" className="auth-link" disabled={busy} onClick={()=>changeMode('login')}>Zurück zur Anmeldung</button>}
        <AcademyInfo lang="de" compact/>
      </div>
    </div>
  </div>;
}
