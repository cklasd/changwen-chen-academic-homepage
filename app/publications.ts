export const siteUrl = "https://changwenchen.com";
export const scholarUrl = "https://scholar.google.com/citations?hl=en&user=TZzbU8oAAAAJ&view_op=list_works&sortby=pubdate";

export const changwen = {
  name: "Changwen Chen",
  orcid: "https://orcid.org/0000-0002-5881-7844",
};

export type Paper = {
  slug: string;
  title: string;
  chineseTitle: string;
  authors: { name: string; orcid?: string }[];
  journal: string;
  issn: string;
  volume: string;
  issue: string;
  firstPage: string;
  lastPage: string;
  year: string;
  onlineDate: string;
  doi: string;
  keywords: string[];
  description: string;
  companion?: string;
};

export const parasiticActivism: Paper = {
  slug: "parasitic-activism",
  title: "Parasitic activism: Grassroots electronics repair in and against big tech",
  chineseTitle: "寄生式行动主义：大厂阴影下的华强北草根电子维修与日常抵抗",
  authors: [{ name: "Yifan Wang" }, changwen],
  journal: "New Media & Society",
  issn: "1461-4448",
  volume: "28",
  issue: "11",
  firstPage: "5902",
  lastPage: "5922",
  year: "2026",
  onlineDate: "2025-12-10",
  doi: "10.1177/14614448251403488",
  keywords: ["parasitic activism", "Right to Repair", "Huaqiangbei", "electronics repair",
    "everyday resistance", "寄生式行动主义", "华强北", "维修权"],
  description: "How do repairers in Shenzhen’s Huaqiangbei market use the very supply chains they depend on to challenge Big Tech’s restrictions on electronics repair?",
  companion: "https://www.e-flux.com/journal/146/613173/the-unauthorized-repair-of-the-world",
};

export const businessOfInvolution: Paper = {
  slug: "business-of-involution",
  title: "Business of involution: self-study rooms and work culture in China",
  chineseTitle: "内卷的生意：中国的付费自习室与过劳工作文化",
  authors: [changwen, { name: "Renyi Hong", orcid: "https://orcid.org/0000-0002-2126-0384" }],
  journal: "Journal of Cultural Economy",
  issn: "1753-0350",
  volume: "17",
  issue: "3",
  firstPage: "396",
  lastPage: "412",
  year: "2024",
  onlineDate: "2023-09-07",
  doi: "10.1080/17530350.2023.2246988",
  keywords: ["involution", "neijuan", "self-study room", "work culture", "attention economy",
    "付费自习室", "内卷", "过劳文化"],
  description: "An ethnography of paid self-study rooms in Beijing and Xi’an examines how young people learn to treat sustained attention and endurance as measures of progress.",
};

function entry(paper: Paper) {
  return {
    year: paper.year,
    authors: paper.authors.map(({ name }) => name).join(" & "),
    title: paper.title,
    venue: `${paper.journal}, ${paper.volume}(${paper.issue}), ${paper.firstPage}–${paper.lastPage}`,
    href: `https://doi.org/${paper.doi}`,
    path: `/papers/${paper.slug}`,
  };
}

export const publications = [
  entry(parasiticActivism),
  {
    year: "2026",
    authors: "Changwen Chen",
    title: "Learning in (Re)Production: Spare-time Learning and the Reproduction of Gendered Labor in Socialist China",
    venue: "Critical Asian Studies, Online First, 1–26",
    href: "https://doi.org/10.1080/14672715.2026.2642704",
  },
  {
    year: "2026",
    authors: "陈昶文",
    title: "作为“公共知识”的新闻：马克思主义新闻观视野下新闻生产的群众路线",
    href: "https://nbstsg.dps.qikan.cn/pc/maga/text-read?id=chma20260325",
    venue: "《传媒》第3期，81–83",
  },
  {
    year: "2025",
    authors: "陈昶文",
    title: "走向信息社会：现代性焦虑与“中华学习机”的媒介考古",
    venue: "《国际新闻界》47(12)，149–169",
    href: "https://doi.org/10.13495/j.cnki.cjjc.2025.12.007",
  },
  {
    year: "2025",
    authors: "陈昶文、曹钺",
    title: "生成式人工智能对都市文职白领的技能重构",
    venue: "《中国青年社会科学》44(3)，56–68",
    href: "https://doi.org/10.16034/j.cnki.10-1318/c.2025.03.006",
  },
  {
    year: "2024",
    authors: "陈昶文",
    title: "群众业余学习：全球南方的发展传播学及其替代性范式",
    href: "https://scholar.google.com/scholar?q=" + encodeURIComponent('"群众业余学习：全球南方的发展传播学及其替代性范式"'),
    venue: "《清华大学学报（哲学社会科学版）》39(2)，175–184",
  },
  entry(businessOfInvolution),
  {
    year: "2023",
    authors: "Changwen Chen, Ziyi Wang & Joel Gn",
    title: "Serve the Traffic: The Logic of Traffic and Its Politics on WeChat Platform",
    venue: "Social Media + Society, 9(3), 1–11",
    href: "https://doi.org/10.1177/20563051231193025",
  },
  {
    year: "2023",
    authors: "Changwen Chen",
    title: "Revisiting Dallas Smythe’s ‘Cultural Screening’: Maoist Class Politics and the Technology Revolution in Socialist China",
    venue: "Chinese Journal of Communication, 16(4), 376–394",
    href: "https://doi.org/10.1080/17544750.2023.2208243",
  },
  {
    year: "2019",
    authors: "陈昶文",
    title: "“流量逻辑”如何影响内容生产？基于微信公众号的实证考察",
    href: "https://www.cssn.cn/xwcbx/__deleted_2022.12.31_13.46.18__xwcbx_xkqy/202208/t20220802_5440190.shtml",
    venue: "《新闻春秋》第5期，4–20",
  },
] as const;
