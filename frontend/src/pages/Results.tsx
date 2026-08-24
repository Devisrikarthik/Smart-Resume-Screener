import { useMemo, useState } from "react";
import CandidateTable from "../components/CandidateTable";
import type { Screening } from "../types";

export default function Results({rows,onSelect}:{rows:Screening[],onSelect:(r:Screening)=>void}) {
  const [filter,setFilter]=useState("All"); const [search,setSearch]=useState("");
  const shown=useMemo(()=>rows.filter(r=>(filter==="All"||r.classification===filter)&&r.candidate_name.toLowerCase().includes(search.toLowerCase())),[rows,filter,search]);
  return <div className="max-w-6xl mx-auto px-6 py-10">
    <div className="mb-8"><div className="text-sm text-indigo-600 font-semibold mb-2">SCREENING RESULTS</div><h1 className="text-4xl font-bold tracking-tight">Candidate ranking</h1><p className="text-slate-500 mt-2">Candidates are ranked using the weighted matching model.</p></div>
    <div className="flex gap-3 mb-5 flex-wrap">
      <input className="border border-slate-200 rounded-xl px-4 py-2.5 bg-white" placeholder="Search candidate..." value={search} onChange={e=>setSearch(e.target.value)}/>
      {["All","Strong Match","Moderate Match","Weak Match"].map(x=><button key={x} onClick={()=>setFilter(x)} className={`px-4 py-2 rounded-xl text-sm font-semibold ${filter===x?"bg-slate-900 text-white":"bg-white border border-slate-200 text-slate-600"}`}>{x}</button>)}
    </div>
    <CandidateTable rows={shown} onSelect={onSelect}/>
  </div>
}
