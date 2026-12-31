import data from "../generated/catalog.json";
import home from "../content/home.json";
import { examSchedules } from "./exam-portions";
import science from "../content/exams/grade-9-science.json";
import type { Chapter, Exam } from "./types";
export const chapters = data as Chapter[];
export const summary = chapters.map(
  ({ html, markdown, source, text, ...c }) => c,
);
export const homeConfig = home;
export const official: Exam[] = [...examSchedules, science];
