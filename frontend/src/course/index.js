import { regexCourse } from "./regexCourse";

// This project hosts a single course. The sidebar course-switcher automatically
// hides when there is only one course. To add more courses later, create another
// buildCourse(...) module and add it to this list.
export const COURSES = [regexCourse];

export const DEFAULT_COURSE_ID = "regex";

export function getCourseById(id) {
  return COURSES.find((c) => c.id === id) || regexCourse;
}
