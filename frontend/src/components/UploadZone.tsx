import { useRef } from "react";
import { UploadCloud } from "lucide-react";

export default function UploadZone({files, setFiles}: {files: File[], setFiles: (f: File[])=>void}) {
  const ref = useRef<HTMLInputElement>(null);
  const add = (list: FileList | null) => { if (!list) return; setFiles([...files, ...Array.from(list)]); };
  return <div className="border-2 border-dashed border-slate-200 rounded-3xl p-8 bg-slate-50 hover:bg-white transition cursor-pointer" onClick={()=>ref.current?.click()}>
    <input ref={ref} type="file" hidden multiple accept=".pdf,.txt" onChange={e=>add(e.target.files)} />
    <div className="flex flex-col items-center text-center">
      <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4"><UploadCloud size={26}/></div>
      <div className="font-semibold text-slate-800">Drop resumes here or browse</div>
      <div className="text-sm text-slate-500 mt-1">PDF and TXT files · multiple files supported</div>
    </div>
    {files.length > 0 && <div className="mt-6 space-y-2">{files.map((f,i)=><div key={i} className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex justify-between" onClick={e=>e.stopPropagation()}><span className="text-sm font-medium truncate">{f.name}</span><button className="text-rose-500 text-xs" onClick={()=>setFiles(files.filter((_,x)=>x!==i))}>Remove</button></div>)}</div>}
  </div>
}
