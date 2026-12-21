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
        <div className="lg:hidden mt-10 flex items-center justify-center gap-6">
          {d.social.map((s, i) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="grid place-items-center h-11 w-11 rounded-full bg-transparent text-slate-600 hover:text-[#0f766e] dark:text-slate-400 dark:hover:text-[#64E6D6] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-offset-[#0b141f]"
            >
              <Icon name={s.icon} size={20} aria-hidden="true" />
            </a>
          ))}
        </div>
      </main>
      {/* Desktop: vertical social sidebar — pushed to the bottom with empty space above */}
      <div className="hidden lg:flex fixed left-0 top-0 bottom-0 z-10 flex flex-col items-center px-3">
        {/* Extra empty space before the social links pushes them to the bottom */}
        <div className="flex-1" />

        {/* Social icons */}
        <div className="flex flex-col items-center space-y-8">
          {d.social.map((s, i) => (
            <div key={s.label} className="relative">
              <div className="" /> 
              <a
                href={s.href}
                target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="grid place-items-center h-12 w-12 rounded-full bg-transparent text-slate-600 hover:text-[#0f766e] dark:text-slate-400 dark:hover:text-[#64E6D6] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas dark:focus-visible:ring-offset-[#0b141f]"
              >
                <Icon name={s.icon} size={24} aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>

        {/* Line below last icon (shorter) */}
        <div className="w-[1px] h-20 bg-[#0f766e]/20 dark:bg-[#64E6D6]/20 mx-auto mb-4" />
      </div>
      <Footer text={d.footer.text} />
    </>
  );
}
