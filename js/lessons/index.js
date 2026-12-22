import c001 from "./c001.js";
import c002 from "./c002.js";
import c003 from "./c003.js";
import c004 from "./c004.js";
import c005 from "./c005.js";
import c006 from "./c006.js";
import c007 from "./c007.js";
import c008 from "./c008.js";

export const lessons = [c001, c002, c003, c004, c005, c006, c007, c008];

export const getLesson = (id) => lessons.find((x) => x.id === id) || c008;
