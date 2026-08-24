export type Candidate = {
  id: number; name: string; email?: string | null; phone?: string | null;
  location?: string | null; resume_filename: string; extracted: any;
}

export type Job = { id: number; title: string; description: string }

export type Screening = {
  id: number; candidate_id: number; job_id: number; candidate_name: string;
  overall_score: number; classification: string; skills_score: number;
  experience_score: number; responsibility_score: number; education_score: number;
  projects_score: number; matching_skills: string[]; missing_skills: string[];
  justification: string; recommendation: string;
}
