import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { SiteGlobe } from "@/components/SiteGlobe";
import { Skills } from "@/components/Skills";
import { Testimonials } from "@/components/Testimonials";
import { SocialLinks } from "@/components/SocialLinks";
import { portfolio as d } from "@/data";

export default function Home() {
  return (
    <>
      <SiteGlobe projects={d.projects.items} skills={d.skills.categories} />
      <Navbar person={d.person} navigation={d.navigation} />
      <main id="main" className="mx-auto w-[calc(100%-1.5rem)] max-w-7xl space-y-24 pb-12 pt-16">
        <Hero person={d.person} hero={d.hero} />
        <About data={d.about} />
        <Skills data={d.skills} />
        <Experience data={d.experience} />
        <Projects data={d.projects} />
        {/* <Process data={d.process} /> */}
        <Testimonials data={d.testimonials} />
        <Contact data={d.contact} social={d.social} />

        {/* Mobile: horizontal social row below contact section */}
        <SocialLinks variant="mobile" />
      </main>
      {/* Desktop: vertical social sidebar — pushed to the bottom with empty space above */}
      <div className="hidden lg:flex fixed left-0 top-0 bottom-0 z-10 flex flex-col items-center px-3">
        <SocialLinks variant="desktop" />
      </div>
      <Footer text={d.footer.text} />
    </>
  );
}
