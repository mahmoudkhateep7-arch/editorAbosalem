import { useSelector } from "react-redux";
import TitleSub from "./TitleSub";
import type { RootStat } from "./reduxHieght";

const testimonials = [
  {
    quote: "Alex transformed my YouTube channel. The retention went up 40% after he started editing. His understanding of pacing and storytelling is incredible.",
    author: "Sara Johnson",
    role: "YouTube Creator, 180K+ Subs"
  },
  {
    quote: "Fast turnaround, professional quality, and always nails the brief. Alex is my go-to editor for all Instagram content.",
    author: "Emily Rodriguez",
    role: "Social Media Manager, Creative Agency"
  },
  {
    quote: "The attention to detail is unmatched. Every cut, every transition, every caption placement is intentional. That's what sets Alex apart.",
    author: "David Park",
    role: "Content Creator, 500K+ TikTok Followers"
  }
];

export default function Testimainals() {
  const { topBarHight } = useSelector((staet: RootStat) => { return staet.layout })
  return (
    <section style={{ scrollMarginTop: topBarHight }} id={`testmoinals`} className={`py-20 bg-amber-2d00`}>
      <div className={`mx-auto max-w-300`}>
        <TitleSub title={'What Clints Say'} sub={''}></TitleSub>

        {/* grid row */}
        <div className={'bg-black text-white grid grid-cols-3  gap-10 max-[1130px]:grid-cols-2 max-[787px]:grid-cols-1 px-8'}>
          {testimonials.map((item) => {
            return (
              <div key={item.author} className={`flex hover:-translate-y-4 duration-200 border-l border-b border-transparent hover:border-primary-accent accent pl-12 p-3 flex-col bg-acmber-300 gap-4 max-[1100px]:grid-cols-2 `}>
                <p className={`text-[16px] pr-10 max-[787px]:pr-30`}>" {item.quote} "</p>

                <h3 className={`text-2xl`}>{item.author}</h3>
                <p className={`text-[14px] `}>{item.role}</p>

              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}