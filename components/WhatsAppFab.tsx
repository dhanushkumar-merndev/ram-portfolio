"use client";

import { useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "./Contact";

export default function WhatsAppFab() {
  const { scrollY } = useScroll();
  const [show, setShow] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const contact = document.getElementById("contact");
    const inContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
    setShow(y > 600 && !inContact);
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappLink("Hello Ram, I'd like to discuss an interior project.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 22 }}
          className="group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2 rounded-full bg-gold pl-4 pr-4 text-emerald-950 shadow-lg shadow-black/30 transition-colors hover:bg-gold-light md:bottom-8 md:right-8"
        >
          <FaWhatsapp size={24} />
          <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-[14px] font-medium transition-all duration-500 group-hover:max-w-40 md:inline">
            Chat on WhatsApp
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
