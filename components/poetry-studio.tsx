"use client";
import {useState} from "react";
import Link from "./grid-link";
import {poetryLessons} from "../lib/poetry-lessons";
import {devices, poems} from "../lib/poetry";
import "./poetry.css";
export function PoetryStudio() {
 const [lessonIndex,setLessonIndex]=useState(0);
 const [exampleIndex,setExampleIndex]=useState(0);
 const lesson=poetryLessons[lessonIndex];
 const [enabled,setEnabled]=useState<string[]>([...devices]);
 const [selected,setSelected]=useState<{device:string;note:string}|null>(null);
 return <main className="page poetry-studio">
  <div className="page-title"><span className="eyebrow">Literature practice</span><h1>Poetry Studio</h1><p>Explore poetic devices, their evidence and their effects.</p></div>
  <div className="poetry-filters" aria-label="Poetic devices">{devices.map(d=><button key={d} aria-pressed={enabled.includes(d)} onClick={()=>{setEnabled(v=>v.includes(d)?v.filter(x=>x!==d):[...v,d]);setSelected(null);}}>{d}</button>)}</div>
  <section className="poetry-paper">
   <span className="eyebrow">Grade IX · Beehive</span>
   <h2>Examination poetry lab</h2>
   <p>Explore the devices through original study paraphrases. Select an example to reveal its effect.</p>
   <div className="poetry-filters" aria-label="Select a poem">
    {poetryLessons.map((item,i)=><button key={item.title} aria-pressed={i===lessonIndex} onClick={()=>{setLessonIndex(i);setExampleIndex(0);}}>{item.title}</button>)}
   </div>
   <div className="poetry-lines">{lesson.examples.map((example,i)=><p key={example.paraphrase}><button className="poetry-mark device-imagery" aria-pressed={i===exampleIndex} onClick={()=>setExampleIndex(i)}>{example.paraphrase}</button></p>)}</div>
   <aside className="poetry-explanation" aria-live="polite"><strong>{lesson.examples[exampleIndex].device}</strong><p>{lesson.examples[exampleIndex].effect}</p></aside>
   <Link className="button" href={"/chapter/"+lesson.chapter+"/"}>Read chapter notes</Link>
  </section>
  {poems.map(p=><article key={p.id} className="poetry-paper"><span className="eyebrow">{p.attribution}</span><h2>{p.title}</h2>
    <div className="poetry-lines">{p.lines.map((line,i)=><p key={i}>{line.map((part,j)=>"device" in part && enabled.includes(part.device) ? <button key={j} className={"poetry-mark device-"+part.device.toLowerCase()} onClick={()=>setSelected({device:part.device,note:part.note})}>{part.text}</button>:<span key={j}>{part.text}</span>)}</p>)}</div>
    <aside className="poetry-explanation" aria-live="polite">{selected?<><strong>{selected.device}</strong><p>{selected.note}</p></>:<p>Select a highlighted phrase to explore its effect.</p>}</aside>
    <details><summary>Examination practice</summary><p>How does the metaphor in the fourth line present knowledge?</p><details><summary>Show model response</summary><p>The lantern suggests illumination. Describing a book as a lantern connects reading with gaining understanding.</p></details></details>
  </article>)}
 </main>;
}
