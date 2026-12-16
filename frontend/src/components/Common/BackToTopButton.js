"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import styles from "./BackToTopButton.module.css";

export default function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const hiddenOnGitex = pathname?.replace(/\/+$/, "") === "/gitex-global";

  useEffect(() => {
    if (hiddenOnGitex) {
      setVisible(false);
      return;
    }

    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [hiddenOnGitex]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (hiddenOnGitex) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className={`${styles.backToTop} ${
        visible ? styles.show : ""
      }`}
      aria-label="Back to Top"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 19V5M12 5L5 12M12 5L19 12"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
