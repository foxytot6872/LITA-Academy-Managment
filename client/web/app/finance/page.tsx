import Link from "next/link";

export default function FinancePage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <p>
        <Link href="/course">← กลับคอร์ส</Link>
      </p>
      <h1>Finance</h1>
      <p>หน้านี้ยังเป็นตัวอย่าง</p>
    </main>
  );
}
