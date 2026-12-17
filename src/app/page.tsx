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
import { Icon } from "@/components/Icon";
import { Testimonials } from "@/components/Testimonials";
import { portfolio as d } from "@/data";

export default function Home() {
  return (
    <>
      <SiteGlobe projects={d.projects.items} skills={d.skills.categories} />
      <Navbar person={d.person} navigation={d.navigation} />
      <main id="main" className="mx-auto w-[calc(100%-1.5rem)] max-w-7xl space-y-24 pb-12">
        <Hero person={d.person} hero={d.hero} />
        <About data={d.about} />
        <Skills data={d.skills} />
        <Experience data={d.experience} />
        <Projects data={d.projects} />
        {/* <Process data={d.process} /> */}
        <Testimonials data={d.testimonials} />
        <Contact data={d.contact} social={d.social} />
      </main>
      {/* Sticky social sidebar on the left edge (body-level, out of main) */}
      <div className="fixed left-0 top-1/2 -translate-y-1/2 z-10 flex flex-col items-center space-y-14 py-4 px-3">
        {d.social.map((s, i) => (
          <div key={s.label} className="relative">
            <div className="" /> 
            <a
              href={s.href}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="grid place-items-center h-10 w-10 rounded-full bg-transparent text-slate-600 hover:text-[#0f766e] dark:text-slate-400 dark:hover:text-[#64E6D6] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-offset-[#0b141f]"
            >
              <Icon name={s.icon} size={18} aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>
      <Footer text={d.footer.text} />
    </>
  );
}
