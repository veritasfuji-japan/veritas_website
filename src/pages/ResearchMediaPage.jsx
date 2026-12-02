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

function PublicationCard({ entry, t, lang }) {
  return (
    <article className="rm-card">
      <p className="rm-meta">{entry.publisher} · {entry.type[lang]}{entry.date && <> · <time dateTime={entry.date}>{entry.date}</time></>}</p>
      <h3 lang="en">{entry.title}</h3>
      {entry.seriesTitle && <p className="rm-meta" lang="en">{entry.seriesTitle}</p>}
      {entry.authors && <p className="rm-authors">{entry.authors.join(", ")}</p>}
      {entry.doi && <p className="rm-meta">DOI: {entry.doi}</p>}
      {entry.recordId && <p className="rm-meta">SSRN ID: {entry.recordId}</p>}
      <p>{entry.description[lang]}</p>
      <a href={entry.url} aria-label={`${t("原典を読む", "Read original")}: ${entry.title}`} target="_blank" rel="noopener noreferrer">{t("原典を読む", "Read original")} <span aria-hidden="true">↗</span></a>
      {entry.related && <p><a href={entry.related.url} target="_blank" rel="noopener noreferrer" lang="ja">{entry.related.title}</a> · {t("日本語関連資料（Dataset登録）", "Japanese companion record (Dataset)")} · DOI: {entry.related.doi}</p>}
    </article>
  );
}

export default function ResearchMediaPage() {
  return (
    <PageShell
      label={{ ja: "研究・メディア掲載", en: "Research & Media" }}
      title={{ ja: "研究成果とメディア掲載", en: "Research, Publications & Media Coverage" }}
      subtitle={{ ja: "VERITAS OSの公開研究、外部編集記事、寄稿、共同研究への入口。", en: "Explore public research, editorial coverage, guest contributions and collaborative work on VERITAS OS." }}
      ctas={[{label:{ja:"技術レビュー",en:"Technical review"},href:"/reviewers"},{label:{ja:"研究・PoCのお問い合わせ",en:"Research and PoC inquiries"},href:"/contact"}]}
    >
      {(t, lang) => (
        <div className="rm-page">
          {sections.map(([category, ja, en]) => (
            <section className="rm-section" key={category}>
              <h2>{t(ja,en)}</h2>
              <div className="rm-grid">
                {entries.filter(entry => entry.category === category).map(entry => <PublicationCard key={entry.id} entry={entry} t={t} lang={lang}/>)}
              </div>
            </section>
          ))}
          <section className="rm-section">
            <h2>{t("研究の変遷", "Research timeline")}</h2>
            <ol className="rm-timeline">
              <li><time dateTime="2025-12-05">2025-12-05</time> — {t("意思決定アーキテクチャ", "Decision architecture")}</li>
              <li><time dateTime="2026-09-19">2026-09-19</time> — {t("実行ガバナンスと外部実行結果", "Execution governance and external effects")}</li>
              <li><time dateTime="2026-11-21">2026-11-21</time> — {t("ARM-B共同研究", "ARM-B collaborative research")}</li>
            </ol>
          </section>
          <aside className="rm-note">
            {t("外部掲載は推薦、認証、独立再現試験を意味しません。論文の査読状況は確認されていません。各研究の検証範囲と制限は原典を参照してください。", "Editorial coverage is not endorsement, certification or independent replication. Peer-review status has not been established. Consult each original source for its evidence scope and limitations.")}
          </aside>
        </div>
      )}
    </PageShell>
  );
}
