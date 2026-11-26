import { useEffect, useRef, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { useSiteContent } from "@/context/contentContext";
import { useModal } from "@/context/modalContext";
import { descToHtml, experienceToHtml } from "@/lib/html";

export function TeamMemberModal() {
  const { state, closeTeamMember, openTeamMember } = useModal();
  const { content } = useSiteContent();
  const open = state.type === "team";
  const memberId = open ? state.memberId : null;
  const [detailOpen, setDetailOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDetailOpen(false);
    scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [memberId]);

  const data = memberId ? content.team.members[memberId] : null;
  if (!open || !memberId || !data) return null;

  const descHtml = detailOpen
    ? experienceToHtml(data.experience)
    : descToHtml(data.desc);
  const stats = [
    { value: data.s1, label: "Опыт" },
    { value: data.s2, label: data.s2Lab },
    { value: data.s3, label: data.s3Lab },
  ];
  if (data.extraStat) stats.push(data.extraStat);

  const go = (delta: number) => {
    const idx = content.team.memberOrder.indexOf(memberId);
    const safeIdx = idx === -1 ? 0 : idx;
    const nextId =
      content.team.memberOrder[
        (safeIdx + delta + content.team.memberOrder.length) %
          content.team.memberOrder.length
      ];
    openTeamMember(nextId);
  };

  return (
    <Modal
      open={open}
      onClose={closeTeamMember}
      labelledBy="teamMemberTitle"
      className="modal modal--team-member"
      panelClassName={`tmm-panel${detailOpen ? " tooltip--expanded" : ""}`}
      backdropDataAttr="data-close-team-modal"
      closeDataAttr="data-close-team-modal"
      focusOnTouch
    >
      <button
        type="button"
        className="tmm-close"
        data-close-team-modal
        aria-label="Закрыть"
        onClick={closeTeamMember}
      >
        ×
      </button>
      <header className="tmm-head">
        <div className="tmm-head-text">
          <h3 className="tmm-name" id="teamMemberTitle">
            {data.name}
          </h3>
          <p className="tmm-role mono">{data.role}</p>
        </div>
      </header>
      <div
        className="tmm-scroll"
        ref={scrollRef}
        role="region"
        aria-label={detailOpen ? "Опыт работы" : "Описание и показатели"}
        tabIndex={0}
      >
        <div className="tmm-body">
          <div
            className="tmm-desc"
            dangerouslySetInnerHTML={{ __html: descHtml }}
          />
          {!detailOpen ? (
            <div className={`tmm-stats${data.extraStat ? " tmm-stats--four" : ""}`}>
              {stats.map(({ value, label }) => (
                <article className="tmm-stat" key={label}>
                  <span className="tmm-stat-icon" aria-hidden="true" />
                  <span className="tmm-stat-val">{value}</span>
                  <span className="tmm-stat-lab mono">{label}</span>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      <footer className="tmm-foot">
        <div className="tmm-nav">
          <button
            type="button"
            className="tmm-nav-btn"
            aria-label="Предыдущий участник"
            onClick={() => go(-1)}
          >
            ‹
          </button>
          <button
            type="button"
            className="tmm-nav-btn"
            aria-label="Следующий участник"
            onClick={() => go(1)}
          >
            ›
          </button>
        </div>
        <button
          type="button"
          className="tmm-cta mono"
          aria-expanded={detailOpen}
          onClick={() => {
            setDetailOpen((value) => !value);
            scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
          }}
        >
          {detailOpen ? "Краткое описание" : "Подробнее об опыте"}
        </button>
      </footer>
    </Modal>
  );
}
