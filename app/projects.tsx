import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "alfa", name: "ALFA PLAST", type: "SCHÜCO PVC SYSTEMS",
    url: "https://www.alfaplast.mk/",
    summary: {
      SQ: "Prezantim i sistemeve PVC dhe zgjidhjeve për dritare e dyer.",
      EN: "A showcase for PVC systems and window and door solutions.",
      MK: "Презентација на ПВЦ системи и решенија за прозорци и врати.",
    },
  },
  {
    id: "besa", name: "BESA PAN", type: "ALUMINIUM ENTRANCE DOORS",
    url: "https://www.besapan.mk/",
    summary: {
      SQ: "Prezantim i koleksionit të dyerve hyrëse prej alumini.",
      EN: "A showcase for a collection of aluminium entrance doors.",
      MK: "Презентација на колекција алуминиумски влезни врати.",
    },
  },
  {
    id: "lani", name: "LANI KOMPANI", type: "WINDOWS · DOORS · FACADES",
    url: "https://www.lanikompani.com/",
    summary: {
      SQ: "Webfaqe me katalog për dritare, dyer dhe fasada.",
      EN: "A website and catalog for windows, doors, and façades.",
      MK: "Веб-страница и каталог за прозорци, врати и фасади.",
    },
  },
  {
    id: "culi", name: "CULI AUTO TRANSPORT", type: "INTERNATIONAL VEHICLE TRANSPORT",
    url: "https://culiautotransport.vercel.app",
    summary: {
      SQ: "Webfaqe për shërbimet e transportit ndërkombëtar të automjeteve.",
      EN: "A website for an international vehicle transport service.",
      MK: "Веб-страница за меѓународен превоз на возила.",
    },
  },
  {
    id: "alija", name: "ALIJA KOMERC", type: "INVOICING SOFTWARE",
    summary: {
      SQ: "Aplikacion biznesi për krijimin dhe menaxhimin e faturave.",
      EN: "A business application for creating and managing invoices.",
      MK: "Деловна апликација за креирање и управување со фактури.",
    },
  },
] as const;

const labels = {
  SQ: { visit: "Shiko webfaqen", demo: "Hap pamjen me të dhëna demo" },
  EN: { visit: "Visit website", demo: "View demo screenshot" },
  MK: { visit: "Посети ја веб-страницата", demo: "Прикажи слика со демо податоци" },
};

type Project = (typeof projects)[number];

function ProjectScreen({ project, mobile }: { project: Project; mobile: boolean }) {
  return <img src={`/projects/${project.id}-${mobile ? "mobile" : "desktop"}.webp`} width={mobile ? 390 : 800} height={mobile ? 780 : 500} loading="lazy" alt="" />;
}

export function ProjectCards({ lang }: { lang: keyof typeof labels }) {
  const t = labels[lang];

  return (
    <div className="portfolioCards">
      {projects.map(project => (
        <article className={`portfolioCard portfolioCard--${project.id}`} key={project.id}>
          <div className="portfolioVisual" aria-hidden="true">
            <div className="portfolioMonitor">
              <div className="portfolioScreen"><ProjectScreen project={project} mobile={false} /></div>
            </div>
            {project.id !== "alija" && (
              <div className="portfolioPhone">
                <div className="portfolioScreen"><ProjectScreen project={project} mobile /></div>
              </div>
            )}
          </div>
          <div className="portfolioInfo">
            <p className="portfolioType">{project.type}</p>
            <h3>{project.name}</h3>
            <p className="portfolioDescription">{project.summary[lang]}</p>
            {project.id === "alija" && <a className="portfolioLink" href="/projects/alija-desktop.webp">{t.demo} <ArrowUpRight size={17} aria-hidden="true" /></a>}
            {"url" in project && (
              <a href={project.url} className="portfolioLink" aria-label={`${t.visit} — ${project.name}`}>
                {t.visit} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
