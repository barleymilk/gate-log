"use client";

import styles from "./header.module.css";
import { Menu, CircleUserRound } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={styles.header}>
      <div className={styles.header_content}>
        <button className={styles.menu_btn} onClick={toggleMenu}>
          <Menu className={styles.menu_icon} />
        </button>
        <h1 className={styles.title}>GATE LOG</h1>
        <div className={styles.user}>
          <CircleUserRound className={styles.user_icon} strokeWidth={1} />
        </div>
      </div>
      <nav className={`${styles.nav} ${isMenuOpen ? styles.open : ""}`}>
        <Link className={styles.link} href="/">
          Home
        </Link>
        &nbsp;
        <Link className={styles.link} href="/vehicles">
          차량
        </Link>
        &nbsp;
        <Link className={styles.link} href="/people">
          인물
        </Link>
        &nbsp;
        <Link className={styles.link} href="/logs">
          출입기록
        </Link>
      </nav>
    </header>
  );
}
