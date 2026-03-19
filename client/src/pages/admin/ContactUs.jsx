import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./Services.module.css";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import contactPageService from "../../services/contactPageService";
import uploadService from "../../services/uploadService";
import Alert from "../../components/common/Alert";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const ContactUs = () => {
  const handleQuillImageUpload = async (editorRef) => {
    const input = document.createElement("input");
    input.setAttribute("type", "file");
    input.setAttribute("accept", "image/*");
    input.click();

    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;

      try {
        const uploadedPath = await uploadService.uploadImage(file);
        const quill = editorRef?.current?.getEditor();

        if (!quill) return;

        const range = quill.getSelection(true);
        const imageUrl = uploadedPath.replace(API_BASE, "");

        quill.insertEmbed(range?.index || 0, "image", imageUrl, "user");
        quill.setSelection((range?.index || 0) + 1, 0);
      } catch (error) {
        console.error("Quill image upload failed:", error);
      }
    };
  };

  const getQuillModules = (editorRef) => ({
    toolbar: {
      container: [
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
      handlers: {
        image: () => handleQuillImageUpload(editorRef),
      },
    },
  });

  const stripApiBaseFromHtml = (html) => {
    if (!html || typeof html !== "string") return html;
    return html.replaceAll(`${API_BASE}/uploads/`, "/uploads/");
  };

  const addApiBaseToHtmlImages = (html) => {
    if (!html || typeof html !== "string") return html;
    return html.replaceAll('src="/uploads/', `src="${API_BASE}/uploads/`);
  };

  const quillTitleModules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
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

  // For the Alert
  const [alert, setAlert] = useState({
    show: false,
    type: "success",
    message: "",
  });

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

  // Section 4th Google Map Section
  const [googleMapSection, setGoogleMapSection] = useState({
    map_iframe: "",
  });

  const [loading, setLoading] = useState(false);

  // <---- HELPER FOR IMAGE UPLOAD ---->
  const messageDescriptionRef = useRef(null);
  const messageDescriptionModules = useMemo(
    () => getQuillModules(messageDescriptionRef),
    [],
  );

  // <---- HELPER FOR IMAGE UPLOAD END HERE ---->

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

      // Section 4th Google Map Section
      const googleMapData = sections.find(
        (s) => s.section_key === "contact_google_map_section",
      );

      if (googleMapData) {
        const fields = {};

        googleMapData.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setGoogleMapSection((prev) => ({ ...prev, ...fields }));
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
          section_description: stripApiBaseFromHtml(
            messageSection.section_description || "",
          ),
        },
        contact_info_section: {
          phone_number: contactInfoSection.phone_number || "",
          email_address: contactInfoSection.email_address || "",
          working_hours: contactInfoSection.working_hours || "",
        },
        contact_google_map_section: {
          map_iframe: googleMapSection.map_iframe || "",
        },
      };

      await contactPageService.saveContactPage(payload);

      setAlert({
        show: true,
        type: "success",
        message: "Contact Page Saved!",
      });
    } catch (error) {
      console.error("Save failed:", error);
      setAlert({
        show: true,
        type: "error",
        message: "Failed to save Contact Page",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {alert.show && (
        <Alert
          type={alert.type}
          message={alert.message}
          autoClose={true}
          duration={4000}
          onClose={() => setAlert({ ...alert, show: false })}
        />
      )}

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

        <div className={`${styles.formGroup} ${styles.titleEditor}`}>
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
            ref={messageDescriptionRef}
            theme="snow"
            value={addApiBaseToHtmlImages(messageSection.section_description)}
            onChange={(value) =>
              setMessageSection((prev) => ({
                ...prev,
                section_description: stripApiBaseFromHtml(value),
              }))
            }
            formats={quillFormats}
            modules={messageDescriptionModules}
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

      {/* Section 3rd Google Map Section */}
      <div className={styles.sectionCard}>
        <h3>Section 3 — Google Map Iframe</h3>
        <div className={styles.formGroup}>
          <label>Google Map iframe</label>
          <textarea
            rows={10}
            placeholder='<iframe src="https://www.google.com/maps/embed?pb=..." width="600" height="450" style="border:0;" allowFullScreen="" loading="lazy"></iframe>'
            value={googleMapSection.map_iframe}
            onChange={(e) =>
              setGoogleMapSection((prev) => ({
                ...prev,
                map_iframe: e.target.value,
              }))
            }
          />
        </div>
      </div>      
    </div>
  );
};

export default ContactUs;
