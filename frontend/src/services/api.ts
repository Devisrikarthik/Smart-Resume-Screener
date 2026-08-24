const API = "http://localhost:8000/api";

export async function createJob(title: string, description: string) {
  const r = await fetch(`${API}/jobs`, { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({title, description}) });
  if (!r.ok) throw new Error((await r.json()).detail || "Unable to create job");
  return r.json();
}

export async function uploadCandidates(files: File[]) {
  const form = new FormData();
  files.forEach(f => form.append("files", f));
  const r = await fetch(`${API}/candidates/upload`, { method: "POST", body: form });
  if (!r.ok) throw new Error((await r.json()).detail || "Unable to upload candidates");
  return r.json();
}

export async function analyze(jobId: number, candidateIds: number[]) {
  const r = await fetch(`${API}/screenings/analyze`, { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify({job_id: jobId, candidate_ids: candidateIds}) });
  if (!r.ok) throw new Error((await r.json()).detail || "Analysis failed");
  return r.json();
}

export async function getResults(jobId: number) {
  const r = await fetch(`${API}/screenings/${jobId}`);
  if (!r.ok) throw new Error("Unable to load results");
  return r.json();
}
