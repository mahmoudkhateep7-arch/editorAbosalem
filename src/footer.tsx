import { faCopyright } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Footer() {
  return (
    <footer className={`bg-black py-10`}>
      <div className={`max-w-300 mx-auto`}>
        <p className={`flex items-center text-white justify-center gap-1`}>
          <FontAwesomeIcon className={`text-2xl`} icon={faCopyright}></FontAwesomeIcon>
          <span>all rights belong to mahmoud Khateep</span>
        </p>
      </div>
    </footer>
  )
}