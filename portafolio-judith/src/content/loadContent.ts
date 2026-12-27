import { defaultContent } from "./defaults";
import { sanityDataset, sanityProjectId } from "./sanityConfig";
import type { SiteContent } from "./types";

const API_VERSION = "2026-12-01";
const TIMEOUT_MS = 4000;

// trim=auto quita el margen transparente de cada imagen de proyecto, para que
// todas queden alineadas y del mismo tamaño aunque se exporten distinto.
const query = `{
  "profile": *[_id == "profile"][0]{
    greeting, greetingEs, headline, headlineEs, aboutTitle, aboutTitleEs,
    "about": coalesce(about, []), aboutEs
  },
  "resume": *[_id == "resume"][0]{
    name, headline, headlineEs, location, phone, email, linkedin, github,
    "pdfs": {
      "en": pdf.asset->url + "?dl=",
      "es": pdfEs.asset->url + "?dl="
    },
    "summary": coalesce(summary, []), summaryEs,
    "experience": coalesce(experience[]{
      company, companyEs, role, roleEs, date, dateEs, link, doc,
      "description": coalesce(description, []), descriptionEs
    }, []),
    "projects": coalesce(projects[]{
      title, titleEs, date, dateEs, description, descriptionEs,
      technologies, technologiesEs, link
    }, []),
    "education": coalesce(education[]{
      school, degree, degreeEs, detail, detailEs, dates, datesEs
    }, []),
    "achievements": coalesce(achievements[]{year, text, textEs}, []),
    "skills": coalesce(skills[]{title, titleEs, skills, skillsEs}, [])
  },
  "courses": *[_id == "courses"][0]{
    "items": coalesce(items[]{
      title, titleEs,
      "image": image.asset->url + "?w=800&fit=max&auto=format",
      "pdf": pdf.asset->url
    }, [])
  }.items,
  "projects": *[_id == "projects"][0]{
    "items": coalesce(items[]{
      title, titleEs,
      "image": image.asset->url + "?trim=auto&w=800&fit=max&auto=format",
      demo, github, doc, description, descriptionEs,
      "technologies": coalesce(technologies, [])
    }, [])
  }.items,
  "tools": *[_id == "tools"][0]{
    "items": coalesce(items[]{
      name, level, "projects": coalesce(projects, []), projectsEs
    }, [])
  }.items
}`;

type SanityContent = { [K in keyof SiteContent]: SiteContent[K] | null };

export const loadContent = async (): Promise<SiteContent> => {
  if (!sanityProjectId) return defaultContent;

  const url = `https://${sanityProjectId}.apicdn.sanity.io/v${API_VERSION}/data/query/${sanityDataset}?query=${encodeURIComponent(query)}`;

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) throw new Error(`Sanity respondió ${response.status}`);

    const { result } = (await response.json()) as { result: SanityContent };

    // Una sección que todavía no existe en Sanity usa su contenido de respaldo.
    return {
      profile: result.profile ?? defaultContent.profile,
      resume: result.resume ?? defaultContent.resume,
      courses: result.courses ?? defaultContent.courses,
      projects: result.projects ?? defaultContent.projects,
      tools: result.tools ?? defaultContent.tools,
    };
  } catch (error) {
    console.error("No se pudo leer el contenido de Sanity:", error);
    return defaultContent;
  }
};
