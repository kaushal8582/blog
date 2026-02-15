export type DocItem = {
  id: string;
  title: string;
  kind: "pdf" | "list" | "table";
  action: "download" | "view";
};

export type RelatedItem = {
  id: string;
  category: string;
  title: string;
  time: string;
};

export type CutoffRow = {
  category: string;
  cutoff: string;
  candidates: string;
};
