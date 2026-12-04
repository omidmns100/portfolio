import InnerPageHero from "../../components/InnerPageHero";
import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "../../components/ContactForm";
import { SiteIcon } from "../../components/SiteIcons";
import { ProjectsHeader, ProjectsFooter } from "../../components/ProjectsChrome";
import { background } from "../../components/HomeAssets";
import { portfolio } from "../../lib/portfolio";
import { siteCopy } from "../../lib/site-copy";

export const metadata: Metadata = {
  title: "تماس با من | امید منصوری",
  description: "برای مشاوره و شروع همکاری با امید منصوری تماس بگیرید.",
};

const channels = [
  { label: "تماس با شماره اول", text: "0920-4521-543", href: "tel:09204521543", icon: "phone" },
  { label: "تماس با شماره دوم", text: "0990-4521-543", href: "tel:09904521543", icon: "phone" },
  { label: "اینستاگرام", text: "Omidpixelss", href: "https://www.instagram.com/Omidpixelss/", icon: "instagram" },
  { label: "وب‌سایت", text: "Omidpixelss.ir", href: "https://Omidpixelss.ir", icon: "globe" },
] as const;

export default function ContactPage() {
  return (
    <main className="home-page portfolio-archive contact-landing" id="main">
      <a className="skip-link" href="#contact-methods">رفتن به راه‌های تماس</a>
      <ProjectsHeader />
      <InnerPageHero title={siteCopy.contact.title} titleId="contact-page-title" description={siteCopy.contact.description} imageSrc="/GALLERY/heros/CM-HERO.webp" imageAlt="بنر تماس با من" />
      <section className="contact-panels container" id="contact-methods" aria-label="فرم و راه‌های تماس">
        <div className="contact-request form-panel" style={background(portfolio.images.form)}>
          <ContactForm />
        </div>
        <aside className="contact-channels" aria-labelledby="contact-channels-title">
          <Image src="/CM-B/CM-B-LIST.webp" alt="" fill sizes="(max-width: 700px) 100vw, 42vw" className="contact-channels-bg" />
          <div className="contact-channels-content">
            <h2 id="contact-channels-title">راه های تماس با من</h2>
            <div className="contact-channel-list">
              {channels.map((channel) => (
                <a key={channel.href} className="contact-channel-glass" href={channel.href} aria-label={channel.label} target={channel.href.startsWith("http") ? "_blank" : undefined} rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}>
                  <SiteIcon name={channel.icon} />
                  <span dir="ltr">{channel.text}</span>
                </a>
              ))}
            </div>
          </div>
        </aside>
      </section>
      <ProjectsFooter />
    </main>
  );
}
