import { ContactForm } from "@/components/sections/contact-form";
import { ContactMethods } from "@/components/sections/contact-methods";
import { RiseIn } from "@/components/rise-in";
import { site } from "@/lib/site";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

const socials = site.socials.filter((social) => social.href);

export function Contact() {
  return (
    <section id="contact" className="px-5 pt-28 md:px-10 md:pt-40">
      <h2 className="max-w-[12ch] font-display text-[15vw] leading-[0.9] font-extrabold tracking-[-0.01em] md:text-[9vw]">
        <RiseIn>Let&apos;s talk</RiseIn>
      </h2>

      <div className="mt-14 grid gap-16 md:mt-20 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10">
        <div className="flex flex-col gap-10">
          <p className="max-w-[34ch] text-lg text-muted-foreground md:text-xl">
            Have a project, a role or a question? Send a message here or email me directly.
          </p>
          <ContactMethods />
          {socials.length > 0 && (
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-sm text-lg text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <ContactForm />
      </div>

      {/* Bottom padding leaves room for the floating back-to-top button */}
      <footer className="mt-28 border-t border-foreground/15 pt-8 pb-24 text-sm text-muted-foreground md:mt-40 md:pb-10">
        <p>© {site.fullName}</p>
      </footer>
    </section>
  );
}
