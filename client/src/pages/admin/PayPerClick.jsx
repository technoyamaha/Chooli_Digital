import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import styles from "./ServiceBuilder.module.css";

import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import payPerClickService from "../../services/payPerClickService";

import Alert from "../../components/common/Alert";
import uploadService from "../../services/uploadService";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const CardEditorRow = memo(function CardEditorRow({
  card,
  index,
  titlePlaceholder,
  onTitleChange,
  onDescriptionChange,
  onDelete,
  handleQuillImageUpload,
  quillFormats,
  addApiBaseToHtmlImages,
  stripApiBaseFromHtml,
  styles,
}) {
  const descriptionRef = useRef(null);

  const modules = useMemo(
    () => ({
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
          image: () => handleQuillImageUpload(descriptionRef),
        },
      },
    }),
    [handleQuillImageUpload],
  );

  return (
    <div className={styles.serviceCard}>
      <div className={styles.formGroup}>
        <label>Card Title</label>
        <input
          type="text"
          value={card.title || ""}
          onChange={(e) => onTitleChange(index, e.target.value)}
          placeholder={titlePlaceholder}
        />
      </div>

      <div className={styles.formGroup}>
        <label>Card Description</label>
        <ReactQuill
          ref={descriptionRef}
          theme="snow"
          value={addApiBaseToHtmlImages(card.description || "")}
          onChange={(value) =>
            onDescriptionChange(index, stripApiBaseFromHtml(value))
          }
          modules={modules}
          formats={quillFormats}
        />
      </div>

      <button
        type="button"
        className={styles.deleteBtn}
        onClick={() => onDelete(index)}
      >
        Delete Card
      </button>
    </div>
  );
});

const PayPerClick = () => {
  const createCardItem = () => ({
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
    title: "",
    description: "",
  });

  const handleQuillImageUpload = useCallback(async (editorRef) => {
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
  }, []);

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

  // Section 4
  const [sectionFour, setSectionFour] = useState({
    section_title: "",
    section_description: "",
  });
  const [sectionFourCards, setSectionFourCards] = useState([]);

  // Section 5
  const [sectionFive, setSectionFive] = useState({
    section_title: "",
    section_description: "",
    section_image: "",
    point_1: "",
    point_2: "",
    point_3: "",
  });

  const [sectionFiveImagePreview, setSectionFiveImagePreview] = useState("");

  // Section 6
  const [sectionSix, setSectionSix] = useState({
    section_title: "",
    section_description: "",
  });
  const [sectionSixCards, setSectionSixCards] = useState([]);
  // Section 7
  const [sectionSeven, setSectionSeven] = useState({
    section_title: "",
  });
  const [sectionSevenCards, setSectionSevenCards] = useState([]);

  // <---- EDITOR IMAGE HANDLING ---->
  const sectionThreeDescriptionRef = useRef(null);
  const sectionFourDescriptionRef = useRef(null);

  const sectionFiveDescriptionRef = useRef(null);
  const sectionFivePoint1Ref = useRef(null);
  const sectionFivePoint2Ref = useRef(null);
  const sectionFivePoint3Ref = useRef(null);

  const sectionSixDescriptionRef = useRef(null);

  const sectionThreeDescriptionModules = useMemo(
    () => getQuillModules(sectionThreeDescriptionRef),
    [],
  );
  const sectionFourDescriptionModules = useMemo(
    () => getQuillModules(sectionFourDescriptionRef),
    [],
  );
  const sectionFiveDescriptionModules = useMemo(
    () => getQuillModules(sectionFiveDescriptionRef),
    [],
  );

  const sectionSixDescriptionModules = useMemo(
    () => getQuillModules(sectionSixDescriptionRef),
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

      //   section 4th
      const sectionFourData = sections.find(
        (section) => section.section_key === "section_4",
      );

      if (sectionFourData) {
        const fields = {};
        const tempCards = {};

        sectionFourData.fields.forEach((field) => {
          if (field.field_key.startsWith("card_")) {
            const match = field.field_key.match(/card_(\d+)_(.+)/);

            if (!match) return;

            const index = match[1];
            const key = match[2];

            if (!tempCards[index]) tempCards[index] = {};
            tempCards[index][key] = field.field_value;
          } else {
            fields[field.field_key] = field.field_value;
          }
        });

        setSectionFour((prev) => ({
          ...prev,
          ...fields,
        }));

        setSectionFourCards(
          Object.values(tempCards).map((card) => ({
            id:
              typeof crypto !== "undefined" && crypto.randomUUID
                ? crypto.randomUUID()
                : `${Date.now()}-${Math.random()}`,
            title: card.title || "",
            description: card.description || "",
          })),
        );
      }

      //   Section 5th
      const sectionFiveData = sections.find(
        (section) => section.section_key === "section_5",
      );

      if (sectionFiveData) {
        const fields = {};

        sectionFiveData.fields.forEach((field) => {
          fields[field.field_key] = field.field_value;
        });

        setSectionFive((prev) => ({
          ...prev,
          ...fields,
        }));
      }

      //   section 6th
      const sectionSixData = sections.find(
        (section) => section.section_key === "section_6",
      );

      if (sectionSixData) {
        const fields = {};
        const tempCards = {};

        sectionSixData.fields.forEach((field) => {
          if (field.field_key.startsWith("card_")) {
            const match = field.field_key.match(/card_(\d+)_(.+)/);

            if (!match) return;

            const index = match[1];
            const key = match[2];

            if (!tempCards[index]) tempCards[index] = {};
            tempCards[index][key] = field.field_value;
          } else {
            fields[field.field_key] = field.field_value;
          }
        });

        setSectionSix((prev) => ({
          ...prev,
          ...fields,
        }));

        setSectionSixCards(
          Object.values(tempCards).map((card) => ({
            id:
              typeof crypto !== "undefined" && crypto.randomUUID
                ? crypto.randomUUID()
                : `${Date.now()}-${Math.random()}`,
            title: card.title || "",
            description: card.description || "",
          })),
        );
      }

      // Section 7
      const sectionSevenData = sections.find(
        (section) => section.section_key === "section_7",
      );

      if (sectionSevenData) {
        const fields = {};
        const tempCards = {};

        sectionSevenData.fields.forEach((field) => {
          if (field.field_key.startsWith("card_")) {
            const match = field.field_key.match(/card_(\d+)_(.+)/);

            if (!match) return;

            const index = match[1];
            const key = match[2];

            if (!tempCards[index]) tempCards[index] = {};
            tempCards[index][key] = field.field_value;
          } else {
            fields[field.field_key] = field.field_value;
          }
        });

        setSectionSeven((prev) => ({
          ...prev,
          ...fields,
        }));

        setSectionSevenCards(
          Object.values(tempCards).map((card) => ({
            id:
              typeof crypto !== "undefined" && crypto.randomUUID
                ? crypto.randomUUID()
                : `${Date.now()}-${Math.random()}`,
            title: card.title || "",
            description: card.description || "",
          })),
        );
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

      const sectionFourCardsData = {};

      sectionFourCards.forEach((card, index) => {
        const i = index + 1;
        sectionFourCardsData[`card_${i}_title`] = card.title || "";
        sectionFourCardsData[`card_${i}_description`] = stripApiBaseFromHtml(
          card.description || "",
        );
      });

      // section 6th
      const sectionSixCardsData = {};
      sectionSixCards.forEach((card, index) => {
        const i = index + 1;
        sectionSixCardsData[`card_${i}_title`] = card.title || "";
        sectionSixCardsData[`card_${i}_description`] = stripApiBaseFromHtml(
          card.description || "",
        );
      });

      //   section 7th
      const sectionSevenCardsData = {};
      sectionSevenCards.forEach((card, index) => {
        const i = index + 1;
        sectionSevenCardsData[`card_${i}_title`] = card.title || "";
        sectionSevenCardsData[`card_${i}_description`] = stripApiBaseFromHtml(
          card.description || "",
        );
      });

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
        section_4: {
          section_title: sectionFour.section_title || "",
          section_description: stripApiBaseFromHtml(
            sectionFour.section_description || "",
          ),
          ...sectionFourCardsData,
        },
        section_5: {
          section_title: sectionFive.section_title || "",
          section_description: stripApiBaseFromHtml(
            sectionFive.section_description || "",
          ),
          section_image: sectionFive.section_image || "",
          point_1: stripApiBaseFromHtml(sectionFive.point_1 || ""),
          point_2: stripApiBaseFromHtml(sectionFive.point_2 || ""),
          point_3: stripApiBaseFromHtml(sectionFive.point_3 || ""),
        },
        section_6: {
          section_title: sectionSix.section_title || "",
          section_description: stripApiBaseFromHtml(
            sectionSix.section_description || "",
          ),
          ...sectionSixCardsData,
        },
        section_7: {
          section_title: sectionSeven.section_title || "",
          ...sectionSevenCardsData,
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

  //   Helper's
  const addSectionFourCard = () => {
    setSectionFourCards((prev) => [...prev, createCardItem()]);
  };

  const deleteSectionFourCard = (index) => {
    setSectionFourCards((prev) => prev.filter((_, i) => i !== index));
  };

  const updateSectionFourCard = (index, key, value) => {
    setSectionFourCards((prev) =>
      prev.map((card, i) => (i === index ? { ...card, [key]: value } : card)),
    );
  };

  //   helper's for the 6th section
  const addSectionSixCard = () => {
    setSectionSixCards((prev) => [...prev, createCardItem()]);
  };

  const deleteSectionSixCard = (index) => {
    setSectionSixCards((prev) => prev.filter((_, i) => i !== index));
  };

  const updateSectionSixCard = (index, key, value) => {
    setSectionSixCards((prev) =>
      prev.map((card, i) => (i === index ? { ...card, [key]: value } : card)),
    );
  };
  //   helper's for the section 7th
  const addSectionSevenCard = () => {
    setSectionSevenCards((prev) => [...prev, createCardItem()]);
  };

  const deleteSectionSevenCard = (index) => {
    setSectionSevenCards((prev) => prev.filter((_, i) => i !== index));
  };

  const updateSectionSevenCard = (index, key, value) => {
    setSectionSevenCards((prev) =>
      prev.map((card, i) => (i === index ? { ...card, [key]: value } : card)),
    );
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

          {/* SECTION 4 */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 4</h3>
            </div>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>
              <ReactQuill
                theme="snow"
                value={sectionFour.section_title}
                onChange={(value) =>
                  setSectionFour((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                modules={quillTitleModules}
                formats={["header", "bold", "italic", "underline", "color"]}
                placeholder="How Our PPC Strategies Drive Consistent Results"
              />
            </div>

            <div className={styles.formGroup}>
              <label>Section Description</label>
              <ReactQuill
                ref={sectionFourDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(sectionFour.section_description)}
                onChange={(value) =>
                  setSectionFour((prev) => ({
                    ...prev,
                    section_description: stripApiBaseFromHtml(value),
                  }))
                }
                modules={sectionFourDescriptionModules}
                formats={quillFormats}
                placeholder="Pay-per-click (PPC) advertising is one of the most effective ways to reach your target audience quickly..."
              />
            </div>

            <button
              type="button"
              onClick={addSectionFourCard}
              className={styles.addBtn}
            >
              + Add Card
            </button>

            {sectionFourCards.map((card, index) => (
              <CardEditorRow
                key={card.id}
                card={card}
                index={index}
                titlePlaceholder="Comprehensive Keyword Research"
                onTitleChange={(i, value) =>
                  updateSectionFourCard(i, "title", value)
                }
                onDescriptionChange={(i, value) =>
                  updateSectionFourCard(i, "description", value)
                }
                onDelete={deleteSectionFourCard}
                handleQuillImageUpload={handleQuillImageUpload}
                quillFormats={quillFormats}
                addApiBaseToHtmlImages={addApiBaseToHtmlImages}
                stripApiBaseFromHtml={stripApiBaseFromHtml}
                styles={styles}
              />
            ))}
          </div>

          {/* SECTION 5 */}
          <div className={styles.sectionCard}>
            <h3>Section 5</h3>

            <div className={styles.grid}>
              {/* LEFT CONTENT */}
              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Section Title</label>
                  <ReactQuill
                    theme="snow"
                    value={sectionFive.section_title}
                    onChange={(value) =>
                      setSectionFive((prev) => ({
                        ...prev,
                        section_title: value,
                      }))
                    }
                    modules={quillTitleModules}
                    formats={["header", "bold", "italic", "underline", "color"]}
                    placeholder="Affordable PPC Campaigns Focused on Clear ROI"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Section Description</label>
                  <ReactQuill
                    ref={sectionFiveDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      sectionFive.section_description,
                    )}
                    onChange={(value) =>
                      setSectionFive((prev) => ({
                        ...prev,
                        section_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={sectionFiveDescriptionModules}
                    formats={quillFormats}
                    placeholder="At Chooli Digital Marketing, we believe that effective PPC campaigns shouldn’t break the bank..."
                  />
                </div>

                <div className={styles.serviceCard}>
                  <div className={styles.formGroup}>
                    <label>Point 1</label>
                    <ReactQuill
                      ref={sectionFivePoint1Ref}
                      theme="snow"
                      value={addApiBaseToHtmlImages(sectionFive.point_1)}
                      onChange={(value) =>
                        setSectionFive((prev) => ({
                          ...prev,
                          point_1: stripApiBaseFromHtml(value),
                        }))
                      }
                      modules={quillTitleModules}
                      formats={quillFormats}
                      placeholder="Budget Optimization: We focus on minimizing wasted ad spend and maximizing your ROI."
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Point 2</label>
                    <ReactQuill
                      ref={sectionFivePoint2Ref}
                      theme="snow"
                      value={addApiBaseToHtmlImages(sectionFive.point_2)}
                      onChange={(value) =>
                        setSectionFive((prev) => ({
                          ...prev,
                          point_2: stripApiBaseFromHtml(value),
                        }))
                      }
                      modules={quillTitleModules}
                      formats={quillFormats}
                      placeholder="Detailed Reporting: Our transparent reporting gives you clear insights into campaign performance."
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Point 3</label>
                    <ReactQuill
                      ref={sectionFivePoint3Ref}
                      theme="snow"
                      value={addApiBaseToHtmlImages(sectionFive.point_3)}
                      onChange={(value) =>
                        setSectionFive((prev) => ({
                          ...prev,
                          point_3: stripApiBaseFromHtml(value),
                        }))
                      }
                      modules={quillTitleModules}
                      formats={quillFormats}
                      placeholder="Measurable Results: Every campaign is designed to achieve tangible outcomes."
                    />
                  </div>
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className={styles.imageBox}>
                <label>Section Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files[0];
                    if (!file) return;

                    const preview = URL.createObjectURL(file);
                    setSectionFiveImagePreview(preview);

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setSectionFive((prev) => ({
                        ...prev,
                        section_image: uploadedPath,
                      }));
                    } catch (error) {
                      console.error("Section 5 image upload failed:", error);
                      setAlert({
                        show: true,
                        type: "error",
                        message: "Image upload failed",
                      });
                    }
                  }}
                />

                {sectionFive.section_image && (
                  <div className={styles.preview}>
                    <img
                      src={
                        sectionFiveImagePreview
                          ? sectionFiveImagePreview
                          : `${API_BASE}${sectionFive.section_image}`
                      }
                      alt="Section 5 Preview"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SECTION 6 */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 6</h3>
            </div>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>
              <ReactQuill
                theme="snow"
                value={sectionSix.section_title}
                onChange={(value) =>
                  setSectionSix((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                modules={quillTitleModules}
                formats={["header", "bold", "italic", "underline", "color"]}
                placeholder="Why Choose PPC?"
              />
            </div>

            <div className={styles.formGroup}>
              <label>Section Description</label>
              <ReactQuill
                ref={sectionSixDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(sectionSix.section_description)}
                onChange={(value) =>
                  setSectionSix((prev) => ({
                    ...prev,
                    section_description: stripApiBaseFromHtml(value),
                  }))
                }
                modules={sectionSixDescriptionModules}
                formats={quillFormats}
                placeholder="PPC advertising offers unique advantages, including:"
              />
            </div>

            <button
              type="button"
              onClick={addSectionSixCard}
              className={styles.addBtn}
            >
              + Add Card
            </button>

            {sectionSixCards.map((card, index) => (
              <CardEditorRow
                key={card.id}
                card={card}
                index={index}
                titlePlaceholder="Immediate Results"
                onTitleChange={(i, value) =>
                  updateSectionSixCard(i, "title", value)
                }
                onDescriptionChange={(i, value) =>
                  updateSectionSixCard(i, "description", value)
                }
                onDelete={deleteSectionSixCard}
                handleQuillImageUpload={handleQuillImageUpload}
                quillFormats={quillFormats}
                addApiBaseToHtmlImages={addApiBaseToHtmlImages}
                stripApiBaseFromHtml={stripApiBaseFromHtml}
                styles={styles}
              />
            ))}
          </div>

          {/* SECTION 7 */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 7</h3>
            </div>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>
              <ReactQuill
                theme="snow"
                value={sectionSeven.section_title}
                onChange={(value) =>
                  setSectionSeven((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                modules={quillTitleModules}
                formats={["header", "bold", "italic", "underline", "color"]}
                placeholder="Types of PPC Campaigns We Offer"
              />
            </div>

            <button
              type="button"
              onClick={addSectionSevenCard}
              className={styles.addBtn}
            >
              + Add Card
            </button>

            {sectionSevenCards.map((card, index) => (
              <CardEditorRow
                key={card.id}
                card={card}
                index={index}
                titlePlaceholder="Google Ads Services"
                onTitleChange={(i, value) =>
                  updateSectionSevenCard(i, "title", value)
                }
                onDescriptionChange={(i, value) =>
                  updateSectionSevenCard(i, "description", value)
                }
                onDelete={deleteSectionSevenCard}
                handleQuillImageUpload={handleQuillImageUpload}
                quillFormats={quillFormats}
                addApiBaseToHtmlImages={addApiBaseToHtmlImages}
                stripApiBaseFromHtml={stripApiBaseFromHtml}
                styles={styles}
              />
            ))}
          </div>

          
        </div>
      </div>
    </div>
  );
};

export default PayPerClick;
