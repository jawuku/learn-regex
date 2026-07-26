import { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { useCourse } from "../context/CourseContext";
import { Trophy, ArrowRight, X, Sparkles } from "lucide-react";
import { debug } from "../lib/log";

// A small, dismissible celebration shown once when a learner completes every
// lesson in the current course. If a follow-on course exists, it offers a
// one-click continue.
export function CourseComplete({ nextCourse, onSwitchCourse }) {
  const { progress } = useApp();
  const { LESSONS, name, storageKey } = useCourse();
  const [open, setOpen] = useState(false);

  const doneCount = LESSONS.filter((l) => progress[l.id]?.done).length;
  const allDone = LESSONS.length > 0 && doneCount === LESSONS.length;
  const celebratedKey = `${storageKey}__celebrated`;

  useEffect(() => {
    if (allDone) {
      let already = false;
      try {
        already = localStorage.getItem(celebratedKey) === "1";
      } catch (e) {
        debug("CourseComplete: could not read celebrated flag", e);
      }
      if (!already) {
        setOpen(true);
        try {
          localStorage.setItem(celebratedKey, "1");
        } catch (e) {
          debug("CourseComplete: could not persist celebrated flag", e);
        }
      }
    } else {
      // Progress dropped below 100% (e.g. reset) — allow the celebration again.
      try {
        localStorage.removeItem(celebratedKey);
      } catch (e) {
        debug("CourseComplete: could not clear celebrated flag", e);
      }
    }
  }, [allDone, celebratedKey]);

  if (!open) return null;

  return (
    <div className="celebrate-overlay" data-testid="course-complete" role="dialog" aria-modal="true">
      <div className="celebrate-scrim" onClick={() => setOpen(false)} />
      <div className="celebrate-card">
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, i) => (
            <span
              key={i}
              className={`confetti-bit c${i % 6}`}
              style={{ left: `${(i * 3.6) % 100}%`, animationDelay: `${(i % 9) * 0.11}s` }}
            />
          ))}
        </div>

        <button
          className="celebrate-close"
          onClick={() => setOpen(false)}
          data-testid="course-complete-close"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        <div className="celebrate-badge">
          <Trophy size={30} />
        </div>
        <h2 className="celebrate-title">Course complete!</h2>
        <p className="celebrate-sub">
          You finished <strong>{name}</strong> — all {LESSONS.length} lessons done. Beautiful work.
        </p>

        {nextCourse ? (
          <button
            className="celebrate-cta"
            data-testid="course-complete-next"
            onClick={() => {
              setOpen(false);
              if (onSwitchCourse) onSwitchCourse(nextCourse.id);
            }}
          >
            <Sparkles size={16} /> Continue to “{nextCourse.name} — {nextCourse.tagline}”
            <ArrowRight size={16} />
          </button>
        ) : (
          <button
            className="celebrate-cta"
            data-testid="course-complete-done"
            onClick={() => setOpen(false)}
          >
            Keep exploring
          </button>
        )}
      </div>
    </div>
  );
}

export default CourseComplete;
