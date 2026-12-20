import type { Metadata } from "next";
import type { ReactNode } from "react";
import JsonLd from "../JsonLd";
import { siteUrl, type Paper } from "../publications";
import { sitePath } from "../site-paths";
import "./paper.css";

function canonical(paper: Paper) {
  return `${siteUrl}/papers/${paper.slug}/`;
}

export function paperMetadata(paper: Paper): Metadata {
  const { title, authors, keywords } = paper;
  const description = `${paper.description} ${paper.chineseTitle}`;
  const url = canonical(paper);
  const byline = authors.map(({ name }) => name);
  return {
    title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article", title, description, url,
      publishedTime: paper.onlineDate, authors: byline, images: ["/og.png"],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
    other: {
      citation_title: title,
      citation_author: byline,
      // Scholar uses the year cited in the print issue, not the online-first year.
      citation_publication_date: paper.year,
      citation_online_date: paper.onlineDate.replaceAll("-", "/"),
      citation_journal_title: paper.journal,
      citation_issn: paper.issn,
      citation_volume: paper.volume,
      citation_issue: paper.issue,
      citation_firstpage: paper.firstPage,
      citation_lastpage: paper.lastPage,
      citation_doi: paper.doi,
      citation_abstract_html_url: url,
      citation_keywords: keywords.join("; "),
      citation_language: "en",
    },
  };
}

function articleData(paper: Paper) {
  const doi = `https://doi.org/${paper.doi}`;
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    "@id": doi,
    name: paper.title,
    headline: paper.title,
    alternateName: paper.chineseTitle,
    description: paper.description,
    datePublished: paper.onlineDate,
    inLanguage: "en",
    url: canonical(paper),
    mainEntityOfPage: {
      "@type": "WebPage", "@id": canonical(paper), inLanguage: ["en", "zh-CN"],
    },
    sameAs: doi,
    identifier: { "@type": "PropertyValue", propertyID: "DOI", value: paper.doi },
    author: paper.authors.map(({ name, orcid }) => ({
      "@type": "Person", name, ...(orcid && { "@id": orcid, sameAs: orcid }),
    })),
    isPartOf: {
      "@type": "PublicationIssue",
      issueNumber: paper.issue,
      datePublished: paper.year,
      isPartOf: {
        "@type": "PublicationVolume",
        volumeNumber: paper.volume,
        isPartOf: { "@type": "Periodical", name: paper.journal, issn: paper.issn },
      },
    },
    pageStart: paper.firstPage,
    pageEnd: paper.lastPage,
    keywords: paper.keywords,
    ...(paper.companion && { subjectOf: {
      "@type": "Article", name: "The Unauthorized Repair of the World", url: paper.companion,
    } }),
  };
}

export default function PaperPage({ paper, english, chinese, bibtex }: {
  paper: Paper;
  english: ReactNode;
  chinese: ReactNode;
  bibtex: string;
}) {
  const publications = sitePath("/#publications");
  return (
    <div className="site-shell paper-page">
      <JsonLd data={articleData(paper)} />
      <header className="masthead">
        <a className="mark" href={sitePath("/")}>CC / 陈昶文</a>
        <a className="paper-return" href={publications}>
          <span lang="zh-CN">研究成果</span><span lang="en">Publications</span>
        </a>
        <nav className="language-switch" aria-label="语言选择 / Language">
          <a href="#chinese" lang="zh-CN" aria-label="中文" aria-controls="chinese-text">中</a>
          <a href="#english" lang="en" aria-label="English" aria-controls="english-text">EN</a>
        </nav>
      </header>
      <main>
        <article>
          <span id="chinese" aria-hidden="true" />
          <span id="english" aria-hidden="true" />
          <header className="paper-heading" lang="en">
            <p className="paper-journal">
              <cite>{paper.journal}</cite> · {paper.year} · <span>{paper.volume}({paper.issue}), {paper.firstPage}–{paper.lastPage}</span>
            </p>
            <h1>
              <span lang="zh-CN">{paper.chineseTitle}</span>
              <span lang="en">{paper.title}</span>
            </h1>
            <ul className="paper-byline">
              {paper.authors.map(({ name, orcid }) => (
                <li key={name}>{name}{orcid && <> <a href={orcid} aria-label={name + " ORCID"}>ORCID</a></>}</li>
              ))}
            </ul>
            <div className="paper-sources">
              <a href={`https://doi.org/${paper.doi}`}>DOI: {paper.doi}</a>
              <span>
                <span lang="zh-CN">在线首发：</span><span lang="en">Online: </span>
                <time dateTime={paper.onlineDate}>{paper.onlineDate}</time>
              </span>
              <a href="#bibtex" lang="zh-CN">BibTeX</a>
              <a href="#bibtex-en" lang="en">BibTeX</a>
            </div>
          </header>
          <section id="chinese-text" lang="zh-CN" aria-labelledby="chinese-title" className="paper-text">
            <h2 id="chinese-title">中文深度导读</h2>
            {chinese}
          </section>
          <section id="english-text" lang="en" aria-labelledby="english-title" className="paper-text">
            <h2 id="english-title">English Extended Abstract</h2>
            {english}
          </section>
          <section id="bibtex" lang="en" aria-labelledby="bibtex-title" className="paper-text">
            <span id="bibtex-en" aria-hidden="true" />
            <h2 id="bibtex-title">BibTeX</h2>
            <pre><code>{bibtex}</code></pre>
          </section>
        </article>
      </main>
      <footer>
        <a href={publications} className="paper-return">
          <span lang="zh-CN">研究成果</span><span lang="en">Publications</span>
        </a>
        <span>© {new Date().getFullYear()} 陈昶文 / Changwen Chen</span>
      </footer>
    </div>
  );
}
