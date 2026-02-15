import React from "react";
import type { Job } from "@/lib/jobs-api";
import OfficialLinksCard from "./OfficalLinkCard";
import RelatedJobsCard from "./RelatedJobCard";
import ShareWithFriendsCard from "./ShareWithFriendCard";

export default function Sidebar({ job }: { job?: Job | null }) {
  return (
    <>
      <OfficialLinksCard job={job} />
      <RelatedJobsCard />
      <ShareWithFriendsCard />
    </>
  );
}
