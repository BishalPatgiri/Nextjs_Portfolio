"use client";
import { FormEvent, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { contactMeOption, SocialMedia } from "../../constants";

const EMAIL = contactMeOption.find(({ medium }) => medium === "Email").detail;

const hrefFor = (medium: string, detail: string) =>
  medium === "Email" ? `mailto:${detail}` : `tel:${detail.replace(/\s/g, "")}`;

const ContactMe = () => {
  const [opened, setOpened] = useState(false);

  // There is no mail server behind this site, so the form hands the message to the visitor's email app.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const body = `${form.get("message")}\n\n${form.get("name")}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(String(form.get("subject")))}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <>
      <section id="contact-me">
        <div className="section grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 className="text-title">Tell me what you are building</h2>
            <p className="mt-5 max-w-[28rem] text-lead text-soft">
              I am open to work. Send a project, a question or just a hello, and I will reply within 24 hours.
            </p>
            <ul className="mt-8 space-y-2">
              {contactMeOption.map(({ medium, icon, detail }) => (
                <li key={medium}>
                  <a
                    href={hrefFor(medium, detail)}
                    className="inline-flex min-h-12 items-center gap-4 break-all text-lead transition-colors hover:text-copper"
                  >
                    <FontAwesomeIcon icon={icon} className="h-4 w-4 shrink-0 text-mint" />
                    {detail}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="block text-small text-soft">
                Your name
                <input name="name" required autoComplete="name" className="field" />
              </label>
              <label className="block text-small text-soft">
                Subject
                <input name="subject" required className="field" />
              </label>
            </div>
            <label className="block text-small text-soft">
              Message
              <textarea name="message" required rows={4} className="field resize-y" />
            </label>
            <button type="submit" className="btn btn-solid">Write email</button>
            <p role="status" className="min-h-7 text-soft">
              {opened && `Your email app should now have the message ready to send. If it did not open, write to ${EMAIL}.`}
            </p>
          </form>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-8 text-small sm:px-10 lg:px-14">
          <p className="text-soft">© {new Date().getFullYear()} Bishal Patgiri</p>
          <ul className="flex flex-wrap gap-x-6">
            {SocialMedia.map(({ label, link }) => (
              <li key={label}>
                <a href={link} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-copper">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </>
  );
};

export default ContactMe;
