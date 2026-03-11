import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import styles from "./WebDevelopment.module.css";
import serviceChildPageService from "../../services/serviceChildPageService";
import uploadService from "../../services/uploadService";
import pageService from "../../services/pageService";

import Alert from "../../components/common/Alert";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const WebDevelopment = () => {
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

  const [loading, setLoading] = useState(false);

  // MAIN PAGE BANNER
  const [pageBanner, setPageBanner] = useState({
    page_title: "",
  });

  // For the Alert
  const [alert, setAlert] = useState({
    show: false,
    type: "success",
    message: "",
  });

  // SECTION 1 — HERO
  const [heroSection, setHeroSection] = useState({
    section_title: "",
  });

  // SECTION 2 — SUB HEADING

  // SECTION 3 — Why Choose US
  const [whyChooseSection, setWhyChooseSection] = useState({
    section_image: "",
    section_title: "",
    section_description: "",

    card_1_title: "",
    card_1_description: "",

    card_2_title: "",
    card_2_description: "",
    card_2_points: "",

    card_3_title: "",
    card_3_description: "",
  });

  const [subImagePreview, setSubImagePreview] = useState("");
  const [whyChooseImagePreview, setWhyChooseImagePreview] = useState("");

  // SECTION 4 — Full-Service
  const [servicesGridSection, setServicesGridSection] = useState({
    section_title: "",
    section_description: "",
  });

  const [serviceCards, setServiceCards] = useState([]);

  //   Section 5 = Benefits Section
  const [benefitsSection, setBenefitsSection] = useState({
    section_title: "",
  });

  const [benefitCards, setBenefitCards] = useState([]);

  //   Section 6 = CTA Section
  const [ctaSection, setCtaSection] = useState({
    section_title: "",
    section_description: "",
    button_text: "",
    button_url: "",
  });

  // Page Model Settings
  const [pageSettings, setPageSettings] = useState({
    status: "draft",
    menuLocation: "none",
    metaTitle: "",
    metaDescription: "",
  });

  const [pageId, setPageId] = useState(null);

  useEffect(() => {
    fetchWebDevelopmentPage();
  }, []);

  const { slug } = useParams();

  const fetchWebDevelopmentPage = async () => {
    try {
      const res =
        // await serviceChildPageService.getServicePage("web-development");
        await serviceChildPageService.getServicePage(slug);

      const sections = res.data.data;

      const bannerSection = sections.find(
        (s) => s.section_key === "web_development_page_banner",
      );

      if (bannerSection) {
        const fields = {};
        bannerSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setPageBanner((prev) => ({ ...prev, ...fields }));
      }

      const hero = sections.find(
        (s) => s.section_key === "web_development_hero_section",
      );

      if (hero) {
        const fields = {};
        hero.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setHeroSection((prev) => ({ ...prev, ...fields }));
      }

      // 2nd section sub heading

      // const subSection = sections.find(
      //   (s) => s.section_key === "web_development_sub_heading",
      // );

      // if (subSection) {
      //   const fields = {};
      //   subSection.fields.forEach((f) => {
      //     fields[f.field_key] = f.field_value;
      //   });
      //   setSubHeading((prev) => ({ ...prev, ...fields }));
      // }

      // SECTION 3 — Why Choose US
      const whyChoose = sections.find(
        (s) => s.section_key === "web_development_why_choose_section",
      );

      if (whyChoose) {
        const fields = {};
        whyChoose.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setWhyChooseSection((prev) => ({ ...prev, ...fields }));
      }

      // SECTION 4 — Full-Service
      const servicesGrid = sections.find(
        (s) => s.section_key === "web_development_services_grid_section",
      );

      if (servicesGrid) {
        const fields = {};
        const tempCards = {};

        servicesGrid.fields.forEach((f) => {
          if (f.field_key.startsWith("card_")) {
            const match = f.field_key.match(/card_(\d+)_(.+)/);

            if (!match) return;

            const index = match[1];
            const key = match[2];

            if (!tempCards[index]) tempCards[index] = {};
            tempCards[index][key] = f.field_value;
          } else {
            fields[f.field_key] = f.field_value;
          }
        });

        setServicesGridSection((prev) => ({ ...prev, ...fields }));
        setServiceCards(Object.values(tempCards));
      }

      //   Section 5 = Benefits Section
      const benefits = sections.find(
        (s) => s.section_key === "web_development_benefits_section",
      );

      if (benefits) {
        const fields = {};
        const tempCards = {};

        benefits.fields.forEach((f) => {
          if (f.field_key.startsWith("card_")) {
            const match = f.field_key.match(/card_(\d+)_(.+)/);

            if (!match) return;

            const index = match[1];
            const key = match[2];

            if (!tempCards[index]) tempCards[index] = {};
            tempCards[index][key] = f.field_value;
          } else {
            fields[f.field_key] = f.field_value;
          }
        });

        setBenefitsSection((prev) => ({ ...prev, ...fields }));
        setBenefitCards(Object.values(tempCards));
      }

      //   Section 6 = CTA Section

      const cta = sections.find(
        (s) => s.section_key === "web_development_cta_section",
      );

      if (cta) {
        const fields = {};
        cta.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setCtaSection((prev) => ({ ...prev, ...fields }));
      }

      // NEW
      const pageRes = await pageService.getAllPages({
        page: 1,
        limit: 1,
        slug: "web-development",
      });
      const page = pageRes.pages?.[0];

      if (page) {
        setPageId(page.id);
        setPageSettings({
          status: page.status || "draft",
          menuLocation: page.menuLocation || "none",
          metaTitle: page.metaTitle || "",
          metaDescription: page.metaDescription || "",
        });
      }
    } catch (error) {
      console.error("Failed to fetch Web Development page:", error);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const serviceCardsData = {};

      serviceCards.forEach((card, i) => {
        const index = i + 1;
        serviceCardsData[`card_${index}_title`] = card.title || "";
        serviceCardsData[`card_${index}_description`] = card.description || "";
      });

      //   Section 5 = Benefits Section
      const benefitCardsData = {};

      benefitCards.forEach((card, i) => {
        const index = i + 1;
        benefitCardsData[`card_${index}_title`] = card.title || "";
        benefitCardsData[`card_${index}_description`] = card.description || "";
      });

      const payload = {
        web_development_page_banner: {
          page_title: pageBanner.page_title || "",
        },
        web_development_hero_section: {
          section_title: heroSection.section_title || "",
        },

        // Section 3 = Why Choose US
        web_development_why_choose_section: {
          section_image: whyChooseSection.section_image || "",
          section_title: whyChooseSection.section_title || "",
          section_description: whyChooseSection.section_description || "",

          card_1_title: whyChooseSection.card_1_title || "",
          card_1_description: whyChooseSection.card_1_description || "",

          card_2_title: whyChooseSection.card_2_title || "",
          card_2_description: whyChooseSection.card_2_description || "",
          card_2_points: whyChooseSection.card_2_points || "",

          card_3_title: whyChooseSection.card_3_title || "",
          card_3_description: whyChooseSection.card_3_description || "",
        },
        // Section 4 = Full-Service
        web_development_services_grid_section: {
          section_title: servicesGridSection.section_title || "",
          section_description: servicesGridSection.section_description || "",
          ...serviceCardsData,
        },

        //   Section 5 = Benefits Section
        web_development_benefits_section: {
          section_title: benefitsSection.section_title || "",
          ...benefitCardsData,
        },

        //   Section 6 = CTA Section
        web_development_cta_section: {
          section_title: ctaSection.section_title || "",
          section_description: ctaSection.section_description || "",
          button_text: ctaSection.button_text || "",
          button_url: ctaSection.button_url || "",
        },
      };

      // await serviceChildPageService.saveServicePage("web-development", payload);
      await serviceChildPageService.saveServicePage(slug, payload);

      if (pageId) {
        await pageService.updatePage(pageId, {
          status: pageSettings.status,
          menuLocation: pageSettings.menuLocation,
          metaTitle: pageSettings.metaTitle,
          metaDescription: pageSettings.metaDescription,
        });
      }

      setAlert({
        show: true,
        type: "success",
        message: "Web Development Page Saved!",
      });
      // alert("Web Development Page Saved!");
    } catch (error) {
      console.error("Save failed:", error);
      setAlert({
        show: false,
        type: "error",
        message: "Failed to save Web Development Page",
      });

      // alert("Failed to save Web Development Page");
    } finally {
      setLoading(false);
    }
  };

  //   Helper Methods
  const addServiceCard = () => {
    setServiceCards((prev) => [...prev, { title: "", description: "" }]);
  };

  const deleteServiceCard = (index) => {
    const updated = [...serviceCards];
    updated.splice(index, 1);
    setServiceCards(updated);
  };

  const updateServiceCard = (index, key, value) => {
    const updated = [...serviceCards];
    updated[index][key] = value;
    setServiceCards(updated);
  };

  const addBenefitCard = () => {
    setBenefitCards((prev) => [...prev, { title: "", description: "" }]);
  };

  const deleteBenefitCard = (index) => {
    const updated = [...benefitCards];
    updated.splice(index, 1);
    setBenefitCards(updated);
  };

  const updateBenefitCard = (index, key, value) => {
    const updated = [...benefitCards];
    updated[index][key] = value;
    setBenefitCards(updated);
  };


  // page Ttile 
  const pageTitle = slug
  .split("-")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

  return (
    <div className={styles.pageLayout}>
      <div className={styles.mainContent}>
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
            <h2>{pageTitle}  Page Builder</h2>

            <button onClick={handleSubmit} className={styles.saveBtn}>
              {loading ? "Saving..." : "Save Page"}
            </button>
          </div>

          {/* MAIN PAGE BANNER */}
          <div className={styles.sectionCard}>
            <h3>Main Page Banner</h3>

            <div className={styles.grid}>
              <div className={styles.formGroup}>
                <label>Page Title</label>
                <input
                  type="text"
                  placeholder="WEB DEVELOPMENT"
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

          {/* SECTION 1 */}
          <div className={styles.sectionCard}>
            <h3>Section 1 — Hero Title</h3>

            <div className={styles.grid}>
              <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                <label>Section Title</label>

                <ReactQuill
                  theme="snow"
                  value={heroSection.section_title}
                  onChange={(value) =>
                    setHeroSection((prev) => ({
                      ...prev,
                      section_title: value,
                    }))
                  }
                  formats={quillFormats}
                  modules={quillTitleModules}
                />
              </div>
            </div>
          </div>

          {/* SECTION 2 */}

          {/* <div className={styles.sectionCard}>
        <h3>Section 2 — Sub Heading</h3>

        <div className={styles.grid}>
          
          
          <div className={styles.imageBox}>
            <label>Section Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files[0];
                if (!file) return;

                const preview = URL.createObjectURL(file);
                setSubImagePreview(preview);

                try {
                  const uploadedPath = await uploadService.uploadImage(file);

                  setSubHeading((prev) => ({
                    ...prev,
                    sub_image: uploadedPath,
                  }));
                } catch (error) {
                  console.error("Image upload failed:", error);
                }
              }}
            />

            {subHeading.sub_image && (
              <div className={styles.preview}>
                <img
                  src={
                    subImagePreview
                      ? subImagePreview
                      : `${API_BASE}${subHeading.sub_image}`
                  }
                  alt="preview"
                />
              </div>
            )}
          </div>

          <div>
            <div className={styles.formGroup}>
              <label>Title</label>
              <input
                type="text"
                value={subHeading.sub_title}
                onChange={(e) =>
                  setSubHeading((prev) => ({
                    ...prev,
                    sub_title: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>
              <ReactQuill
                theme="snow"
                value={subHeading.sub_description}
                onChange={(value) =>
                  setSubHeading((prev) => ({
                    ...prev,
                    sub_description: value,
                  }))
                }
                modules={quillModules}
              />
            </div>
          </div>
        </div>
      </div> */}

          {/* SECTION 3 */}
          <div className={styles.sectionCard}>
            <h3>Section 2 — Why Choose Section</h3>

            <div className={styles.grid}>
              {/* IMAGE */}
              <div className={styles.imageBox}>
                <label>Section Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files[0];
                    if (!file) return;

                    const preview = URL.createObjectURL(file);
                    setWhyChooseImagePreview(preview);

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setWhyChooseSection((prev) => ({
                        ...prev,
                        section_image: uploadedPath,
                      }));
                    } catch (error) {
                      console.error("Why choose image upload failed:", error);
                    }
                  }}
                />

                {whyChooseSection.section_image && (
                  <div className={styles.preview}>
                    <img
                      src={
                        whyChooseImagePreview
                          ? whyChooseImagePreview
                          : `${API_BASE}${whyChooseSection.section_image}`
                      }
                      alt="Why Choose Preview"
                    />
                  </div>
                )}
              </div>

              {/* MAIN CONTENT */}
              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Main Title</label>

                  <ReactQuill
                    theme="snow"
                    value={whyChooseSection.section_title}
                    onChange={(value) =>
                      setWhyChooseSection((prev) => ({
                        ...prev,
                        section_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Main Description</label>
                  <ReactQuill
                    theme="snow"
                    value={whyChooseSection.section_description}
                    onChange={(value) =>
                      setWhyChooseSection((prev) => ({
                        ...prev,
                        section_description: value,
                      }))
                    }
                    modules={quillModules}
                  />
                </div>
              </div>
            </div>

            {/* CARD 1 */}
            <div className={styles.serviceCard}>
              <h4>Card 1</h4>

              <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                <label>Card 1 Title</label>

                <ReactQuill
                  theme="snow"
                  value={whyChooseSection.card_1_title}
                  onChange={(value) =>
                    setWhyChooseSection((prev) => ({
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
                  theme="snow"
                  value={whyChooseSection.card_1_description}
                  onChange={(value) =>
                    setWhyChooseSection((prev) => ({
                      ...prev,
                      card_1_description: value,
                    }))
                  }
                  modules={quillModules}
                />
              </div>
            </div>

            {/* CARD 2 */}
            <div className={styles.serviceCard}>
              <h4>Card 2</h4>

              <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                <label>Card 2 Title</label>

                <ReactQuill
                  theme="snow"
                  value={whyChooseSection.card_2_title}
                  onChange={(value) =>
                    setWhyChooseSection((prev) => ({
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
                  theme="snow"
                  value={whyChooseSection.card_2_description}
                  onChange={(value) =>
                    setWhyChooseSection((prev) => ({
                      ...prev,
                      card_2_description: value,
                    }))
                  }
                  modules={quillModules}
                />
              </div>

              {/* <div className={styles.formGroup}>
                <label>Card 2 Bullet Points</label>
                <ReactQuill
                  theme="snow"
                  value={whyChooseSection.card_2_points}
                  onChange={(value) =>
                    setWhyChooseSection((prev) => ({
                      ...prev,
                      card_2_points: value,
                    }))
                  }
                  modules={quillModules}
                />
              </div> */}
            </div>

            {/* CARD 3 */}
            <div className={styles.serviceCard}>
              <h4>Card 3</h4>

              <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                <label>Card 3 Title</label>

                <ReactQuill
                  theme="snow"
                  value={whyChooseSection.card_3_title}
                  onChange={(value) =>
                    setWhyChooseSection((prev) => ({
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
                  theme="snow"
                  value={whyChooseSection.card_3_description}
                  onChange={(value) =>
                    setWhyChooseSection((prev) => ({
                      ...prev,
                      card_3_description: value,
                    }))
                  }
                  modules={quillModules}
                />
              </div>
            </div>
          </div>

          {/* SECTION 3 */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 3 — Full-Service Web Development</h3>
            </div>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>
              <ReactQuill
                theme="snow"
                value={servicesGridSection.section_title}
                onChange={(value) =>
                  setServicesGridSection((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
                placeholder="Full-Service Web Development"
              />
            </div>

            <div className={styles.formGroup}>
              <label>Section Description</label>
              <ReactQuill
                theme="snow"
                value={servicesGridSection.section_description}
                onChange={(value) =>
                  setServicesGridSection((prev) => ({
                    ...prev,
                    section_description: value,
                  }))
                }
                modules={quillModules}
              />
            </div>

            <button
              type="button"
              onClick={addServiceCard}
              className={styles.addBtn}
            >
              + Add Card
            </button>

            {serviceCards.map((card, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Card Title</label>
                  <ReactQuill
                    theme="snow"
                    value={card.title || ""}
                    onChange={(value) =>
                      updateServiceCard(index, "title", value)
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                    placeholder="Responsive Design"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Card Description</label>
                  <ReactQuill
                    theme="snow"
                    value={card.description || ""}
                    onChange={(value) =>
                      updateServiceCard(index, "description", value)
                    }
                    modules={quillModules}
                  />
                </div>

                <button
                  type="button"
                  className={styles.deleteBtn}
                  onClick={() => deleteServiceCard(index)}
                >
                  Delete Card
                </button>
              </div>
            ))}
          </div>

          {/* SECTION 4 */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 4 — Benefits Section</h3>
            </div>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>

              <ReactQuill
                theme="snow"
                value={benefitsSection.section_title}
                onChange={(value) =>
                  setBenefitsSection((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
                placeholder="How Our Web Design & Development Services Benefit Your Louisville Business"
              />
            </div>

            <button
              type="button"
              onClick={addBenefitCard}
              className={styles.addBtn}
            >
              + Add Benefit Card
            </button>

            {benefitCards.map((card, index) => (
              <div key={index} className={styles.serviceCard}>
                <div className={styles.formGroup}>
                  <label>Card Title</label>
                  <input
                    type="text"
                    value={card.title || ""}
                    onChange={(e) =>
                      updateBenefitCard(index, "title", e.target.value)
                    }
                    placeholder="Increase Conversions With User-Friendly Design"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Card Description</label>
                  <ReactQuill
                    theme="snow"
                    value={card.description || ""}
                    onChange={(value) =>
                      updateBenefitCard(index, "description", value)
                    }
                    modules={quillModules}
                  />
                </div>

                <button
                  type="button"
                  className={styles.deleteBtn}
                  onClick={() => deleteBenefitCard(index)}
                >
                  Delete Card
                </button>
              </div>
            ))}
          </div>

          {/* SECTION 6 */}
          <div className={styles.sectionCard}>
            <h3>Section 5 — CTA Section</h3>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>

              <ReactQuill
                theme="snow"
                value={ctaSection.section_title}
                onChange={(value) =>
                  setCtaSection((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
                placeholder="Ready for a Custom Website That Grows Your Business?"
              />
            </div>

            <div className={styles.formGroup}>
              <label>Section Description</label>
              <ReactQuill
                theme="snow"
                value={ctaSection.section_description}
                onChange={(value) =>
                  setCtaSection((prev) => ({
                    ...prev,
                    section_description: value,
                  }))
                }
                modules={quillModules}
              />
            </div>

            <div className={styles.grid}>
              <div className={styles.formGroup}>
                <label>Button Text</label>
                <input
                  type="text"
                  value={ctaSection.button_text}
                  onChange={(e) =>
                    setCtaSection((prev) => ({
                      ...prev,
                      button_text: e.target.value,
                    }))
                  }
                  placeholder="Get Started"
                />
              </div>

              <div className={styles.formGroup}>
                <label>Button URL</label>
                <input
                  type="text"
                  value={ctaSection.button_url}
                  onChange={(e) =>
                    setCtaSection((prev) => ({
                      ...prev,
                      button_url: e.target.value,
                    }))
                  }
                  placeholder="/contact or https://example.com"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.sidebar}>
        <div className={styles.sidebarCard}>
          <h3>Publish</h3>

          <div className={styles.formGroup}>
            <label>Status</label>
            <select
              value={pageSettings.status}
              onChange={(e) =>
                setPageSettings((prev) => ({
                  ...prev,
                  status: e.target.value,
                }))
              }
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select>
          </div>

          <div className={styles.formGroup}>
            <label>Menu Location</label>
            <select
              value={pageSettings.menuLocation}
              onChange={(e) =>
                setPageSettings((prev) => ({
                  ...prev,
                  menuLocation: e.target.value,
                }))
              }
            >
              <option value="none">None</option>
              <option value="header">Header Menu</option>
              <option value="footer">Footer Menu</option>
            </select>
            <small className={styles.hint}>
              Choose where this page link should appear
            </small>
          </div>
        </div>

        <div className={styles.sidebarCard}>
          <h3>SEO</h3>

          <div className={styles.formGroup}>
            <label>Meta Title</label>
            <input
              type="text"
              value={pageSettings.metaTitle}
              onChange={(e) =>
                setPageSettings((prev) => ({
                  ...prev,
                  metaTitle: e.target.value,
                }))
              }
              placeholder="Custom title for search engines"
            />
            <small className={styles.hint}>
              Leave empty to use the page title
            </small>
          </div>

          <div className={styles.formGroup}>
            <label>Meta Description</label>
            <textarea
              rows="4"
              value={pageSettings.metaDescription}
              onChange={(e) =>
                setPageSettings((prev) => ({
                  ...prev,
                  metaDescription: e.target.value,
                }))
              }
              placeholder="Brief description for search engines"
            />
            <small className={styles.hint}>
              Recommended: 150-160 characters
            </small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WebDevelopment;
