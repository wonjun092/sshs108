import { notFound } from "next/navigation";
import { SharedSidebar } from "@/components/SharedSidebar";
import { getSession } from "@/lib/auth";
import EnglishQuizNav from "../EnglishQuizNav";
import WednesdayQuiz from "../WednesdayQuiz";
import styles from "../english.module.css";

export default async function Page({ params }: { params: Promise<{ kind: string }> }) {
  const { kind } = await params;
  if (kind !== "content" && kind !== "mixed") notFound();
  const session = await getSession();

  return (
    <div className={styles.studyPage}>
      <header className={styles.header}>
        <div className={styles.headerTitle}>
          <SharedSidebar role={session?.role ?? null} />
          <h1>The Wednesday Wars · Part 2</h1>
        </div>
      </header>
      <main className={styles.container}>
        <EnglishQuizNav current={kind} />
        <WednesdayQuiz kind={kind} />
      </main>
    </div>
  );
}
