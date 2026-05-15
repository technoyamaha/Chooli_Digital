import React, { useEffect, useMemo, useRef, useState } from "react";
import homepageService from "../../services/homepageService";
import uploadService from "../../services/uploadService";
import styles from "./Homepage.module.css";
import pageService from "../../services/pageService";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

import Alert from "../../components/common/Alert";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const Homepage = () => {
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

  // <---- EDITOR IMAGE HANDLING ---->
  const bannerSubheadingRef = useRef(null);
  const aboutDescriptionRef = useRef(null);
  const whyusDescriptionRef = useRef(null);
  const startusDescriptionRef = useRef(null);
  const contactDescriptionRef = useRef(null);
  const serviceDescriptionRefs = useRef([]);
  const serviceDescriptionModulesRef = useRef([]);
  // <---- EDITOR IMAGE HANDLING END HERE---->

  // <---- HELPER FOR IMAGE UPLOAD ---->
  const bannerSubheadingModules = useMemo(
    () => getQuillModules(bannerSubheadingRef),
    [],
  );

  const aboutDescriptionModules = useMemo(
    () => getQuillModules(aboutDescriptionRef),
    [],
  );

  const whyusDescriptionModules = useMemo(
    () => getQuillModules(whyusDescriptionRef),
    [],
  );

  const startusDescriptionModules = useMemo(
    () => getQuillModules(startusDescriptionRef),
    [],
  );

  const contactDescriptionModules = useMemo(
    () => getQuillModules(contactDescriptionRef),
    [],
  );

  // <---- HELPER FOR IMAGE UPLOAD END HERE ---->

  // For the Alert
  const [alert, setAlert] = useState({
    show: false,
    type: "success",
    message: "",
  });

  // SideBar States's
  const [pageSettings, setPageSettings] = useState({
    status: "draft",
    menuLocation: "none",
    metaTitle: "",
    metaDescription: "",
  });
  const [pageId, setPageId] = useState(null);

  //  1st Banner Homepage Section
  const [banner, setBanner] = useState({
    banner_title: "",
    banner_button_text: "",
    banner_button_url: "",
    banner_subheading: "",
  });

  // 2nd About Us
  const [about, setAbout] = useState({
    about_title: "",
    about_description: "",
    about_button_text: "",
    about_button_url: "",
    about_image: "",
  });

  // 2.5 SEO Text Block (between About and Why Us)
  const [seoBlock, setSeoBlock] = useState({
    seo_block_title: "",
    seo_block_description: "",
  });
  const seoBlockDescriptionRef = useRef(null);
  const seoBlockDescriptionModules = useMemo(
    () => getQuillModules(seoBlockDescriptionRef),
    [],
  );

  // 3rd section - Why Us
  const [whyus, setWhyus] = useState({
    whyus_title: "",
    whyus_description: "",
    whyus_strip1: "",
    whyus_strip2: "",
    whyus_strip3: "",
    whyus_strip4: "",
  });

  // 4th section - Services (dynamic)
  const [services, setServices] = useState([]);

  // 5th section - Let's Start With Us
  const [startus, setStartus] = useState({
    startus_title: "",
    startus_description: "",
    startus_button_text: "",
    startus_button_url: "",
  });

  // 6th section - Contact Info
  const [contactInfo, setContactInfo] = useState({
    contact_title: "",
    contact_description: "",
    contact_phone: "",
    contact_email: "",
  });

  // Homepage FAQ
  const [homeFaqItems, setHomeFaqItems] = useState([]);
  const createHomeFaqItem = () => ({
    id: typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    question: "",
    answer: "",
  });
  const addHomeFaq = () => setHomeFaqItems(prev => [...prev, createHomeFaqItem()]);
  const deleteHomeFaq = (index) => setHomeFaqItems(prev => prev.filter((_, i) => i !== index));
  const updateHomeFaq = (index, key, value) =>
    setHomeFaqItems(prev => prev.map((faq, i) => (i === index ? { ...faq, [key]: value } : faq)));

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    fetchHomepage();
  }, []);

  const fetchHomepageOLD = async () => {
    const res = await homepageService.getHomepage();
    const sections = res.data.data;

    // 1st Banner section
    const bannerSection = sections.find((s) => s.section_key === "banner");
    if (bannerSection) {
      const fields = {};
      bannerSection.fields.forEach((f) => {
        fields[f.field_key] = f.field_value;
      });
      setBanner((prev) => ({ ...prev, ...fields }));
    }

    // 2nd  ABOUT section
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

    // 3rd whyusSection Section
    const whyusSection = sections.find(
      (s) => s.section_key === "whyus_section",
    );

    if (whyusSection) {
      const fields = {};
      whyusSection.fields.forEach((f) => {
        fields[f.field_key] = f.field_value;
      });

      setWhyus((prev) => ({ ...prev, ...fields }));
    }

    // 4th Services Section
    const servicesSection = sections.find(
      (s) => s.section_key === "services_section",
    );

    if (servicesSection) {
      const temp = {};

      servicesSection.fields.forEach((f) => {
        const match = f.field_key.match(/service_(\d+)_(.+)/);
        if (!match) return;

        const index = match[1];
        const key = match[2];

        if (!temp[index]) temp[index] = {};

        temp[index][key] = f.field_value;
      });

      setServices(
        Object.values(temp).map((item) => ({
          title: item.title || "",
          description: item.description || "",
          keywords: item.keywords || "",
          image: item.image || "",
          read_more_url: item.read_more_url || "",
        })),
      );
    }

    // 5th Start With Us Section
    const startusSection = sections.find(
      (s) => s.section_key === "startus_section",
    );

    if (startusSection) {
      const fields = {};
      startusSection.fields.forEach((f) => {
        fields[f.field_key] = f.field_value;
      });

      setStartus((prev) => ({ ...prev, ...fields }));
    }

    // 6th Contact Info Section
    const contactSection = sections.find(
      (s) => s.section_key === "contact_section",
    );

    if (contactSection) {
      const fields = {};
      contactSection.fields.forEach((f) => {
        fields[f.field_key] = f.field_value;
      });

      setContactInfo((prev) => ({ ...prev, ...fields }));
    }
  };

  const fetchHomepage = async () => {
    try {
      const [res, pageRes] = await Promise.all([
        homepageService.getHomepage(),
        pageService.getAllPagesAdmin({
          slug: "homepage",
          limit: 1,
        }),
      ]);

      const sections = res.data.data;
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

      const bannerSection = sections.find((s) => s.section_key === "banner");
      if (bannerSection) {
        const fields = {};
        bannerSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setBanner((prev) => ({ ...prev, ...fields }));
      }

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

      const seoBlockSection = sections.find(
        (s) => s.section_key === "seo_block_section",
      );
      if (seoBlockSection) {
        const fields = {};
        seoBlockSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setSeoBlock((prev) => ({ ...prev, ...fields }));
      }

      const whyusSection = sections.find(
        (s) => s.section_key === "whyus_section",
      );
      if (whyusSection) {
        const fields = {};
        whyusSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setWhyus((prev) => ({ ...prev, ...fields }));
      }

      const servicesSection = sections.find(
        (s) => s.section_key === "services_section",
      );
      if (servicesSection) {
        const temp = {};

        servicesSection.fields.forEach((f) => {
          const match = f.field_key.match(/service_(\d+)_(.+)/);
          if (!match) return;

          const index = match[1];
          const key = match[2];

          if (!temp[index]) temp[index] = {};
          temp[index][key] = f.field_value;
        });

        setServices(
          Object.values(temp).map((item) => ({
            title: item.title || "",
            description: item.description || "",
            keywords: item.keywords || "",
            image: item.image || "",
            read_more_url: item.read_more_url || "",
          })),
        );
      }

      const startusSection = sections.find(
        (s) => s.section_key === "startus_section",
      );
      if (startusSection) {
        const fields = {};
        startusSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setStartus((prev) => ({ ...prev, ...fields }));
      }

      const contactSection = sections.find(
        (s) => s.section_key === "contact_section",
      );
      if (contactSection) {
        const fields = {};
        contactSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setContactInfo((prev) => ({ ...prev, ...fields }));
      }

      // Homepage FAQ
      const homeFaqSection = sections.find((s) => s.section_key === "homepage_faq_section");
      if (homeFaqSection) {
        const faqField = homeFaqSection.fields.find(f => f.field_key === "faq_items");
        if (faqField?.field_value) {
          try {
            const parsed = typeof faqField.field_value === "string"
              ? JSON.parse(faqField.field_value)
              : faqField.field_value;
            setHomeFaqItems(Array.isArray(parsed) ? parsed : []);
          } catch { setHomeFaqItems([]); }
        }
      }
    } catch (error) {
      console.error("Failed to fetch homepage:", error);
      setAlert({
        show: true,
        type: "error",
        message: "Failed to load homepage data.",
      });
    }
  };

  const handleChange = (key, value) => {
    setBanner((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const servicesData = {};

      services.forEach((service, i) => {
        const index = i + 1;

        servicesData[`service_${index}_title`] = service.title;
        servicesData[`service_${index}_description`] = stripApiBaseFromHtml(
          service.description || "",
        );
        servicesData[`service_${index}_keywords`] = service.keywords;
        servicesData[`service_${index}_image`] = service.image;
        servicesData[`service_${index}_read_more_url`] = service.read_more_url;
      });

      await homepageService.saveHomepage({
        banner: {
          ...banner,
          banner_subheading: stripApiBaseFromHtml(
            banner.banner_subheading || "",
          ),
        },
        about_section: {
          ...about,
          about_description: stripApiBaseFromHtml(
            about.about_description || "",
          ),
        },
        seo_block_section: {
          seo_block_title: seoBlock.seo_block_title,
          seo_block_description: stripApiBaseFromHtml(
            seoBlock.seo_block_description || "",
          ),
        },
        whyus_section: {
          ...whyus,
          whyus_description: stripApiBaseFromHtml(
            whyus.whyus_description || "",
          ),
        },
        services_section: servicesData,
        startus_section: {
          ...startus,
          startus_description: stripApiBaseFromHtml(
            startus.startus_description || "",
          ),
        },
        contact_section: {
          ...contactInfo,
          contact_description: stripApiBaseFromHtml(
            contactInfo.contact_description || "",
          ),
        },
        homepage_faq_section: {
          faq_items: JSON.stringify(homeFaqItems),
        },
      });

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
        message: "Homepage saved successfully!",
      });
    } catch (error) {
      setAlert({
        show: true,
        type: "error",
        message: "Failed to save homepage.",
      });
    } finally {
      setLoading(false);
    }
  };

  // New Method to handle services
  const addService = () => {
    setServices([
      ...services,
      {
        title: "",
        description: "",
        keywords: "",
        image: "",
        read_more_url: "",
      },
    ]);
  };

  const deleteService = (index) => {
    const updated = [...services];
    updated.splice(index, 1);
    setServices(updated);
    serviceDescriptionRefs.current.splice(index, 1);
    serviceDescriptionModulesRef.current.splice(index, 1);
  };

  const updateService = (index, key, value) => {
    const updated = [...services];
    updated[index][key] = value;
    setServices(updated);
  };

  // END HERE ---- >> New Method to handle services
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
        <h2>Homepage Builder</h2>
        <button onClick={handleSubmit} className={styles.saveBtn}>
          {loading ? "Saving..." : "Save Homepage"}
        </button>
      </div>

      <div className={styles.pageLayout}>
        <div className={styles.mainContent}>
          {/* 1st Banner Section */}
          <div className={styles.sectionCard}>
            <h3>Section 1 — Banner</h3>

            <div className={styles.grid}>
              {/* LEFT SIDE */}

              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Banner Title</label>

                  <ReactQuill
                    theme="snow"
                    value={banner.banner_title}
                    onChange={(value) => handleChange("banner_title", value)}
                    formats={quillFormats}
                    modules={quillTitleModules}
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
                  <label>Banner Button URL</label>

                  <input
                    type="text"
                    placeholder="/contact or https://example.com"
                    value={banner.banner_button_url || ""}
                    onChange={(e) =>
                      handleChange("banner_button_url", e.target.value)
                    }
                  />
                </div>
              </div>

              {/* RIGHT SIDE */}

              <div>
                <div className={styles.formGroup}>
                  <label>Banner SubHeading</label>

                  <ReactQuill
                    ref={bannerSubheadingRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(banner.banner_subheading)}
                    onChange={(value) =>
                      handleChange(
                        "banner_subheading",
                        stripApiBaseFromHtml(value),
                      )
                    }
                    modules={bannerSubheadingModules}
                    formats={quillFormats}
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
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Section Title</label>

                  <ReactQuill
                    theme="snow"
                    value={about.about_title}
                    onChange={(value) =>
                      setAbout((prev) => ({
                        ...prev,
                        about_title: value,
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
                  <label>Button URL</label>
                  <input
                    type="text"
                    placeholder="/services or https://example.com"
                    value={about.about_button_url || ""}
                    onChange={(e) =>
                      setAbout((prev) => ({
                        ...prev,
                        about_button_url: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Description</label>

                  <ReactQuill
                    ref={aboutDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(about.about_description)}
                    onChange={(value) =>
                      setAbout((prev) => ({
                        ...prev,
                        about_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={aboutDescriptionModules}
                    formats={quillFormats}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 2.5 SEO Text Block Section */}
          <div className={styles.sectionCard}>
            <h3>Section 2.5 — SEO Text Block</h3>
            <p style={{ fontSize: '13px', color: '#888', marginBottom: '16px' }}>
              A standalone text section displayed below the About section. Use it for SEO-focused content, local area descriptions, or any additional body text.
            </p>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>
              <ReactQuill
                theme="snow"
                value={seoBlock.seo_block_title}
                onChange={(value) =>
                  setSeoBlock((prev) => ({ ...prev, seo_block_title: value }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>
              <ReactQuill
                ref={seoBlockDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(seoBlock.seo_block_description)}
                onChange={(value) =>
                  setSeoBlock((prev) => ({
                    ...prev,
                    seo_block_description: stripApiBaseFromHtml(value),
                  }))
                }
                modules={seoBlockDescriptionModules}
                formats={quillFormats}
              />
            </div>
          </div>

          {/* 3rd Why Us Section */}
          <div className={styles.sectionCard}>
            <h3>Section 3 — Why Us</h3>

            <div className={styles.grid}>
              {/* LEFT CONTENT */}
              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Section Title</label>

                  <ReactQuill
                    theme="snow"
                    value={whyus.whyus_title}
                    onChange={(value) =>
                      setWhyus((prev) => ({
                        ...prev,
                        whyus_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Description</label>

                  <ReactQuill
                    ref={whyusDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(whyus.whyus_description)}
                    onChange={(value) =>
                      setWhyus((prev) => ({
                        ...prev,
                        whyus_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={whyusDescriptionModules}
                    formats={quillFormats}
                  />
                </div>
              </div>

              {/* RIGHT SIDE STRIPS */}
              <div>
                <div className={styles.formGroup}>
                  <label>Strip 1 Text</label>
                  <input
                    type="text"
                    value={whyus.whyus_strip1}
                    onChange={(e) =>
                      setWhyus((prev) => ({
                        ...prev,
                        whyus_strip1: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Strip 2 Text</label>
                  <input
                    type="text"
                    value={whyus.whyus_strip2}
                    onChange={(e) =>
                      setWhyus((prev) => ({
                        ...prev,
                        whyus_strip2: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Strip 3 Text</label>
                  <input
                    type="text"
                    value={whyus.whyus_strip3}
                    onChange={(e) =>
                      setWhyus((prev) => ({
                        ...prev,
                        whyus_strip3: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Strip 4 Text</label>
                  <input
                    type="text"
                    value={whyus.whyus_strip4}
                    onChange={(e) =>
                      setWhyus((prev) => ({
                        ...prev,
                        whyus_strip4: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4th Services Section */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 4 — Services</h3>

              <button onClick={addService} className={styles.addBtn}>
                + Add Service
              </button>
            </div>

            {services.map((service, index) => {
              if (!serviceDescriptionRefs.current[index]) {
                serviceDescriptionRefs.current[index] = React.createRef();
              }

              if (!serviceDescriptionModulesRef.current[index]) {
                serviceDescriptionModulesRef.current[index] = getQuillModules(
                  serviceDescriptionRefs.current[index],
                );
              }

              return (
                <div key={index} className={styles.serviceCard}>
                  <div className={styles.formGroup}>
                    <label>Service Image</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (!file) return;

                        const preview = URL.createObjectURL(file);
                        updateService(index, "image", preview);

                        uploadService.uploadImage(file).then((uploadedPath) => {
                          updateService(index, "image", uploadedPath);
                        });
                      }}
                    />

                    {service.image && (
                      <div className={styles.preview}>
                        <img
                          src={
                            service.image.startsWith("/uploads")
                              ? `${API_BASE}${service.image}`
                              : service.image
                          }
                          alt="service preview"
                        />
                      </div>
                    )}
                  </div>

                  <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                    <label>Service Title</label>

                    <ReactQuill
                      theme="snow"
                      value={service.title}
                      onChange={(value) => updateService(index, "title", value)}
                      formats={quillFormats}
                      modules={quillTitleModules}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Description</label>

                    <ReactQuill
                      ref={serviceDescriptionRefs.current[index]}
                      theme="snow"
                      value={addApiBaseToHtmlImages(service.description || "")}
                      onChange={(value) =>
                        updateService(
                          index,
                          "description",
                          stripApiBaseFromHtml(value),
                        )
                      }
                      modules={serviceDescriptionModulesRef.current[index]}
                      formats={quillFormats}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Keywords</label>
                    <input
                      value={service.keywords}
                      placeholder="Keyword1, Keyword2, Keyword3"
                      onChange={(e) =>
                        updateService(index, "keywords", e.target.value)
                      }
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Read More URL</label>
                    <input
                      type="text"
                      value={service.read_more_url || ""}
                      placeholder="/services/ppc or https://example.com"
                      onChange={(e) =>
                        updateService(index, "read_more_url", e.target.value)
                      }
                    />
                  </div>

                  <button
                    className={styles.deleteBtn}
                    onClick={() => deleteService(index)}
                  >
                    Delete Service
                  </button>
                </div>
              );
            })}
          </div>

          {/* 5th Start With Us Section */}
          <div className={styles.sectionCard}>
            <h3>Section 5 — Let's Start With Us</h3>

            <div className={styles.grid}>
              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Title</label>

                  <ReactQuill
                    theme="snow"
                    value={startus.startus_title}
                    onChange={(value) =>
                      setStartus((prev) => ({
                        ...prev,
                        startus_title: value,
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
                    value={startus.startus_button_text}
                    onChange={(e) =>
                      setStartus((prev) => ({
                        ...prev,
                        startus_button_text: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Button URL</label>
                  <input
                    type="text"
                    placeholder="/contact or https://example.com"
                    value={startus.startus_button_url || ""}
                    onChange={(e) =>
                      setStartus((prev) => ({
                        ...prev,
                        startus_button_url: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>

              <div>
                <div className={styles.formGroup}>
                  <label>Description</label>

                  <ReactQuill
                    ref={startusDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(startus.startus_description)}
                    onChange={(value) =>
                      setStartus((prev) => ({
                        ...prev,
                        startus_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={startusDescriptionModules}
                    formats={quillFormats}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 6th Contact Info Section */}
          <div className={styles.sectionCard}>
            <h3>Section 6 — Contact Info</h3>

            <div className={styles.grid}>
              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Contact Title</label>

                  <ReactQuill
                    theme="snow"
                    value={contactInfo.contact_title}
                    onChange={(value) =>
                      setContactInfo((prev) => ({
                        ...prev,
                        contact_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                {/* <div className={styles.formGroup}>
              <label>Contact Phone Number</label>
              <input
                type="text"
                value={contactInfo.contact_phone}
                onChange={(e) =>
                  setContactInfo((prev) => ({
                    ...prev,
                    contact_phone: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Contact Email</label>
              <input
                type="email"
                value={contactInfo.contact_email}
                onChange={(e) =>
                  setContactInfo((prev) => ({
                    ...prev,
                    contact_email: e.target.value,
                  }))
                }
              />
            </div> */}
              </div>

              <div>
                <div className={styles.formGroup}>
                  <label>Contact Description</label>

                  <ReactQuill
                    ref={contactDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      contactInfo.contact_description,
                    )}
                    onChange={(value) =>
                      setContactInfo((prev) => ({
                        ...prev,
                        contact_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={contactDescriptionModules}
                    formats={quillFormats}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Homepage FAQ */}
          <div className={styles.sectionCard}>
            <h3>FAQ Section</h3>
            <button type="button" onClick={addHomeFaq} className={styles.addBtn} style={{ marginBottom: '15px' }}>
              + Add FAQ
            </button>
            {homeFaqItems.map((faq, index) => (
              <div key={faq.id || index} style={{ border: '1px solid #eee', padding: '15px', marginBottom: '15px', borderRadius: '6px' }}>
                <div className={styles.formGroup}>
                  <label>Question</label>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => updateHomeFaq(index, "question", e.target.value)}
                    placeholder="Enter question..."
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Answer</label>
                  <textarea
                    rows="4"
                    value={faq.answer}
                    onChange={(e) => updateHomeFaq(index, "answer", e.target.value)}
                    placeholder="Enter answer..."
                    className={styles.textarea}
                  />
                </div>
                <button type="button" onClick={() => deleteHomeFaq(index)} className={styles.deleteBtn}>
                  Delete FAQ
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.sidebarCard}>
            <h4>Publish</h4>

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
            <h4>Home</h4>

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

export default Homepage;
