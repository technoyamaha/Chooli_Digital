import React, { useEffect, useState } from "react";
import homepageService from "../../services/homepageService";
import uploadService from "../../services/uploadService";
import styles from "./Homepage.module.css";

import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const Homepage = () => {
  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image"],
      ["clean"],
    ],
  };

  // 1st banner
  const [banner, setBanner] = useState({
    banner_image: "",
    banner_title: "",
    banner_button_text: "",
    banner_subheading: "",
  });

  // 2nd after banner section
  const [about, setAbout] = useState({
    about_title: "",
    about_description: "",
    about_button_text: "",
    about_image: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchHomepage();
  }, []);

  const fetchHomepage = async () => {
    const res = await homepageService.getHomepage();
    const sections = res.data.data;

    // 1st Banner Section
    const bannerSection = sections.find((s) => s.section_key === "banner");

    if (bannerSection) {
      const fields = {};
      bannerSection.fields.forEach((f) => {
        fields[f.field_key] = f.field_value;
      });

      setBanner((prev) => ({ ...prev, ...fields }));
    }

    // adding for 2nd section  ABOUT
    const aboutSection = sections.find(
      (s) => s.section_key === "about_section",
    );

    if (aboutSection) {
      const fields = {};
      aboutSection.fields.forEach((f) => {
        fields[f.field_key] = f.field_value;
      });

      setAbout((prev) => ({ ...prev, ...fields }));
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
    // await homepageService.saveHomepage({ banner });

    await homepageService.saveHomepage({
      banner,
      about_section: about,
    });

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

      {/* 1st banner seciton */}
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
                onChange={(e) => handleChange("banner_title", e.target.value)}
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
              <ReactQuill
                theme="snow"
                value={banner.banner_subheading}
                onChange={(value) => handleChange("banner_subheading", value)}
                modules={quillModules}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2nd About Section */}
      <div className={styles.sectionCard}>
        <h3>Section 2 — About / SEO Section</h3>

        <div className={styles.grid}>
          {/* LEFT IMAGE */}
          <div className={styles.imageBox}>
            <label>Section Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (!file) return;

                const preview = URL.createObjectURL(file);
                setAbout((prev) => ({ ...prev, about_image: preview }));

                uploadService.uploadImage(file).then((uploadedPath) => {
                  setAbout((prev) => ({
                    ...prev,
                    about_image: uploadedPath,
                  }));
                });
              }}
            />

            {about.about_image && (
              <div className={styles.preview}>
                <img
                  src={
                    about.about_image.startsWith("/uploads")
                      ? `${API_BASE}${about.about_image}`
                      : about.about_image
                  }
                  alt="preview"
                />
              </div>
            )}
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <div className={styles.formGroup}>
              <label>Section Title</label>
              <input
                type="text"
                value={about.about_title}
                onChange={(e) =>
                  setAbout((prev) => ({
                    ...prev,
                    about_title: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Button Text</label>
              <input
                type="text"
                value={about.about_button_text}
                onChange={(e) =>
                  setAbout((prev) => ({
                    ...prev,
                    about_button_text: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>

              <ReactQuill
                theme="snow"
                value={about.about_description}
                onChange={(value) =>
                  setAbout((prev) => ({
                    ...prev,
                    about_description: value,
                  }))
                }
                modules={quillModules}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
