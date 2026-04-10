import TitleSub from "./TitleSub";
const processSteps = [
  {
    number: "01",
    title: "Share Your Content & Goals",
    description: "Tell me about your channel, brand, and what you want to achieve. Share raw footage and your vision."
  },
  {
    number: "02",
    title: "Get a Tailored Edit Style",
    description: "I'll create a custom editing approach that matches your brand and maximizes platform performance."
  },
  {
    number: "03",
    title: "Review & Refine",
    description: "You'll receive a draft for feedback. We'll refine until it's exactly what you envisioned."
  }
];
export default function Process() {
  return (
    <section className={`py-20 bg-amber-2d00`}>
      <div className={`mx-auto max-w-300`}>
        <TitleSub title={'How We Work Together'} sub={''}></TitleSub>

        {/* grid row */}
        <div className={'bg-black text-white grid grid-cols-3 text-center gap-10 max-[1130px]:grid-cols-2 max-[767px]:grid-cols-1 px-8'}>
          {processSteps.map((item) => {
            return (
              <div key={item.number} className={`flex  p-3 flex-col bg-acmber-300 gap-4 max-[1100px]:grid-cols-2 `}>

                <div className={`text-primary-accent text-4xl font-bold opacity-[0.5]`}>{item.number}</div>
                <h3 className={`text-2xl`}>{item.title}</h3>
                <p className={`text-[14px] max-w-3/4 mx-auto`}>{item.description}</p>

              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}