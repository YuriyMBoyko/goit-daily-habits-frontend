"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect } from "react";
import css from "./AuthLayout.module.css";

export default function AuthLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  useEffect(() => {
    router.refresh();
  }, [router]);
  return (
    <div className={css.container}>
      <header className={css.navbar}>
        <Link href="/" aria-label="Щоденці, на головну">
          <svg width={114} height={72} aria-hidden="true">
            <use href="/icons.svg#icon-Frame-6964" />
          </svg>
        </Link>
      </header>
      <main>{children}</main>
    </div>
  );
}
