import type { CSSProperties } from 'react';
import { site } from '../data/site';

const px = (o: Record<string, string>): CSSProperties => o as CSSProperties;

/** hero-triptych: the headline on span-3, a collage of engineering fragments on span-6 start-4
 *  that changes set, one action pair on span-3 at the right line. No photographs: every piece is
 *  type and drawn UI, and one piece of each set ends at 96% of the collage. */
const Hero = () => (
  <section className="hero hero--triptych" data-enter aria-labelledby="hero-h">
    <div className="wrap">
      <div className="hero-text grid hero__grid">
        <div className="span-3">
          <h1 id="hero-h">Software engineering portfolio</h1>
          <p className="hero__lead">{site.tagline}</p>
        </div>

        <div
          className="ly-collage span-6 start-4"
          role="img"
          aria-label="TypeScript code, a CI pipeline with passing checks, a test run and the count of shipped builds from Kaveesha's work"
        >
          <div className="ly-collage__set is-on">
            <div className="ly-piece pc-code" style={px({ left: '4%', top: '6%', width: '52%' })}>
              <span className="fname">api/projects.ts</span>
              <span className="ln">
                <span className="tag">export async</span> <span className="tag">function</span> ship() {'{'}
              </span>
              <span className="ln">
                {'  '}<span className="tag">const</span> suite = <span className="str">'4-layer tests'</span>;
              </span>
              <span className="ln">
                {'  '}<span className="tag">return</span> {'{'} stack: <span className="str">'React · Express · AWS'</span> {'}'};
              </span>
              <span className="ln dim">{'}'}</span>
            </div>

            <div className="ly-piece pc-ci" style={px({ left: '58%', top: '6%', width: '38%' })}>
              <span className="ttl">CI / CD pipeline</span>
              <div className="row">
                <span>TypeScript &amp; lint</span>
                <span>Passed</span>
              </div>
              <div className="row">
                <span>API integration (7)</span>
                <span>Passed</span>
              </div>
              <div className="row run">
                <span>AWS EC2 + PM2</span>
                <span>Live</span>
              </div>
            </div>

            <div className="ly-piece pc-stat" style={px({ left: '4%', top: '56%', width: '40%', height: '36%' })}>
              <b>06</b>
              <span>Shipped &amp; active builds</span>
            </div>

            <div className="ly-piece pc-term" style={px({ left: '46%', top: '48%', width: '50%', height: '48%' })}>
              <span className="ln">$ git push origin main</span>
              <span className="ln"><span className="ok">✓</span> build passed · 7 tests</span>
              <span className="ln"><span className="mut">deploy → aws ec2 · pm2 online</span></span>
              <span className="ln"><span className="mut">status: production</span></span>
            </div>
          </div>

          <div className="ly-collage__set" aria-hidden="true">
            <div className="ly-piece pc-ci" style={px({ left: '4%', top: '6%', width: '44%' })}>
              <span className="ttl">Deployments</span>
              <div className="row">
                <span>Frontend · Amplify</span>
                <span>Ready</span>
              </div>
              <div className="row">
                <span>Backend · EC2</span>
                <span>Ready</span>
              </div>
              <div className="row run">
                <span>Database · Neon</span>
                <span>Live</span>
              </div>
            </div>

            <div className="ly-piece pc-code" style={px({ left: '52%', top: '6%', width: '44%' })}>
              <span className="fname">tests/api.test.ts</span>
              <span className="ln">
                <span className="tag">describe</span>(<span className="str">'auth'</span>, () =&gt; {'{'}
              </span>
              <span className="ln">
                {'  '}<span className="tag">it</span>(<span className="str">'rejects bad tokens'</span>)
              </span>
              <span className="ln">
                {'  '}<span className="tag">it</span>(<span className="str">'enforces roles'</span>)
              </span>
              <span className="ln dim">{'}'});</span>
            </div>

            <div className="ly-piece pc-term" style={px({ left: '4%', top: '52%', width: '44%', height: '40%' })}>
              <span className="ln">$ npm test</span>
              <span className="ln"><span className="ok">✓ 7 passed</span></span>
              <span className="ln"><span className="mut">integration · security</span></span>
            </div>

            <div className="ly-piece pc-stat" style={px({ left: '50%', top: '50%', width: '46%', height: '46%' })}>
              <b>11</b>
              <span>Working sessions to V2</span>
            </div>
          </div>
        </div>

        <div className="span-3 start-10 hero__cta">
          <div className="btn-row">
            <a className="btn btn--primary" href="#projects">
              View projects
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path className="m-arrow__stem" d="M1 6h8" />
                <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </a>
            <a className="btn btn--secondary" href={`mailto:${site.email}`}>Email me</a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
