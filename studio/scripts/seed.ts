// Carga en Sanity el contenido actual del sitio, una sola vez.
// Uso: npm run seed (después de npx sanity login)
// No sobrescribe: si una sección ya existe en Sanity, la deja como está.
import { createReadStream } from "node:fs";
import path from "node:path";
import { getCliClient } from "sanity/cli";
import { defaultContent } from "../../portafolio-judith/src/content/defaults.ts";

const client = getCliClient({ apiVersion: "2026-12-01" });
const publicDir = path.resolve(process.cwd(), "../portafolio-judith/public");

const upload = async (kind: "image" | "file", url?: string) => {
  if (!url) return undefined;
  const asset = await client.assets.upload(
    kind,
    createReadStream(path.join(publicDir, url)),
    { filename: path.basename(url) },
  );
  console.log(`  subido ${url}`);
  return { _type: kind, asset: { _type: "reference", _ref: asset._id } };
};

const withKeys = <T extends object>(type: string, items: T[]) =>
  items.map((item, index) => ({
    _type: type,
    _key: `${type}-${index}`,
    ...item,
  }));

const { profile, resume, courses, projects, tools } = defaultContent;
const { pdfs, ...resumeFields } = resume;

const sections: Record<string, () => Promise<object>> = {
  profile: async () => profile,
  resume: async () => ({
    ...resumeFields,
    pdf: await upload("file", pdfs.en ?? undefined),
    pdfEs: await upload("file", pdfs.es ?? undefined),
    experience: withKeys("job", resume.experience),
    projects: withKeys("resumeProject", resume.projects),
    education: withKeys("school", resume.education),
    achievements: withKeys("achievement", resume.achievements),
    skills: withKeys("skillGroup", resume.skills),
  }),
  courses: async () => {
    const items = [];
    for (const course of courses) {
      items.push({
        ...course,
        image: await upload("image", course.image),
        pdf: await upload("file", course.pdf),
      });
    }
    return { items: withKeys("course", items) };
  },
  projects: async () => {
    const items = [];
    for (const project of projects) {
      items.push({ ...project, image: await upload("image", project.image) });
    }
    return { items: withKeys("project", items) };
  },
  tools: async () => ({ items: withKeys("tool", tools) }),
};

for (const [id, build] of Object.entries(sections)) {
  const existing = await client.fetch<number>(
    "count(*[_id in [$id, 'drafts.' + $id]])",
    { id },
    { perspective: "raw" },
  );
  if (existing > 0) {
    console.log(`${id}: ya existe, no se modifica`);
    continue;
  }
  await client.createIfNotExists({ _id: id, _type: id, ...(await build()) });
  console.log(`${id}: listo`);
}
