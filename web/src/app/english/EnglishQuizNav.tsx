import Link from "next/link";
import styles from "./english.module.css";

const sections = [
  { href: "/english", label: "단어시험", kind: "vocabulary" },
  { href: "/english/content", label: "내용퀴즈", kind: "content" },
  { href: "/english/mixed", label: "종합퀴즈", kind: "mixed" },
] as const;

export default function EnglishQuizNav({ current }: { current: (typeof sections)[number]["kind"] }) {
  return (
    <nav className={styles.studyNav} aria-label="영어 시험 종류">
      {sections.map(({ href, label, kind }) => (
        <Link key={kind} href={href} aria-current={current === kind ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
