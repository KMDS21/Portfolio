import profileImg from '../images/profile.webp';
import { about } from '../data/content';
import { site } from '../data/site';

const About = () => (
  <section id="about" className="section" aria-labelledby="about-h">
    <div className="wrap">
      <div className="section-head">
        <h2 id="about-h">
          About Me. <span className="muted">Undergraduate engineer &amp; student leader.</span>
        </h2>
      </div>

      <div className="grid items-center gap-y-10">
        {/* Bio */}
        <div className="span-7 flex flex-col gap-4">
          {about.map((paragraph, i) => (
            <p key={i} className="max-w-[58ch] text-base leading-relaxed text-[var(--ink)]">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Portrait */}
        <div className="span-5 start-8">
          <div className="frame frame--photo overflow-hidden rounded-[var(--r-lg)] border border-[var(--line)] bg-[var(--surface)]">
            <img
              src={profileImg}
              alt={`${site.name} portrait`}
              className="frame__img aspect-[4/4.3] w-full object-cover"
              width={900}
              height={900}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
