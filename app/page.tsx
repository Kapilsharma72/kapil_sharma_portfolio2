import Hero from "@/components/Hero";
import Grid from "@/components/Grid";
import RecentProjects from "@/components/RecentProjects";
import Footer from "@/components/Footer";
import CodingProfiles from "@/components/CodingProfiles";
import InterviewPlaybooks from "@/components/InterviewPlaybooks";
import AchievementsCertificates from "@/components/AchievementsCertificates";
import MemeCat from "@/components/MemeCat";
import NavbarWrapper from "@/components/NavbarWrapper";

export default function Home() {
  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col mx-auto sm:px-10 px-5 overflow-clip">
      <div className="max-w-7xl w-full">
        <NavbarWrapper />
        <Hero />
        <Grid />
        <RecentProjects />
        <CodingProfiles />
        <AchievementsCertificates />
        <InterviewPlaybooks />
        <Footer />
      </div>
      <MemeCat />
    </main>
  );
}
