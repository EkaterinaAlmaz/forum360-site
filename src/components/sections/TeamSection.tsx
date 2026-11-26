import { TeamSpread } from "@/components/team/TeamSpread";
import { Reveal } from "@/components/ui/Reveal";
import { useSiteContent } from "@/context/contentContext";
import { assetUrl } from "@/lib/assetUrl";

export function TeamSection() {
  const { content } = useSiteContent();

  return (
    <section className="section team-section team-section--spread" id="team" aria-labelledby="team-title">
      <div className="team-spread-heading">
        <h2 id="team-title">
          {content.team.title}
        </h2>
        <svg className="team-spread-mark" viewBox="450 524 91 43" aria-hidden="true">
          <image href={assetUrl("assets/team/team-center.svg")} width="1000" height="1000" />
        </svg>
      </div>
      <Reveal>
        <TeamSpread />
      </Reveal>
    </section>
  );
}
