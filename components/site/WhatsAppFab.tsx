"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "@/lib/site";

export default function WhatsAppFab() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visible = show && pathname !== "/contact";

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={whatsappLink("Hello Ram, I'd like to discuss an interior project.")}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="group fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2.5 rounded-full bg-gold pl-4 pr-5 text-ink shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7)] transition-colors hover:bg-gold-light md:bottom-8 md:right-8"
        >
          <FaWhatsapp size={22} />
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em]">Chat</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
