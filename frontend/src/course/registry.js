// Reusable "course engine": given course metadata + lesson data, derive
// everything the shared UI needs. Drop in a new lessons array to make a new
// course with the same layout, themes, REPL, search and cheat sheet.

export function buildCourse({
  id,
  name,
  tagline,
  brandMark = "( )",
  storageKey,
  lessons,
  cheatsheet = [],
  // Optional extra <script> URLs to load into the SCI runtime (e.g. Scittle
  // plugins like reagent / re-frame for the web-dev course).
  runtimeScripts = [],
  // Optional Clojure code evaluated once when the runtime is ready
  // (e.g. requiring commonly-used namespaces).
  bootstrapCode = "(require '[clojure.string :as str]) (require '[clojure.set :as set])",
  // Default REPL playground contents.
  replWelcome,
}) {
  const GROUPS = lessons.reduce((acc, lesson, index) => {
    const g = lesson.group || "Lessons";
    let group = acc.find((x) => x.name === g);
    if (!group) {
      group = { name: g, items: [] };
      acc.push(group);
    }
    group.items.push({ ...lesson, index });
    return acc;
  }, []);

  const indexOfLessonId = (lid) => lessons.findIndex((l) => l.id === lid);

  return {
    id,
    name,
    tagline,
    brandMark,
    storageKey: storageKey || `parens_course_${id}`,
    LESSONS: lessons,
    GROUPS,
    indexOfLessonId,
    cheatsheet,
    runtimeScripts,
    bootstrapCode,
    replWelcome,
  };
}
