import Link from "next/link";

export default function StudentPage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui, sans-serif" }}>
      <p>
        <Link href="/course">← กลับคอร์ส</Link>
      </p>
      <h1>นักเรียน</h1>
      <p>หน้านี้ยังเป็นตัวอย่าง — ต่อจากนี้ใส่รายการนักเรียนได้ที่นี่</p>
    </main>
  );
}
