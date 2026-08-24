import ScoreIndicator from "./ScoreIndicator";
import SkillBadge from "./SkillBadge";
import type { Screening } from "../types";

export default function CandidateTable({rows, onSelect}: {rows: Screening[], onSelect:(r:Screening)=>void}) {
  return <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden">
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-200"><tr>{["Candidate","Match","Skills","Status","Action"].map(x=><th key={x} className="px-5 py-4 text-xs uppercase tracking-wide text-slate-500">{x}</th>)}</tr></thead>
        <tbody>{rows.map(r=><tr key={r.id} className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer" onClick={()=>onSelect(r)}>
          <td className="px-5 py-4"><div className="font-semibold">{r.candidate_name}</div><div className="text-xs text-slate-500 mt-1">{r.recommendation}</div></td>
          <td className="px-5 py-4"><ScoreIndicator score={r.overall_score}/></td>
          <td className="px-5 py-4 max-w-xs">{r.matching_skills.slice(0,4).map(s=><SkillBadge key={s}>{s}</SkillBadge>)}</td>
          <td className="px-5 py-4 text-sm font-medium">{r.classification}</td>
          <td className="px-5 py-4 text-indigo-600 text-sm font-semibold">View →</td>
        </tr>)}</tbody>
      </table>
    </div>
  </div>
}
