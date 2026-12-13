import c001 from "./c001.js";
import c002 from "./c002.js";
import c003 from "./c003.js";

export const lessons = [c001, c002, c003];

export const getLesson = (id) => lessons.find((x) => x.id === id) || c003;
