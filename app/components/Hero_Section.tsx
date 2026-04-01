import hero_section_logo from '../assets/nav_bar_icon.jpg';
import Image from 'next/image';
export default function Hero_Section() {
  return (
    <>
        <div className="flex justify-between items-center">
            <div className="w-1/2">
            <p className="text-white">Hi, </p>
            <p className="text-white">I'm Aryan Shubbu,</p>
            <p className="text-blue-500">Software Developer Engineer</p>
            </div>
            <div className="w-1/2">
            <Image src={hero_section_logo} alt="Hero Image" className="w-full h-auto"/>
            </div>
        </div>
    </>
  );
}
