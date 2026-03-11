import React, { useEffect, useState } from "react";
import styles from "./Services.module.css";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import contactPageService from "../../services/contactPageService";

const ContactUs = () => {
  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [
        { color: ["#F07027", "#000000", "#FFFFFF"] },
        { background: ["#F07027", "#000000", "#FFFFFF"] },
      ],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image"],
      ["clean"],
    ],
  };

  const quillTitleModules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ["bold", "italic", "underline"],
      [{ color: ["#F07027", "#000000", "#FFFFFF"] }],
      ["clean"],
    ],
  };

  const quillFormats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "color",
    "background",
    "list",
    "bullet",
    "link",
    "image",
  ];

  // Section - 1st Main Page Banner
  const [pageBanner, setPageBanner] = useState({
    page_title: "",
  });

  // Section 2nd Message Section
  const [messageSection, setMessageSection] = useState({
    section_title: "",
    section_description: "",
  });

  // Section 3rd Contact-Info Section
  const [contactInfoSection, setContactInfoSection] = useState({
    phone_number: "",
    email_address: "",
    working_hours: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchContactPage();
  }, []);

  const fetchContactPage = async () => {
    try {
      const res = await contactPageService.getContactPage();
      const sections = res.data.data;

      // Section - 1st Main Page Banner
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
      // Section 2nd Message Section
      const messageSectionData = sections.find(
        (s) => s.section_key === "contact_message_section",
      );
      if (messageSectionData) {
        const fields = {};

        messageSectionData.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setMessageSection((prev) => ({ ...prev, ...fields }));
      }

      // Section 3rd contact Info Section
      const contactInfoData = sections.find(
        (s) => s.section_key === "contact_info_section",
      );

      if (contactInfoData) {
        const fields = {};

        contactInfoData.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setContactInfoSection((prev) => ({ ...prev, ...fields }));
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
        contact_message_section: {
          section_title: messageSection.section_title || "",
          section_description: messageSection.section_description || "",
        },
        contact_info_section: {
          phone_number: contactInfoSection.phone_number || "",
          email_address: contactInfoSection.email_address || "",
          working_hours: contactInfoSection.working_hours || "",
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

      {/*  Main Page Banner */}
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

      {/* Section 1st Message Section */}
      <div className={styles.sectionCard}>
        <h3>Section 1 — Send Us a Message</h3>

        <div className={styles.formGroup}>
          <label>Section Title</label>

          <ReactQuill
            theme="snow"
            value={messageSection.section_title}
            onChange={(value) =>
              setMessageSection((prev) => ({
                ...prev,
                section_title: value,
              }))
            }
            modules={quillTitleModules}
          />
        </div>

        <div className={styles.formGroup}>
          <label>Section Description</label>

          <ReactQuill
            theme="snow"
            value={messageSection.section_description}
            onChange={(value) =>
              setMessageSection((prev) => ({
                ...prev,
                section_description: value,
              }))
            }
            formats={quillFormats}
            modules={quillModules}
          />
        </div>
      </div>

      {/* Section 2nd Contact Info Section */}
      <div className={styles.sectionCard}>
        <h3>Section 2 — Contact Info Card</h3>

        <div className={styles.formGroup}>
          <label>Phone Number</label>

          <input
            type="text"
            placeholder="812-987-7007"
            value={contactInfoSection.phone_number}
            onChange={(e) =>
              setContactInfoSection((prev) => ({
                ...prev,
                phone_number: e.target.value,
              }))
            }
          />
        </div>

        <div className={styles.formGroup}>
          <label>Email Address</label>

          <input
            type="text"
            placeholder="support@choolidigitalmarketing.com"
            value={contactInfoSection.email_address}
            onChange={(e) =>
              setContactInfoSection((prev) => ({
                ...prev,
                email_address: e.target.value,
              }))
            }
          />
        </div>

        <div className={styles.formGroup}>
          <label>Working Hours</label>

          <input
            type="text"
            placeholder="9.00am - 5.00pm"
            value={contactInfoSection.working_hours}
            onChange={(e) =>
              setContactInfoSection((prev) => ({
                ...prev,
                working_hours: e.target.value,
              }))
            }
          />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
