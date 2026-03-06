import React, { useEffect, useState } from "react";
import servicesPageService from "../../services/servicesPageService";

import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

import styles from "./Services.module.css";

const Services = () => {
  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image"],
      ["clean"],
    ],
  };

  // 1st section Title
  const [hero, setHero] = useState({
    service_title: "",
  });

  //    2nd Sub-Title and Description
  const [subHeading, setSubHeading] = useState({
    sub_title: "",
    sub_description: "",
    sub_image: "",
  });

  // 3rd SEO Strategy Section
  const [seoStrategy, setSeoStrategy] = useState({
    section_title: "",
    section_description: "",
    left_title: "",
    left_description: "",
    benefits_title: "",
    benefit_1: "",
    benefit_2: "",
    benefit_3: "",
  });

  // SECTION 4 — SEO SERVICES TABS

  const [tabsSection, setTabsSection] = useState({
    services_tabs_title: "",
    services_tabs_description: "",
  });
  const [tabs, setTabs] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchServicesPage();
  }, []);

  const fetchServicesPage = async () => {
    const res = await servicesPageService.getServicesPage();
    const sections = res.data.data;

    // 1st   section Title
    const heroSection = sections.find((s) => s.section_key === "hero_section");

    if (heroSection) {
      const fields = {};

      heroSection.fields.forEach((f) => {
        fields[f.field_key] = f.field_value;
      });

      setHero((prev) => ({ ...prev, ...fields }));
    }

    //  2nd Sub-Title and Description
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
  };

  const handleSubmit = async () => {
    setLoading(true);

    const tabsData = {};

    tabs.forEach((tab, i) => {
      const index = i + 1;

      tabsData[`tab_${index}_title`] = tab.title;
      tabsData[`tab_${index}_description`] = tab.description;
      tabsData[`tab_${index}_points`] = tab.points;
      tabsData[`tab_${index}_image`] = tab.image;
    });

    await servicesPageService.saveServicesPage({
      hero_section: hero,
      services_sub_heading: subHeading,
      seo_strategy_section: seoStrategy,
      services_tabs_section: {
        ...tabsSection,
        ...tabsData,
      },
    });

    setLoading(false);

    alert("Services Page Saved!");
  };

  //   New Method
  const addTab = () => {
    setTabs([...tabs, { title: "", description: "", points: "", image: "" }]);
  };

  const deleteTab = (index) => {
    const updated = [...tabs];
    updated.splice(index, 1);
    setTabs(updated);
  };

  const updateTab = (index, key, value) => {
    const updated = [...tabs];
    updated[index][key] = value;
    setTabs(updated);
  };

  // END

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Services Page Builder</h2>

        <button onClick={handleSubmit} className={styles.saveBtn}>
          {loading ? "Saving..." : "Save Page"}
        </button>
      </div>

      {/* SECTION 1 */}
      <div className={styles.sectionCard}>
        <h3>Section 1 — Hero Title</h3>
        <div className={styles.grid}>
          <div className={styles.formGroup}>
            <label>Service Title</label>

            <input
              type="text"
              placeholder="SEO SERVICE"
              value={hero.service_title}
              onChange={(e) =>
                setHero((prev) => ({
                  ...prev,
                  service_title: e.target.value,
                }))
              }
            />
          </div>
        </div>
      </div>

      {/* ================= SERVICES SUB HEADING ================= */}

      <div className={styles.sectionCard}>
        <h3>Section 2 — Services Sub Heading</h3>

        <div className={styles.grid}>
          {/* IMAGE */}

          <div className={styles.imageBox}>
            <label>Section Image</label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];

                if (!file) return;

                const preview = URL.createObjectURL(file);

                setSubHeading((prev) => ({
                  ...prev,
                  sub_image: preview,
                }));

                uploadService.uploadImage(file).then((uploadedPath) => {
                  setSubHeading((prev) => ({
                    ...prev,
                    sub_image: uploadedPath,
                  }));
                });
              }}
            />

            {subHeading.sub_image && (
              <div className={styles.preview}>
                <img
                  src={
                    subHeading.sub_image.startsWith("/uploads")
                      ? `${API_BASE}${subHeading.sub_image}`
                      : subHeading.sub_image
                  }
                  alt="preview"
                />
              </div>
            )}
          </div>

          {/* TEXT CONTENT */}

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
      </div>

      {/* ================= SEO STRATEGY SECTION ================= */}

      <div className={styles.sectionCard}>
        <h3>Section 3 — SEO Strategy</h3>

        <div className={styles.formGroup}>
          <label>Section Title</label>

          <input
            type="text"
            value={seoStrategy.section_title}
            onChange={(e) =>
              setSeoStrategy((prev) => ({
                ...prev,
                section_title: e.target.value,
              }))
            }
          />
        </div>

        <div className={styles.formGroup}>
          <label>Section Description</label>

          <ReactQuill
            theme="snow"
            value={seoStrategy.section_description}
            onChange={(value) =>
              setSeoStrategy((prev) => ({
                ...prev,
                section_description: value,
              }))
            }
            modules={quillModules}
          />
        </div>

        <div className={styles.grid}>
          {/* LEFT CONTENT */}

          <div>
            <div className={styles.formGroup}>
              <label>Left Title</label>

              <input
                type="text"
                value={seoStrategy.left_title}
                onChange={(e) =>
                  setSeoStrategy((prev) => ({
                    ...prev,
                    left_title: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Left Description</label>

              <ReactQuill
                theme="snow"
                value={seoStrategy.left_description}
                onChange={(value) =>
                  setSeoStrategy((prev) => ({
                    ...prev,
                    left_description: value,
                  }))
                }
                modules={quillModules}
              />
            </div>
          </div>

          {/* BENEFITS LIST */}

          <div>
            <div className={styles.formGroup}>
              <label>Benefits Title</label>

              <input
                type="text"
                value={seoStrategy.benefits_title}
                onChange={(e) =>
                  setSeoStrategy((prev) => ({
                    ...prev,
                    benefits_title: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Benefit 1</label>

              <input
                type="text"
                value={seoStrategy.benefit_1}
                onChange={(e) =>
                  setSeoStrategy((prev) => ({
                    ...prev,
                    benefit_1: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Benefit 2</label>

              <input
                type="text"
                value={seoStrategy.benefit_2}
                onChange={(e) =>
                  setSeoStrategy((prev) => ({
                    ...prev,
                    benefit_2: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Benefit 3</label>

              <input
                type="text"
                value={seoStrategy.benefit_3}
                onChange={(e) =>
                  setSeoStrategy((prev) => ({
                    ...prev,
                    benefit_3: e.target.value,
                  }))
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 4 — SEO SERVICES TABS */}

      <div className={styles.sectionCard}>
        <div className={styles.headerRow}>
          <h3>Section 4 — SEO Services Tabs</h3>

          <button onClick={addTab} className={styles.addBtn}>
            + Add Tab
          </button>
        </div>

        {/* SECTION HEADING */}

        <div className={styles.formGroup}>
          <label>Section Title</label>

          <input
            value={tabsSection.services_tabs_title}
            onChange={(e) =>
              setTabsSection((prev) => ({
                ...prev,
                services_tabs_title: e.target.value,
              }))
            }
          />
        </div>

        <div className={styles.formGroup}>
          <label>Section Description</label>

          <ReactQuill
            theme="snow"
            value={tabsSection.services_tabs_description}
            onChange={(value) =>
              setTabsSection((prev) => ({
                ...prev,
                services_tabs_description: value,
              }))
            }
            modules={quillModules}
          />
        </div>

        {/* TABS */}

        {tabs.map((tab, index) => (
          <div key={index} className={styles.serviceCard}>
            <div className={styles.formGroup}>
              <label>Tab Title</label>

              <input
                value={tab.title}
                onChange={(e) => updateTab(index, "title", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>

              <ReactQuill
                theme="snow"
                value={tab.description}
                onChange={(value) => updateTab(index, "description", value)}
                modules={quillModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Bullet Points</label>

              <textarea
                value={tab.points}
                placeholder="One point per line"
                onChange={(e) => updateTab(index, "points", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Image</label>

              <input
                type="file"
                onChange={(e) => {
                  const file = e.target.files[0];

                  uploadService.uploadImage(file).then((uploadedPath) => {
                    updateTab(index, "image", uploadedPath);
                  });
                }}
              />

              {tab.image && (
                <img
                  className={styles.preview}
                  src={`${API_BASE}${tab.image}`}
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
        ))}
      </div>
    </div>
  );
};

export default Services;
