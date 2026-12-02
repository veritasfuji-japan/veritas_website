import entries from "../data/researchMedia.json";
import { makeT } from "./landingText.js";

export default function ResearchMediaPreview({lang}) {
  const t = makeT(lang);
  const featured = entries.filter(entry => entry.category === "featured");
  return (
    <section className="container" style={{paddingBlock:"3rem"}} aria-labelledby="research-media-preview">
      <p className="small">RESEARCH &amp; MEDIA</p>
      <h2 id="research-media-preview">{t("研究成果とメディア掲載","Research & Media")}</h2>
      <p className="body">{t("公開論文、外部編集記事、寄稿と共同研究。","Public research papers, editorial coverage, guest contributions and collaborative research.")}</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,16rem),1fr))",gap:"1rem",marginBlock:"1.5rem"}}>
        {featured.map(entry => <article key={entry.id} style={{border:"1px solid #DDD7C5",borderRadius:"14px",padding:"1rem"}}>
          <p className="small">{entry.publisher}</p>
          <h3 lang="en">{entry.title}</h3>
          <p className="body">{entry.description[lang]}</p>
        </article>)}
      </div>
      <a href="/research-media" style={{textDecoration:"underline"}}>{t("研究・メディア掲載一覧を見る","Explore Research & Media")} <span aria-hidden="true">→</span></a>
    </section>
  );
}
