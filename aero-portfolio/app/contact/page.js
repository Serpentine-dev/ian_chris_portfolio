import ContactCard from "@/components/ContactCard";
import ContactForm from "@/components/ContactForm";
import SectionTitle from "@/components/SectionTitle";
import { contactLinks } from "@/data/contacts";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: "Send me a message or find me on GitHub and Facebook.",
};

// Contact page: validated form + my contact links
export default function Contact() {
  return (
    <>
      <SectionTitle
        title="Get in Touch"
        subtitle={`Want to work together or just say hi? I'm in ${site.location}.`}
      />

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <ContactForm />
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2 lg:grid-cols-1">
          {contactLinks.map((contact) => (
            <ContactCard
              key={contact.id}
              title={contact.title}
              value={contact.value}
              href={contact.href}
              cta={contact.cta}
              variant={contact.variant}
            />
          ))}
        </div>
      </div>
    </>
  );
}
