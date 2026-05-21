import { FaLocationArrow, FaEnvelope } from "react-icons/fa";
import Link from "next/link";
import MagicButton from "./ui/MagicButton";
import { LayoutTextFlip } from "./ui/layout-text-flip";
import { socialMedia } from "@/data";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="w-full pb-10 mb-[100px] md:mb-5" id="contact">
      <div className="relative rounded-3xl border border-white/10 bg-white/5 dark:bg-black-200/50 backdrop-blur-md p-8 md:p-12 w-full mx-auto overflow-hidden flex flex-col items-center justify-center text-center shadow-2xl">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

        <h1 className="heading lg:max-w-[45vw] flex flex-col items-center justify-center gap-4 relative z-10">
          <span>Ready to take <span className="text-purple">your</span></span>
          <LayoutTextFlip
            text=""
            words={["digital presence", "business goals", "tech stack", "user experience"]}
            className="text-3xl sm:text-4xl md:text-5xl font-bold px-2 text-purple"
          />
          <span>to the next level?</span>
        </h1>
        <p className="text-white-200 mt-6 md:mt-10 mb-8 max-w-xl text-center relative z-10">
          I&apos;m actively looking for Full Stack / MERN Stack roles. Reach out and let&apos;s build something great together.
        </p>
        <a href="mailto:sharmakapil49996@gmail.com" className="relative z-10">
          <MagicButton
            title="Get In Touch"
            icon={<FaEnvelope />}
            position="right"
          />
        </a>
      </div>
      <div className="flex mt-16 md:flex-row flex-col justify-between items-center gap-y-6 px-4 md:px-12">
        <p className="md:text-base text-sm md:font-normal font-light text-center">
          Copyright © 2025{" "}
          <span className="text-purple font-semibold">Kapil Sharma</span>
        </p>

        <div className="flex items-center justify-center gap-4">
          <p className="md:text-base text-sm md:font-normal font-light">Find me on</p>
          <div className="flex items-center gap-3">
            {socialMedia.map((profile) => (
              <Link
                key={profile.id}
                href={profile.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 bg-black-200/50 hover:bg-white/10 hover:border-white/40 transition-all backdrop-blur-sm shadow-md"
              >
                <Image src={profile.img} alt="social" width={20} height={20} className="object-contain" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
