import type { Metadata } from "next";
import LegacyHome from "./LegacyHome";
import JsonLd from "./JsonLd";
import { changwen, siteUrl } from "./publications";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const profile = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": changwen.orcid,
  name: changwen.name,
  alternateName: "陈昶文",
  jobTitle: "Assistant Professor",
  affiliation: { "@type": "CollegeOrUniversity", name: "Tsinghua University" },
  url: siteUrl + "/",
  sameAs: [
    changwen.orcid,
    "https://scholar.google.com/citations?user=TZzbU8oAAAAJ",
    "https://www.tsjc.tsinghua.edu.cn/en/info/1089/1376.htm",
  ],
};

export default function Home() {
  return (
    <>
      <JsonLd data={profile} />
      <LegacyHome />
    </>
  );
}
