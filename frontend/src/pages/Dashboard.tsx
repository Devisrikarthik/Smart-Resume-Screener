import type { Screening } from "../types";
import ScoreIndicator from "../components/ScoreIndicator";
export default function Dashboard({rows,onNew,onSelect}:{rows:Screening[],onNew:()=>void,onSelect:(r:Screening)=>void}) {
  const strong=rows.filter(r=>r.overall_score>=80).length;
  const avg=rows.length?Math.round(rows.reduce((a,r)=>a+r.overall_score,0)/rows.length):0;
  return <div className="max-w-6xl mx-auto px-6 py-10">
    <div className="flex justify-between items-start gap-5 mb-8 flex-wrap"><div><div className="text-sm text-indigo-600 font-semibold mb-2">OVERVIEW</div><h1 className="text-4xl font-bold tracking-tight">Recruiting dashboard</h1><p className="text-slate-500 mt-2">Prioritize candidates with transparent, evidence-based matching.</p></div><button onClick={onNew} className="px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold">+ New screening</button></div>
    <div className="grid md:grid-cols-4 gap-4 mb-7">{[["Candidates",rows.length],["Screened",rows.length],["Strong matches",strong],["Average score",avg]].map(([label,value])=><div key={label as string} className="bg-white border border-slate-200 rounded-2xl p-5"><div className="text-sm text-slate-500">{label}</div><div className="text-3xl font-bold mt-2">{value}</div></div>)}</div>
    {rows.length?<div className="bg-white border border-slate-200 rounded-3xl p-6"><div className="flex justify-between mb-5"><h2 className="text-xl font-bold">Top candidates</h2></div>{rows.slice(0,5).map(r=><div key={r.id} onClick={()=>onSelect(r)} className="flex items-center justify-between border-b last:border-0 py-4 cursor-pointer hover:bg-slate-50 rounded-xl px-2"><div><div className="font-semibold">{r.candidate_name}</div><div className="text-xs text-slate-500">{r.classification}</div></div><ScoreIndicator score={r.overall_score}/></div>)}</div>:<div className="bg-white border border-slate-200 rounded-3xl p-12 text-center"><h2 className="text-xl font-bold">No candidates yet</h2><p className="text-slate-500 mt-2">Create a screening and upload resumes to get started.</p></div>}
  </div>
}
