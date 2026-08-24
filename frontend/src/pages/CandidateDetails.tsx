import ScoreIndicator from "../components/ScoreIndicator";
import SkillBadge from "../components/SkillBadge";
import type { Screening } from "../types";

export default function CandidateDetails({row,onBack}:{row:Screening,onBack:()=>void}) {
  const metrics=[["Skills",row.skills_score],["Experience",row.experience_score],["Responsibilities",row.responsibility_score],["Education",row.education_score],["Projects",row.projects_score]];
  return <div className="max-w-5xl mx-auto px-6 py-10">
    <button onClick={onBack} className="text-sm text-slate-500 hover:text-slate-900 mb-6">← Back to results</button>
    <div className="bg-white border border-slate-200 rounded-3xl p-7 mb-6 flex justify-between gap-6 flex-wrap"><div><div className="text-sm text-indigo-600 font-semibold">CANDIDATE</div><h1 className="text-4xl font-bold mt-1">{row.candidate_name}</h1><p className="text-slate-500 mt-2">{row.recommendation}</p></div><ScoreIndicator score={row.overall_score} size="lg"/></div>
    <div className="grid lg:grid-cols-2 gap-6">
      <section className="bg-white border border-slate-200 rounded-3xl p-6"><h2 className="text-xl font-bold mb-5">Match analysis</h2>{metrics.map(([name,value])=><div key={name} className="mb-5"><div className="flex justify-between text-sm mb-2"><span className="font-medium">{name}</span><span className="font-semibold">{Math.round(value as number)}/100</span></div><div className="h-2 rounded-full bg-slate-100 overflow-hidden"><div className="h-full bg-indigo-500 rounded-full" style={{width:`${value}%`}}/></div></div>)}</section>
      <section className="bg-white border border-slate-200 rounded-3xl p-6"><h2 className="text-xl font-bold mb-4">AI justification</h2><p className="text-slate-600 leading-7">{row.justification}</p><div className="mt-6"><h3 className="font-semibold mb-2">Matching skills</h3>{row.matching_skills.map(s=><SkillBadge key={s}>{s}</SkillBadge>)}</div><div className="mt-5"><h3 className="font-semibold mb-2">Missing / weak skills</h3>{row.missing_skills.length?row.missing_skills.map(s=><SkillBadge muted key={s}>{s}</SkillBadge>):<span className="text-sm text-slate-500">No major gaps identified.</span>}</div></section>
    </div>
  </div>
}
