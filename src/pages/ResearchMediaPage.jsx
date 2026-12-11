import PageShell from "../components/PageShell.jsx";
import entries from "../data/researchMedia.json";
import "./ResearchMediaPage.css";

const sections = [
  ["featured", "主要メディア掲載", "Featured Media"],
  ["technical", "技術記事", "Technical Coverage"],
  ["contribution", "外部研究への貢献", "Research Contributions"],
  ["guest", "外部寄稿", "Contributed Articles"],
  ["paper", "研究論文", "Research Publications"],
  ["resource", "公開研究リソース", "Open Research"],
];
const media = entries.filter(entry => !["paper", "resource"].includes(entry.category));
const papers = entries.filter(entry => entry.category === "paper");
const resources = entries.filter(entry => entry.category === "resource");
const milestones = [
  ["2025-12-05", "意思決定アーキテクチャ", "Decision architecture"],
  ["2026-09-19", "実行ガバナンスと外部実行結果", "Execution governance and external effects"],
  ["2026-11-21", "ARM-B共同研究", "ARM-B collaborative research"],
  ["2026-11-22", "外部メディア掲載・研究貢献", "External media coverage and research contributions"],
  ["2026-12-12", "境界付き実行統治（第3研究論文）", "Bounded execution governance (third VERITAS OS paper)"],
];

function linkLabel(entry, t) {
  if (entry.category === "paper") return t("論文を読む", "Read paper");
  if (entry.category === "resource") return t("リポジトリを見る", "View repository");
  if (entry.id === "signals-analysis") return t("技術分析を読む", "Read analysis");
  if (entry.id === "signals-feature") return t("特集を読む", "Read feature");
  if (entry.id === "present") return t("プロフィールを見る", "View profile");
  return t("掲載記事を読む", "Read article");
}

function PublicationCard({ entry, t, lang }) {
  const title = lang === "ja" ? entry.titleJa : entry.title;
  const label = linkLabel(entry, t);
  return (
    <article className={"rm-card rm-card-" + entry.category}>
      <div className="rm-card-top">
        <strong className="rm-publisher">{entry.publisher}</strong>
        {entry.date && <time dateTime={entry.date}>{entry.date}</time>}
      </div>
      <p className="rm-type">{entry.type[lang]}</p>
      <h3 lang={lang}>{title}</h3>
      {lang === "ja" && entry.titleJa !== entry.title && <p className="rm-original" lang="en">{entry.title}</p>}
      {entry.seriesTitle && <p className="rm-original" lang="en">{entry.seriesTitle}</p>}
      {entry.authors && <div className="rm-bibliography">
        <p className="rm-authors">{entry.authors.join(" · ")}</p>
        {entry.doi && <p>DOI: {entry.doi}</p>}
        {entry.recordId && <p>SSRN ID: {entry.recordId}</p>}
        {entry.version && <p>Version: {entry.version}</p>}
        {entry.pages && <p>{entry.pages} {t("ページ", "pages")}</p>}
      </div>}
      <p className="rm-description">{entry.description[lang]}</p>
      <a className="rm-source" href={entry.url} aria-label={label + ": " + title} target="_blank" rel="noopener noreferrer">{label} <span aria-hidden="true">↗</span></a>
      {entry.related && <div className="rm-related">
        <p>{t("日本語関連資料（Dataset登録）", "Japanese companion record (Dataset)")}</p>
        <p className="rm-original" lang="ja">{entry.related.title}</p>
        <p className="rm-original">DOI: {entry.related.doi}</p>
        <a href={entry.related.url} target="_blank" rel="noopener noreferrer">{t("日本語資料を読む", "Read Japanese record")} ↗</a>
      </div>}
    </article>
  );
}

export default function ResearchMediaPage() {
  return (
    <PageShell
      branded
      label={{ ja: "公開研究・外部掲載記録", en: "PUBLIC RESEARCH & EDITORIAL RECORD" }}
      title={{ ja: "研究成果とメディア掲載", en: "Research & Media" }}
      subtitle={{ ja: "AIの知性、実行権限、検証可能な外部実行結果の境界を探る公開研究と外部掲載。", en: "Public research and editorial coverage exploring AI intelligence, execution authority, and verifiable external effects." }}
    >
      {(t, lang) => (
        <div className="rm-page">
          <dl className="rm-stats">
            {[[new Set(media.map(entry => entry.publisher)).size,t("掲載媒体","Media outlets")],[media.length,t("掲載・寄稿","Media entries")],[papers.length,t("主要論文","Research papers")],[resources.length,t("公開研究","Open resources")]].map(([count,label]) => <div key={label}><dt>{label}</dt><dd>{count}</dd></div>)}
          </dl>
          <nav className="rm-jump" aria-label={t("ページ内ナビゲーション","On this page")}>
            {[["rm-featured",t("メディア","Media")],["rm-paper",t("研究論文","Publications")],["rm-resource",t("公開研究","Open research")],["rm-timeline",t("研究の変遷","Timeline")]].map(([id,label]) => <a key={id} href={"#" + id}>{label} <span aria-hidden="true">↓</span></a>)}
          </nav>
          {sections.map(([category, ja, en], index) => (
            <section className="rm-section" id={"rm-" + category} key={category} aria-labelledby={"rm-heading-" + category}>
              <p className="rm-eyebrow">{String(index+1).padStart(2,"0")} / {en.toUpperCase()}</p>
              <h2 id={"rm-heading-" + category}>{t(ja,en)}</h2>
              <div className="rm-grid">
                {entries.filter(entry => entry.category === category).map(entry => <PublicationCard key={entry.id} entry={entry} t={t} lang={lang}/>)}
              </div>
            </section>
          ))}
          <section className="rm-section" id="rm-timeline" aria-labelledby="rm-timeline-title">
            <p className="rm-eyebrow">07 / RESEARCH TIMELINE</p>
            <h2 id="rm-timeline-title">{t("研究の変遷", "Research timeline")}</h2>
            <ol className="rm-timeline">
              {milestones.map(([date,ja,en]) => <li key={date}><time dateTime={date}>{date}</time><strong>{t(ja,en)}</strong></li>)}
            </ol>
          </section>
          <aside className="rm-note">
            <strong>{t("掲載・検証範囲について", "Publication and evidence scope")}</strong>
            <p>{t("外部掲載は推薦、認証、独立再現試験を意味しません。論文の査読状況は確認されていません。各研究の検証範囲と制限は原典を参照してください。", "Editorial coverage is not endorsement, certification or independent replication. Peer-review status has not been established. Consult each original source for its evidence scope and limitations.")}</p>
          </aside>
          <section className="rm-collaboration">
            <p className="rm-eyebrow">RESEARCH &amp; COLLABORATION</p>
            <h2>{t("研究・技術評価・PoCのご相談", "Research, evaluation & PoC")}</h2>
            <p>{t("研究者、技術レビュアー、AIエージェントの実行ガバナンスを評価する企業の方へ。", "For researchers, technical reviewers and organizations evaluating governed AI-agent execution.")}</p>
            <div className="rm-actions">
              <a href="/contact">{t("研究・PoCのお問い合わせ", "Discuss research & PoC")} ↗</a>
              <a href="/reviewers">{t("技術証拠を確認する", "Explore technical evidence")} →</a>
            </div>
            <p className="rm-scope">{t("公開主張はveritas_osリポジトリの証跡と照合してください。", "Validate public claims against the veritas_os repository evidence.")}</p>
          </section>
        </div>
      )}
    </PageShell>
  );
}
