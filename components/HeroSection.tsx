"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import styles from "../styles/HeroSection.module.css";
import Image from "next/image";
import logo from "../public/logo-overlay.svg";
import Link from "next/link";
import { FiPhone, FiMail } from "react-icons/fi";

export default function HeroSection() {
  const [open, setOpen] = useState(false);
  return (
    <main className={styles.heroWrapper}>
      <header className={styles.header}>
        <div className={styles.topBar}>
          <div className={styles.topInner}>
            <span className={styles.address}>
              Umzüge Martina Pusl GmbH, Schreiberhauer Straße 2–4 · 90475
              Nürnberg
            </span>

            <div className={styles.contactRight}>
              <a className={styles.contactItem} href="tel:+49911811811">
                <FiPhone /> 0911 811 811
              </a>
              <a
                className={styles.contactItem}
                href="mailto:martina@umzuege-pusl.de"
              >
                <FiMail /> martina@umzuege-pusl.de
              </a>
              <Link href="/angebot" className={styles.ctaSmall}>
                ANGEBOT ANFORDERN
              </Link>
            </div>
          </div>
        </div>

        <nav className={styles.navWrap}>
          <div className={styles.navBar}>
            <button
              className={styles.burger}
              aria-expanded={open}
              aria-label="Menü öffnen"
              onClick={() => setOpen(!open)}
            >
              <span />
              <span />
              <span />
            </button>

            <div className={`${styles.links} ${open ? styles.open : ""}`}>
              <Link href="/" className={styles.navLink}>
                STARTSEITE
              </Link>
              <Link href="/leistungen" className={styles.navLink}>
                LEISTUNGEN
              </Link>
              <Link href="/ueber-uns" className={styles.navLink}>
                ÜBER UNS
              </Link>
              <Link href="/wieso-wir" className={styles.navLink}>
                WIESO WIR
              </Link>
              <Link href="/kundenstimmen" className={styles.navLink}>
                KUNDENSTIMMEN
              </Link>
              <Link href="/jobs" className={styles.navLink}>
                JOB & KARRIERE
              </Link>
              <Link href="/kontakt" className={styles.navLink}>
                KONTAKT
              </Link>
            </div>
          </div>
        </nav>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.intro}>Willkommen bei Umzüge Pusl.</p>
          <h1 className={styles.title}>Willkommen zu Ihrem neuen Kapitel.</h1>
        </div>

        <div className={styles.logoWrapper}>
          <Image src={logo} alt="Logo" width={180} height={180} />
        </div>

        <Image
          src="/hero-movers.png"
          alt="Umzugshelfer"
          fill
          className={styles.heroImage}
          priority
        />

        <div className={styles.logoBottomRight}>
          <Image src="/logo-overlay.svg" alt="Logo" width={360} height={360} />
        </div>

        <svg className={styles.bottomCurve} viewBox="0 0 1440 300">
          <path
            d="M0,128L80,144C160,160,320,192,480,192C640,192,800,160,960,133.3C1120,107,1280,85,1360,74.7L1440,64V300H0Z"
            fill="#fff"
          />
        </svg>
      </section>

      <section className={styles.wrapper}>
        <div className={styles.topLine}>
          <span className={styles.stars}>★★★★★</span>
          <span className={styles.customers}>
            über 14.000 zufriedene Kunden
          </span>
        </div>

        <h2 className={styles.subtitle}>
          Umziehen. Ankommen. <br />
          Durchstarten.
        </h2>

        <p className={styles.text}>
          Seit über 40 Jahren transportieren wir mehr als Möbel und Kartons –
          wir begleiten Neuanfänge. Als Ihr Umzugsunternehmen aus Nürnberg
          machen wir den Wechsel leicht, damit Sie sich ganz auf das freuen
          kannst, was vor Ihnen liegt.
        </p>

        <p className={styles.known}>Bekannt aus:</p>

        <div className={styles.logoRow}>
          <Image
            src="/presse-spediteur.png"
            alt="Der Möbelspediteur"
            width={160}
            height={80}
          />
          <Image
            src="/presse-marktspiegel.png"
            alt="Marktspiegel"
            width={200}
            height={80}
          />
          <Image
            src="/presse-nn.png"
            alt="Nürnberger Nachrichten"
            width={260}
            height={80}
          />
        </div>

        <motion.button
          className={styles.cta}
          whileHover={{
            x: ["0%", "-8%", "0%"],
            transition: {
              repeat: Infinity,
              duration: 0.6,
              ease: "easeInOut",
            },
          }}
        >
          JETZT REISE BEGINNEN
        </motion.button>

        <div className={styles.truckWrapper}>
          <Image
            src="/truck-mockup.png"
            alt="Umzüge Truck"
            width={950}
            height={450}
            className={styles.truck}
          />
        </div>
      </section>
    </main>
  );
}
