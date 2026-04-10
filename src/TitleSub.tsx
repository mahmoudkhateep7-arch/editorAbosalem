export default function TitleSub({ title, sub }: { title: string, sub: string }) {
  return (
    <div className={` flex flex-col justify-center text-center items-center gap-4 pb-14`}>
      <h2 className="text-3xl font-bold text-white max-[800px]:text-2xl max-[540px]:text-xl">{title}</h2>
      <p className="text-white text-xl">{sub}</p>
    </div>

  )
}