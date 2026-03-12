import React, { useEffect, useMemo, useRef, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

import aboutPageService from "../../services/aboutPageService";
import styles from "./AboutUs.module.css";
import uploadService from "../../services/uploadService";

import Alert from "../../components/common/Alert";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const AboutUs = () => {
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

  // For the Alert
  const [alert, setAlert] = useState({
    show: false,
    type: "success",
    message: "",
  });

  //   Main Page Title
  const [pageBanner, setPageBanner] = useState({
    page_title: "",
  });

  //  1st About_us Title Section
  const [aboutHero, setAboutHero] = useState({
    about_title: "",
    about_description: "",
  });

  //  2nd about-Intro Title Section
  const [aboutIntro, setAboutIntro] = useState({
    section_image: "",
    section_image_preview: "",
    section_title: "",
    section_description: "",
  });

  // 3rd about_commitment_section
  const [commitmentSection, setCommitmentSection] = useState({
    section_title: "",
    left_description: "",
    right_description: "",
    bottom_description: "",
    card_1_title: "",
    card_1_description: "",
    card_2_title: "",
    card_2_description: "",
    card_3_title: "",
    card_3_description: "",
  });

  // 4th about_founder_section
  const [founderSection, setFounderSection] = useState({
    section_title: "",
    section_subtitle: "",
    intro_description: "",
    point_left: "",
    point_right: "",
    left_bottom_description: "",
    right_bottom_description: "",
    bottom_center_description: "",
    final_description: "",
    section_image: "",
    section_image_preview: "",
    button_text: "",
    button_url: "",
  });

  // <---- EDITOR IMAGE HANDLING ---->
  const aboutHeroDescriptionRef = useRef(null);
  const aboutIntroTitleRef = useRef(null);
  const aboutIntroDescriptionRef = useRef(null);
  const commitmentLeftDescriptionRef = useRef(null);
  const commitmentRightDescriptionRef = useRef(null);
  const commitmentBottomDescriptionRef = useRef(null);
  const commitmentCard1DescriptionRef = useRef(null);
  const commitmentCard2DescriptionRef = useRef(null);
  const commitmentCard3DescriptionRef = useRef(null);
  const founderIntroDescriptionRef = useRef(null);
  const founderPointLeftRef = useRef(null);
  const founderPointRightRef = useRef(null);
  const founderLeftBottomDescriptionRef = useRef(null);
  const founderRightBottomDescriptionRef = useRef(null);
  const founderBottomCenterDescriptionRef = useRef(null);
  const founderFinalDescriptionRef = useRef(null);
  // <---- EDITOR IMAGE HANDLING END HERE---->

  // <---- HELPER FOR IMAGE UPLOAD ---->
  const aboutHeroDescriptionModules = useMemo(
    () => getQuillModules(aboutHeroDescriptionRef),
    [],
  );

  const aboutIntroTitleModules = useMemo(
    () => getQuillModules(aboutIntroTitleRef),
    [],
  );

  const aboutIntroDescriptionModules = useMemo(
    () => getQuillModules(aboutIntroDescriptionRef),
    [],
  );

  const commitmentLeftDescriptionModules = useMemo(
    () => getQuillModules(commitmentLeftDescriptionRef),
    [],
  );

  const commitmentRightDescriptionModules = useMemo(
    () => getQuillModules(commitmentRightDescriptionRef),
    [],
  );

  const commitmentBottomDescriptionModules = useMemo(
    () => getQuillModules(commitmentBottomDescriptionRef),
    [],
  );

  const commitmentCard1DescriptionModules = useMemo(
    () => getQuillModules(commitmentCard1DescriptionRef),
    [],
  );

  const commitmentCard2DescriptionModules = useMemo(
    () => getQuillModules(commitmentCard2DescriptionRef),
    [],
  );

  const commitmentCard3DescriptionModules = useMemo(
    () => getQuillModules(commitmentCard3DescriptionRef),
    [],
  );

  const founderIntroDescriptionModules = useMemo(
    () => getQuillModules(founderIntroDescriptionRef),
    [],
  );

  const founderPointLeftModules = useMemo(
    () => getQuillModules(founderPointLeftRef),
    [],
  );

  const founderPointRightModules = useMemo(
    () => getQuillModules(founderPointRightRef),
    [],
  );

  const founderLeftBottomDescriptionModules = useMemo(
    () => getQuillModules(founderLeftBottomDescriptionRef),
    [],
  );

  const founderRightBottomDescriptionModules = useMemo(
    () => getQuillModules(founderRightBottomDescriptionRef),
    [],
  );

  const founderBottomCenterDescriptionModules = useMemo(
    () => getQuillModules(founderBottomCenterDescriptionRef),
    [],
  );

  const founderFinalDescriptionModules = useMemo(
    () => getQuillModules(founderFinalDescriptionRef),
    [],
  );
  // <---- HELPER FOR IMAGE UPLOAD END HERE ---->

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    fetchAboutPage();
  }, []);

  const fetchAboutPage = async () => {
    try {
      const res = await aboutPageService.getAboutPage();
      const sections = res.data.data;

      //   Main Page Banner Title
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

      //   1st About-Us Title section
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

      //   2nd About-Us Intro section
      const introSection = sections.find(
        (s) => s.section_key === "about_intro_section",
      );

      if (introSection) {
        const fields = {};

        introSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setAboutIntro((prev) => ({
          ...prev,
          ...fields,
          section_image_preview: fields.section_image || "",
        }));
      }

      //   3rd about_commitment_section
      const commitmentData = sections.find(
        (s) => s.section_key === "about_commitment_section",
      );

      if (commitmentData) {
        const fields = {};

        commitmentData.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setCommitmentSection((prev) => ({
          ...prev,
          ...fields,
        }));
      }

      // 4th about_founder_section
      const founderData = sections.find(
        (s) => s.section_key === "about_founder_section",
      );

      if (founderData) {
        const fields = {};

        founderData.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setFounderSection((prev) => ({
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

      const cleanedAboutIntro = {
        section_image: aboutIntro.section_image,
        section_title: stripApiBaseFromHtml(aboutIntro.section_title || ""),
        section_description: stripApiBaseFromHtml(
          aboutIntro.section_description || "",
        ),
      };

      const cleanedFounderSection = {
        section_title: founderSection.section_title,
        section_subtitle: founderSection.section_subtitle,
        intro_description: stripApiBaseFromHtml(
          founderSection.intro_description || "",
        ),
        point_left: stripApiBaseFromHtml(founderSection.point_left || ""),
        point_right: stripApiBaseFromHtml(founderSection.point_right || ""),
        left_bottom_description: stripApiBaseFromHtml(
          founderSection.left_bottom_description || "",
        ),
        right_bottom_description: stripApiBaseFromHtml(
          founderSection.right_bottom_description || "",
        ),
        bottom_center_description: stripApiBaseFromHtml(
          founderSection.bottom_center_description || "",
        ),
        final_description: stripApiBaseFromHtml(
          founderSection.final_description || "",
        ),
        section_image: founderSection.section_image,
        button_text: founderSection.button_text,
        button_url: founderSection.button_url,
      };

      await aboutPageService.saveAboutPage({
        about_page_banner: pageBanner,
        about_hero_section: {
          ...aboutHero,
          about_description: stripApiBaseFromHtml(
            aboutHero.about_description || "",
          ),
        },
        about_intro_section: cleanedAboutIntro,
        about_commitment_section: {
          ...commitmentSection,
          left_description: stripApiBaseFromHtml(
            commitmentSection.left_description || "",
          ),
          right_description: stripApiBaseFromHtml(
            commitmentSection.right_description || "",
          ),
          bottom_description: stripApiBaseFromHtml(
            commitmentSection.bottom_description || "",
          ),
          card_1_description: stripApiBaseFromHtml(
            commitmentSection.card_1_description || "",
          ),
          card_2_description: stripApiBaseFromHtml(
            commitmentSection.card_2_description || "",
          ),
          card_3_description: stripApiBaseFromHtml(
            commitmentSection.card_3_description || "",
          ),
        },
        about_founder_section: cleanedFounderSection,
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

      {/* SECTION 2 — ABOUT INTRO SECTION */}
      <div className={styles.sectionCard}>
        <h3>Section 2 — About Intro</h3>

        <div className={styles.grid}>
          {/* LEFT IMAGE */}
          <div className={styles.imageBox}>
            <label>Section Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files[0];
                if (!file) return;

                const preview = URL.createObjectURL(file);

                setAboutIntro((prev) => ({
                  ...prev,
                  section_image_preview: preview,
                }));

                try {
                  const uploadedPath = await uploadService.uploadImage(file);

                  setAboutIntro((prev) => ({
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

            {aboutIntro.section_image_preview && (
              <div className={styles.preview}>
                <img
                  src={
                    aboutIntro.section_image_preview.startsWith("/uploads")
                      ? `${API_BASE}${aboutIntro.section_image_preview}`
                      : aboutIntro.section_image_preview
                  }
                  alt="About intro preview"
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
                value={aboutIntro.section_title}
                onChange={(value) =>
                  setAboutIntro((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Section Description</label>

              <ReactQuill
                ref={aboutIntroDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(aboutIntro.section_description)}
                onChange={(value) =>
                  setAboutIntro((prev) => ({
                    ...prev,
                    section_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={aboutIntroDescriptionModules}
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 3 — OUR FOCUS & COMMITMENT */}
      <div className={styles.sectionCard}>
        <h3>Section 3 — Our Focus & Commitment</h3>

        <div className={`${styles.formGroup} ${styles.titleEditor}`}>
          <label>Section Title</label>

          <ReactQuill
            theme="snow"
            value={commitmentSection.section_title}
            onChange={(value) =>
              setCommitmentSection((prev) => ({
                ...prev,
                section_title: value,
              }))
            }
            formats={quillFormats}
            modules={quillTitleModules}
          />
        </div>

        <div className={styles.grid}>
          <div>
            <div className={styles.formGroup}>
              <label>Left Description</label>
              <ReactQuill
                ref={commitmentLeftDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  commitmentSection.left_description,
                )}
                onChange={(value) =>
                  setCommitmentSection((prev) => ({
                    ...prev,
                    left_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={commitmentLeftDescriptionModules}
              />
            </div>
          </div>

          <div>
            <div className={styles.formGroup}>
              <label>Right Description</label>
              <ReactQuill
                ref={commitmentRightDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  commitmentSection.right_description,
                )}
                onChange={(value) =>
                  setCommitmentSection((prev) => ({
                    ...prev,
                    right_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={commitmentRightDescriptionModules}
              />
            </div>
          </div>
        </div>

        <div className={styles.formGroup}>
          <label>Bottom Description</label>
          <ReactQuill
            ref={commitmentBottomDescriptionRef}
            theme="snow"
            value={addApiBaseToHtmlImages(commitmentSection.bottom_description)}
            onChange={(value) =>
              setCommitmentSection((prev) => ({
                ...prev,
                bottom_description: stripApiBaseFromHtml(value),
              }))
            }
            formats={quillFormats}
            modules={commitmentBottomDescriptionModules}
          />
        </div>

        <div className={styles.cardsGrid}>
          <div className={styles.miniCard}>
            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Card 1 Title</label>

              <ReactQuill
                theme="snow"
                value={commitmentSection.card_1_title}
                onChange={(value) =>
                  setCommitmentSection((prev) => ({
                    ...prev,
                    card_1_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Card 1 Description</label>
              <ReactQuill
                ref={commitmentCard1DescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  commitmentSection.card_1_description,
                )}
                onChange={(value) =>
                  setCommitmentSection((prev) => ({
                    ...prev,
                    card_1_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={commitmentCard1DescriptionModules}
              />
            </div>
          </div>

          <div className={styles.miniCard}>
            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Card 2 Title</label>

              <ReactQuill
                theme="snow"
                value={commitmentSection.card_2_title}
                onChange={(value) =>
                  setCommitmentSection((prev) => ({
                    ...prev,
                    card_2_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Card 2 Description</label>
              <ReactQuill
                ref={commitmentCard2DescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  commitmentSection.card_2_description,
                )}
                onChange={(value) =>
                  setCommitmentSection((prev) => ({
                    ...prev,
                    card_2_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={commitmentCard2DescriptionModules}
              />
            </div>
          </div>

          <div className={styles.miniCard}>
            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Card 3 Title</label>

              <ReactQuill
                theme="snow"
                value={commitmentSection.card_3_title}
                onChange={(value) =>
                  setCommitmentSection((prev) => ({
                    ...prev,
                    card_3_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Card 3 Description</label>
              <ReactQuill
                ref={commitmentCard3DescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  commitmentSection.card_3_description,
                )}
                onChange={(value) =>
                  setCommitmentSection((prev) => ({
                    ...prev,
                    card_3_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={commitmentCard3DescriptionModules}
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4 — ABOUT FOUNDER */}
      <div className={styles.sectionCard}>
        <h3>Section 4 — About Founder</h3>

        <div className={styles.grid}>
          {/* LEFT CONTENT */}
          <div>
            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>

              <ReactQuill
                theme="snow"
                value={founderSection.section_title}
                onChange={(value) =>
                  setFounderSection((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Subtitle</label>
              <input
                type="text"
                placeholder="The wizard behind the curtain"
                value={founderSection.section_subtitle}
                onChange={(e) =>
                  setFounderSection((prev) => ({
                    ...prev,
                    section_subtitle: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Intro Description</label>
              <ReactQuill
                ref={founderIntroDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(founderSection.intro_description)}
                onChange={(value) =>
                  setFounderSection((prev) => ({
                    ...prev,
                    intro_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={founderIntroDescriptionModules}
              />
            </div>

            <div className={styles.gridTwo}>
              <div className={styles.formGroup}>
                <label>Point Left</label>
                <ReactQuill
                  ref={founderPointLeftRef}
                  theme="snow"
                  value={addApiBaseToHtmlImages(founderSection.point_left)}
                  onChange={(value) =>
                    setFounderSection((prev) => ({
                      ...prev,
                      point_left: stripApiBaseFromHtml(value),
                    }))
                  }
                  formats={quillFormats}
                  modules={founderPointLeftModules}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Point Right</label>
                <ReactQuill
                  ref={founderPointRightRef}
                  theme="snow"
                  value={addApiBaseToHtmlImages(founderSection.point_right)}
                  onChange={(value) =>
                    setFounderSection((prev) => ({
                      ...prev,
                      point_right: stripApiBaseFromHtml(value),
                    }))
                  }
                  formats={quillFormats}
                  modules={founderPointRightModules}
                />
              </div>
            </div>

            <div className={styles.gridTwo}>
              <div className={styles.formGroup}>
                <label>Left Bottom Description</label>
                <ReactQuill
                  ref={founderLeftBottomDescriptionRef}
                  theme="snow"
                  value={addApiBaseToHtmlImages(
                    founderSection.left_bottom_description,
                  )}
                  onChange={(value) =>
                    setFounderSection((prev) => ({
                      ...prev,
                      left_bottom_description: stripApiBaseFromHtml(value),
                    }))
                  }
                  formats={quillFormats}
                  modules={founderLeftBottomDescriptionModules}
                />
              </div>

              <div className={styles.formGroup}>
                <label>Right Bottom Description</label>
                <ReactQuill
                  ref={founderRightBottomDescriptionRef}
                  theme="snow"
                  value={addApiBaseToHtmlImages(
                    founderSection.right_bottom_description,
                  )}
                  onChange={(value) =>
                    setFounderSection((prev) => ({
                      ...prev,
                      right_bottom_description: stripApiBaseFromHtml(value),
                    }))
                  }
                  formats={quillFormats}
                  modules={founderRightBottomDescriptionModules}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Bottom Center Description</label>
              <ReactQuill
                ref={founderBottomCenterDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  founderSection.bottom_center_description,
                )}
                onChange={(value) =>
                  setFounderSection((prev) => ({
                    ...prev,
                    bottom_center_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={founderBottomCenterDescriptionModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Final Description</label>
              <ReactQuill
                ref={founderFinalDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(founderSection.final_description)}
                onChange={(value) =>
                  setFounderSection((prev) => ({
                    ...prev,
                    final_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={founderFinalDescriptionModules}
              />
            </div>

            <div className={styles.gridTwo}>
              <div className={styles.formGroup}>
                <label>Button Text</label>
                <input
                  type="text"
                  placeholder="Let's Connect!"
                  value={founderSection.button_text}
                  onChange={(e) =>
                    setFounderSection((prev) => ({
                      ...prev,
                      button_text: e.target.value,
                    }))
                  }
                />
              </div>

              <div className={styles.formGroup}>
                <label>Button URL</label>
                <input
                  type="text"
                  placeholder="/contact or https://example.com"
                  value={founderSection.button_url}
                  onChange={(e) =>
                    setFounderSection((prev) => ({
                      ...prev,
                      button_url: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className={styles.imageBox}>
            <label>Founder Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files[0];
                if (!file) return;

                const preview = URL.createObjectURL(file);

                setFounderSection((prev) => ({
                  ...prev,
                  section_image_preview: preview,
                }));

                try {
                  const uploadedPath = await uploadService.uploadImage(file);

                  setFounderSection((prev) => ({
                    ...prev,
                    section_image: uploadedPath,
                    section_image_preview: uploadedPath,
                  }));
                } catch (error) {
                  console.error("Founder image upload failed:", error);
                  setAlert({
                    show: true,
                    type: "error",
                    message: "Failed to upload founder image",
                  });
                }
              }}
            />

            {founderSection.section_image_preview && (
              <div className={styles.preview}>
                <img
                  src={
                    founderSection.section_image_preview.startsWith("/uploads")
                      ? `${API_BASE}${founderSection.section_image_preview}`
                      : founderSection.section_image_preview
                  }
                  alt="Founder preview"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
