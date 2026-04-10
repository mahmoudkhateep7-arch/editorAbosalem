import { useSelector } from "react-redux"
import type { RootStat } from "./reduxHieght"
import { useEffect, useState } from "react"
import TitleSub from "./TitleSub"

export default function Reel() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    setTimeout(() => {
      setShow(true)
    }, 5000)
  }, [])
  const { topBarHight } = useSelector((state: RootStat) => { return state.layout })
  return (
    <section style={{ scrollMarginTop: topBarHight }} id={`reel`} className={`py-20 bg-[#0b0b16]`}>
      <div className={`max-w-300 mx-auto px-8`}>

        <TitleSub title={'Featured Showreel'} sub={'A 60-second highlight of edits for creators, brands, and viral campaigns.'}></TitleSub>

        <div className={`border max-w-200 mx-auto  rounded-4xl aspect-video relative `}>

          <iframe className={`absolute inset-0 border text-primary-accent w-full h-full rounded-4xl`}
            width="560"
            height="315"

            src="https://www.youtube.com/embed/8QQdIieD4tw?mute=1"
            title="Python Programming Crash Course"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen>
          </iframe>
          {show &&
            <p className={`text-white  flex w-full h-full justify-center items-center `}>could not load the vid sorry</p>

          }
        </div>

      </div>
    </section >
  )
}