import about1 from '../images/about-1.webp';
import about2 from '../images/about-2.webp';
import about3 from '../images/about-3.webp';
import about4 from '../images/about-4.webp';
import about5 from '../images/about-5.webp';
import about6 from '../images/about-6.webp';
import { about } from '../data/content';

/* college: the six frames that show the work and the people next to the words
   about them — the ceremony opens the collage as the large frame, the team and
   the project set small around it. */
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
            span-7, so both edges sit on their column lines and the block meets the
            collage on an even seam instead of a ragged one. */}
        <div className="span-7 flex flex-col gap-4">
          {about.map((paragraph, i) => (
            <p
              key={i}
              className="about-bio text-base leading-relaxed text-[var(--ink)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Right side: the collage takes exactly the box the words on the left set —
            the ceremony large, the team and project small around it, so the two
            columns end on the same line whatever the bio's length. The column
            placement is .about-side's own (start-8 alone would also match
            Tailwind's start-8 inset utility and slide the collage 32px right). */}
        <div className="span-5 about-side">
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
