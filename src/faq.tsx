import { useSelector } from "react-redux"
import { faPlus, faMinus } from '@fortawesome/free-solid-svg-icons';
import type { RootStat } from "./reduxHieght"
import TitleSub from "./TitleSub"
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
const faqData = [
  {
    question: "How does pricing work?",
    answer: "I offer both package deals and per-video pricing depending on your needs. Packages are great for ongoing content (weekly videos, monthly campaigns), while per-video pricing works well for one-off projects. Contact me for a custom quote based on your content type, length, and complexity."
  },
  {
    question: "What's the typical turnaround time?",
    answer: "For short-form content (TikTok/Reels), expect 2-3 business days. YouTube videos typically take 5-7 business days depending on length and complexity. Rush delivery is available for an additional fee. I'll always communicate realistic timelines upfront."
  },
  {
    question: "How many revisions are included?",
    answer: "All projects include 2 rounds of revisions to ensure you're completely satisfied. Additional revisions can be added if needed. My goal is to get it right, so I'm flexible and collaborative throughout the process."
  },
  {
    question: "How do we share content and files?",
    answer: "I work with Google Drive, Dropbox, WeTransfer, or Frame.io—whatever you're most comfortable with. You'll share raw footage and assets, and I'll deliver final videos in your preferred format and resolution. All files are handled securely and professionally."
  },
  {
    question: "Do you work with new creators or only established channels?",
    answer: "I work with creators at all stages! Whether you're just starting out or have millions of followers, I tailor my approach to your current needs and growth goals. Everyone starts somewhere, and I love being part of that journey."
  }
];

export default function Faq() {
  const { topBarHight } = useSelector((state: RootStat) => { return state.layout })
  const [open, setIsOpen] = useState(-1)
  return (
    <section style={{ scrollMarginTop: topBarHight }} id={`FAQ`} className={`py-20 bg-black`}>
      <div className={`max-w-300 mx-auto`}>
        <TitleSub sub={''} title={'FAQ'}></TitleSub>

        {/* flex */}
        <div className={`flex flex-col gap-8 px-8`}>
          {faqData.map((item, index) => {
            const show = open === index
            return (
              <div className={` p-2 flex flex-col gap-5`} key={item.question}>
                <div
                  onClick={() => {
                    setIsOpen(() => {
                      return (
                        open == index ? -1 : index
                      )
                    })
                  }}
                  className={`flex cursor-pointer hover:bg-primary-accent justify-between text-2xl text-white items-center`} >
                  <h3>{item.question}</h3>
                  {show == false &&
                    <FontAwesomeIcon icon={faPlus}></FontAwesomeIcon>

                  }

                  {show &&
                    <FontAwesomeIcon icon={faMinus}></FontAwesomeIcon>

                  }

                </div>
                {show &&

                  <p key={'answer'}
                    className={`text-white overflow-hidden text-[18px] max-w-4/5`}>
                    {item.answer}
                  </p>
                }

              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}