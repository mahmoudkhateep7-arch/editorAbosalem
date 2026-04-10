import { useSelector } from 'react-redux'
import bg from './bg.jpg'
import type { RootStat } from './reduxHieght'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTiktok, faYoutube, faInstagram } from '@fortawesome/free-brands-svg-icons'
const social = [
  { icona: faInstagram, urlSite: 'https://instagram.com' },
  { icona: faYoutube, urlSite: 'https://youtube.com' },
  { icona: faTiktok, urlSite: 'https://tiktok.com' },

]
export default function Hero() {


  const { topBarHight } = useSelector((state: RootStat) => { return state.layout })
  return (

    <section style={{ minHeight: `calc(100vh - ${topBarHight}px)` }} className={`relative   z-10`}>

      <img style={{ maxHeight: `calc(100vh - ${topBarHight}px)` }} src={bg} className={`absolute z-[-3] inset-0 w-full  brightness-[0.3] object-cover `} />
      <div style={{ maxHeight: `calc(100vh - ${topBarHight}px)` }} id={`liner`} className={`absolute z-[-1] inset-0 `}></div>

      {/* container */}
      <div className={`max-w-300mx-auto  relative z-10 `}>

        {/*  content */}
        <div style={{ minHeight: `calc(100vh - ${topBarHight}px)` }} className={`bg-amfber-300   max-w-200  mx-auto py-14 px-8     flex flex-col justify-center text-center`}>
          <h1 id={`bglinder`} className={`text-6xl max-[520px]:text-2xl max-[666px]:text-4xl  leading-[1.1] font-bold text-transparent bg-clip-text`}>
            I Turn Your Ideas into Scroll-Stopping Content.
          </h1>
          <p className={`text-[#b0b0b0] max-[666px]:text-xl max-[520px]:text-[16px]  text-2xl py-8`}> Social media video editor for YouTube, TikTok, and Instagram editor for YouTube, TikTok, and Instagram editor for YouTube, TikTok, and Instagram editor for YouTube, TikTok, and Instagram — helping creators, brands, and agencies stand out.</p>
          <div className={`flex items-center justify-center gap-8 pb-12 max-[566px]:flex-col `}>
            <button className={`py-4 px-10 hover:bg-[#7a3dff] hover:cursor-pointer duration-150 hover:shadow-2xl hover:-translate-y-2 text-xl font-semibold rounded-lg bg-[#601cfc] text-white shadow-lg`}>Watch My Reel</button>
            <button className={`py-4 text-[#601cfc] border-2 border-[#601cfc] hover:bg-black hover:-translate-y-2 duration-150 cursor-pointer px-10 text-xl font-semibold rounded-lg `}>Work With Me</button>
          </div>

          <div className={`flex gap-8 text-3xl items-center text-[#601cfc] opacity-[.8]  justify-center`}>
            {social.map((item) => {
              return (
                <a rel={'noopener noreferrer"'} target={'_blank'} key={item.urlSite} href={item.urlSite}><FontAwesomeIcon className={`hover:scale-[1.5] hover:-translate-y-1 hover:text-white duration-150`} icon={item.icona}></FontAwesomeIcon></a>
              )
            })}
          </div>

        </div>

      </div>
    </section>
  )
}