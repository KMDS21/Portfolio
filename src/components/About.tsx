import heroPortrait from '../images/hero-portrait.webp';
import { about } from '../data/content';
import { site } from '../data/site';

const About = () => (
  <section id="about" className="section" aria-labelledby="about-h">
    <div className="wrap">
      <div className="grid items-stretch gap-y-10">
        {/* Left column: About Me topic + bio paragraphs */}
        <div className="span-6 about-copy flex flex-col justify-between gap-6">
          <div className="section-head !mb-0">
            <h2 id="about-h">About Me.</h2>
            <p className="section-head__sub">Undergraduate engineer &amp; student leader.</p>
          </div>

          <div className="flex flex-col gap-3">
            {about.map((paragraph, i) => (
              <p
                key={i}
                className="about-bio text-[15px] leading-[1.6] text-[var(--ink)]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        {/* Right column: engineering cards spanning from the About Me topic to the bottom edge */}
        <div className="span-6 about-side">
          <div
            className="ly-collage about-collage"
            role="img"
            aria-label="Engineering artifacts: TypeScript React code, portrait, GitHub Actions CI checks, and 6 shipped and active projects"
          >
            <div className="ly-collage__set is-on">
              <div className="ly-piece pc-code" style={{ left: '0%', top: '0%', width: '54%' }}>
                <span className="fname">src/routes/projects.ts</span>
                <span className="ln">
                  <span className="tag">export</span> <span className="tag">async</span>{' '}
                  <span className="tag">function</span> verifyRelease() {'{'}
                </span>
                <span className="ln">
                  &nbsp;&nbsp;<span className="tag">const</span> suite ={' '}
                  <span className="str">'4-layer backend'</span>;
                </span>
                <span className="ln">
                  &nbsp;&nbsp;<span className="tag">return</span> {'{'} stack:{' '}
                  <span className="str">'React · Express · AWS'</span> {'}'};
                </span>
                <span className="ln dim">{'}'}</span>
              </div>

              <div
                className="ly-piece"
                style={{ left: '57%', top: '0%', width: '43%', height: '54%' }}
              >
                <img
                  src={heroPortrait}
                  alt={site.name}
                  style={{ objectPosition: '50% 25%' }}
                />
              </div>

              <div
                className="ly-piece pc-ci"
                data-m-loop
                style={{ left: '0%', top: '46%', width: '54%' }}
              >
                <span className="ttl">CI / CD Pipeline</span>
                <div className="row">
                  <span>TypeScript &amp; Lint</span>
                  <span>Passed</span>
                </div>
                <div className="row">
                  <span>API Integration (7)</span>
                  <span>Passed</span>
                </div>
                <div className="row run">
                  <span>AWS EC2 + PM2</span>
                  <span>Live</span>
                  <i className="row__pulse" aria-hidden="true" />
                </div>
              </div>

              <div
                className="ly-piece pc-stat"
                style={{ left: '57%', top: '59%', width: '43%', height: '40%' }}
              >
                <b>06</b>
                <span>Shipped &amp; active builds</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
