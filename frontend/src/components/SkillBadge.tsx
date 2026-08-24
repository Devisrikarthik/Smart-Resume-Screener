export default function SkillBadge({children, muted=false}: {children: React.ReactNode, muted?: boolean}) {
  return <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium mr-1 mb-1 ${muted ? "bg-slate-100 text-slate-500" : "bg-indigo-50 text-indigo-700"}`}>{children}</span>
}
