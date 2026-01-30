import { siteConfig } from '@/lib/config';
import { getAllPosts } from '@/lib/markdown';
import { formatDate, getYear } from '@/lib/utils';
import Link from 'next/link';

export default async function Blog() {
  const posts = await getAllPosts();
  
  return (
    <div className="post">
      <div className="header-bar">
        <h1>Links</h1>
        <h2>{siteConfig.blog_description}</h2>
      </div>

      <div className="physics-link">
        <li>
          <a href="https://www.youtube.com/watch?v=j4JuSeL1ySA&list=PLDlWMHnDwyljrnVxoGoBkHclt3VEkP0Kf">Particle physics lecture series by Alex Flournoy</a>
        </li>
        <li>
          <a href="http://inside.mines.edu/~aflourno/PhysicsX/X.shtml"> Physics X lectures by Prof Alex Flournoy </a>
        </li>
        <li>
          <a href="https://youtu.be/628eVJgHD6I">Wittgenstein: This is very pleasant pineapple</a>
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=FcgWdgmYoCI">Atoms of Spacetime and Nature of Gravity</a>
        </li> 
        <li>
          <a href="https://youtu.be/OIcFSHAz4E8?list=PLA4EC90E292F01A87">Liquid helium 2: The superfluid phase of helium by Alferd Leitner</a>
        </li>
        <li>
          <a href="https://www.goodtheorist.science/">How to be a good theoretical physicist.</a>
        </li>
        <li>
          <a href="https://www.rigb.org/">The Royal Institute</a>
        </li>
        <li> 
          <a href="https://www.smithsonianmag.com/innovation/theory-of-relativity-then-and-now-180956622/">Theory of relativity, Then and Now</a>
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=5hVmeOCJjOU">Ri lecture: History of Quantum Mechanics</a>
        </li>
        <li>
          <a href="https://plato.stanford.edu/entries/qm/">Quantum Mechanics</a>
        </li>
        <li>
          <a href="https://www.amazon.in/Wings-Fire-Autobiography-Abdul-Kalam/dp/8173711461">Wings of Fire</a>
        </li>
        <li>
          <a href="https://www.amazon.in/Theory-Everything-Stephen-Hawking/dp/8179925919/ref=asc_df_8179925919/?tag=googleshopdes-21&linkCode=df0&hvadid=396985628844&hvpos=&hvnetw=g&hvrand=16809604805288037069&hvpone=&hvptwo=&hvqmt=&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9301027&hvtargid=pla-318700102030&psc=1&ext_vrnc=hi">The theory of Everything</a>
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=x86hLtOkou8">Wittgenstein's bettle in a box</a>
        </li>
        <li>
          <a href="https://www.amazon.in/Ignited-Minds-Unleashing-power-within/dp/0143424122">Ignited Minds: Unleashing power within</a>
        </li>
        <li>
          <a href="https://www.cmuse.org/history-of-music/">History of Music</a>
        </li>
        <li>
          <a href="https://www.itcsra.org/Story-of-Hindustani-Classical-Music">Story of Hindustani Classical Music</a>
        </li>
        <li>
          <a href="https://medium.com/@ektajalotra/history-of-indian-classical-music-88e6d14ba93e">History of indian classical music</a>
        </li>
        <li>
          <a href="http://eprints.ma.man.ac.uk/1548/1/covered/MIMS_ep2010_103.pdf">An exploration of the relationship between Music and Mathematics</a>
        </li>
        <li>
          <a href="https://royalsocietypublishing.org/doi/10.1098/rsif.2018.0640">The future of Quantum biology</a>
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=4Lb-6rxZxx0">The monty hall problem</a>
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=rudzYPHuewc">Rock, paper, scissors; the math</a>
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=iW_LkYiuTKE">Good Will Hunting problem</a>
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=d6c6uIyieoo">The Riemann hypothesis</a>
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=SzjdcPbjaR4">Who was the real Good Will Hunting?</a>
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=2cM8GiRl504">Escaping from a black hole</a>
        </li>
        <li>
          <a href="https://www.youtube.com/watch?v=BIvezCVcsYs">How to image something that is hidden</a>
        </li>
        <li>
          <a href="https://www.vox.com/2020/7/23/21334473/slow-motion-movies-history">How slow motion cameras changed the movies we see</a>
        </li>
        <li>
          <a href="https://www.cadcrowd.com/blog/101-inventions-that-changed-the-world-in-the-last-100-years/">101 inventions that changed the world</a>
        </li>
        <li>
          <a href="https://youtu.be/7uRPPaYuu44">A new theory to the formation of moon</a>
        </li>
        <li>
          <a href="https://youtu.be/58e_Nz-4lv4"> Who controls us ?</a>
        </li>
      </div>
    </div>
  );
}
