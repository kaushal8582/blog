import React from "react";
import ImportantDocsCard from "./ImportantDocCard";
import RelatedResultsCard from "./RelatedResultCard";
import WhatsAppJoinCard from "./WatsappCardJoin";

export default function Sidebar() {
  return (
    <>
      <ImportantDocsCard />
      <RelatedResultsCard />
      <WhatsAppJoinCard />
    </>
  );
}
