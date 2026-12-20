import type { Metadata } from "next";
import PublicationsPage from "../PublicationsPage";
import { publications, scholarUrl } from "../publications";
import { sitePath } from "../site-paths";

export const metadata: Metadata = {
  title: "研究成果 / Publications | 陈昶文",
  description: "陈昶文的研究成果与论文导读。 Publications and extended abstracts by Changwen Chen.",
  alternates: { canonical: "/publications/" },
};

export default function Page() {
  return (
    <PublicationsPage>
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
    </PublicationsPage>
  );
}
