import about1 from '../images/about-1.webp';
import about2 from '../images/about-2.webp';
import about3 from '../images/about-3.webp';
import about4 from '../images/about-4.webp';
import about5 from '../images/about-5.webp';
import about6 from '../images/about-6.webp';
import { about } from '../data/content';

/* college: the six frames that show the work and the people next to the words
   about them — the ceremony runs tall down the left edge of the collage, the team
   wide across the top of it, the rest set small underneath. */
const collegePhotos = [
  { src: about1, alt: 'Receiving a certificate at the faculty awards ceremony' },
  { src: about2, alt: 'The engineering team outside the faculty building' },
  { src: about3, alt: 'Presenting the Eco HSD project on a tablet' },
  { src: about6, alt: 'Presenter certificate, Computing and Technology Students Research Symposium 2025' },
  { src: about5, alt: 'With the team after the hackathon in the computer lab' },
  { src: about4, alt: 'With the Information Technology Students\u2019 Association team, University of Kelaniya' },
];

const About = () => (
  <section id="about" className="section" aria-labelledby="about-h">
    <div className="wrap">
      <div className="section-head">
        <h2 id="about-h">About Me.</h2>
        <p className="section-head__sub">Undergraduate engineer &amp; student leader.</p>
      </div>

      <div className="grid items-center gap-y-10">
        {/* Bio — set justified: with the 58ch cap gone the paragraphs run the full
            span-6, so both edges sit on their column lines and the block meets the
            collage on an even seam instead of a ragged one. Six columns against the
            collage's six is the equal halves the pair reads as one centred block
            rather than a text column with pictures squeezed beside it. */}
        <div className="span-6 about-copy flex flex-col gap-3">
          {about.map((paragraph, i) => (
            <p
              key={i}
              className="about-bio text-[15px] leading-[1.55] text-[var(--ink)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Right side: the collage takes exactly the box the words on the left set —
            the ceremony tall down the left of it, the team wide across the top, the
            rest small below, so the two columns end on the same line whatever the
            bio's length. The placement is .about-side's own: the grid-column names
            column 7 outright, so nothing else can nudge the collage off it. */}
        <div className="span-6 about-side">
          <div className="about-college">
            {collegePhotos.map(({ src, alt }, i) => (
              <figure className={`about-college__cell pc-${i + 1}`} key={src}>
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
