import type { SpeechAction } from '../../audio/useSpeechPlayback';
import {useState} from 'react';
export default function Flashcards({words,speak,labels}:{words:[string,string][];speak: SpeechAction;labels:{cards:string;flip:string;next:string;prev:string;audio:string}}){
 const [index,setIndex]=useState(0); const [flipped,setFlipped]=useState(false);
 if(!words.length)return null;
 const [word,translation]=words[index];
 function move(n:number){setIndex(n);setFlipped(false);}
 return <section><h2>{labels.cards}</h2><p>{index+1}/{words.length}</p><button className="option" style={{minHeight:120,textAlign:'center',fontSize:24}} onClick={()=>setFlipped(v=>!v)}>{flipped?translation:word}<small style={{display:'block',fontSize:14}}>{labels.flip}</small></button><button className="secondary" onClick={()=>speak(word)}>{speak.label?.(word,labels.audio) ?? ("▶ " + labels.audio)}</button> <button className="secondary" disabled={index===0} onClick={()=>move(index-1)}>{labels.prev}</button> <button className="secondary" disabled={index===words.length-1} onClick={()=>move(index+1)}>{labels.next}</button></section>;
}
