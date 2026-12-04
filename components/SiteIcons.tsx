const socialNames = ["instagram", "telegram", "linkedin", "email"] as const;
type SocialName = (typeof socialNames)[number];
type IconName = SocialName | "phone" | "globe" | "mail" | "chevron";

const socialLabels: Record<SocialName, string> = {
  instagram: "اینستاگرام",
  telegram: "تلگرام",
  linkedin: "لینکدین",
  email: "ایمیل",
};

/** Decorative SVG artwork; the surrounding control supplies its accessible name. */
export function SiteIcon({ name }: { name: IconName }) {
  return <span aria-hidden="true" className={`site-icon site-icon--${name}`} />;
}

/** The same supplied social icons on the home page and every interior page. */
export function FooterSocials({ socials }: { socials: Record<SocialName, string> }) {
  return (
    <div className="socials">
      {socialNames.map(name => socials[name] ? (
        <a key={name} href={socials[name]} className="social-link" aria-label={socialLabels[name]}>
          <SiteIcon name={name} />
        </a>
      ) : (
        <button key={name} type="button" className="social-link" disabled aria-label={`${socialLabels[name]}؛ به‌زودی`}>
          <SiteIcon name={name} />
        </button>
      ))}
    </div>
  );
}
