import { useSelector } from "react-redux";
import TitleSub from "./TitleSub";
import type { RootStat } from "./reduxHieght";
const tit = 'Ready to Level Up Your Content?'
const sub = `Share your channel, style, and goals. I'll reply with ideas and options.`
export default function Contact() {
  const { topBarHight } = useSelector((state: RootStat) => { return (state.layout) })
  return (
    <section style={{ scrollMarginTop: topBarHight }} id={`contact`} className={`py-20 bg-dred-500`}>
      <div className={`max-w-300 mx-auto px-8`}>
        <TitleSub sub={sub} title={tit}></TitleSub>
        {/* form */}
        <div className={`text-white flex flex-col gap-8 `}>


          <div className={`flex flex-col `}>
            <label className={`pb-4 cursor-pointer text-xl`} htmlFor={'name'}>Name *</label>
            <input placeholder={'Name'} className={`p-4 border-t border-primary-accent outline-none`} type="text" id="name" name="name" required></input>
          </div>
          <div className={`flex flex-col `}>
            <label className={`pb-4 cursor-pointer text-xl`} htmlFor={'email'}>Email *</label>
            <input placeholder={'Email'} className={`p-4 border-t border-primary-accent outline-none`} type="email" id="email" name="email" required></input>
          </div>

          <div className={`flex flex-col `}>
            <label className={`pb-4 cursor-pointer text-xl`} htmlFor={'brand'}>Brand / Channel Name</label>
            <input placeholder={'Brand'} className={`p-4 border-t border-primary-accent outline-none`} type="text" id="brand" name="brand" required></input>
          </div>



          <div className={``}>
            <h4 className={`border-b text-xl border-primary-accent pb-4`}>Platform(s)</h4>
            <div className={`flex gap-8 pt-5 max-[600px]:flex-col`}>
              {['youtube', 'tiktok', 'instagram', 'other'].map((item) => {
                return (
                  <label key={item} className={`flex gap-2 text-xl text-white`} htmlFor={item}>
                    <input className={`relative top-px`} id={item} type={'checkbox'}></input>
                    <span className={`capitalize`}>{item}</span>
                  </label>
                )
              })}
            </div>
          </div>

          <div className={``}>
            <h4 className={`pb-4 text-xl`}>Content Type</h4>
            <div className={`flex gap-8 pt-5 border-t border-primary-accent max-[600px]:flex-col`}>
              {['long content', 'short content', 'both'].map((item) => {
                return (
                  <label key={item} className={`flex items-center  gap-2 text-xl text-white`} htmlFor={item}>
                    <input name={'content'} className={`relative top-px`} id={item} type={'radio'}></input>
                    <span className={`capitalize`}>{item}</span>
                  </label>
                )
              })}
            </div>
          </div>

          <div className={`bg-dwhite flex flex-col `}>
            <label htmlFor="message" className={`p-4`}>Message / Project Details</label>
            <textarea placeholder={'enter your message here '} className={`resize-none text-xl outline-none border border-primary-accent flex p-4`} rows={5} name="message" id="message"></textarea>
          </div>



        </div>
      </div>
    </section>
  )
}