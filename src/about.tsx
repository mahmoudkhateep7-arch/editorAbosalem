import { useSelector } from "react-redux"
import type { RootStat } from "./reduxHieght"
import TitleSub from "./TitleSub"
import aboutImg from './aboutme.jpg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faVideo,
  faMobileAlt,
  faClosedCaptioning,
  faMagic,
  faPalette,
  faTools
} from '@fortawesome/free-solid-svg-icons';

const whatIdoArray = [
  {
    icona: faVideo,
    title: "YouTube long-form editing"
  },
  {
    icona: faMobileAlt,
    title: "TikTok/Reels short-form content"
  },
  {
    icona: faClosedCaptioning,
    title: "Captioning & Subtitles"
  },
  {
    icona: faMagic,
    title: "Motion Graphics Basics"
  },
  {
    icona: faPalette,
    title: "Color Grading & Sound Design"
  },
  {
    icona: faTools,
    title: "Premiere Pro, After Effects, DaVinci"
  },
];
const desc = `I'm a social media video editor with years of experience working with online creators, brands, and agencies.My focus is on creating content that hooks viewers in the first 3 seconds, maintains retention throughout, and tells compelling stories in platform - native styles.Whether it's a 15-second TikTok or a 20-minute YouTube video, I understand what makes content perform.`

export default function About() {
  const { topBarHight } = useSelector((staet: RootStat) => { return staet.layout })

  return (
    <section style={{ scrollMarginTop: topBarHight }} id={'about'} className={`py-20  text-white`}>
      <div className={` max-w-300 mx-auto px-8`}>
        <TitleSub sub={''} title={'About Me'}></TitleSub>

        {/* row */}
        <div className={`grid grid-cols-[1fr_1.5fr] max-[900px]:grid-cols-1 bg-amdber-200 gap-14 `}>

          {/* img */}
          <div className={'bg-ambcer-500 flex'}><img className={`w-full h-full border border-primary-accent object-cover`} src={aboutImg} alt="" /></div>

          {/* text */}
          <div className={`flex flex-col justify-center `}>

            <p className="text-[1.1rem] pb-10">{desc}</p>

            <div className={``}>
              <h3 className={`text-2xl pb-4`}>What I Do</h3>
              <div className={` p-2 max-[900px]:grid-cols-2 max-[700px]:grid-cols-1  max-[1056px]:grid-cols-1 grid grid-cols-2 gap-y-4 max-[1160px]:[&_div]:text-sm`}>
                {whatIdoArray.map((item) => {
                  return (
                    <div key={item.title} className={`flex x items-center gap-2`}><FontAwesomeIcon className={'text-primary-accent text-xl'} icon={item.icona}></FontAwesomeIcon> <span>{item.title}</span></div>
                  )
                })}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}