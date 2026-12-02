import './auth.css';
import React, { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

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
  const [showPassword, setShowPassword] = useState(false);
  useEffect(() => {
    let active = true;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, current) => {
      if (!active) return;
      setSession(current);
      setLoading(false);
      if (event === 'PASSWORD_RECOVERY') { setMode('reset'); setPassword(''); setConfirm(''); setNotice(null); }
      if (event === 'SIGNED_OUT') { setMode('login'); setPassword(''); setConfirm(''); setFirst(''); setLast(''); setEmail(''); setEditing(false); setNotice(null); }
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, []);
  function changeMode(next: Mode) {
    setMode(next); setNotice(null); setPassword(''); setConfirm(''); setShowPassword(false);
  }
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setNotice(null);
    if ((mode === 'register' || mode === 'reset') && password !== confirm) {
      setNotice({text:'Die Passwörter stimmen nicht überein.', error:true}); return;
    }
    if (mode === 'register' && (!first.trim() || !last.trim())) {
      setNotice({text:'Bitte gib Vor- und Nachname ein.', error:true}); return;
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
    } catch (error) { const text = errorText(error); setNotice({text, error:text !== registrationNotice}); }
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
    return <>
      <div className="auth-userbar">
        <div className="auth-identity"><span className="auth-avatar" aria-hidden="true">{initials.toUpperCase() || 'M'}</span><div><strong>{given ? `Hallo, ${given}!` : 'Willkommen!'}</strong><small>Project Mastery 2029</small></div></div>
        <div className="auth-actions"><button type="button" className="auth-outline" disabled={busy} onClick={() => {setFirst(given);setLast(family);setEditing(!editing);setNotice(null);}}>Mein Profil</button><button type="button" className="auth-outline" disabled={busy} onClick={logout}>Abmelden</button></div>
        {editing && <form className="auth-profile" onSubmit={saveProfile}>
          <label>Vorname<input autoComplete="given-name" value={first} onChange={e=>setFirst(e.target.value)} required maxLength={80}/></label>
          <label>Nachname<input autoComplete="family-name" value={last} onChange={e=>setLast(e.target.value)} required maxLength={80}/></label>
          <label>E-Mail-Adresse<input value={session.user.email || ''} readOnly /></label>
          <button className="auth-primary" disabled={busy}>Profil speichern</button>
          <button type="button" className="auth-link" disabled={busy} onClick={()=>{setEditing(false);setNotice(null);}}>Abbrechen</button>
        </form>}
        {message}
      </div>
      <React.Fragment key={session.user.id}>{children}</React.Fragment>
    </>;
  }
  const needsPassword = mode === 'login' || mode === 'register' || mode === 'reset';
  return <div className="auth-page"><div className="auth-card">
    <div className="auth-logo">M</div><h1>MichaelTech</h1><h2>LANGUAGE ACADEMY</h2><p>PROJECT MASTERY 2029</p>
    <h3>{{login:'Willkommen zurück',register:'Konto erstellen',forgot:'Passwort vergessen',reset:'Neues Passwort',resend:'E-Mail erneut anfordern'}[mode]}</h3>
    <form onSubmit={handleSubmit}>
      {mode === 'register' && <div className="auth-name-grid"><label>Vorname<input autoComplete="given-name" value={first} onChange={e=>setFirst(e.target.value)} required maxLength={80}/></label><label>Nachname<input autoComplete="family-name" value={last} onChange={e=>setLast(e.target.value)} required maxLength={80}/></label></div>}
      {mode !== 'reset' && <label>E-Mail-Adresse<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label>}
      {needsPassword && <label>Passwort<input type={showPassword?'text':'password'} autoComplete={mode==='login'?'current-password':'new-password'} minLength={mode==='login'?undefined:8} value={password} onChange={e=>setPassword(e.target.value)} required/></label>}
      {(mode==='register'||mode==='reset') && <label>Passwort bestätigen<input type={showPassword?'text':'password'} autoComplete="new-password" minLength={8} value={confirm} onChange={e=>setConfirm(e.target.value)} required/></label>}
      {needsPassword && <button type="button" className="auth-link auth-toggle" onClick={()=>setShowPassword(!showPassword)}>{showPassword?'Passwort verbergen':'Passwort anzeigen'}</button>}
      <button type="submit" className="auth-primary" disabled={busy}>{busy?'Bitte warten...':{login:'Anmelden',register:'Konto erstellen',forgot:'Link senden',reset:'Passwort speichern',resend:'Bestätigung anfordern'}[mode]}</button>
    </form>
    {message}
    {mode==='login' && <><button className="auth-link" disabled={busy} onClick={()=>changeMode('forgot')}>Passwort vergessen?</button><p>Noch kein Konto?</p><button className="auth-link" disabled={busy} onClick={()=>changeMode('register')}>Jetzt registrieren</button></>}
    {(mode==='login'||mode==='register') && <button className="auth-link" disabled={busy} onClick={()=>changeMode('resend')}>Bestätigungs-E-Mail erneut anfordern</button>}
    {mode==='register' && <button className="auth-link" disabled={busy} onClick={()=>changeMode('forgot')}>Bereits registriert? Passwort vergessen?</button>}
    {mode!=='login' && mode!=='reset' && <button className="auth-link" disabled={busy} onClick={()=>changeMode('login')}>Zurück zur Anmeldung</button>}
  </div></div>;
}
