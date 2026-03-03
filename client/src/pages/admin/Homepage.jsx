import React, { useEffect, useState } from "react";
import homepageService from "../../services/homepageService";
import uploadService from "../../services/uploadService";
import styles from "./Homepage.module.css";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const Homepage = () => {
  const [banner, setBanner] = useState({
    banner_image: "",
    banner_title: "",
    banner_button_text: "",
    banner_subheading: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHomepage();
  }, []);

const fetchHomepage = async () => {

const res = await homepageService.getHomepage();
const sections = res.data.data;

  const bannerSection = sections.find(
    (s) => s.section_key === "banner"
  );

  if (bannerSection) {
    const fields = {};
    bannerSection.fields.forEach((f) => {
      fields[f.field_key] = f.field_value;
    });

    setBanner((prev) => ({ ...prev, ...fields }));
  }
};

  const handleChange = (key, value) => {
    setBanner((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleImageUpload = async (file) => {
    if (!file) return;

    // Local preview
    const preview = URL.createObjectURL(file);
    setBanner((prev) => ({
      ...prev,
      banner_image: preview,
    }));

    // Upload to server
    const uploadedPath = await uploadService.uploadImage(file);

    setBanner((prev) => ({
      ...prev,
      banner_image: uploadedPath,
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    await homepageService.saveHomepage({ banner });
    setLoading(false);
    alert("Banner Saved Successfully!");
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Homepage Builder</h2>
        <button onClick={handleSubmit} className={styles.saveBtn}>
          {loading ? "Saving..." : "Save Homepage"}
        </button>
      </div>

      <div className={styles.sectionCard}>
        <h3>Section 1 — Banner</h3>

        <div className={styles.grid}>
          {/* LEFT SIDE - IMAGE */}
          <div className={styles.imageBox}>
            <label>Banner Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageUpload(e.target.files[0])}
            />

            {banner.banner_image && (
              <div className={styles.preview}>
                <img
                  src={
                    banner.banner_image.startsWith("/uploads")
                      ? `${API_BASE}${banner.banner_image}`
                      : banner.banner_image
                  }
                  alt="preview"
                />
              </div>
            )}
          </div>

          {/* RIGHT SIDE - TEXT FIELDS */}
          <div>
            <div className={styles.formGroup}>
              <label>Banner Title</label>
              <input
                type="text"
                value={banner.banner_title}
                onChange={(e) =>
                  handleChange("banner_title", e.target.value)
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Banner Button Text</label>
              <input
                type="text"
                value={banner.banner_button_text}
                onChange={(e) =>
                  handleChange("banner_button_text", e.target.value)
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Banner SubHeading</label>
              <textarea
                rows="4"
                value={banner.banner_subheading}
                onChange={(e) =>
                  handleChange("banner_subheading", e.target.value)
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;