export type TagTone = "blue" | "green" | "orange" | "gray";

export type ResultTag = {
  label: string;
  tone: TagTone;
};

export type ResultAction = {
  label: string;
  variant: "primary" | "outline";
};

export type ResultItem = {
  id: string;
  title: string;
  tags: ResultTag[];
  metaLeft: string;
  metaRight: string;
  actions: ResultAction[];
  /** Slug for result details page. Primary action links to /results/[slug] */
  slug?: string;
};

export type TrendingItem = {
  rank: string; // "01"
  title: string;
  searches: string;
};

export type QuickResource = {
  label: string;
  icon: "file" | "calculator" | "calendar";
};
