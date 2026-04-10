import { useLayoutEffect } from 'react'
import { setHight, type Dispatcher } from './reduxHieght'
import { useDispatch } from 'react-redux'
import useMeasure from 'react-use-measure'
const links = ['reel', 'projects', 'about', 'testmoinals', 'faq', 'contact']
export default function TopBar() {
  const dispatch: Dispatcher = useDispatch()
  const [divRef, boundss] = useMeasure()

  useLayoutEffect(() => {
    console.log(boundss.height)
    if (boundss.height > 0) {
      dispatch(setHight(boundss.height))
    }
    console.log(boundss.height)
  }, [boundss])
  return (
    <header ref={divRef} className={' bg-[#333333]   sticky w-full  z-50 border-b border-primary-accent top-0 '}>
      {/* container */}
      <div className={`max-w-300 mx-auto  `}>
        {/* row */}
        <div className={` px-8 flex justify-between items-center py-4 min-h-20 max-[930px]:flex-col gap-3`}>
          {/* left */}
          <div className={`text-primary-accent text-2xl max-[580px]:text-[17px]`}><a href="#home">Mahmoud Khateep | Video Editor</a></div>
          {/* right */}
          <div className={`flex gap-4 px-4 max-[580px]:grid max-[580px]:grid-cols-2`}>
            {links.map((item) => {
              if (item == 'faq') {
                item = 'FAQ'
              }
              return (
                <a className={`hover:text-primary-accent text-white capitalize bg-gcreen-400 flex justify-center duration-150 text-xl`} key={item} href={`#${item}`}>{item}</a>
              )
            })}
          </div>

        </div>
      </div>
    </header>
  )
}