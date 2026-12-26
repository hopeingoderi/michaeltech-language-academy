import { languages, type Course } from '../catalog';
import { names } from './names';

const levels = ['A2','B1','B2','C1','C2'] as const;
export type Stage = typeof levels[number];
export type Unit = {
  course:Course; level:Stage; id:string; title:string; topic:number;
  theme:string; skill:number; number:string; selection:number[];
};

// Stable lesson coordinates. Reserve positions already covered by authored lessons.
const restored:Record<string,string> = {
  'en-B1-8-2':'en3', 'de-B2-0-1':'de1', 'de-C1-5-6':'de2', 'de-C1-9-0':'de3'
};
const selections:number[][]=[];
for(let a=0;a<5;a++) for(let b=a+1;b<6;b++)
  for(let c=b+1;c<7;c++) for(let d=c+1;d<8;d++) selections.push([a,b,c,d]);

export const units:Unit[]=[];
for(const course of languages) {
  const {themes,skills}=names[course];
  let offset=0;
  for(const level of levels) {
    const reserved=level==='A2'?4:level==='B1' && course==='de'?2:1;
    let n=reserved;
    themes.forEach((theme,topic)=>skills[level].forEach((name,skill)=>{
      if(topic<reserved && skill===topic) return;
      const key=[course,level,topic,skill].join('-');
      const selection=selections[((offset+skill)*23+topic*9)%70];
      units.push({id:restored[key]??'path-'+key,course,level,theme,topic,skill,
        number:String(++n).padStart(2,'0'),title:theme+' · '+name,selection});
    }));
    offset+=skills[level].length;
  }
}
