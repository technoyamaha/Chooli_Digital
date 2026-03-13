// import { useEffect, useState } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./ServiceBuilder.module.css";

import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import payPerClickService from "../../services/payPerClickService";

import Alert from "../../components/common/Alert";
import uploadService from "../../services/uploadService";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const PayPerClick = () => {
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

  const quillTitleModules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      ["bold", "italic", "underline"],
      [{ color: ["#F07027", "#000000", "#FFFFFF"] }],
      ["clean"],
    ],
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

  const [alert, setAlert] = useState({
    show: false,
    type: "success",
    message: "",
  });

  // Section 1st Main Banner
  const [pageBanner, setPageBanner] = useState({
    page_title: "",
  });
  //   Section 2nd Page Title
  const [sectionTwo, setSectionTwo] = useState({
    page_title: "",
  });

  //   Section 3rd
  const [sectionThree, setSectionThree] = useState({
    section_image: "",
    section_title: "",
    section_description: "",
  });

  const [sectionThreeImagePreview, setSectionThreeImagePreview] = useState("");

  // <---- EDITOR IMAGE HANDLING ---->
  const sectionThreeDescriptionRef = useRef(null);

  const sectionThreeDescriptionModules = useMemo(
    () => getQuillModules(sectionThreeDescriptionRef),
    [],
  );

  // <---- EDITOR IMAGE HANDLING END HERE---->

  // <---- HELPER FOR IMAGE UPLOAD ---->
  const stripApiBaseFromHtml = (html) => {
    if (!html || typeof html !== "string") return html;
    return html.replaceAll(`${API_BASE}/uploads/`, "/uploads/");
  };

  const addApiBaseToHtmlImages = (html) => {
    if (!html || typeof html !== "string") return html;
    return html.replaceAll('src="/uploads/', `src="${API_BASE}/uploads/`);
  };

  // <---- HELPER FOR IMAGE UPLOAD END HERE ---->
  useEffect(() => {
    fetchPayPerClickPage();
  }, []);

  const fetchPayPerClickPage = async () => {
    try {
      const res = await payPerClickService.getPage();
      const sections = res.data.data || [];

      const bannerSection = sections.find(
        (section) => section.section_key === "page_banner",
      );

      if (bannerSection) {
        const fields = {};

        bannerSection.fields.forEach((field) => {
          fields[field.field_key] = field.field_value;
        });

        setPageBanner((prev) => ({
          ...prev,
          ...fields,
        }));
      }

      //   SECTION 2  PAGE TITLE
      const sectionTwoData = sections.find(
        (section) => section.section_key === "section_2",
      );

      if (sectionTwoData) {
        const fields = {};

        sectionTwoData.fields.forEach((field) => {
          fields[field.field_key] = field.field_value;
        });

        setSectionTwo((prev) => ({
          ...prev,
          ...fields,
        }));
      }

      //   SECTION 3rd
      const sectionThreeData = sections.find(
        (section) => section.section_key === "section_3",
      );

      if (sectionThreeData) {
        const fields = {};

        sectionThreeData.fields.forEach((field) => {
          fields[field.field_key] = field.field_value;
        });

        setSectionThree((prev) => ({
          ...prev,
          ...fields,
        }));
      }
    } catch (error) {
      console.error("Failed to fetch Pay Per Click page:", error);
      setAlert({
        show: true,
        type: "error",
        message: "Failed to load Pay Per Click page",
      });
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        page_banner: {
          page_title: pageBanner.page_title || "",
        },
        section_2: {
          page_title: sectionTwo.page_title || "",
        },
        section_3: {
          section_image: sectionThree.section_image || "",
          section_title: sectionThree.section_title || "",
          section_description: stripApiBaseFromHtml(
            sectionThree.section_description || "",
          ),
        },
      };

      await payPerClickService.savePage(payload);

      setAlert({
        show: true,
        type: "success",
        message: "Pay Per Click Page Saved!",
      });
    } catch (error) {
      console.error("Save failed:", error);
      setAlert({
        show: true,
        type: "error",
        message: "Failed to save Pay Per Click page",
      });
    } finally {
      setLoading(false);
    }
  };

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
              onClose={() => setAlert((prev) => ({ ...prev, show: false }))}
            />
          )}

          <div className={styles.header}>
            <h2>Pay Per Click Page Builder</h2>

            <button onClick={handleSubmit} className={styles.saveBtn}>
              {loading ? "Saving..." : "Save Page"}
            </button>
          </div>

          {/* SECTION 1st MAIN PAGE BANNER */}
          <div className={styles.sectionCard}>
            <h3>Main Page Banner</h3>

            <div className={styles.grid}>
              <div className={styles.formGroup}>
                <label>Page Title</label>
                <input
                  type="text"
                  placeholder="Pay Per Click"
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

          {/* SECTION 2 */}
          <div className={styles.sectionCard}>
            <h3>Section 2</h3>

            <div className={styles.grid}>
              <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                <label>Page Title</label>
                <ReactQuill
                  theme="snow"
                  value={sectionTwo.page_title}
                  onChange={(value) =>
                    setSectionTwo((prev) => ({
                      ...prev,
                      page_title: value,
                    }))
                  }
                  modules={quillTitleModules}
                  formats={quillFormats}
                  placeholder="Maximize ROI with Chooli Digital Marketing"
                />
              </div>
            </div>
          </div>

          {/* SECTION 3 */}
          <div className={styles.sectionCard}>
            <h3>Section 3</h3>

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
                    setSectionThreeImagePreview(preview);

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setSectionThree((prev) => ({
                        ...prev,
                        section_image: uploadedPath,
                      }));
                    } catch (error) {
                      console.error("Section 3 image upload failed:", error);
                      setAlert({
                        show: true,
                        type: "error",
                        message: "Image upload failed",
                      });
                    }
                  }}
                />

                {sectionThree.section_image && (
                  <div className={styles.preview}>
                    <img
                      src={
                        sectionThreeImagePreview
                          ? sectionThreeImagePreview
                          : `${API_BASE}${sectionThree.section_image}`
                      }
                      alt="Section 3 Preview"
                    />
                  </div>
                )}
              </div>

              {/* CONTENT */}
              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Section Title</label>
                  <ReactQuill
                    theme="snow"
                    value={sectionThree.section_title}
                    onChange={(value) =>
                      setSectionThree((prev) => ({
                        ...prev,
                        section_title: value,
                      }))
                    }
                    modules={quillTitleModules}
                    formats={["header", "bold", "italic", "underline", "color"]}
                    placeholder="Expert PPC Campaign Management That Drives Results"
                  />
                </div>

                <div
                  className={`${styles.formGroup} ${styles.descriptionEditor}`}
                >
                  <label>Section Description</label>
                  <ReactQuill
                    ref={sectionThreeDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      sectionThree.section_description,
                    )}
                    onChange={(value) =>
                      setSectionThree((prev) => ({
                        ...prev,
                        section_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={sectionThreeDescriptionModules}
                    formats={quillFormats}
                    placeholder="At Chooli Digital Marketing, we take the guesswork out of paid advertising..."
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayPerClick;
