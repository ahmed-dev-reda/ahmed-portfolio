import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";

import { Projects } from "@/components/sections/projects";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteHeader } from "@/components/sections/site-header";

export default function RootPage() {
  return (
    <div className="flex min-h-screen flex-col bg-light-background text-light-on-background">
      <SiteHeader />

      <main className="flex-1">
        <Hero />
        <About />

        <Projects />

        <Faq />
        <Contact accessKey={process.env.WEB3FORMS_ACCESS_KEY} />
      </main>

      <SiteFooter />
    </div>
  );
}
