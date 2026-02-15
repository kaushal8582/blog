export type ExamStatus =
  | "APPLICATION OPEN"
  | "ADMIT CARD OUT"
  | "RESULT DECLARED"
  | "REGISTRATION CLOSED";

export type ExamItem = {
  id: string;
  title: string;
  org: string;
  badge: ExamStatus;
  logoText?: string; // placeholder
  dateLeft?: string; // e.g. "May 26, 2024" OR "July - Aug 2024"
  dateMid?: string; // e.g. "Last Date: Mar 05, 2024"
  dateRight?: string; // e.g. "All India"
  metaLeft?: string; // optional lines for card 2/3
  metaRight?: string;
};
