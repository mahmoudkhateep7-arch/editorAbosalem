import TitleSub from "./TitleSub";
import { useSelector } from "react-redux";
import type { RootStat } from "./reduxHieght";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faExternalLinkAlt } from '@fortawesome/free-solid-svg-icons'
const aboutTitle = 'Selected Projects'
const aboutsub = 'Real edits for real channels, brands, and campaigns.'

const cards = [
  {
    imgurl: 'https://images.unsplash.com/photo-1696389500310-cd6d247cb609',
    title: 'YouTube Series Highlights',
    pa: 'Weekly tech review series with fast-paced editing, motion graphics, and retention-focused storytelling.'
  },
  {
    imgurl: 'https://images.unsplash.com/photo-1694878981702-150c7d04f874',
    title: 'TikTok Product Ads',
    pa: 'High-energy product showcases with trending sounds, captions, and scroll-stopping hooks.'
  },
  {
    imgurl: 'https://images.unsplash.com/photo-1670600590516-27cf7a5069ac',
    title: 'Instagram Reels for Fitness Brand',
    pa: 'Motivational workout content with beat-synced cuts, text animations, and brand consistency.'
  },
  {
    imgurl: 'https://images.unsplash.com/photo-1624893395745-a85e2a959c74',
    title: 'Travel Vlog Series',
    pa: 'Cinematic storytelling with color grading, ambient sound design, and emotional pacing.'
  },
  {
    imgurl: 'https://images.unsplash.com/photo-1682632618859-47904338bea1',
    title: 'TikTok Comedy Sketches',
    pa: 'Perfectly timed cuts, sound effects, and visual gags that maximize engagement and shares.'
  },
  {
    imgurl: 'https://images.unsplash.com/photo-1637137467932-844c5736adc3',
    title: 'Instagram Brand Campaign',
    pa: 'Polished promotional content with motion graphics, brand integration, and platform-optimized formatting.'
  },
  {
    imgurl: 'https://images.unsplash.com/photo-1626599157088-7f46db713805',
    title: 'Documentary-Style YouTube',
    pa: 'Long-form educational content with B-roll integration, graphics, and narrative flow.'
  },
  {
    imgurl: 'https://images.unsplash.com/photo-1678329887268-586b9464e207',
    title: 'Viral TikTok Challenges',
    pa: 'Trend-focused content with creative transitions, effects, and algorithm-friendly formatting.'
  },
  {
    imgurl: 'https://images.unsplash.com/photo-1698997367452-2abb541edf28',
    title: 'Instagram Tutorial Reels',
    pa: 'Clear, concise how-to content with text overlays, step markers, and engaging pacing.'
  }
];
export default function Projects() {
  const { topBarHight } = useSelector((staet: RootStat) => { return staet.layout })
  return (
    <section style={{ scrollMarginTop: topBarHight }} id={`projects`} className={` py-20`}>
      <div className={`max-w-400 mx-auto px-8`}>
        {/* text top */}
        <TitleSub title={aboutTitle} sub={aboutsub}></TitleSub>


        {/* cards row */}
        <div className={`grid grid-cols-4  max-[1500px]:grid-cols-3 max-[1200px]:grid-cols-2 max-[850px]:grid-cols-1 gap-8`}>
          {cards.map((item) => {
            return (
              <div className={`text-white group hover:-translate-y-3 duration-300 hover:border  border-primary-accent bg-[#0f0f1e] rounded-2xl overflow-hidden`} key={item.pa}>
                <div className={`h-55`}><img className={`w-full group-hover:scale-[1.05] duration-300  h-full object-cover `} src={item.imgurl} alt={item.title} /></div>
                <div className={`p-10 flex flex-col gap-4`}>
                  <h3 className={`text-2xl font-bold`}>{item.title}</h3>
                  <p className={`text-[16px]`}>{item.pa}</p>
                  <a className={`text-primary-accent hover:gap-6 duration-300 gap-2 flex items-center `} href={item.imgurl} target={'_blank'}>
                    <span>View image</span>
                    <FontAwesomeIcon icon={faExternalLinkAlt}></FontAwesomeIcon>
                  </a>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}