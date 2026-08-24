type Props = { score: number; size?: "sm" | "lg" }

export default function ScoreIndicator({score, size="sm"}: Props) {
  const cls = score >= 80 ? "text-emerald-600 bg-emerald-50" : score >= 60 ? "text-amber-600 bg-amber-50" : "text-rose-600 bg-rose-50";
  return <div className={`${cls} ${size==="lg"?"text-4xl px-5 py-4":"text-xl px-3 py-2"} rounded-2xl font-bold inline-flex items-center`}>{Math.round(score)}<span className="text-sm ml-1 font-medium">/100</span></div>
}
