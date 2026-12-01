import type { StaticImageData } from "next/image";

import ajiluxHeader from "../public/WS/heads web/ajilux head.webp";
import ajiluxMockup1 from "../public/WS/ajil web/1.webp";
import ajiluxMockup2 from "../public/WS/ajil web/2.webp";
import ajiluxMockup3 from "../public/WS/ajil web/3.webp";
import ajiluxMockup4 from "../public/WS/ajil web/4.webp";
import ajiluxMockup5 from "../public/WS/ajil web/5.webp";
import ajiluxLogo1 from "../public/WS/ajil web/Frame 56.png";
import ajiluxLogo2 from "../public/WS/ajil web/Frame 57.png";

import barbodHeader from "../public/WS/heads web/barbod head.webp";
import barbodMockup1 from "../public/WS/barbod web/1.webp";
import barbodMockup2 from "../public/WS/barbod web/2.webp";
import barbodMockup3 from "../public/WS/barbod web/3.webp";
import barbodMockup4 from "../public/WS/barbod web/4.webp";
import barbodMockup5 from "../public/WS/barbod web/5.webp";
import barbodLogo1 from "../public/WS/barbod web/Frame 27.png";
import barbodLogo2 from "../public/WS/barbod web/Frame 28.png";

import radicalHeader from "../public/WS/heads web/radical head.webp";
import radicalMockup1 from "../public/WS/radical web/1.webp";
import radicalMockup2 from "../public/WS/radical web/2.webp";
import radicalMockup3 from "../public/WS/radical web/3.webp";
import radicalMockup4 from "../public/WS/radical web/4.webp";
import radicalMockup5 from "../public/WS/radical web/5.webp";
import radicalLogo1 from "../public/WS/radical web/Frame 49.png";
import radicalLogo2 from "../public/WS/radical web/Frame 50.png";

import denaHeader from "../public/WS/heads web/dena head.webp";
import denaMockup1 from "../public/WS/dena head/1.webp";
import denaMockup2 from "../public/WS/dena head/2.webp";
import denaMockup3 from "../public/WS/dena head/3.webp";
import denaMockup4 from "../public/WS/dena head/4.webp";
import denaMockup5 from "../public/WS/dena head/5.webp";
import denaLogo1 from "../public/WS/dena head/Frame 35.png";
import denaLogo2 from "../public/WS/dena head/Frame 36.png";

import kodiakHeader from "../public/WS/heads web/kodiak.webp";
import kodiakMockup1 from "../public/WS/kodiak web/1.webp";
import kodiakMockup2 from "../public/WS/kodiak web/2.webp";
import kodiakMockup3 from "../public/WS/kodiak web/3.webp";
import kodiakMockup4 from "../public/WS/kodiak web/4.webp";
import kodiakMockup5 from "../public/WS/kodiak web/5.webp";
import kodiakLogo1 from "../public/WS/kodiak web/Frame 64.png";
import kodiakLogo2 from "../public/WS/kodiak web/Frame 92.png";

import mitraHeader from "../public/WS/heads web/mitra head.webp";
import mitraMockup1 from "../public/WS/Mitra web/1.webp";
import mitraMockup2 from "../public/WS/Mitra web/2.webp";
import mitraMockup3 from "../public/WS/Mitra web/3.webp";
import mitraMockup4 from "../public/WS/Mitra web/4.webp";
import mitraMockup5 from "../public/WS/Mitra web/5.webp";
import mitraLogo1 from "../public/WS/Mitra web/Frame 42.png";
import mitraLogo2 from "../public/WS/Mitra web/Frame 43.png";

import nouriHeader from "../public/WS/heads web/nouri head.webp";
import nouriMockup1 from "../public/WS/nouri weeb/1.webp";
import nouriMockup2 from "../public/WS/nouri weeb/2.webp";
import nouriMockup3 from "../public/WS/nouri weeb/3.webp";
import nouriMockup4 from "../public/WS/nouri weeb/4.webp";
import nouriMockup5 from "../public/WS/nouri weeb/5.webp";
import nouriLogo1 from "../public/WS/nouri weeb/Frame 84.png";
import nouriLogo2 from "../public/WS/nouri weeb/Frame 85.png";

import pouyanHeader from "../public/WS/heads web/pouyan web.webp";
import pouyanMockup1 from "../public/WS/pouyan web/1.webp";
import pouyanMockup2 from "../public/WS/pouyan web/2.webp";
import pouyanMockup3 from "../public/WS/pouyan web/3.webp";
import pouyanMockup4 from "../public/WS/pouyan web/4.webp";
import pouyanMockup5 from "../public/WS/pouyan web/5.webp";
import pouyanLogo1 from "../public/WS/pouyan web/Frame 77.png";
import pouyanLogo2 from "../public/WS/pouyan web/Frame 78.png";

import ronoHeader from "../public/WS/heads web/rono head.webp";
import ronoMockup1 from "../public/WS/rono web/1.webp";
import ronoMockup2 from "../public/WS/rono web/2.webp";
import ronoMockup3 from "../public/WS/rono web/3.webp";
import ronoMockup4 from "../public/WS/rono web/4.webp";
import ronoMockup5 from "../public/WS/rono web/5.webp";
import ronoLogo1 from "../public/WS/rono web/Frame 70.png";
import ronoLogo2 from "../public/WS/rono web/Frame 71.png";

export type ProjectDetailData = {
  slug: string;
  aliases: readonly string[];
  title: string;
  header: StaticImageData;
  logos: readonly [StaticImageData, StaticImageData];
  mockups: readonly [StaticImageData, StaticImageData, StaticImageData, StaticImageData, StaticImageData];
};

// Both existing links (home and numbered archive banners) resolve to the same content.
// Filename capitalization, spaces and existing spellings intentionally match public/WS.
export const projectDetails: readonly ProjectDetailData[] = [
  {
    slug: "ajilux", aliases: ["ws-b-1", "apilux"], title: "آجیلوکس",
    header: ajiluxHeader,
    logos: [ajiluxLogo1, ajiluxLogo2],
    mockups: [ajiluxMockup1, ajiluxMockup2, ajiluxMockup3, ajiluxMockup4, ajiluxMockup5],
  },
  {
    slug: "barbod", aliases: ["ws-b-2", "barbad"], title: "باربد",
    header: barbodHeader,
    logos: [barbodLogo1, barbodLogo2],
    mockups: [barbodMockup1, barbodMockup2, barbodMockup3, barbodMockup4, barbodMockup5],
  },
  {
    slug: "radical", aliases: ["ws-b-3"], title: "رادیکال",
    header: radicalHeader,
    logos: [radicalLogo1, radicalLogo2],
    mockups: [radicalMockup1, radicalMockup2, radicalMockup3, radicalMockup4, radicalMockup5],
  },
  {
    slug: "dena", aliases: ["ws-b-4"], title: "دنا",
    header: denaHeader,
    logos: [denaLogo1, denaLogo2],
    mockups: [denaMockup1, denaMockup2, denaMockup3, denaMockup4, denaMockup5],
  },
  {
    slug: "kodiak", aliases: ["ws-b-5"], title: "کودیاک",
    header: kodiakHeader,
    logos: [kodiakLogo1, kodiakLogo2],
    mockups: [kodiakMockup1, kodiakMockup2, kodiakMockup3, kodiakMockup4, kodiakMockup5],
  },
  {
    slug: "mitra", aliases: ["ws-b-7"], title: "میترا استودیو",
    header: mitraHeader,
    logos: [mitraLogo1, mitraLogo2],
    mockups: [mitraMockup1, mitraMockup2, mitraMockup3, mitraMockup4, mitraMockup5],
  },
  {
    slug: "nouri", aliases: ["ws-b-8"], title: "نوری",
    header: nouriHeader,
    logos: [nouriLogo1, nouriLogo2],
    mockups: [nouriMockup1, nouriMockup2, nouriMockup3, nouriMockup4, nouriMockup5],
  },
  {
    slug: "pouyan", aliases: ["ws-b-9"], title: "پویان",
    header: pouyanHeader,
    logos: [pouyanLogo1, pouyanLogo2],
    mockups: [pouyanMockup1, pouyanMockup2, pouyanMockup3, pouyanMockup4, pouyanMockup5],
  },
  {
    slug: "rono", aliases: ["ws-b-10"], title: "رونو",
    header: ronoHeader,
    logos: [ronoLogo1, ronoLogo2],
    mockups: [ronoMockup1, ronoMockup2, ronoMockup3, ronoMockup4, ronoMockup5],
  },
];

export function findProjectDetail(slug: string) {
  return projectDetails.find(project => project.slug === slug || project.aliases.includes(slug));
}

// Prefer the actual image dimensions provided by Next.js static imports.
// For equal widths, prefer the taller image for the first full-width row.
// The two most panoramic images remaining form the next two full-width rows.
// Within each group retain the numbered source order.
export function orderProjectMockups<T extends { width: number; height: number }>(mockups: readonly [T, T, T, T, T]) {
  const ranked = mockups.map((image, index) => ({ image, index }));
  const first = [...ranked].sort((a, b) =>
    b.image.width - a.image.width || b.image.height - a.image.height || a.index - b.index
  )[0];
  const rest = ranked.filter(item => item.index !== first.index);
  const panoramic = [...rest].sort((a, b) =>
    b.image.width / b.image.height - a.image.width / a.image.height || a.index - b.index
  ).slice(0, 2).sort((a, b) => a.index - b.index);
  const final = rest.filter(item => !panoramic.some(wide => wide.index === item.index));
  return { first: first.image, panoramic: panoramic.map(item => item.image), final: final.map(item => item.image) };
}
