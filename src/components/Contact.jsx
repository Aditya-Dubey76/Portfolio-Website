import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const CONTACT_EMAIL = "dubeyaditya899@gmail.com";
const MAX_WORDS = 150;

const NAME_ALLOWED = /^[A-Za-z]+(?:[ '-][A-Za-z]+)*$/;
const EMAIL_ALLOWED =
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

const countWords = (text) => {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
};

const StatusModal = ({ status, onClose }) => {
  const isSuccess = status?.type === "success";

  return (
    <AnimatePresence>
      {status ? (
        <motion.div
          key="contact-status"
          className="fixed inset-0 z-[100] flex items-center justify-center px-4 sm:px-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close dialog backdrop"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            className="relative z-10 w-full max-w-md rounded-2xl border border-[#915eff]/40 bg-tertiary p-6 sm:p-8 shadow-card max-h-[90vh] overflow-y-auto"
          >
            <div
              className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full ${
                isSuccess
                  ? "bg-[#915eff]/20 text-[#c4b5fd]"
                  : "bg-red-500/15 text-red-300"
              }`}
            >
              <span className="text-2xl font-bold">{isSuccess ? "✓" : "!"}</span>
            </div>

            <h4 className="text-center text-white text-[22px] font-bold">
              {isSuccess ? "Message sent" : "Couldn’t send message"}
            </h4>
            <p className="mt-3 text-center text-secondary text-[15px] leading-relaxed">
              {status.message}
            </p>

            <button
              type="button"
              onClick={onClose}
              className={`mt-7 w-full rounded-xl py-3 font-semibold text-white transition-colors ${
                isSuccess
                  ? "bg-[#915eff] hover:bg-[#7c3aed]"
                  : "bg-black-100 hover:bg-black-200"
              }`}
            >
              {isSuccess ? "Great" : "Try again"}
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
};

const FieldError = ({ message }) =>
  message ? (
    <span className="mt-2 text-[13px] text-red-300">{message}</span>
  ) : null;

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const wordCount = useMemo(() => countWords(form.message), [form.message]);

  const validateName = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Name is required.";
    if (!NAME_ALLOWED.test(trimmed)) {
      return "Enter a valid name using letters only.";
    }
    if (trimmed.length < 2) return "Name must be at least 2 characters.";
    return "";
  };

  const validateEmail = (value) => {
    const trimmed = value.trim();
    if (!trimmed) return "Email is required.";
    if (!EMAIL_ALLOWED.test(trimmed)) {
      return "Enter a valid email address (e.g. name@example.com).";
    }
    return "";
  };

  const validateMessage = (value) => {
    const trimmed = value.trim();
    if (trimmed.length < 5) {
      return "Please write a slightly longer message.";
    }
    const words = countWords(trimmed);
    if (words > MAX_WORDS) {
      return `Message must be ${MAX_WORDS} words or fewer.`;
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    let nextValue = value;

    if (name === "name") {
      nextValue = value.replace(/[^A-Za-z '-]/g, "");
    }

    if (name === "email") {
      nextValue = value.replace(/\s/g, "");
    }

    if (name === "message") {
      const words = value.trim() ? value.trim().split(/\s+/).filter(Boolean) : [];
      if (words.length > MAX_WORDS) {
        nextValue = words.slice(0, MAX_WORDS).join(" ");
      }
    }

    setForm((prev) => ({ ...prev, [name]: nextValue }));

    if (name === "name") {
      setErrors((prev) => ({ ...prev, name: validateName(nextValue) }));
    }
    if (name === "email") {
      setErrors((prev) => ({ ...prev, email: validateEmail(nextValue) }));
    }
    if (name === "message") {
      setErrors((prev) => ({ ...prev, message: validateMessage(nextValue) }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateName(form.name),
      email: validateEmail(form.email),
      message: validateMessage(form.message),
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      return;
    }

    setLoading(true);

    emailjs
      .send(
        "service_h6lg0xh",
        "template_z7t6h3k",
        {
          from_name: form.name.trim(),
          to_name: "Aditya Dubey",
          from_email: form.email.trim(),
          to_email: CONTACT_EMAIL,
          reply_to: form.email.trim(),
          message: form.message.trim(),
        },
        "evx_qiJIKojGuErV6"
      )
      .then(() => {
        setLoading(false);
        setForm({ name: "", email: "", message: "" });
        setErrors({ name: "", email: "", message: "" });
        setStatus({
          type: "success",
          message: "Thank you. I’ll get back to you as soon as possible.",
        });
      })
      .catch((error) => {
        setLoading(false);
        console.error(error);
        const detail =
          error?.text ||
          error?.message ||
          (typeof error === "string" ? error : "Please try again in a moment.");
        setStatus({
          type: "error",
          message: detail,
        });
      });
  };

  const inputClass = (hasError) =>
    `bg-tertiary py-3 sm:py-4 px-4 sm:px-6 placeholder:text-secondary text-white rounded-lg outline-none font-medium border text-[15px] sm:text-base w-full ${
      hasError ? "border-red-400" : "border-transparent focus:border-[#915eff]/60"
    }`;

  return (
    <div className="relative flex xl:flex-row flex-col-reverse gap-8 sm:gap-10 overflow-hidden">
      <StatusModal status={status} onClose={() => setStatus(null)} />

      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-black-100 p-5 sm:p-8 rounded-2xl w-full min-w-0"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-8 sm:mt-12 flex flex-col gap-6 sm:gap-8"
          noValidate
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your name?"
              autoComplete="name"
              maxLength={60}
              className={inputClass(Boolean(errors.name))}
              required
            />
            <FieldError message={errors.name} />
          </label>

          <label className="flex flex-col">
            <span className="text-white font-medium mb-4">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              autoComplete="email"
              inputMode="email"
              className={inputClass(Boolean(errors.email))}
              required
            />
            <FieldError message={errors.email} />
          </label>

          <label className="flex flex-col">
            <div className="mb-4 flex items-center justify-between gap-3">
              <span className="text-white font-medium">Your Message</span>
              <span
                className={`text-[13px] ${
                  wordCount >= MAX_WORDS ? "text-red-300" : "text-secondary"
                }`}
              >
                {wordCount}/{MAX_WORDS} words
              </span>
            </div>
            <textarea
              rows="7"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Share your message"
              className={`${inputClass(Boolean(errors.message))} resize-y`}
              required
            />
            <FieldError message={errors.message} />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="bg-[#915eff] hover:bg-[#7c3aed] disabled:opacity-70 py-3 px-8 outline-none w-full xs:w-fit text-white font-bold shadow-md shadow-primary rounded-xl transition-colors min-h-[48px]"
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[220px] xs:h-[300px] sm:h-[350px] w-full min-w-0 relative z-[1]"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
