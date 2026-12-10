import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { RecruiterCTA } from "@/components/RecruiterCTA";
import { Navbar } from "@/components/Navbar";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Testimonials } from "@/components/Testimonials";
import { portfolio as d } from "@/data";

export default function Home() {
  return (
    <>
      <Navbar person={d.person} navigation={d.navigation} />
      <main id="main" className="mx-auto w-[calc(100%-1.5rem)] max-w-6xl space-y-5 pb-4">
        <Hero person={d.person} hero={d.hero} />
        <About data={d.about} />
        <Skills data={d.skills} />
        <Experience data={d.experience} />
        <Projects data={d.projects} />
        <Process data={d.process} />
        <Testimonials data={d.testimonials} />
        <Contact data={d.contact} social={d.social} />
      </main>
      <RecruiterCTA
        resumeUrl={d.hero.resume.url}
        email={d.social.find((s) => s.label === "Email")?.href?.replace(/^mailto:/i, "") ?? ""}
      />
      <Footer text={d.footer.text} />
    </>
  );
}
