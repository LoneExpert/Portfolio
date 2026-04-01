import Image from "next/image";
import navbar_logo from "../assets/nav_bar_icon.jpg";
export default function Navbar() {
  return (
    <>
      <nav className="flex justify-between items-center pt-8">
        <div className="flex items-center gap-2 pl-6">
          <Image src={navbar_logo} alt="Navbar Logo" width={20} height={20} className="hover:cursor-pointer"/>
          <p className="hover:cursor-pointer text-white">
            <span className="text-2xl font-bold text-red-500">A</span>ryan
          </p>
        </div>

        <div className="flex items-center gap-9 pr-8">
          <p className="hover:cursor-pointer text-white">Portfolio</p>
          <p className="hover:cursor-pointer text-white">Contact Me</p>
          <p className="hover:cursor-pointer text-white">Dark Mode</p>
        </div>
      </nav>
    </>

  );
}

