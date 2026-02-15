import React from "react";
import ExamCard from "./ExamCard";
import type { ExamItem } from "./type";

type Props = { items: ExamItem[] };

export default function ExamList({ items }: Props) {
  return (
    <div className="space-y-4">
      {items.map((x) => (
        <ExamCard key={x.id} item={x} />
      ))}
    </div>
  );
}
