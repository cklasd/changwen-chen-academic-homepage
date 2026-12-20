import type { Metadata } from "next";
import LegacyHome from "./LegacyHome";
import JsonLd from "./JsonLd";
import { changwen, publications, scholarUrl, siteUrl } from "./publications";
import { sitePath } from "./site-paths";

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
      <LegacyHome>
        <ol className="publication-list">
          {publications.map((entry) => (
            <li key={entry.title}>
              <span className="publication-year">{entry.year}</span>
              <div className="publication-copy">
                <p>{entry.authors}</p>
                <h3 lang={/^[a-z]/i.test(entry.title) ? "en" : "zh-CN"}>
                  <a href={entry.href}>{entry.title}</a>
                </h3>
                <span>{entry.venue}</span>
                {"path" in entry && (
                  <>
                    <a className="publication-link" lang="zh-CN" href={sitePath(entry.path)}>
                      深度导读 / Extended Abstract
                    </a>
                    <a className="publication-link" lang="en" href={sitePath(entry.path) + "#english"}>
                      Extended Abstract / 深度导读
                    </a>
                  </>
                )}
              </div>
            </li>
          ))}
        </ol>
        <a className="publication-link" href={scholarUrl}>Google Scholar / 谷歌学术</a>
      </LegacyHome>
    </>
  );
}
