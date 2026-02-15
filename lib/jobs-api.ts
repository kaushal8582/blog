import { api } from "./api";

export type JobOrganization = {
  _id: string;
  name: string;
  shortName?: string;
  slug?: string;
  logoUrl?: string;
  website?: string;
};

export type Job = {
  _id: string;
  slug: string;
  title: string;
  organization: JobOrganization | string;
  jobCategory: string;
  totalVacancies?: number | null;
  employmentType: string;
  location?: string;
  description?: string;
  vacancies?: Array<{ postName: string; department?: string; gradePay?: string; order?: number }>;
  importantDates?: Array<{ label: string; date: string; order?: number }>;
  links?: Array<{ label: string; url: string; order?: number }>;
  feeStructure?: {
    genObcEws?: string;
    scStPh?: string;
    female?: string;
    paymentMethods?: string;
  };
  status: string;
  publishedAt?: string | null;
  applicationDeadline?: string | null;
  createdAt?: string;
  updatedAt?: string;
};

export type JobsListParams = {
  status?: string;
  organization?: string;
  jobCategory?: string;
  search?: string;
  page?: number;
  limit?: number;
};

export type JobsListResponse = {
  data: Job[];
  total: number;
  page: number;
  limit: number;
};

function buildQuery(params: JobsListParams): string {
  const sp = new URLSearchParams();
  if (params.status) sp.set("status", params.status);
  if (params.organization) sp.set("organization", params.organization);
  if (params.jobCategory) sp.set("jobCategory", params.jobCategory);
  if (params.search) sp.set("search", params.search);
  if (params.page != null) sp.set("page", String(params.page));
  if (params.limit != null) sp.set("limit", String(params.limit));
  const q = sp.toString();
  return q ? `?${q}` : "";
}

export async function getJobs(params: JobsListParams = {}): Promise<JobsListResponse> {
  return api<JobsListResponse>(`/jobs${buildQuery(params)}`);
}

type OneResponse = { data: Job };

export async function getJobBySlug(slug: string): Promise<Job> {
  const res = await api<OneResponse>(`/jobs/slug/${encodeURIComponent(slug)}`);
  return res.data;
}
