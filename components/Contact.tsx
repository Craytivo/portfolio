export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-6 py-20 grid grid-cols-1 gap-12 md:grid-cols-2"
    >
      {/* Left: Contact Form */}
      <div>
        <h2 className="text-3xl font-heading text-navy mb-6">
          Let’s Work Together
        </h2>
        <p className="text-neutral-text font-body mb-8">
          Have a project in mind or just want to connect? Send me a message and
          I’ll get back to you as soon as possible.
        </p>

        <form className="space-y-6">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-neutral-dark"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              className="mt-2 w-full rounded-md border border-neutral-light px-4 py-3 focus:border-brand focus:ring-2 focus:ring-brand/30 outline-none"
              placeholder="Your name"
              required
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-neutral-dark"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              className="mt-2 w-full rounded-md border border-neutral-light px-4 py-3 focus:border-brand focus:ring-2 focus:ring-brand/30 outline-none"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-neutral-dark"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              className="mt-2 w-full rounded-md border border-neutral-light px-4 py-3 focus:border-brand focus:ring-2 focus:ring-brand/30 outline-none"
              placeholder="Your message..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-brand text-neutral-contrast px-6 py-3 rounded-md font-medium hover:bg-navy transition"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Right: Direct Links */}
      <div className="flex flex-col justify-center space-y-6">
        <div className="rounded-2xl border border-neutral-light bg-neutral-surface p-6 shadow-sm">
          <h3 className="font-heading text-lg text-navy mb-2">
            Email
          </h3>
          <a
            href="mailto:you@example.com"
            className="text-brand hover:underline"
          >
            you@example.com
          </a>
        </div>

        <div className="rounded-2xl border border-neutral-light bg-neutral-surface p-6 shadow-sm">
          <h3 className="font-heading text-lg text-navy mb-2">
            LinkedIn
          </h3>
          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand hover:underline"
          >
            linkedin.com/in/yourprofile
          </a>
        </div>

        <div className="rounded-2xl border border-neutral-light bg-neutral-surface p-6 shadow-sm">
          <h3 className="font-heading text-lg text-navy mb-2">
            GitHub
          </h3>
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand hover:underline"
          >
            github.com/yourusername
          </a>
        </div>
      </div>
    </section>
  );
}
