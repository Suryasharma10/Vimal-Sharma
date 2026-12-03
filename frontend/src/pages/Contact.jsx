import ContactForm from "../components/forms/contactform";

export default function Contact() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-400">
          Get in touch
        </p>
        <h1 className="mt-2 text-4xl font-bold sm:text-5xl">Contact</h1>
        <p className="mt-4 text-stone-600 dark:text-stone-300">
          Tell us about your project. Your details will be prepared as a
          WhatsApp message so you can review and send it directly.
        </p>
      </div>

      <div className="mt-10">
        <ContactForm />
      </div>
    </section>
  );
}