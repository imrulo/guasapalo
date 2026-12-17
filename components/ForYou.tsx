"use client";
import Link from "next/link";
import { useRef } from "react";
import { doors } from "@/lib/doors";
export function ForYou() {
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <details
      ref={menu}
      className="for-you"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
          menu.current?.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>Para ti</summary>
      <div>
        {doors.map((d) => (
          <Link onClick={close} key={d.key} href={"/" + d.key}>
            {d.title}
          </Link>
        ))}
        <Link href="/#debate" onClick={close}>
          Debate
        </Link>
      </div>
    </details>
  );
}
