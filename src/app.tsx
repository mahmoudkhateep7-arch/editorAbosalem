import About from "./about";
import Contact from "./contact";
import Faq from "./faq";
import Footer from "./footer";
import Hero from "./hero";
import Process from "./proces";
import Projects from "./projects";
import Reel from "./reel";
import Testimainals from "./testimonails";
import TopBar from "./topBar";

export default function App() {
  return (
    <div>
      <p id={'home'}></p>
      <TopBar></TopBar>
      <Hero></Hero>
      <Reel></Reel>
      <Projects></Projects>

      <About></About>
      <Process></Process>
      <Testimainals></Testimainals>
      <Faq></Faq>
      <Contact></Contact>
      <Footer></Footer>
    </div>

  )
}