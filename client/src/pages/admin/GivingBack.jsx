import React, { useEffect, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import givingBackPageService from "../../services/givingBackPageService";
import styles from "./GivingBack.module.css";
import Alert from "../../components/common/Alert";
import pageService from "../../services/pageService";
import uploadService from "../../services/uploadService";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const GivingBack = () => {
  const [alert, setAlert] = useState({
    show: false,
    type: "success",
    message: "",
  });

  const [loading, setLoading] = useState(false);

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

  // Section 1 — Giving Back Hero
  const [givingBackHero, setGivingBackHero] = useState({
    page_title: "",
  });

  // Section 2 — Why We Do
  const [givingBackWhySection, setGivingBackWhySection] = useState({
    section_image: "",
    section_image_preview: "",
    section_title: "",
    section_description: "",
  });

  const quillTitleModules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      ["bold", "italic", "underline"],
      [{ color: ["#F07027", "#000000", "#FFFFFF"] }],
      ["clean"],
    ],
  };

  const quillFormats = ["header", "bold", "italic", "underline", "color"];

  useEffect(() => {
    fetchGivingBackPage();
  }, []);

  const fetchGivingBackPage = async () => {
    try {
      const [res, pageRes] = await Promise.all([
        givingBackPageService.getGivingBackPage(),
        pageService.getAllPagesAdmin({
          slug: "giving-back",
          limit: 1,
        }),
      ]);

      const sections = res.data?.data || [];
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

      const heroSection = sections.find(
        (s) => s.section_key === "giving_back_hero_section",
      );

      if (heroSection) {
        const fields = {};

        heroSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setGivingBackHero((prev) => ({
          ...prev,
          ...fields,
        }));
      }

      // Section - 2nd
      const whySection = sections.find(
        (s) => s.section_key === "giving_back_why_section",
      );

      if (whySection) {
        const fields = {};

        whySection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setGivingBackWhySection((prev) => ({
          ...prev,
          ...fields,
          section_image_preview:
            fields.section_image_preview || fields.section_image || "",
        }));
      }
    } catch (error) {
      console.error("Error fetching giving back page:", error);
    }
  };

  // Helper to handle image Upload
  const handleWhySectionImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);

    setGivingBackWhySection((prev) => ({
      ...prev,
      section_image: file,
      section_image_preview: previewUrl,
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      await givingBackPageService.saveGivingBackPage({
        // section - 1st

        giving_back_hero_section: {
          page_title: givingBackHero.page_title || "",
        },

        // section - 2nd
        giving_back_why_section: {
          section_image: givingBackWhySection.section_image || "",
          section_image_preview:
            givingBackWhySection.section_image_preview || "",
          section_title: givingBackWhySection.section_title || "",
          section_description: givingBackWhySection.section_description || "",
        },
      });

      if (pageId) {
        await pageService.updatePage(pageId, {
          status: pageSettings.status,
          menuLocation: pageSettings.menuLocation,
          metaTitle: pageSettings.metaTitle,
          metaDescription: pageSettings.metaDescription,
          parentId: pageSettings.parentId || null,
        });
      }

      await fetchGivingBackPage();

      setAlert({
        show: true,
        type: "success",
        message: "Giving Back Page Saved!",
      });
    } catch (error) {
      console.error("Error saving giving back page:", error);
      setAlert({
        show: true,
        type: "error",
        message: "Failed to save Giving Back Page",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredParentOptions = parentPageOptions.filter(
    (page) => page.id !== Number(currentParentPage?.id || 0),
  );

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
        <h2>Giving Back Page Builder</h2>

        <button onClick={handleSubmit} className={styles.saveBtn}>
          {loading ? "Saving..." : "Save Page"}
        </button>
      </div>

      <div className={styles.pageLayout}>
        <div className={styles.mainContent}>
          {/* Section - 1st */}
          <div className={styles.sectionCard}>
            <h3>Section 1 — Giving Back Hero</h3>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Page Title</label>

              <ReactQuill
                theme="snow"
                value={givingBackHero.page_title}
                onChange={(value) =>
                  setGivingBackHero((prev) => ({
                    ...prev,
                    page_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>
          </div>

          {/* Section -   2nd */}
          <div className={styles.sectionCard}>
            <h3>Section 2 — Why We Do What We Do</h3>

            <div className={styles.grid}>
              <div className={styles.imageBox}>
                <label>Section Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;

                    const preview = URL.createObjectURL(file);

                    setGivingBackWhySection((prev) => ({
                      ...prev,
                      section_image_preview: preview,
                    }));

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setGivingBackWhySection((prev) => ({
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

                {givingBackWhySection.section_image_preview && (
                  <div className={styles.preview}>
                    <img
                      src={
                        givingBackWhySection.section_image_preview.startsWith(
                          "/uploads",
                        )
                          ? `${API_BASE}${givingBackWhySection.section_image_preview}`
                          : givingBackWhySection.section_image_preview
                      }
                      alt="Why We Do What We Do preview"
                    />
                  </div>
                )}
              </div>

              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Section Title</label>

                  <ReactQuill
                    theme="snow"
                    value={givingBackWhySection.section_title}
                    onChange={(value) =>
                      setGivingBackWhySection((prev) => ({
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
                    theme="snow"
                    value={givingBackWhySection.section_description}
                    onChange={(value) =>
                      setGivingBackWhySection((prev) => ({
                        ...prev,
                        section_description: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={{
                      toolbar: [
                        [{ header: [1, 2, 3, 4, 5, 6, false] }],
                        ["bold", "italic", "underline"],
                        [{ color: ["#F07027", "#000000", "#FFFFFF"] }],
                        [{ list: "ordered" }, { list: "bullet" }],
                        ["clean"],
                      ],
                    }}
                  />
                </div>
              </div>
            </div>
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
            <h4>Giving Back</h4>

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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GivingBack;
