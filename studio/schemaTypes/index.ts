import { courses } from "./courses";
import { profile } from "./profile";
import { projects } from "./projects";
import { resume } from "./resume";
import { tools } from "./tools";

export const schemaTypes = [resume, courses, projects, tools, profile];

// Orden del menú del panel. Cada sección es un documento cuyo id es su tipo.
export const sections = schemaTypes.map(({ name, title, icon }) => ({
  id: name,
  title: title ?? name,
  icon,
}));
