export type AudioCourse = 'de' | 'en' | 'fr';
export const locales = {de:'de-DE', en:'en-GB', fr:'fr-FR'} as const;
export function preferredVoice(course: AudioCourse, voices: SpeechSynthesisVoice[], override = '') {
  const available = voices.filter(v => v.lang.toLowerCase().split('-')[0] === course);
  const exact = (v: SpeechSynthesisVoice) => v.lang.toLowerCase() === locales[course].toLowerCase();
  return available.find(v=>v.voiceURI===override) || available.find(v=>exact(v)&&/google/i.test(v.name)) || available.find(exact) || available.find(v=>/google/i.test(v.name)) || available[0];
}
export function audioSettings(): {rate:number; pitch:number; voices:Partial<Record<AudioCourse,string>>} {
  try { const s=JSON.parse(localStorage.getItem('mt-audio-10')||'{}'); return {rate:[.75,.9,1,1.25].includes(s.rate)?s.rate:1,pitch:typeof s.pitch==='number'&&s.pitch>=.8&&s.pitch<=1.2?s.pitch:1,voices:s.voices||{}}; } catch {return {rate:1,pitch:1,voices:{}};}
}
export function makeUtterance(text:string, course:AudioCourse, rate?:number, override='') {
  const s=audioSettings(); const u=new SpeechSynthesisUtterance(text); u.lang=locales[course]; u.rate=rate??s.rate; u.pitch=s.pitch;
  const voice=preferredVoice(course,window.speechSynthesis.getVoices(),override||s.voices[course]); if(voice){u.voice=voice;u.lang=voice.lang;} return u;
}
