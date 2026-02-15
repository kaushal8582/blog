export type MajorCategory = {
  id: string;
  title: string;
  subtitle: string;
  filesCount: number;
  tone: "orange" | "blue" | "green" | "red";
};

export type UpdateTag = "REVISED" | "NEW UPDATE" | "TRENDING" | "UPDATED";

export type RecentUpdate = {
  id: string;
  tag: UpdateTag;
  title: string;
  meta: string;
  time: string;
};

export type OtherCategory = {
  id: string;
  title: string;
  meta: string;
};
