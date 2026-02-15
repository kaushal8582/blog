import React from "react";
import { HelpCircle } from "lucide-react";
import SectionTitle from "./SectionTitle";
import StepCard from "./StepCard";

export default function HowToCheck() {
  return (
    <div className="space-y-4">
      <SectionTitle title="How to Check Your Result" icon={<HelpCircle size={18} />} />

      <div className="space-y-4">
        <StepCard
          step={1}
          title="Visit Official Website"
          desc="Navigate to the official SSC portal at ssc.nic.in using your computer or mobile browser."
        />
        <StepCard
          step={2}
          title="Click on 'Result' Tab"
          desc="Find the 'Result' button in the top navigation bar of the homepage."
        />
        <StepCard
          step={3}
          title="Find CGL Result Link"
          desc="Locate the 'CGL' section and click on the result link for '2023 Tier-I'."
        />
        <StepCard
          step={4}
          title="Download PDF & Search Roll No"
          desc="Open the PDF and use 'Ctrl+F' to search for your roll number or name in the list."
        />
      </div>
    </div>
  );
}
