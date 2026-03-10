import React, { useEffect, useState } from "react";
import styles from "./Services.module.css";
import contactPageService from "../../services/contactPageService";

const ContactUs = () => {
  const [pageBanner, setPageBanner] = useState({
    page_title: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchContactPage();
  }, []);

  const fetchContactPage = async () => {
    try {
      const res = await contactPageService.getContactPage();
      const sections = res.data.data;

      const bannerSection = sections.find(
        (s) => s.section_key === "contact_page_banner",
      );

      if (bannerSection) {
        const fields = {};

        bannerSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setPageBanner((prev) => ({ ...prev, ...fields }));
      }
    } catch (error) {
      console.error("Error fetching contact page:", error);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        contact_page_banner: {
          page_title: pageBanner.page_title || "",
        },
      };

      await contactPageService.saveContactPage(payload);

      alert("Contact Page Saved!");
    } catch (error) {
      console.error("Save failed:", error);
      alert("Failed to save Contact Page");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Contact Page Builder</h2>

        <button onClick={handleSubmit} className={styles.saveBtn}>
          {loading ? "Saving..." : "Save Page"}
        </button>
      </div>

      <div className={styles.sectionCard}>
        <h3>Main Page Banner</h3>

        <div className={styles.grid}>
          <div className={styles.formGroup}>
            <label>Page Title</label>

            <input
              type="text"
              placeholder="CONTACT US"
              value={pageBanner.page_title}
              onChange={(e) =>
                setPageBanner((prev) => ({
                  ...prev,
                  page_title: e.target.value,
                }))
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;