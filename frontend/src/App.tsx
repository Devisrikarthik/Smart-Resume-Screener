import { useState } from "react";
import { Search, LayoutDashboard } from "lucide-react";
import Dashboard from "./pages/Dashboard";
import Screening from "./pages/Screening";
import Results from "./pages/Results";
import CandidateDetails from "./pages/CandidateDetails";
import type { Screening as ScreeningType } from "./types";

export default function App(){
  const [page,setPage]=useState<"dashboard"|"screening"|"results"|"candidate">("dashboard");
  const [rows,setRows]=useState<ScreeningType[]>([]);
  const [selected,setSelected]=useState<ScreeningType|null>(null);

  const nav=(p:any)=>setPage(p);
  return <div className="min-h-screen bg-[#f5f7fb]">
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between">
        <button onClick={()=>nav("dashboard")} className="flex items-center gap-3"><div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center"><LayoutDashboard size={18}/></div><div className="font-bold tracking-tight">Smart<span className="text-indigo-600">Screen</span></div></button>
        <div className="flex items-center gap-2 text-sm"><button onClick={()=>nav("dashboard")} className="px-3 py-2 text-slate-600 hover:text-slate-900">Dashboard</button><button onClick={()=>nav("screening")} className="px-3 py-2 text-slate-600 hover:text-slate-900">New screening</button></div>
      </div>
    </header>
    {page==="dashboard"&&<Dashboard rows={rows} onNew={()=>nav("screening")} onSelect={r=>{setSelected(r);nav("candidate")}}/>}
    {page==="screening"&&<Screening onDone={(jobId,r)=>{setRows(r);nav("results")}}/>}
    {page==="results"&&<Results rows={rows} onSelect={r=>{setSelected(r);nav("candidate")}}/>}
    {page==="candidate"&&selected&&<CandidateDetails row={selected} onBack={()=>nav("results")}/>}
  </div>
}
