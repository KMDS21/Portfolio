import profileImg from '../images/profile.webp';
import about1 from '../images/about-1.webp';
import about2 from '../images/about-2.webp';
import about3 from '../images/about-3.webp';
import about4 from '../images/about-4.webp';
import about5 from '../images/about-5.webp';
import about6 from '../images/about-6.webp';
import { about } from '../data/content';
import { site } from '../data/site';

/* college: the association, the team, the project, the symposium — the six frames
   that show the work and the people next to the words about them. */
const collegePhotos = [
  { src: about4, alt: 'With the Information Technology Students\u2019 Association team, University of Kelaniya' },
  { src: about2, alt: 'The engineering team outside the faculty building' },
  { src: about3, alt: 'Presenting the Eco HSD project on a tablet' },
  { src: about5, alt: 'With the team after the hackathon in the computer lab' },
  { src: about6, alt: 'Presenter certificate, Computing and Technology Students Research Symposium 2025' },
  { src: about1, alt: 'Receiving a certificate at the faculty awards ceremony' },
];

const About = () => (
  <section id="about" className="section" aria-labelledby="about-h">
    <div className="wrap">
      <div className="section-head">
        <h2 id="about-h">About Me.</h2>
        <p className="section-head__sub">Undergraduate engineer &amp; student leader.</p>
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

        {/* Right side: the collage takes exactly the box the words on the left set —
            the portrait and two college frames large, the rest small, so the two
            columns end on the same line whatever the bio's length. */}
        <div className="span-5 start-8 about-side">
          <div className="about-college">
            <figure className="about-college__cell pc-1">
              <img
                src={profileImg}
                alt={`${site.name} portrait`}
                width={900}
                height={900}
                loading="lazy"
                decoding="async"
              />
            </figure>
            {collegePhotos.map(({ src, alt }, i) => (
              <figure className={`about-college__cell pc-${i + 2}`} key={src}>
                <img src={src} alt={alt} loading="lazy" decoding="async" />
              </figure>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
