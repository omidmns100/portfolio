import InnerPageHero from "../../components/InnerPageHero";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ProjectsHeader, ProjectsFooter } from "../../components/ProjectsChrome";
import { siteCopy } from "../../lib/site-copy";
import { CopyArticle } from "../../components/WebsiteCopy";

export const metadata: Metadata = { title: "طراحی هویت بصری | امید منصوری", description: "خدمات طراحی هویت بصری و مراحل خلق هویت برند" };
const topics = siteCopy.visualIdentity;
const stages = [
  { number: "مرحله ۱", title: "شناخت برند و\nکشف نیازها", icon: "?" },
  { number: "مرحله ۲", title: "تحقیق و تدوین\nاستراتژی بصری", icon: "⌕" },
  { number: "مرحله ۳", title: "ایده‌پردازی و\nطراحی کانسپت", icon: "♧" },
  { number: "مرحله ۴", title: "توسعه و تکمیل\nهویت بصری", icon: "✒" },
  { number: "مرحله ۵", title: "تدوین راهنمای\nبرند و تحویل نهایی", icon: "⚑" },
];
export default function VisualIdentityPage() {
  return <main className="home-page portfolio-archive visual-identity-page" id="main">
    <a href="#visual-details" className="skip-link">رفتن به توضیحات هویت بصری</a>
    <ProjectsHeader />
    <InnerPageHero title="طراحی هویت بصری" titleId="visual-title" description="هویت بصری فقط یک لوگو نیست؛ مجموعه‌ای هماهنگ از رنگ‌ها، تایپوگرافی، نشانه‌ها و عناصر گرافیکی است که شخصیت برند شما را شکل می‌دهد و باعث می‌شود مخاطب آن را به خاطر بسپارد." imageSrc="/GALLERY/heros/VI-HERO.webp" imageAlt="بنر طراحی هویت بصری" />
    <section className="visual-details container" id="visual-details" aria-label="آشنایی با طراحی هویت بصری">
      <div className="visual-detail-copy">{topics.slice(0, 2).map(topic => <CopyArticle key={topic.title} topic={topic} />)}</div>
      <div className="visual-feature-art"><Image src="/GALLERY/VI-E-BANNER.webp" alt="پوستر آبی هویت بصری با مجسمه و نماد برندهای مختلف" fill sizes="(max-width: 700px) 100vw, 50vw" /></div>
      <div className="visual-detail-copy service-copy-full">{topics.slice(2).map(topic => <CopyArticle key={topic.title} topic={topic} />)}</div>
    </section>
    <section className="visual-process container" aria-labelledby="visual-process-title"><h2 id="visual-process-title">مراحل خلق یک هویت بصری</h2><ol className="visual-process-grid">{stages.map(stage => <li key={stage.number}><span className="visual-step-icon" aria-hidden="true">{stage.icon}</span><span className="visual-step-number">{stage.number}</span><h3>{stage.title}</h3></li>)}</ol></section>
    <section className="visual-consult container" aria-labelledby="visual-consult-title"><h2 id="visual-consult-title">برند شما باید به چه شکلی دیده شود ؟</h2><p>برای ساخت یک هویت بصری ماندگار، از شناخت برند تا طراحی و اجرای جزئیات همراه شما هستم. درباره ایده‌تان با هم صحبت کنیم.</p><Link href="/contact" className="visual-consult-button">ثبت درخواست مشاوره</Link></section>
    <ProjectsFooter />
  </main>;
}
