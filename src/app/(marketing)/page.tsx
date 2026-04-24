import { MarketingHero } from "@/components/hero";
import {
  CtaSection,
  OutcomeSection,
  ProblemSection,
  ProofSection,
  SystemPipelineSection,
} from "@/components/sections";

export default function Page() {
  return (
    <main>
      <MarketingHero />
      <ProblemSection />
      <SystemPipelineSection />
      <OutcomeSection />
      <ProofSection />
      <CtaSection />
    </main>
  );
}
