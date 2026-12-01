import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectsHeader, ProjectsFooter } from "../../../components/ProjectsChrome";
import { archiveWorks } from "../../../lib/archive-works";
import { findProjectDetail, orderProjectMockups, projectDetails } from "../../../lib/project-details";
import styles from "./project-detail.module.css";

const fullSizes = "(max-width: 700px) calc(100vw - 24px), (max-width: 1000px) calc(100vw - 48px), (max-width: 1376px) calc(100vw - 96px), 1280px";
const halfSizes = "(max-width: 700px) calc(50vw - 17px), (max-width: 1000px) calc(50vw - 33px), (max-width: 1376px) calc(50vw - 58px), 630px";
const finalSizes = `(max-width: 480px) calc(100vw - 24px), ${halfSizes}`;

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  const slugs = new Set([
    ...archiveWorks.map(work => work.slug),
    ...projectDetails.flatMap(project => [project.slug, ...project.aliases]),
  ]);
  return Array.from(slugs, slug => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const title = findProjectDetail(slug)?.title ?? archiveWorks.find(work => work.slug === slug)?.title;
  return { title: title ? `${title} | امید منصوری` : "نمونه‌کار پیدا نشد" };
}

function Artwork({ image, alt, sizes = fullSizes, logo = false }: {
  image: StaticImageData; alt: string; sizes?: string; logo?: boolean;
}) {
  return (
    <div className={`${styles.artwork} ${logo ? styles.logo : ""} project-single-reveal`}>
      <Image src={image} alt={alt} sizes={sizes} quality={90} loading="lazy" className={styles.image} />
    </div>
  );
}

function Consultation() {
  return (
    <section className="visual-consult container" aria-labelledby="project-consult-title">
      <h2 id="project-consult-title">برند شما باید به چه شکلی دیده شود ؟</h2>
      <p>اگر برای برندتان به دنبال یک هویت بصری متمایز و یکپارچه هستید، خوشحال می‌شوم درباره ایده‌ها و نیازهای پروژه‌تان با هم صحبت کنیم.</p>
      <Link href="/contact" className="visual-consult-button">ثبت درخواست مشاوره</Link>
    </section>
  );
}

export default async function ProjectDetail({ params }: PageProps) {
  const { slug } = await params;
  const project = findProjectDetail(slug);
  const archiveWork = archiveWorks.find(work => work.slug === slug);
  if (!project && !archiveWork) notFound();

  // Keep existing archive entries without a supplied gallery usable.
  if (!project) {
    if (!archiveWork) notFound();
    return (
      <main className="home-page portfolio-archive" id="main">
        <ProjectsHeader />
        <article className="archive-detail container">
          <Link className="archive-back" href="/projects">← بازگشت به نمونه‌کارها</Link>
          <h1>{archiveWork.title}</h1>
          <div className="archive-detail-image"><Image src={archiveWork.image} alt={archiveWork.title} fill sizes="(max-width: 700px) 100vw, 900px" /></div>
          <p>جزئیات و تصاویر بیشتر این پروژه به‌زودی اضافه می‌شود.</p>
        </article>
        <Consultation />
        <ProjectsFooter />
      </main>
    );
  }

  const gallery = orderProjectMockups(project.mockups);

  return (
    <main className="home-page portfolio-archive" id="main">
      <a href="#project-story" className="skip-link">رفتن به توضیحات پروژه</a>
      <ProjectsHeader />
      <article className={`container ${styles.detail}`} aria-labelledby="project-title">
        <div className={`${styles.artwork} ${styles.header}`}>
          <Image src={project.header} alt={`بنر پروژه ${project.title}`} sizes={fullSizes} quality={90} preload className={styles.image} />
        </div>
        <section className={styles.story} id="project-story" aria-labelledby="project-title">
          <h1 id="project-title">طراحی هویت بصری {project.title}</h1>
          <p>در این صفحه مجموعه‌ای از طرح‌ها و نمایش کاربردهای هویت بصری «{project.title}» را می‌بینید. تصاویر زیر جزئیات بصری این نمونه‌کار را نشان می‌دهند. توضیحات تکمیلی پروژه به‌زودی اضافه می‌شود.</p>
        </section>
        <section className={styles.gallery} aria-label={`تصاویر پروژه ${project.title}`}>
          <Artwork image={gallery.first} alt={`موکاپ اصلی ${project.title}`} />
          <div className={styles.pair}>
            {project.logos.map((image, index) => (
              <Artwork key={image.src} image={image} alt={`نسخه ${index + 1} لوگوی ${project.title}`} sizes={halfSizes} logo />
            ))}
          </div>
          {gallery.panoramic.map((image, index) => (
            <Artwork key={image.src} image={image} alt={`موکاپ افقی ${index + 1} پروژه ${project.title}`} />
          ))}
          <div className={`${styles.pair} ${styles.finalPair}`}>
            {gallery.final.map((image, index) => (
              <Artwork key={image.src} image={image} alt={`تصویر تکمیلی ${index + 1} پروژه ${project.title}`} sizes={finalSizes} />
            ))}
          </div>
        </section>
      </article>
      <Consultation />
      <ProjectsFooter />
    </main>
  );
}
