"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import styles from "./course.module.css";

export default function CoursePage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [courseName, setCourseName] = useState("");
  const [duration, setDuration] = useState("");
  const [price, setPrice] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const modalTitleId = useId();

  const closeModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [modalOpen, closeModal]);

  const handleOverlayPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) closeModal();
  };

  const handleUploadClick = () => fileInputRef.current?.click();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    setImageFile(f ?? null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: ส่ง API บันทึกคอร์ส
    setModalOpen(false);
    setCourseName("");
    setDuration("");
    setPrice("");
    setImageFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brand}>
            <div className={styles.logo} aria-hidden />
            <span className={styles.brandName}>LITA ACADEMY</span>
          </div>
          <nav className={styles.nav} aria-label="หลัก">
            <Link href="/course" className={styles.navLinkActive}>
              คอร์สทั้งหมด
            </Link>
            <Link href="/student" className={styles.navLink}>
              นักเรียน
            </Link>
            <Link href="/finance" className={styles.navLink}>
              Finance
            </Link>
          </nav>
        </div>
      </header>

      <div className={styles.breadcrumbBar}>
        <div className={styles.contentMax}>
          <span className={styles.breadcrumb}>Course &gt; Add Course</span>
        </div>
      </div>

      <main className={styles.main}>
        <div className={styles.contentMax}>
          <div className={styles.toolbar}>
            <h1 className={styles.title}>คอร์สทั้งหมด</h1>
            <button
              type="button"
              className={styles.addBtn}
              onClick={() => setModalOpen(true)}
            >
              + เพิ่มคอร์สเรียน
            </button>
          </div>
          <div className={styles.bodyPlaceholder} />
        </div>
      </main>

      {modalOpen ? (
        <div
          className={styles.modalOverlay}
          role="presentation"
          onPointerDown={handleOverlayPointerDown}
        >
          <div
            className={styles.modalCard}
            role="dialog"
            aria-modal="true"
            aria-labelledby={modalTitleId}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <h2 id={modalTitleId} className={styles.modalTitle}>
              เพิ่มคอร์สเรียน
            </h2>
            <form onSubmit={handleSubmit}>
              <div className={styles.modalForm}>
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className={styles.srOnly}
                    onChange={handleFileChange}
                    aria-label="อัปโหลดรูปคอร์ส"
                  />
                  <button
                    type="button"
                    className={styles.uploadZone}
                    onClick={handleUploadClick}
                  >
                    <span className={styles.uploadCircle} aria-hidden>
                      +
                    </span>
                    <span className={styles.uploadLabel}>Add Picture</span>
                    {imageFile ? (
                      <span className={styles.uploadHint}>{imageFile.name}</span>
                    ) : null}
                  </button>
                </div>
                <div className={styles.fieldsCol}>
                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel} htmlFor="course-name">
                      รายชื่อวิชา
                    </label>
                    <input
                      id="course-name"
                      className={styles.fieldInput}
                      placeholder="ตัวอย่าง วิชาภาษาไทย"
                      value={courseName}
                      onChange={(e) => setCourseName(e.target.value)}
                      autoComplete="off"
                    />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel} htmlFor="course-duration">
                      ระยะเวลาเรียน
                    </label>
                    <input
                      id="course-duration"
                      className={styles.fieldInput}
                      placeholder="ตัวอย่าง 10 ชั่วโมง"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      autoComplete="off"
                    />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel} htmlFor="course-price">
                      ราคา
                    </label>
                    <input
                      id="course-price"
                      className={styles.fieldInput}
                      placeholder="ตัวอย่าง เช่น 10,000.00"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      autoComplete="off"
                    />
                  </div>
                </div>
              </div>
              <div className={styles.modalFooter}>
                <button type="submit" className={styles.saveBtn}>
                  บันทึก
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
