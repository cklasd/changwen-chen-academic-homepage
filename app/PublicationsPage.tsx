"use client";

import { useState, type ReactNode } from "react";
import { sitePath } from "./site-paths";

const navItems = [
  { id: "about", zh: "简介", en: "About", href: sitePath("/#about") },
  { id: "work", zh: "研究成果", en: "Publications", href: sitePath("/publications/") },
  { id: "media", zh: "公共媒体", en: "Public Work", href: sitePath("/media/") },
] as const;

export default function PublicationsPage({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<"zh" | "en">("zh");

  return (
    <div className="site-shell" data-locale={locale}>
      <header className="masthead">
        <a className="mark" href={sitePath("/")} aria-label={locale === "zh" ? "首页" : "Home"}>CC / 陈昶文</a>
        <nav className="site-nav" aria-label={locale === "zh" ? "主要导航" : "Primary navigation"}>
          <ul>
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={item.href} aria-current={item.id === "work" ? "page" : undefined}>
                  {item[locale]}
                  <span lang={locale === "zh" ? "en" : "zh-CN"}>{locale === "zh" ? item.en : item.zh}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="language-switch" aria-label={locale === "zh" ? "语言选择" : "Language selection"}>
          <button type="button" aria-pressed={locale === "zh"} onClick={() => setLocale("zh")}>中</button>
          <button type="button" aria-pressed={locale === "en"} onClick={() => setLocale("en")}>EN</button>
        </div>
      </header>

      <main>
        <section className="editorial-section public-media-section research-section" id="publications" aria-labelledby="publications-title">
          <div className="section-heading">
            <p className="section-number">02 / PUBLICATIONS</p>
            <h2 id="publications-title">
              {locale === "zh" ? "研究成果" : "Publications"}
              <span lang={locale === "zh" ? "en" : "zh-CN"}>{locale === "zh" ? "Publications" : "研究成果"}</span>
            </h2>
          </div>
          <div className="section-body">{children}</div>
        </section>
      </main>

      <footer><span>© {new Date().getFullYear()} 陈昶文 / Changwen Chen</span><span>清华大学新闻与传播学院 · School of Journalism and Communication, Tsinghua University</span></footer>
    </div>
  );
}
