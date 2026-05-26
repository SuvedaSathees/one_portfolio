"use client";

import { useEffect, useState } from "react";

const ROLES = [
  "Creative Developer",
  "UI/UX Developer",
  "Full Stack Developer",
];

const TYPE_MS = 70;
const DELETE_MS = 40;
const PAUSE_MS = 2200;

export default function TypingRoles() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let delay = isDeleting ? DELETE_MS : TYPE_MS;

    if (!isDeleting && text === current) {
      delay = PAUSE_MS;
    }

    const timeout = setTimeout(() => {
      if (!isDeleting && text === current) {
        setIsDeleting(true);
        return;
      }

      if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((i) => (i + 1) % ROLES.length);
        return;
      }

      if (isDeleting) {
        setText(current.slice(0, text.length - 1));
      } else {
        setText(current.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <span className="inline-flex min-h-[1.25rem] items-center justify-center text-sm font-medium uppercase tracking-widest text-white/50">
      <span>{text}</span>
      <span
        className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-px animate-pulse bg-blue-400"
        aria-hidden
      />
    </span>
  );
}
