import { useEffect, useRef, useState } from "react";
import { assetUrl } from "@/lib/assetUrl";
import "@/styles/project-film.css";

const filmUrl = assetUrl("media/cnk-2026/film.mp4");
const posterUrl = assetUrl("media/cnk-2026/poster.webp");

export function ProjectFilm() {
  const player = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (started) player.current?.focus({ preventScroll: true });
  }, [started]);

  function startFilm() {
    const video = player.current;
    if (!video) return;
    video.src = filmUrl;
    setStarted(true);
    // Keep play() inside the user gesture for mobile browsers.
    void video.play().catch(() => {
      if (video.error) setFailed(true);
    });
  }

  return (
    <section className="section project-film" id="film" aria-labelledby="film-title">
      <div className="project-film__inner">
        <div className="project-film__heading">
          <h2 className="section-title" id="film-title">ЦНК 2026</h2>
          <span className="project-film__duration mono" aria-label="4 минуты">04:00</span>
        </div>
        <p className="project-film__description" id="film-description">
          «Одна земля — много культур» — видеоролик о народах, для которых Кубань стала общим домом.
        </p>
        <div className="project-film__frame">
          <video
            ref={player}
            hidden={!started}
            controls
            playsInline
            preload="none"
            poster={started ? posterUrl : undefined}
            aria-labelledby="film-title"
            aria-describedby="film-description"
            tabIndex={started ? 0 : -1}
            onError={() => setFailed(true)}
          />
          {!started && (
            <button type="button" className="project-film__cover" onClick={startFilm} aria-label="Смотреть фильм «ЦНК 2026»">
              <img src={posterUrl} alt="" width="1280" height="720" loading="lazy" decoding="async" />
              <span className="project-film__action">
                <span className="project-film__play" aria-hidden="true">▶</span>
                Смотреть фильм
              </span>
            </button>
          )}
        </div>
        {failed && (
          <p role="status" className="project-film__error">
            Не удалось воспроизвести фильм. <a href={filmUrl}>Открыть MP4 отдельно</a>
          </p>
        )}
      </div>
    </section>
  );
}
