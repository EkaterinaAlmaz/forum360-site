import { useSiteContent } from "@/context/contentContext";
import { useModal } from "@/context/modalContext";
import { assetUrl } from "@/lib/assetUrl";
import type { MemberId } from "@/types/member";

const portraits: Partial<Record<MemberId, { src: string; width: number; height: number }>> = {
  ekaterina: { src: assetUrl("assets/team/portraits/ekaterina.webp"), width: 990, height: 1080 },
  darya: { src: assetUrl("assets/team/portraits/darya.webp"), width: 640, height: 640 },
  anastasia: { src: assetUrl("assets/team/portraits/anastasia.webp"), width: 1028, height: 1080 },
};

export function TeamSpread() {
  const { content } = useSiteContent();
  const { openTeamMember } = useModal();
  const { members, memberOrder } = content.team;

  return (
    <div className="team-spread">
      {memberOrder.map((id) => {
        const member = members[id];
        const portrait = portraits[id];
        return (
          <button
            key={id}
            className="team-spread__member"
            data-member={id}
            type="button"
            aria-haspopup="dialog"
            onClick={() => openTeamMember(id)}
          >
            <span className="team-spread__portrait">
              <img
                src={portrait?.src ?? member.photo}
                width={portrait?.width}
                height={portrait?.height}
                alt=""
                loading="lazy"
                decoding="async"
              />
            </span>
            <span className="team-spread__caption">
              <span className="team-spread__name">{member.name}</span>
              <span className="team-spread__role">{member.role}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
