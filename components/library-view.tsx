'use client';
import {useState} from 'react';
import Link from 'next/link';
import {useSearchParams} from 'next/navigation';
import {BookOpen,ArrowUpRight,Search,Bookmark} from 'lucide-react';
import {useGrid} from './shell';
import type {Chapter} from '../lib/types';
export function LibraryView({chapters}:{chapters:Chapter[]}){
 const params=useSearchParams();const [subject,setSubject]=useState(params.get('subject')||'All'),[query,setQuery]=useState(''),[grade,setGrade]=useState('All'),[saved,setSaved]=useState(false);const {state}=useGrid();
 const subjects=[...new Set(chapters.map(c=>c.subject))].sort(),grades=[...new Set(chapters.map(c=>c.grade))].sort();
 const filtered=chapters.filter(c=>(subject==='All'||c.subject===subject)&&(grade==='All'||String(c.grade)===grade)&&(!saved||state.bookmarks.includes(c.id))&&(c.title+' '+c.subject+' '+c.headings.map(h=>h.text).join(' ')).toLowerCase().includes(query.toLowerCase()));
 return <main className="page"><div className="page-title"><span className="eyebrow">GRID archive</span><h1>Study library</h1><p>Browse notes and revision resources by subject.</p></div>
 <div className="filters"><label className="field-search"><Search size={18}/><input placeholder="Filter chapters" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <select aria-label="Subject" value={subject} onChange={e=>setSubject(e.target.value)}><option>All</option>{subjects.map(s=><option key={s}>{s}</option>)}</select>
 <select aria-label="Grade" value={grade} onChange={e=>setGrade(e.target.value)}><option>All</option>{grades.map(g=><option key={g} value={g}>Grade {g}</option>)}</select>
 <button className={saved?'selected':''} onClick={()=>setSaved(!saved)}><Bookmark size={16}/> Saved</button></div>
 <p className="eyebrow">{filtered.length} resources</p>
 <div className="note-grid">{filtered.map(c=><Link className="note-card" href={'/chapter/'+c.id+'/'} key={c.id}><BookOpen size={20}/><span className="eyebrow">{c.subject} · Grade {c.grade}</span><h3>{c.title}</h3><span className="text-link">{c.kind||'Notes'} <ArrowUpRight size={15}/></span></Link>)}</div>
 {!filtered.length&&<p>No resources match these filters.</p>}</main>
}
