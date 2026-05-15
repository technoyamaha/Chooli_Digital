import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import styles from "./Services.module.css";
import React, { useEffect, useMemo, useRef, useState } from "react";
import servicesPageService from "../../services/servicesPageService";
import uploadService from "../../services/uploadService";
import pageService from "../../services/pageService";
const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

import Alert from "../../components/common/Alert";

const Services = () => {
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

  // 1st section Title
  const [hero, setHero] = useState({
    service_title: "",
  });

  //    2nd Sub-Title and Description
  const [subHeading, setSubHeading] = useState({
    sub_title: "",
    sub_description: "",
    sub_image: "",
    sub_button_text: "",
    sub_button_url: "",
  });

  // 3rd SEO Strategy Section
  const [seoStrategy, setSeoStrategy] = useState({
    section_title: "",
    section_description: "",
    left_title: "",
    left_description: "",
    benefits_title: "",
  });
  const [benefits, setBenefits] = useState([{ id: Date.now(), value: "" }]);

  // SECTION 4 — SEO SERVICES TABS
  const [tabsSection, setTabsSection] = useState({
    services_tabs_title: "",
    services_tabs_description: "",
  });
  const [tabs, setTabs] = useState([]);

  // SECTION 5 — REVIEWS & CONTENT
  // SOURAV HERE START
  const [reviewsSection, setReviewsSection] = useState({
    section_title: "",
    left_title: "",
    left_top_description: "",
    left_card_points: "",
    right_top_description: "",
    right_card_points: "",
    right_bottom_description: "",
  });

  // SECTION 6 — WHY CHOOSE US

  const [whyChoose, setWhyChoose] = useState({
    section_title: "",
    section_description: "",
    left_image: "",
    right_image: "",
    points: "",
  });

  // SECTION 6.5 — SEO TEXT BLOCK
  const [seoTextBlock, setSeoTextBlock] = useState({
    block_title: "",
    block_description: "",
  });

  // SEO PAGE FAQ
  const [seoFaqItems, setSeoFaqItems] = useState([]);
  const createFaqItem = () => ({
    id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    question: "",
    answer: "",
  });
  const addSeoFaq = () => setSeoFaqItems(prev => [...prev, createFaqItem()]);
  const deleteSeoFaq = (index) => setSeoFaqItems(prev => prev.filter((_, i) => i !== index));
  const updateSeoFaq = (index, key, value) =>
    setSeoFaqItems(prev => prev.map((faq, i) => (i === index ? { ...faq, [key]: value } : faq)));

  // SECTION 7 — CTA SECTION
  const [ctaSection, setCtaSection] = useState({
    cta_title: "",
    cta_description: "",
    cta_button_text: "",
    cta_button_url: "",
  });

  // Page Model Settings
  const [pageSettings, setPageSettings] = useState({
    status: "draft",
    menuLocation: "none",
    metaTitle: "",
    metaDescription: "",
    parentId: "",
  });
  const [pageId, setPageId] = useState(null);
  const [parentPageOptions, setParentPageOptions] = useState([]);
  const [currentParentPage, setCurrentParentPage] = useState(null);

  // <---- EDITOR IMAGE HANDLING ---->
  const subDescriptionRef = useRef(null);
  const seoSectionDescriptionRef = useRef(null);
  const seoLeftDescriptionRef = useRef(null);
  const tabsSectionDescriptionRef = useRef(null);
  const reviewsLeftTopDescriptionRef = useRef(null);
  const reviewsLeftCardPointsRef = useRef(null);
  const reviewsRightTopDescriptionRef = useRef(null);
  const reviewsRightCardPointsRef = useRef(null);
  const reviewsRightBottomDescriptionRef = useRef(null);
  const whyChooseDescriptionRef = useRef(null);
  const ctaDescriptionRef = useRef(null);
  const seoTextBlockDescriptionRef = useRef(null);
  const tabDescriptionRefs = useRef([]);
  const tabDescriptionModulesRef = useRef([]);
  const whyChoosePointsRef = useRef(null);
  // <---- EDITOR IMAGE HANDLING END HERE---->

  // <---- HELPER FOR IMAGE UPLOAD ---->
  const subDescriptionModules = useMemo(
    () => getQuillModules(subDescriptionRef),
    [],
  );

  const seoSectionDescriptionModules = useMemo(
    () => getQuillModules(seoSectionDescriptionRef),
    [],
  );

  const seoLeftDescriptionModules = useMemo(
    () => getQuillModules(seoLeftDescriptionRef),
    [],
  );

  const tabsSectionDescriptionModules = useMemo(
    () => getQuillModules(tabsSectionDescriptionRef),
    [],
  );

  const reviewsLeftTopDescriptionModules = useMemo(
    () => getQuillModules(reviewsLeftTopDescriptionRef),
    [],
  );
  const reviewsLeftCardPointsModules = useMemo(
    () => getQuillModules(reviewsLeftCardPointsRef),
    [],
  );

  const reviewsRightCardPointsModules = useMemo(
    () => getQuillModules(reviewsRightCardPointsRef),
    [],
  );

  const reviewsRightTopDescriptionModules = useMemo(
    () => getQuillModules(reviewsRightTopDescriptionRef),
    [],
  );

  const reviewsRightBottomDescriptionModules = useMemo(
    () => getQuillModules(reviewsRightBottomDescriptionRef),
    [],
  );

  const whyChooseDescriptionModules = useMemo(
    () => getQuillModules(whyChooseDescriptionRef),
    [],
  );

  const ctaDescriptionModules = useMemo(
    () => getQuillModules(ctaDescriptionRef),
    [],
  );

  const whyChoosePointsModules = useMemo(
    () => getQuillModules(whyChoosePointsRef),
    [],
  );

  const seoTextBlockDescriptionModules = useMemo(
    () => getQuillModules(seoTextBlockDescriptionRef),
    [],
  );

  // <---- HELPER FOR IMAGE UPLOAD END HERE ---->

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    fetchServicesPage();
  }, []);

  const [subImagePreview, setSubImagePreview] = useState("");
  const [whyLeftImagePreview, setWhyLeftImagePreview] = useState("");
  const [whyRightImagePreview, setWhyRightImagePreview] = useState("");

  const fetchServicesPage = async () => {
    try {
      const [builderRes, pageRes] = await Promise.all([
        servicesPageService.getServicesPage(),
        pageService.getAllPages({
          page: 1,
          limit: 1,
          slug: "seo",
        }),
      ]);

      const sections = builderRes.data?.data || [];
      const page = pageRes.pages?.[0];

      if (page) {
        setPageId(page.id);

        const parentOptionsRes = await pageService.getParentPageOptions(
          page.id,
        );

        setParentPageOptions(parentOptionsRes?.pages || []);
        setCurrentParentPage(parentOptionsRes?.currentParent || null);

        setPageSettings({
          status: page.status || "draft",
          menuLocation: page.menuLocation || "none",
          metaTitle: page.metaTitle || "",
          metaDescription: page.metaDescription || "",
          parentId: page.parentId ?? parentOptionsRes?.currentParentId ?? "",
        });
      }

      // 1st section Title
      const heroSection = sections.find(
        (s) => s.section_key === "hero_section",
      );
      if (heroSection) {
        const fields = {};
        heroSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setHero((prev) => ({ ...prev, ...fields }));
      }

      // 2nd Sub-Title and Description
      const subSection = sections.find(
        (s) => s.section_key === "services_sub_heading",
      );
      if (subSection) {
        const fields = {};
        subSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setSubHeading((prev) => ({ ...prev, ...fields }));
      }

      // 3rd SEO Strategy Section
      const seoSection = sections.find(
        (s) => s.section_key === "seo_strategy_section",
      );
      if (seoSection) {
        const fields = {};
        seoSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setSeoStrategy((prev) => ({ ...prev, ...fields }));

        // Load benefits array
        const loadedBenefits = [];
        for (let i = 1; i <= 20; i++) {
          if (fields[`benefit_${i}`]) loadedBenefits.push(fields[`benefit_${i}`]);
        }
        setBenefits(loadedBenefits.length > 0 ? loadedBenefits.map((v, i) => ({ id: i, value: v })) : [{ id: Date.now(), value: "" }]);
      }

      // SECTION 4 — SERVICES TABS
      const tabsSectionData = sections.find(
        (s) => s.section_key === "services_tabs_section",
      );
      if (tabsSectionData) {
        const fields = {};
        const tempTabs = {};

        tabsSectionData.fields.forEach((f) => {
          if (f.field_key.startsWith("tab_")) {
            const match = f.field_key.match(/tab_(\d+)_(.+)/);
            if (!match) return;

            const index = match[1];
            const key = match[2];

            if (!tempTabs[index]) tempTabs[index] = {};
            tempTabs[index][key] = f.field_value;
          } else {
            fields[f.field_key] = f.field_value;
          }
        });

        setTabsSection(fields);
        setTabs(Object.values(tempTabs));
      }

      // SECTION 5 — REVIEWS CONTENT
      const reviewSection = sections.find(
        (s) => s.section_key === "reviews_content_section",
      );
      if (reviewSection) {
        const fields = {};
        reviewSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setReviewsSection((prev) => ({ ...prev, ...fields }));
      }

      // SECTION 6 — WHY CHOOSE
      const whySection = sections.find(
        (s) => s.section_key === "why_choose_section",
      );
      if (whySection) {
        const fields = {};
        whySection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setWhyChoose((prev) => ({ ...prev, ...fields }));
      }

      // SECTION 6.5 — SEO TEXT BLOCK
      const seoTextSection = sections.find(
        (s) => s.section_key === "seo_text_block_section",
      );
      if (seoTextSection) {
        const fields = {};
        seoTextSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setSeoTextBlock((prev) => ({ ...prev, ...fields }));
      }

      // SEO PAGE FAQ
      const seoFaqSection = sections.find((s) => s.section_key === "seo_faq_section");
      if (seoFaqSection) {
        const faqField = seoFaqSection.fields.find(f => f.field_key === "faq_items");
        if (faqField?.field_value) {
          try {
            const parsed = typeof faqField.field_value === "string"
              ? JSON.parse(faqField.field_value)
              : faqField.field_value;
            setSeoFaqItems(Array.isArray(parsed) ? parsed : []);
          } catch { setSeoFaqItems([]); }
        }
      }

      // SECTION 7 — CTA
      const ctaSectionData = sections.find(
        (s) => s.section_key === "cta_section",
      );
      if (ctaSectionData) {
        const fields = {};
        ctaSectionData.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setCtaSection((prev) => ({ ...prev, ...fields }));
      }
    } catch (error) {
      console.error("Failed to fetch services page:", error);
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const tabsData = {};

      tabs.forEach((tab, i) => {
        const index = i + 1;

        tabsData[`tab_${index}_title`] = tab.title || "";
        tabsData[`tab_${index}_description`] = stripApiBaseFromHtml(
          tab.description || "",
        );
        tabsData[`tab_${index}_points`] = tab.points || "";
        tabsData[`tab_${index}_image`] = tab.image || "";
      });

      const payload = {
        hero_section: {
          service_title: hero.service_title || "",
        },
        services_sub_heading: {
          sub_title: subHeading.sub_title || "",
          sub_description: stripApiBaseFromHtml(
            subHeading.sub_description || "",
          ),
          sub_image: subHeading.sub_image || "",
          sub_button_text: subHeading.sub_button_text || "",
          sub_button_url: subHeading.sub_button_url || "",
        },
        seo_strategy_section: {
          section_title: seoStrategy.section_title || "",
          section_description: stripApiBaseFromHtml(
            seoStrategy.section_description || "",
          ),
          left_title: seoStrategy.left_title || "",
          left_description: stripApiBaseFromHtml(
            seoStrategy.left_description || "",
          ),
          benefits_title: seoStrategy.benefits_title || "",
          ...Object.fromEntries(benefits.filter(b => b.value.trim()).map((b, i) => [`benefit_${i + 1}`, b.value])),
        },
        services_tabs_section: {
          services_tabs_title: tabsSection.services_tabs_title || "",
          services_tabs_description: stripApiBaseFromHtml(
            tabsSection.services_tabs_description || "",
          ),
          ...tabsData,
        },
        reviews_content_section: {
          section_title: reviewsSection.section_title || "",

          left_title: reviewsSection.left_title || "",
          left_top_description: stripApiBaseFromHtml(
            reviewsSection.left_top_description || "",
          ),
          left_card_points: reviewsSection.left_card_points || "",

          right_top_description: stripApiBaseFromHtml(
            reviewsSection.right_top_description || "",
          ),
          right_card_points: reviewsSection.right_card_points || "",
          right_bottom_description: stripApiBaseFromHtml(
            reviewsSection.right_bottom_description || "",
          ),
        },
        why_choose_section: {
          section_title: whyChoose.section_title || "",
          section_description: stripApiBaseFromHtml(
            whyChoose.section_description || "",
          ),
          left_image: whyChoose.left_image || "",
          right_image: whyChoose.right_image || "",
          points: whyChoose.points || "",
        },
        seo_text_block_section: {
          block_title: seoTextBlock.block_title || "",
          block_description: stripApiBaseFromHtml(seoTextBlock.block_description || ""),
        },
        seo_faq_section: {
          faq_items: JSON.stringify(seoFaqItems),
        },
        cta_section: {
          cta_title: ctaSection.cta_title || "",
          cta_description: stripApiBaseFromHtml(
            ctaSection.cta_description || "",
          ),
          cta_button_text: ctaSection.cta_button_text || "",
          cta_button_url: ctaSection.cta_button_url || "",
        },
      };

      await servicesPageService.saveServicesPage(payload);

      if (pageId) {
        await pageService.updatePage(pageId, {
          status: pageSettings.status,
          menuLocation: pageSettings.menuLocation,
          metaTitle: pageSettings.metaTitle,
          metaDescription: pageSettings.metaDescription,
          parentId: pageSettings.parentId || null,
        });
      }

      await fetchServicesPage();

      setAlert({
        show: true,
        type: "success",
        message: "Services Page Saved!",
      });
    } catch (error) {
      console.error("Save failed:", error);

      setAlert({
        show: true,
        type: "error",
        message: "Failed to save Services Page",
      });

      // alert("Failed to save Services Page");
    } finally {
      setLoading(false);
    }
  };

  const addTab = () => {
    setTabs([...tabs, { title: "", description: "", points: "", image: "" }]);
  };

  const deleteTab = (index) => {
    const updated = [...tabs];
    updated.splice(index, 1);
    setTabs(updated);

    tabDescriptionRefs.current.splice(index, 1);
    tabDescriptionModulesRef.current.splice(index, 1);
  };

  const updateTab = (index, key, value) => {
    const updated = [...tabs];
    updated[index][key] = value;
    setTabs(updated);
  };

  // derived values for setting the parent option's
  const filteredParentOptions = parentPageOptions.filter(
    (page) => page.id !== Number(currentParentPage?.id || 0),
  );

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>SEO Page Builder</h2>

        <button onClick={handleSubmit} className={styles.saveBtn}>
          {loading ? "Saving..." : "Save Page"}
        </button>
      </div>

      {alert.show && (
        <Alert
          type={alert.type}
          message={alert.message}
          autoClose={true}
          duration={4000}
          onClose={() => setAlert({ ...alert, show: false })}
        />
      )}

      <div className={styles.pageLayout}>
        <div className={styles.mainContent}>
          {/* SECTION 1 */}
          <div className={styles.sectionCard}>
            <h3>Section 1 — Hero Title</h3>
            <div className={styles.grid}>
              <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                <label>SEO Title</label>

                <ReactQuill
                  theme="snow"
                  value={hero.service_title}
                  onChange={(value) =>
                    setHero((prev) => ({
                      ...prev,
                      service_title: value,
                    }))
                  }
                  formats={quillFormats}
                  modules={quillTitleModules}
                />
              </div>
            </div>
          </div>

          {/* SECTION 2 — SERVICES SUB HEADING */}
          <div className={styles.sectionCard}>
            <h3>Section 2 — Services Sub Heading</h3>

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
                      const uploadedPath =
                        await uploadService.uploadImage(file);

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
                          : subHeading.sub_image
                            ? `${API_BASE}${subHeading.sub_image}`
                            : ""
                      }
                      alt="preview"
                    />
                  </div>
                )}
              </div>

              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Title</label>

                  <ReactQuill
                    theme="snow"
                    value={subHeading.sub_title}
                    onChange={(value) =>
                      setSubHeading((prev) => ({
                        ...prev,
                        sub_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Description</label>

                  <ReactQuill
                    ref={subDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(subHeading.sub_description)}
                    onChange={(value) =>
                      setSubHeading((prev) => ({
                        ...prev,
                        sub_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={subDescriptionModules}
                    formats={quillFormats}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Button Text</label>
                  <input
                    type="text"
                    placeholder="e.g. Learn More"
                    value={subHeading.sub_button_text}
                    onChange={(e) =>
                      setSubHeading((prev) => ({
                        ...prev,
                        sub_button_text: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Button URL</label>
                  <input
                    type="text"
                    placeholder="/contact or https://example.com"
                    value={subHeading.sub_button_url}
                    onChange={(e) =>
                      setSubHeading((prev) => ({
                        ...prev,
                        sub_button_url: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3 — SEO STRATEGY */}
          <div className={styles.sectionCard}>
            <h3>Section 3 — SEO Strategy</h3>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>
              <ReactQuill
                theme="snow"
                value={seoStrategy.section_title}
                onChange={(value) =>
                  setSeoStrategy((prev) => ({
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
                ref={seoSectionDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(seoStrategy.section_description)}
                onChange={(value) =>
                  setSeoStrategy((prev) => ({
                    ...prev,
                    section_description: stripApiBaseFromHtml(value),
                  }))
                }
                modules={seoSectionDescriptionModules}
                formats={quillFormats}
              />
            </div>

            <div className={styles.grid}>
              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Left Title</label>

                  <ReactQuill
                    theme="snow"
                    value={seoStrategy.left_title}
                    onChange={(value) =>
                      setSeoStrategy((prev) => ({
                        ...prev,
                        left_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Left Description</label>

                  <ReactQuill
                    ref={seoLeftDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(seoStrategy.left_description)}
                    onChange={(value) =>
                      setSeoStrategy((prev) => ({
                        ...prev,
                        left_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={seoLeftDescriptionModules}
                    formats={quillFormats}
                  />
                </div>
              </div>

              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Benefits Title</label>

                  <ReactQuill
                    theme="snow"
                    value={seoStrategy.benefits_title}
                    onChange={(value) =>
                      setSeoStrategy((prev) => ({
                        ...prev,
                        benefits_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                {/* Dynamic Benefits Array */}
                <div className={styles.formGroup}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <label>Benefits</label>
                    <button
                      type="button"
                      onClick={() => setBenefits(prev => [...prev, { id: Date.now(), value: "" }])}
                      style={{ padding: '4px 10px', background: '#F07027', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}
                    >
                      + Add Benefit
                    </button>
                  </div>
                  {benefits.map((benefit, i) => (
                    <div key={benefit.id} style={{ display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
                      <input
                        type="text"
                        value={benefit.value}
                        placeholder={`Benefit ${i + 1}`}
                        onChange={(e) => {
                          setBenefits(prev => prev.map((b, idx) => idx === i ? { ...b, value: e.target.value } : b))
                        }}
                        style={{ flex: 1 }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setBenefits(prev => {
                            const updated = prev.filter((_, idx) => idx !== i)
                            return updated.length > 0 ? updated : [{ id: Date.now(), value: "" }]
                          })
                        }}
                        style={{ padding: '4px 8px', background: '#e53e3e', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px', flexShrink: 0 }}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 4 — SEO SERVICES TABS */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 4 — SEO Services Tabs</h3>
            </div>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>

              <ReactQuill
                theme="snow"
                value={tabsSection.services_tabs_title}
                onChange={(value) =>
                  setTabsSection((prev) => ({
                    ...prev,
                    services_tabs_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Section Description</label>

              <ReactQuill
                ref={tabsSectionDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  tabsSection.services_tabs_description,
                )}
                onChange={(value) =>
                  setTabsSection((prev) => ({
                    ...prev,
                    services_tabs_description: stripApiBaseFromHtml(value),
                  }))
                }
                modules={tabsSectionDescriptionModules}
                formats={quillFormats}
              />
            </div>

            <button onClick={addTab} className={styles.addBtn}>
              + Add Tab
            </button>

            {tabs.map((tab, index) => {
              if (!tabDescriptionRefs.current[index]) {
                tabDescriptionRefs.current[index] = React.createRef();
              }

              if (!tabDescriptionModulesRef.current[index]) {
                tabDescriptionModulesRef.current[index] = getQuillModules(
                  tabDescriptionRefs.current[index],
                );
              }

              return (
                <div key={index} className={styles.serviceCard}>
                  <div className={styles.formGroup}>
                    <label>Tab Name</label>

                    <input
                      value={tab.title}
                      onChange={(e) =>
                        updateTab(index, "title", e.target.value)
                      }
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Description</label>

                    <ReactQuill
                      ref={tabDescriptionRefs.current[index]}
                      theme="snow"
                      value={addApiBaseToHtmlImages(tab.description || "")}
                      onChange={(value) =>
                        updateTab(
                          index,
                          "description",
                          stripApiBaseFromHtml(value),
                        )
                      }
                      modules={tabDescriptionModulesRef.current[index]}
                      formats={quillFormats}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Image</label>

                    <input
                      type="file"
                      onChange={async (e) => {
                        const file = e.target.files[0];
                        if (!file) return;

                        const preview = URL.createObjectURL(file);

                        const updated = [...tabs];
                        updated[index] = {
                          ...updated[index],
                          preview,
                        };
                        setTabs(updated);

                        try {
                          const uploadedPath =
                            await uploadService.uploadImage(file);

                          const uploadedTabs = [...tabs];
                          uploadedTabs[index] = {
                            ...uploadedTabs[index],
                            image: uploadedPath,
                          };
                          setTabs(uploadedTabs);
                        } catch (error) {
                          console.error("Tab image upload failed:", error);
                        }
                      }}
                    />

                    {tab.image && (
                      <img
                        className={styles.preview}
                        src={
                          tab.preview
                            ? tab.preview
                            : tab.image
                              ? `${API_BASE}${tab.image}`
                              : ""
                        }
                        alt="tab preview"
                      />
                    )}
                  </div>

                  <button
                    className={styles.deleteBtn}
                    onClick={() => deleteTab(index)}
                  >
                    Delete Tab
                  </button>
                </div>
              );
            })}
          </div>

          {/* SECTION 5 — REVIEWS & CONTENT */}

          <div className={styles.sectionCard}>
            <h3>Section 5 — Reviews & Content</h3>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>

              <ReactQuill
                theme="snow"
                value={reviewsSection.section_title}
                onChange={(value) =>
                  setReviewsSection((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.grid}>
              {/* LEFT COLUMN */}
              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Left Title</label>

                  <ReactQuill
                    theme="snow"
                    value={reviewsSection.left_title}
                    onChange={(value) =>
                      setReviewsSection((prev) => ({
                        ...prev,
                        left_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Left Top Description</label>

                  <ReactQuill
                    ref={reviewsLeftTopDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      reviewsSection.left_top_description || "",
                    )}
                    onChange={(value) =>
                      setReviewsSection((prev) => ({
                        ...prev,
                        left_top_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={reviewsLeftTopDescriptionModules}
                    formats={quillFormats}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Left Card Points</label>

                  <ReactQuill
                    ref={reviewsLeftCardPointsRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      reviewsSection.left_card_points || "",
                    )}
                    onChange={(value) =>
                      setReviewsSection((prev) => ({
                        ...prev,
                        left_card_points: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={reviewsLeftCardPointsModules}
                    formats={quillFormats}
                  />
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div>
                <div className={styles.formGroup}>
                  <label>Right Top Description</label>

                  <ReactQuill
                    ref={reviewsRightTopDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      reviewsSection.right_top_description || "",
                    )}
                    onChange={(value) =>
                      setReviewsSection((prev) => ({
                        ...prev,
                        right_top_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={reviewsRightTopDescriptionModules}
                    formats={quillFormats}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Right Card Points</label>

                  <ReactQuill
                    ref={reviewsRightCardPointsRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      reviewsSection.right_card_points || "",
                    )}
                    onChange={(value) =>
                      setReviewsSection((prev) => ({
                        ...prev,
                        right_card_points: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={reviewsRightCardPointsModules}
                    formats={quillFormats}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Right Bottom Description</label>

                  <ReactQuill
                    ref={reviewsRightBottomDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      reviewsSection.right_bottom_description || "",
                    )}
                    onChange={(value) =>
                      setReviewsSection((prev) => ({
                        ...prev,
                        right_bottom_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={reviewsRightBottomDescriptionModules}
                    formats={quillFormats}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 6 — WHY CHOOSE US */}
          <div className={styles.sectionCard}>
            <h3>Section 6 — Why Choose Us</h3>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>

              <ReactQuill
                theme="snow"
                value={whyChoose.section_title}
                onChange={(value) =>
                  setWhyChoose((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>

              <ReactQuill
                ref={whyChooseDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(whyChoose.section_description)}
                onChange={(value) =>
                  setWhyChoose((prev) => ({
                    ...prev,
                    section_description: stripApiBaseFromHtml(value),
                  }))
                }
                modules={whyChooseDescriptionModules}
                formats={quillFormats}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Section Bullet Points</label>

              <ReactQuill
                ref={whyChoosePointsRef}
                theme="snow"
                value={whyChoose.points || ""}
                onChange={(value) =>
                  setWhyChoose((prev) => ({
                    ...prev,
                    points: stripApiBaseFromHtml(value),
                  }))
                }
                modules={whyChooseDescriptionModules}
                formats={quillFormats}
              />
            </div>

            <div className={styles.grid}>
              <div className={styles.imageBox}>
                <label>Left Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files[0];
                    if (!file) return;

                    const preview = URL.createObjectURL(file);
                    setWhyLeftImagePreview(preview);

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setWhyChoose((prev) => ({
                        ...prev,
                        left_image: uploadedPath,
                      }));
                    } catch (error) {
                      console.error("Left image upload failed:", error);
                    }
                  }}
                />

                {whyChoose.left_image && (
                  <div className={styles.preview}>
                    <img
                      src={
                        whyLeftImagePreview
                          ? whyLeftImagePreview
                          : whyChoose.left_image
                            ? `${API_BASE}${whyChoose.left_image}`
                            : ""
                      }
                      alt="left preview"
                    />
                  </div>
                )}
              </div>

              <div className={styles.imageBox}>
                <label>Right Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files[0];
                    if (!file) return;

                    const preview = URL.createObjectURL(file);
                    setWhyRightImagePreview(preview);

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setWhyChoose((prev) => ({
                        ...prev,
                        right_image: uploadedPath,
                      }));
                    } catch (error) {
                      console.error("Right image upload failed:", error);
                    }
                  }}
                />

                {whyChoose.right_image && (
                  <div className={styles.preview}>
                    <img
                      src={
                        whyRightImagePreview
                          ? whyRightImagePreview
                          : whyChoose.right_image
                            ? `${API_BASE}${whyChoose.right_image}`
                            : ""
                      }
                      alt="right preview"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* <div className={styles.formGroup}>
              <label>Bullet Points</label>

              <textarea
                placeholder="One point per line"
                value={whyChoose.points}
                onChange={(e) =>
                  setWhyChoose((prev) => ({
                    ...prev,
                    points: e.target.value,
                  }))
                }
              />
            </div> */}
          </div>

          {/* SECTION 6.5 — SEO TEXT BLOCK */}
          <div className={styles.sectionCard}>
            <h3>Section 6.5 — SEO Text Block</h3>
            <p style={{ fontSize: '13px', color: '#888', marginBottom: '16px' }}>
              A standalone text section displayed after Why Choose Us. Use it for additional SEO content, marketing copy, or any supporting text.
            </p>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Title</label>
              <ReactQuill
                theme="snow"
                value={seoTextBlock.block_title}
                onChange={(value) =>
                  setSeoTextBlock((prev) => ({ ...prev, block_title: value }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>
              <ReactQuill
                ref={seoTextBlockDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(seoTextBlock.block_description)}
                onChange={(value) =>
                  setSeoTextBlock((prev) => ({
                    ...prev,
                    block_description: stripApiBaseFromHtml(value),
                  }))
                }
                modules={seoTextBlockDescriptionModules}
                formats={quillFormats}
              />
            </div>
          </div>

          {/* SEO PAGE FAQ */}
          <div className={styles.sectionCard}>
            <h3>FAQ Section</h3>
            <button type="button" onClick={addSeoFaq} className={styles.addBtn} style={{ marginBottom: '15px' }}>
              + Add FAQ
            </button>
            {seoFaqItems.map((faq, index) => (
              <div key={faq.id || index} style={{ border: '1px solid #eee', padding: '15px', marginBottom: '15px', borderRadius: '6px' }}>
                <div className={styles.formGroup}>
                  <label>Question</label>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => updateSeoFaq(index, "question", e.target.value)}
                    placeholder="Enter question..."
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Answer</label>
                  <textarea
                    rows="4"
                    value={faq.answer}
                    onChange={(e) => updateSeoFaq(index, "answer", e.target.value)}
                    placeholder="Enter answer..."
                    className={styles.textarea}
                  />
                </div>
                <button type="button" onClick={() => deleteSeoFaq(index)} className={styles.deleteBtn}>
                  Delete FAQ
                </button>
              </div>
            ))}
          </div>

          {/* SECTION 7 — CTA */}          <div className={styles.sectionCard}>
            <h3>Section 7 — Call To Action</h3>

            <div className={styles.grid}>
              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Title</label>

                  <ReactQuill
                    theme="snow"
                    value={ctaSection.cta_title}
                    onChange={(value) =>
                      setCtaSection((prev) => ({
                        ...prev,
                        cta_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Button Text</label>

                  <input
                    type="text"
                    value={ctaSection.cta_button_text}
                    onChange={(e) =>
                      setCtaSection((prev) => ({
                        ...prev,
                        cta_button_text: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Button URL</label>

                  <input
                    type="text"
                    placeholder="/contact or https://example.com"
                    value={ctaSection.cta_button_url}
                    onChange={(e) =>
                      setCtaSection((prev) => ({
                        ...prev,
                        cta_button_url: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <div>
                <div className={styles.formGroup}>
                  <label>Description</label>

                  <ReactQuill
                    ref={ctaDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(ctaSection.cta_description)}
                    onChange={(value) =>
                      setCtaSection((prev) => ({
                        ...prev,
                        cta_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={ctaDescriptionModules}
                    formats={quillFormats}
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

          <div className={styles.formGroup}>
            <label>Current Parent</label>
            <input
              type="text"
              value={currentParentPage?.title || "No Parent Assigned"}
              readOnly
            />
          </div>

          <div className={styles.formGroup}>
            <label>Change Parent Page</label>
            <select
              value={pageSettings.parentId || ""}
              onChange={(e) => {
                const newParentId = e.target.value
                  ? Number(e.target.value)
                  : "";

                setPageSettings((prev) => ({
                  ...prev,
                  parentId: newParentId,
                }));
              }}
            >
              <option value="">Select New Parent</option>
              {filteredParentOptions.map((page) => (
                <option key={page.id} value={page.id}>
                  {page.title}
                </option>
              ))}
            </select>

            <small className={styles.hint}>
              Select another parent page for this child page
            </small>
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
    </div>
  );
};

export default Services;
