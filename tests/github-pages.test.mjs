import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const outputRoot = new URL("../out/", import.meta.url);
const basePath = process.env.PAGES_BASE_PATH ?? "/academic-homepage";
const origin = "https://changwenchen.com";

test("exports the required GitHub Pages files", async () => {
  await Promise.all([
    access(new URL("index.html", outputRoot)),
    access(new URL("media/index.html", outputRoot)),
    access(new URL("publications/index.html", outputRoot)),
    access(new URL(".nojekyll", outputRoot)),
  ]);
});

test("keeps internal navigation inside a project repository path", async () => {
  const [home, media, publications] = await Promise.all([
    readFile(new URL("index.html", outputRoot), "utf8"),
    readFile(new URL("media/index.html", outputRoot), "utf8"),
    readFile(new URL("publications/index.html", outputRoot), "utf8"),
  ]);

  assert.match(home, new RegExp(`href="${basePath}/media/"`));
  assert.match(home, new RegExp(`(?:href|src)="${basePath}/_next/`));
  assert.match(media, new RegExp(`href="${basePath}/#about"`));
  assert.match(media, /AI Isn’t Always Helping Chinese Office Workers Either/);
  assert.ok(home.includes(`href="${basePath}/publications/"`));
  assert.ok(media.includes(`href="${basePath}/publications/"`));
  assert.ok(publications.includes(`href="${basePath}/media/"`));
});

// Ignore hydration data: a match in a script is not proof of visible content.
async function exportedPage(path) {
  const html = await readFile(new URL(path + "index.html", outputRoot), "utf8");
  const [head, body] = html.split("</head>");
  const scripts = [...head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length, 1);
  return {
    head,
    body: body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, ""),
    data: JSON.parse(scripts[0][1]),
  };
}

const papers = [
  {
    slug: "parasitic-activism", doi: "10.1177/14614448251403488",
    authors: ["Yifan Wang", "Changwen Chen"], online: "2025/12/10", year: "2026",
    english: "Feiyang Communications Market", chinese: "维修实践对全球供应链的依赖",
    questionCount: 3,
    bibtex: "wang2026parasitic",
  },
  {
    slug: "business-of-involution", doi: "10.1080/17530350.2023.2246988",
    authors: ["Changwen Chen", "Renyi Hong"], online: "2023/09/07", year: "2024",
    english: "We interviewed 21 adult learners", chinese: "隔间里的沉默与情绪宣泄",
    questionCount: 4,
    bibtex: "chen2024business",
  },
];

test("exposes the profile, publication links and crawler entry points", async () => {
  const { body, data } = await exportedPage("");
  assert.equal(data["@type"], "Person");
  assert.equal(data.name, "Changwen Chen");
  assert.ok(data.sameAs.includes("https://orcid.org/0000-0002-5881-7844"));
  assert.doesNotMatch(body, /<section[^>]+id="publications"/);
  const publicationPage = await readFile(new URL("publications/index.html", outputRoot), "utf8");
  const visiblePage = publicationPage.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  const list = visiblePage.match(/<section[^>]+id="publications"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(list);
  assert.equal((list.match(/<h3[^>]*>/g) ?? []).length, 9);
  assert.doesNotMatch(list, /“流量逻辑”如何影响内容生产/);
  assert.doesNotMatch(list, /<h3[^>]*>\s*<a\b/);
  const robots = await readFile(new URL("robots.txt", outputRoot), "utf8");
  assert.match(robots, /User-agent: \*\s+Allow: \/\s/);
  assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
  const sitemap = await readFile(new URL("sitemap.xml", outputRoot), "utf8");
  for (const path of ["/", "/media/", "/publications/", ...papers.map(p => `/papers/${p.slug}/`)]) {
    assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`));
  }
  for (const paper of papers) {
    assert.ok(list.includes(`href="${basePath}/papers/${paper.slug}"`));
    assert.ok(list.includes(`href="${basePath}/papers/${paper.slug}#english"`));
  }
});

for (const paper of papers) {
  test(`exports bilingual content and scholarly metadata for ${paper.slug}`, async () => {
    const path = `papers/${paper.slug}/`;
    const { head, body, data } = await exportedPage(path);
    const citation = (name, value) => assert.ok(
      head.includes(`<meta name="citation_${name}" content="${value}"`), name,
    );
    assert.equal(data["@type"], "ScholarlyArticle");
    assert.equal(data.url, `${origin}/${path}`);
    assert.equal(data.identifier.value, paper.doi);
    assert.deepEqual(data.author.map(author => author.name), paper.authors);
    assert.deepEqual([...head.matchAll(/name="citation_author" content="([^"]+)"/g)].map(m => m[1]), paper.authors);
    citation("title", data.name);
    citation("doi", paper.doi);
    citation("online_date", paper.online);
    citation("publication_date", paper.year);
    assert.ok(body.includes(`href="${basePath}/publications/"`));
    assert.ok(body.includes(`href="https://doi.org/${paper.doi}"`));
    assert.ok(body.includes(`<span lang="en">${data.name}</span>`));
    assert.ok(body.includes(data.alternateName));
    for (const [id, text] of [["english", paper.english], ["chinese", paper.chinese], ["bibtex", "@article{" + paper.bibtex]]) {
      assert.ok(body.includes(`href="#${id}"`));
      const sectionId = id === "bibtex" ? id : id + "-text";
      const section = body.split(`<section id="${sectionId}"`)[1]?.split("</section>")[0];
      assert.ok(section?.includes(text), id);
    }
    const questions = body.match(/<blockquote>.*?导读问题.*?<ol>(.*?)<\/ol>/s);
    assert.equal(questions?.[1].match(/<li>/g)?.length, paper.questionCount);
    assert.match(body, /<h3>Guiding Questions<\/h3>\s*<ul>/);
    assert.doesNotMatch(body, /推荐知乎投放问题方向/);
  });
}
