import { useState } from "react";
import UploadZone from "../components/UploadZone";
import { createJob, uploadCandidates, analyze } from "../services/api";

export default function Screening({onDone}: {onDone:(jobId:number, rows:any[])=>void}) {
  const [title,setTitle]=useState(""); const [description,setDescription]=useState("");
  const [files,setFiles]=useState<File[]>([]); const [loading,setLoading]=useState(false); const [error,setError]=useState("");
  const submit=async()=>{setError(""); setLoading(true); try {
    const job=await createJob(title,description); const candidates=await uploadCandidates(files);
    const rows=await analyze(job.id,candidates.map((c:any)=>c.id)); onDone(job.id,rows);
  } catch(e:any){setError(e.message)} finally{setLoading(false)}};
  return <div className="max-w-5xl mx-auto px-6 py-10">
    <div className="mb-8"><div className="text-sm text-indigo-600 font-semibold mb-2">NEW SCREENING</div><h1 className="text-4xl font-bold tracking-tight">Screen candidates</h1><p className="text-slate-500 mt-2">Define the role, add resumes, and let the screening engine rank the candidates.</p></div>
    {error&&<div className="mb-5 bg-rose-50 text-rose-700 border border-rose-200 rounded-2xl px-4 py-3">{error}</div>}
    <div className="bg-white border border-slate-200 rounded-3xl p-6 mb-6">
      <label className="text-sm font-semibold">Job title</label>
      <input className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-200" placeholder="e.g. Machine Learning Engineer" value={title} onChange={e=>setTitle(e.target.value)}/>
      <label className="text-sm font-semibold block mt-5">Job description</label>
      <textarea className="w-full mt-2 border border-slate-200 rounded-xl px-4 py-3 h-56 outline-none focus:ring-2 focus:ring-indigo-200" placeholder="Paste the complete job description..." value={description} onChange={e=>setDescription(e.target.value)}/>
    </div>
    <div className="bg-white border border-slate-200 rounded-3xl p-6"><h2 className="text-xl font-bold mb-4">Resumes</h2><UploadZone files={files} setFiles={setFiles}/></div>
    <div className="flex justify-end mt-6"><button disabled={loading||!title||description.length<20||!files.length} onClick={submit} className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold disabled:opacity-40">{loading?"Analyzing candidates...":"Analyze Candidates"}</button></div>
  </div>
}
