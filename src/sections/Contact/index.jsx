import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // wire up contactService here
  };

  return (
    <section id="contact" className="section">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl font-bold text-[var(--color-text)] mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-[var(--color-muted)] text-lg max-w-xl mx-auto">
            Have a project in mind or just want to say hello? My inbox is always open.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 items-start mx-auto max-w-4xl">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 text-white shadow-md shadow-violet-500/25">
                <Mail size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-[var(--color-muted)] mb-0.5">Email</p>
                <a href="mailto:mehalaramachandran.66@gmail.com" className="font-medium text-[var(--color-text)] hover:text-violet-600 transition-colors">
                  mehalaramachandran.66@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 text-white shadow-md shadow-violet-500/25">
                <MapPin size={18} aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs text-[var(--color-muted)] mb-0.5">Location</p>
                <p className="font-medium text-[var(--color-text)]">348, Kamarajar Rd, Andal Nagar,Coimbatore</p>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-name" className="text-sm font-medium text-[var(--color-text)]">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Your name"
                  required
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[var(--color-surface)] px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contact-email" className="text-sm font-medium text-[var(--color-text)]">Email</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[var(--color-surface)] px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="contact-message" className="text-sm font-medium text-[var(--color-text)]">Message</label>
              <textarea
                id="contact-message"
                rows={5}
                placeholder="Tell me about your project..."
                required
                className="rounded-xl border border-slate-200 dark:border-slate-700 bg-[var(--color-surface)] px-4 py-2.5 text-sm text-[var(--color-text)] placeholder:text-[var(--color-muted)] focus:outline-none focus:ring-2 focus:ring-violet-500/50 resize-none transition"
              />
            </div>

            <button type="submit" className="btn-primary self-end flex items-center gap-2">
              <Send size={15} aria-hidden="true" />
              <span>Send Message</span>
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
