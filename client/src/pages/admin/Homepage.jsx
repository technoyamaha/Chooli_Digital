// =========================================================================

import React, { useState } from "react";
import styles from "./Homepage.module.css";
import homepageService from "../../services/homepageService";
import uploadService from "../../services/uploadService";
import Alert from "../../components/common/Alert";
import Loading from "../../components/common/Loading";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const Homepage = () => {
  const [formData, setFormData] = useState({
    section1: {
      sec1_ban_img: "",
      sec1_ban_title: "",
      sec1_ban_button_text: "",
      sec1_ban_para: "",
    },
    section2: {
      sec2_title: "",
      sec2_subtitle: "",
    },
    section3: {},
    section4: {},
    section5: {},
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  // update nested fields
  const handleChange = (section, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  // upload image to server
  const handleImageUpload = async (section, field, file) => {
    if (!file) return;

    try {
      setLoading(true);
      const imageUrl = await uploadService.uploadImage(file);
      handleChange(section, field, imageUrl);
    } catch (err) {
      alert("Image upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      await homepageService.saveHomepage(formData);
      setMessage({ type: "success", text: "Homepage saved successfully!" });
    } catch (err) {
      setMessage({ type: "error", text: "Save failed" });
    } finally {
      setLoading(false);
    }
  };

return (
  <div className={styles.container}>
    <div className={styles.title}>Homepage Builder</div>
    <div className={styles.subtitle}>
      Manage homepage sections dynamically.
    </div>

    {message && <Alert type={message.type} message={message.text} />}
    {loading && <Loading text="Processing..." />}

    <form onSubmit={handleSubmit}>

      {/* ================= SECTION 1 ================= */}
      <div className={styles.section}>
        <h3>Section 1 — Banner</h3>

        <div className={styles.row}>
          {/* Banner Image */}
          <div className={styles.formGroup}>
            <label>Banner Image</label>
            <input
              className={styles.fileInput}
              type="file"
              accept="image/*"
              onChange={(e) =>
                handleImageUpload(
                  "section1",
                  "sec1_ban_img",
                  e.target.files[0]
                )
              }
            />

            {formData.section1.sec1_ban_img && (
              <div className={styles.preview}>
                <img
                  src={`${API_BASE}${formData.section1.sec1_ban_img}`}
                  alt="preview"
                />
              </div>
            )}
          </div>

          {/* Banner Title */}
          <div className={styles.formGroup}>
            <label>Banner Title</label>
            <input
              type="text"
              value={formData.section1.sec1_ban_title}
              onChange={(e) =>
                handleChange("section1", "sec1_ban_title", e.target.value)
              }
            />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label>Button Text</label>
            <input
              type="text"
              value={formData.section1.sec1_ban_button_text}
              onChange={(e) =>
                handleChange(
                  "section1",
                  "sec1_ban_button_text",
                  e.target.value
                )
              }
            />
          </div>

          <div className={styles.formGroup}>
            <label>Paragraph</label>
            <textarea
              rows="4"
              value={formData.section1.sec1_ban_para}
              onChange={(e) =>
                handleChange("section1", "sec1_ban_para", e.target.value)
              }
            />
          </div>
        </div>
      </div>

      {/* ================= SECTION 2 ================= */}
      <div className={styles.section}>
        <h3>Section 2 — Intro</h3>

        <div className={styles.row}>
          <div className={styles.formGroup}>
            <label>Section Title</label>
            <input
              type="text"
              value={formData.section2.sec2_title}
              onChange={(e) =>
                handleChange("section2", "sec2_title", e.target.value)
              }
            />
          </div>

          <div className={styles.formGroup}>
            <label>Subtitle</label>
            <input
              type="text"
              value={formData.section2.sec2_subtitle}
              onChange={(e) =>
                handleChange("section2", "sec2_subtitle", e.target.value)
              }
            />
          </div>
        </div>
      </div>

      {/* ================= FUTURE ================= */}
      <div className={styles.section}>
        <h3>Section 3</h3>
        <p>Add fields later</p>

        <h3>Section 4</h3>
        <p>Add fields later</p>

        <h3>Section 5</h3>
        <p>Add fields later</p>
      </div>

      <button type="submit" className={styles.saveBtn}>
        Save Homepage
      </button>
    </form>
  </div>
);
};

export default Homepage;