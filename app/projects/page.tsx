import InnerPageHero from "../../components/InnerPageHero";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ProjectsHeader, ProjectsFooter } from "../../components/ProjectsChrome";
import { archiveWorks } from "../../lib/archive-works";
import { siteCopy } from "../../lib/site-copy";

export const metadata: Metadata = { title: "نمونه‌کارهای من | امید منصوری", description: "مجموعه نمونه‌کارهای طراحی هویت بصری، برندینگ و طراحی گرافیک امید منصوری" };
const works = archiveWorks;
export default function ProjectsPage() {
  return <main className="home-page portfolio-archive" id="main"><a href="#works" className="skip-link">رفتن به نمونه‌کارها</a><ProjectsHeader /><InnerPageHero title={siteCopy.projects.title} titleId="archive-title" description={siteCopy.projects.description} imageSrc="/GALLERY/heros/WS-HERO.webp" imageAlt="بنر هنری صفحه نمونه‌کارها" /><section className="archive-gallery container" id="works" aria-label="گالری نمونه‌کارها"><div className="archive-grid">{works.map((work) => <Link key={work.slug} href={work.href} className="archive-card" aria-label={`مشاهده نمونه‌کار ${work.title}`}><Image src={work.image} alt={`نمونه‌کار ${work.title}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1200px) 46vw, 580px" quality={85} /></Link>)}</div></section><ProjectsFooter /></main>;
}
