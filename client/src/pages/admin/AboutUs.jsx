import React, { useEffect, useMemo, useRef, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

import aboutPageService from "../../services/aboutPageService";
import styles from "./AboutUs.module.css";
import uploadService from "../../services/uploadService";

import Alert from "../../components/common/Alert";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const AboutUs = () => {
  const [alert, setAlert] = useState({
    show: false,
    type: "success",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // Main Page Banner
  const [pageBanner, setPageBanner] = useState({
    page_title: "",
  });

  // Section 1 — About Us Hero
  const [aboutHero, setAboutHero] = useState({
    about_title: "",
    about_description: "",
  });

  // Section 2 — Message From Bigfoot
  const [messageFromBigfootSection, setMessageFromBigfootSection] = useState({
    section_image: "",
    section_image_preview: "",
    section_title: "",
    description_1: "",
    description_2: "",
    description_3: "",
    description_4: "",
    description_5: "",
    description_6: "",
    description_7: "",
  });

  // Refs for editors
  const aboutHeroDescriptionRef = useRef(null);

  const bigfootDescription1Ref = useRef(null);
  const bigfootDescription2Ref = useRef(null);
  const bigfootDescription3Ref = useRef(null);
  const bigfootDescription4Ref = useRef(null);
  const bigfootDescription5Ref = useRef(null);
  const bigfootDescription6Ref = useRef(null);
  const bigfootDescription7Ref = useRef(null);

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
        setAlert({
          show: true,
          type: "error",
          message: "Image upload failed",
        });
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

  const aboutHeroDescriptionModules = useMemo(
    () => getQuillModules(aboutHeroDescriptionRef),
    [],
  );

  const bigfootDescription1Modules = useMemo(
    () => getQuillModules(bigfootDescription1Ref),
    [],
  );

  const bigfootDescription2Modules = useMemo(
    () => getQuillModules(bigfootDescription2Ref),
    [],
  );

  const bigfootDescription3Modules = useMemo(
    () => getQuillModules(bigfootDescription3Ref),
    [],
  );

  const bigfootDescription4Modules = useMemo(
    () => getQuillModules(bigfootDescription4Ref),
    [],
  );

  const bigfootDescription5Modules = useMemo(
    () => getQuillModules(bigfootDescription5Ref),
    [],
  );

  const bigfootDescription6Modules = useMemo(
    () => getQuillModules(bigfootDescription6Ref),
    [],
  );

  const bigfootDescription7Modules = useMemo(
    () => getQuillModules(bigfootDescription7Ref),
    [],
  );

  useEffect(() => {
    fetchAboutPage();
  }, []);

  const fetchAboutPage = async () => {
    try {
      const res = await aboutPageService.getAboutPage();
      const sections = res.data.data;

      // Main Page Banner
      const bannerSection = sections.find(
        (s) => s.section_key === "about_page_banner",
      );

      if (bannerSection) {
        const fields = {};

        bannerSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setPageBanner((prev) => ({
          ...prev,
          ...fields,
        }));
      }

      // Section 1 — About Us Hero
      const heroSection = sections.find(
        (s) => s.section_key === "about_hero_section",
      );

      if (heroSection) {
        const fields = {};

        heroSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setAboutHero((prev) => ({
          ...prev,
          ...fields,
        }));
      }

      // Section 2 — Message From Bigfoot
      const bigfootSection = sections.find(
        (s) => s.section_key === "about_message_bigfoot_section",
      );

      if (bigfootSection) {
        const fields = {};

        bigfootSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setMessageFromBigfootSection((prev) => ({
          ...prev,
          ...fields,
          section_image_preview: fields.section_image || "",
        }));
      }
    } catch (error) {
      console.error("Error fetching about page:", error);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await aboutPageService.saveAboutPage({
        about_page_banner: pageBanner,
        about_hero_section: {
          ...aboutHero,
          about_description: stripApiBaseFromHtml(
            aboutHero.about_description || "",
          ),
        },
        about_message_bigfoot_section: {
          section_image: messageFromBigfootSection.section_image,
          section_title: stripApiBaseFromHtml(
            messageFromBigfootSection.section_title || "",
          ),
          description_1: stripApiBaseFromHtml(
            messageFromBigfootSection.description_1 || "",
          ),
          description_2: stripApiBaseFromHtml(
            messageFromBigfootSection.description_2 || "",
          ),
          description_3: stripApiBaseFromHtml(
            messageFromBigfootSection.description_3 || "",
          ),
          description_4: stripApiBaseFromHtml(
            messageFromBigfootSection.description_4 || "",
          ),
          description_5: stripApiBaseFromHtml(
            messageFromBigfootSection.description_5 || "",
          ),
          description_6: stripApiBaseFromHtml(
            messageFromBigfootSection.description_6 || "",
          ),
          description_7: stripApiBaseFromHtml(
            messageFromBigfootSection.description_7 || "",
          ),
        },
      });

      setAlert({
        show: true,
        type: "success",
        message: "About Page Saved!",
      });
    } catch (error) {
      console.error("Error saving about page:", error);
      setAlert({
        show: true,
        type: "error",
        message: "Failed to save About Page",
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
        <h2>About Us Page Builder</h2>

        <button onClick={handleSubmit} className={styles.saveBtn}>
          {loading ? "Saving..." : "Save Page"}
        </button>
      </div>

      {/* PAGE BANNER TITLE */}
      <div className={styles.sectionCard}>
        <h3>Main Page Banner</h3>

        <div className={styles.formGroup}>
          <label>Page Title</label>

          <input
            type="text"
            placeholder="ABOUT US"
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

      {/* SECTION 1 */}
      <div className={styles.sectionCard}>
        <h3>Section 1 — About Us Hero</h3>

        <div className={styles.formGroup}>
          <div className={`${styles.formGroup} ${styles.titleEditor}`}>
            <label>About Title</label>

            <ReactQuill
              theme="snow"
              value={aboutHero.about_title}
              onChange={(value) =>
                setAboutHero((prev) => ({
                  ...prev,
                  about_title: value,
                }))
              }
              formats={quillFormats}
              modules={quillTitleModules}
            />
          </div>
        </div>

        <div className={styles.formGroup}>
          <label>About Description</label>

          <ReactQuill
            ref={aboutHeroDescriptionRef}
            theme="snow"
            value={addApiBaseToHtmlImages(aboutHero.about_description)}
            onChange={(value) =>
              setAboutHero((prev) => ({
                ...prev,
                about_description: stripApiBaseFromHtml(value),
              }))
            }
            formats={quillFormats}
            modules={aboutHeroDescriptionModules}
          />
        </div>
      </div>

      {/* SECTION 2 — MESSAGE FROM BIGFOOT */}
      <div className={styles.sectionCard}>
        <h3>Section 2 — Message From Bigfoot</h3>

        <div className={styles.grid}>
          {/* LEFT IMAGE */}
          <div className={styles.imageBox}>
            <label>Section Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;

                const preview = URL.createObjectURL(file);

                setMessageFromBigfootSection((prev) => ({
                  ...prev,
                  section_image_preview: preview,
                }));

                try {
                  const uploadedPath = await uploadService.uploadImage(file);

                  setMessageFromBigfootSection((prev) => ({
                    ...prev,
                    section_image: uploadedPath,
                    section_image_preview: uploadedPath,
                  }));
                } catch (error) {
                  console.error("Image upload failed:", error);
                  setAlert({
                    show: true,
                    type: "error",
                    message: "Failed to upload image",
                  });
                }
              }}
            />

            {messageFromBigfootSection.section_image_preview && (
              <div className={styles.preview}>
                <img
                  src={
                    messageFromBigfootSection.section_image_preview.startsWith(
                      "/uploads",
                    )
                      ? `${API_BASE}${messageFromBigfootSection.section_image_preview}`
                      : messageFromBigfootSection.section_image_preview
                  }
                  alt="Message from Bigfoot preview"
                />
              </div>
            )}
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>

              <ReactQuill
                theme="snow"
                value={messageFromBigfootSection.section_title}
                onChange={(value) =>
                  setMessageFromBigfootSection((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description 1</label>
              <ReactQuill
                ref={bigfootDescription1Ref}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  messageFromBigfootSection.description_1,
                )}
                onChange={(value) =>
                  setMessageFromBigfootSection((prev) => ({
                    ...prev,
                    description_1: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={bigfootDescription1Modules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description 2</label>
              <ReactQuill
                ref={bigfootDescription2Ref}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  messageFromBigfootSection.description_2,
                )}
                onChange={(value) =>
                  setMessageFromBigfootSection((prev) => ({
                    ...prev,
                    description_2: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={bigfootDescription2Modules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description 3</label>
              <ReactQuill
                ref={bigfootDescription3Ref}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  messageFromBigfootSection.description_3,
                )}
                onChange={(value) =>
                  setMessageFromBigfootSection((prev) => ({
                    ...prev,
                    description_3: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={bigfootDescription3Modules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description 4</label>
              <ReactQuill
                ref={bigfootDescription4Ref}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  messageFromBigfootSection.description_4,
                )}
                onChange={(value) =>
                  setMessageFromBigfootSection((prev) => ({
                    ...prev,
                    description_4: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={bigfootDescription4Modules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description 5</label>
              <ReactQuill
                ref={bigfootDescription5Ref}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  messageFromBigfootSection.description_5,
                )}
                onChange={(value) =>
                  setMessageFromBigfootSection((prev) => ({
                    ...prev,
                    description_5: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={bigfootDescription5Modules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description 6</label>
              <ReactQuill
                ref={bigfootDescription6Ref}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  messageFromBigfootSection.description_6,
                )}
                onChange={(value) =>
                  setMessageFromBigfootSection((prev) => ({
                    ...prev,
                    description_6: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={bigfootDescription6Modules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description 7</label>
              <ReactQuill
                ref={bigfootDescription7Ref}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  messageFromBigfootSection.description_7,
                )}
                onChange={(value) =>
                  setMessageFromBigfootSection((prev) => ({
                    ...prev,
                    description_7: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={bigfootDescription7Modules}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;