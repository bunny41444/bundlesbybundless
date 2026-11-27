import type { Metadata } from "next";
import { aiAssets } from "@/lib/aiAssets";

export const metadata: Metadata = { title: "AI disclosure & credits" };

export default function AiCreditsPage() {
  return (
    <>
      <section className="page-hero small">
        <div className="container">
          <p className="eyebrow">Transparency</p>
          <h1>AI disclosure &amp; credits</h1>
          <p>This site was built for an assessment where AI use is integrated (Level 3). Everything below was generated or assisted by AI and is referenced in the accompanying report.</p>
        </div>
      </section>
      <section className="section">
        <div className="container narrow">
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th scope="col">Material</th><th scope="col">Where</th><th scope="col">Tool</th><th scope="col">Status</th></tr>
              </thead>
              <tbody>
                {aiAssets.map((a) => (
                  <tr key={a.item}><th scope="row">{a.item}</th><td>{a.where}</td><td>{a.tool}</td><td>{a.status}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <h2 className="section-title left">References</h2>
          <p className="ref">Anthropic. (2026). <em>Claude</em> (Opus 5.5 version) [Large language model]. https://claude.ai</p>
          <p className="ref">OpenAI. (2026). <em>ChatGPT</em> (image generation) [AI image generator]. https://chatgpt.com</p>
          <p className="small muted">Check both references against the University&apos;s APA 7th AI text and image reference builders before submission.</p>
        </div>
      </section>
    </>
  );
}
