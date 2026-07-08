import { useState } from "react";

import { useForm } from "react-hook-form";

import Button from "../../components/ui/Button/Button";
import { formFields } from "../../data/contact";
import { sendMessage } from "../../services/contactService";

const inputBase =
  "w-full rounded-2xl border border-white/20 bg-white/40 px-5 py-4 text-base font-medium text-[var(--color-text)] outline-none transition-all duration-300 placeholder:text-[var(--color-muted)] focus:border-violet-400 focus:bg-white/70 focus:ring-8 focus:ring-violet-500/10 dark:border-white/10 dark:bg-white/5 dark:focus:bg-white/10";

const ContactForm = () => {
  const [status, setStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setStatus("loading");

    try {
      const result = await sendMessage(data);

      if (result.success) {
        setStatus("success");
        reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="glass flex h-full flex-col rounded-[40px] p-6 sm:p-8 lg:p-10"
    >
      {/* Header */}
      <div className="mb-8">
        <p className="font-medium uppercase tracking-[0.28em] text-violet-600">
          Contact Form
        </p>

        <h3 className="mt-3 font-poppins text-3xl font-bold tracking-tight text-[var(--color-text)] md:text-4xl">
          Tell Me About Your Project
        </h3>

        <p className="mt-4 text-base leading-7 text-[var(--color-muted)]">
          Share a few details and I'll respond within 24 hours.
        </p>
      </div>

      {/* Fields */}
      <div className="flex flex-1 flex-col gap-4">
        {formFields.map((field) => {
          const validation = field.required
            ? {
                required:
                  field.id === "email"
                    ? "Email is required"
                    : field.id === "name"
                      ? "Name is required"
                      : field.id === "subject"
                        ? "Subject is required"
                        : field.id === "message"
                          ? "Message is required"
                          : true,
                ...(field.id === "email"
                  ? {
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Invalid email",
                      },
                    }
                  : {}),
              }
            : {};

          if (field.type === "textarea") {
            return (
              <div key={field.id} className="flex flex-1 flex-col">
                <textarea
                  id={field.id}
                  placeholder={field.placeholder}
                  {...register(field.name, validation)}
                  className={`${inputBase} flex-1 resize-none`}
                />

                {errors[field.name] && (
                  <p className="mt-1.5 text-sm text-red-500">
                    {errors[field.name].message}
                  </p>
                )}
              </div>
            );
          }

          return (
            <div key={field.id}>
              <input
                id={field.id}
                type={field.type}
                placeholder={field.placeholder}
                {...register(field.name, validation)}
                className={inputBase}
              />

              {errors[field.name] && (
                <p className="mt-1.5 text-sm text-red-500">
                  {errors[field.name].message}
                </p>
              )}
            </div>
          );
        })}

        {/* Web3Forms botcheck honeypot */}
        <input
          type="checkbox"
          name="botcheck"
          {...register("botcheck")}
          className="hidden"
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
        />

        {status === "loading" && (
          <p aria-live="polite" className="text-sm font-medium text-violet-600">
            Sending message…
          </p>
        )}

        {status === "success" && (
          <p aria-live="polite" className="text-sm font-medium text-green-600">
            Thank you! Your message has been sent successfully. I'll get back to you as soon as possible.
          </p>
        )}

        {status === "error" && (
          <p aria-live="polite" className="text-sm font-medium text-red-500">
            Unable to send your message. Please try again later.
          </p>
        )}

        <Button
          type="submit"
          disabled={status === "loading"}
          className="mt-6 w-full py-4 text-base"
        >
          {status === "loading" ? "Sending…" : "Send Message →"}
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;
