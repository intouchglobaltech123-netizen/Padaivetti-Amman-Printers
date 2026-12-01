import { Mail, MapPin, Phone } from "lucide-react";
import { business } from "@/data/site";
import { Logo } from "./Logo";
import styles from "./BusinessCard.module.css";

type Props = { side: "front" | "back"; className?: string };

/**
 * A faithful, scalable rendering of the PAP visiting card (front & back),
 * used as a printed-product prop in the hero composition.
 * Purely decorative: the same details are available as real text in the Contact section.
 */
export function BusinessCard({ side, className }: Props) {
  return (
    <div className={[styles.card, className].filter(Boolean).join(" ")} aria-hidden="true">
      {side === "front" ? <Front /> : <Back />}
    </div>
  );
}

function Front() {
  return (
    <div className={styles.front}>
      <svg className={styles.cornerBands} viewBox="0 0 350 200" preserveAspectRatio="none">
        <path d="M226 0 C262 44 318 116 350 196 L350 0Z" fill="#D6B45C" />
        <path d="M234 0 C270 44 324 112 350 180 L350 0Z" fill="#fff" />
        <path d="M240 0 C276 42 328 104 350 164 L350 0Z" fill="#1596B5" />
        <path d="M256 0 C290 40 334 92 350 134 L350 0Z" fill="#D9475A" />
        <path d="M300 0 C320 22 340 46 350 62 L350 0Z" fill="#1F4FA8" />
      </svg>
      <p className={styles.brand}>Padaivetti Amman Printers</p>
      <p className={styles.sub}>Wholesale &amp; Retail Stationery | Offset Printing</p>
      <Logo className={styles.frontLogo} decorative />
      <ul className={styles.contact}>
        <li>
          <Phone /> {business.phoneDisplay}
        </li>
        <li>
          <Mail /> {business.email}
        </li>
        <li>
          <MapPin /> {business.address.line1}, {business.address.line2},<br />
          {business.address.city} – 638 002.
        </li>
      </ul>
    </div>
  );
}

function Back() {
  return (
    <div className={styles.back}>
      <svg className={styles.waveBands} viewBox="0 0 350 200" preserveAspectRatio="none">
        <path d="M0 58 C34 150 118 190 196 189 C266 188 318 164 350 128 L350 200 L0 200Z" fill="#D6B45C" />
        <path d="M0 64 C35 154 120 193 197 192 C266 191 319 168 350 133 L350 200 L0 200Z" fill="#fff" />
        <path d="M0 70 C36 158 122 196 198 195 C266 194 320 172 350 138 L350 200 L0 200Z" fill="#1596B5" />
        <path d="M0 88 C40 166 126 203 200 203 C268 202 322 182 350 152 L350 200 L0 200Z" fill="#D9475A" />
        <path d="M0 122 C44 180 132 212 205 212 C270 212 324 196 350 174 L350 200 L0 200Z" fill="#1F4FA8" />
      </svg>
      <div className={styles.backTop}>
        <span className={styles.gst}>GSTIN: {business.gstin}</span>
        <span className={styles.prop}>
          <strong>{business.proprietor.toUpperCase()}</strong>
          Proprietor
        </span>
      </div>
      <Logo className={styles.backLogo} decorative />
      <span className={styles.rule} />
      <ul className={styles.list}>
        <li>All Kinds of Printing Works</li>
        <li>Corporate Gifts</li>
        <li>Customized Diaries</li>
        <li>Stationery &amp; Papers</li>
      </ul>
    </div>
  );
}
