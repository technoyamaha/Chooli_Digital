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
import pageService from "../../services/pageService";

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

const FaqEditorRow = memo(function FaqEditorRow({
  card,
  index,
  onQuestionChange,
  onAnswerChange,
  onDelete,
  handleQuillImageUpload,
  quillFormats,
  addApiBaseToHtmlImages,
  stripApiBaseFromHtml,
  styles,
}) {
  const answerRef = useRef(null);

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
          image: () => handleQuillImageUpload(answerRef),
        },
      },
    }),
    [handleQuillImageUpload],
  );

  return (
    <div className={styles.serviceCard}>
      <div className={styles.formGroup}>
        <label>Question</label>
        <input
          type="text"
          value={card.question || ""}
          onChange={(e) => onQuestionChange(index, e.target.value)}
          placeholder="What Budget Do I Need To Start PPC?"
        />
      </div>

      <div className={styles.formGroup}>
        <label>Answer</label>
        <ReactQuill
          ref={answerRef}
          theme="snow"
          value={addApiBaseToHtmlImages(card.answer || "")}
          onChange={(value) =>
            onAnswerChange(index, stripApiBaseFromHtml(value))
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
  // const [pageBanner, setPageBanner] = useState({
  //   page_title: "",
  // });
  //   Section 2nd Page Title
  const [sectionTwo, setSectionTwo] = useState({
    page_title: "",
    button_text: "",
    button_url: "",
  });

  // Section 2.5 — Strategy Text Block (between Section 2 and Section 3)
  const [sectionTwoFive, setSectionTwoFive] = useState({
    section_title: "",
    left_description: "",
    right_points: "",
    right_bottom_description: "",
  });

  //   Section 3rd
  const [sectionThree, setSectionThree] = useState({
    section_image: "",
    section_title: "",
    section_description: "",
    button_text: "",
    button_url: "",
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
    bottom_description: "",
  });
  const [sectionFivePoints, setSectionFivePoints] = useState([{ id: Date.now(), value: "" }]);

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

  // Section 8
  const [sectionEight, setSectionEight] = useState({
    section_image: "",
    section_title: "",
    section_description: "",
    point_1: "",
    point_2: "",
    point_3: "",
    bottom_description: "",
  });

  const [sectionEightImagePreview, setSectionEightImagePreview] = useState("");

  // Section 9
  const [sectionNine, setSectionNine] = useState({
    section_title: "",
    section_description: "",
    section_image: "",
    step_1_title: "",
    step_1_description: "",
    step_2_title: "",
    step_2_description: "",
    step_3_title: "",
    step_3_description: "",
    step_4_title: "",
    step_4_description: "",
    step_5_title: "",
    step_5_description: "",
  });

  const [sectionNineImagePreview, setSectionNineImagePreview] = useState("");

  // Section 10
  const [sectionTen, setSectionTen] = useState({
    section_title: "",
    section_description: "",
    left_image: "",
    right_image: "",
    point_1: "",
    point_2: "",
    point_3: "",
    bottom_description: "",
  });

  const [sectionTenLeftImagePreview, setSectionTenLeftImagePreview] =
    useState("");
  const [sectionTenRightImagePreview, setSectionTenRightImagePreview] =
    useState("");

  // Section 11
  const createFaqItem = () => ({
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
    question: "",
    answer: "",
  });

  const [sectionEleven, setSectionEleven] = useState({
    section_title: "",
  });

  const [sectionElevenCards, setSectionElevenCards] = useState([]);

  // Section 12
  const [sectionTwelve, setSectionTwelve] = useState({
    section_title: "",
    section_description: "",
    button_text: "",
    button_url: "",
  });

  // Section Sidebar
  const [pageId, setPageId] = useState(null);
  const [parentPageOptions, setParentPageOptions] = useState([]);
  const [currentParentPage, setCurrentParentPage] = useState(null);

  const [pageSettings, setPageSettings] = useState({
    status: "draft",
    menuLocation: "none",
    metaTitle: "",
    metaDescription: "",
    parentId: "",
  });

  // <---- EDITOR IMAGE HANDLING ---->
  const sectionThreeDescriptionRef = useRef(null);
  const sectionTwoFiveLeftDescRef = useRef(null);
  const sectionTwoFiveRightBottomRef = useRef(null);
  const sectionFourDescriptionRef = useRef(null);
  const sectionFiveDescriptionRef = useRef(null);
  const sectionFivePoint1Ref = useRef(null);
  const sectionFivePoint2Ref = useRef(null);
  const sectionFivePoint3Ref = useRef(null);
  const sectionSixDescriptionRef = useRef(null);
  const sectionEightDescriptionRef = useRef(null);
  const sectionEightPoint1Ref = useRef(null);
  const sectionEightPoint2Ref = useRef(null);
  const sectionEightPoint3Ref = useRef(null);
  const sectionEightBottomDescriptionRef = useRef(null);

  const sectionNineDescriptionRef = useRef(null);
  const sectionNineStep1DescriptionRef = useRef(null);
  const sectionNineStep2DescriptionRef = useRef(null);
  const sectionNineStep3DescriptionRef = useRef(null);
  const sectionNineStep4DescriptionRef = useRef(null);
  const sectionNineStep5DescriptionRef = useRef(null);

  const sectionTenDescriptionRef = useRef(null);
  const sectionTenPoint1Ref = useRef(null);
  const sectionTenPoint2Ref = useRef(null);
  const sectionTenPoint3Ref = useRef(null);
  const sectionTenBottomDescriptionRef = useRef(null);

  const sectionElevenTitleRef = useRef(null);

  const sectionTwelveDescriptionRef = useRef(null);

  const sectionTwelveDescriptionModules = useMemo(
    () => getQuillModules(sectionTwelveDescriptionRef),
    [],
  );

  const sectionThreeDescriptionModules = useMemo(
    () => getQuillModules(sectionThreeDescriptionRef),
    [],
  );
  const sectionTwoFiveLeftDescModules = useMemo(
    () => getQuillModules(sectionTwoFiveLeftDescRef),
    [],
  );
  const sectionTwoFiveRightBottomModules = useMemo(
    () => getQuillModules(sectionTwoFiveRightBottomRef),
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

  const sectionEightDescriptionModules = useMemo(
    () => getQuillModules(sectionEightDescriptionRef),
    [],
  );

  const sectionEightBottomDescriptionModules = useMemo(
    () => getQuillModules(sectionEightBottomDescriptionRef),
    [],
  );

  const sectionNineDescriptionModules = useMemo(
    () => getQuillModules(sectionNineDescriptionRef),
    [],
  );

  const sectionTenDescriptionModules = useMemo(
    () => getQuillModules(sectionTenDescriptionRef),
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

      const pageRes = await pageService.getPageBySlug("pay-per-click");
      const page = pageRes?.page || null;

      if (page?.id) {
        setPageId(page.id);

        const parentOptionsRes = await pageService.getParentPageOptions(
          page.id,
        );

        setParentPageOptions(parentOptionsRes?.pages || []);
        setCurrentParentPage(parentOptionsRes?.currentParent || null);
      } else {
        setPageId(null);
        setParentPageOptions([]);
        setCurrentParentPage(null);
      }

      if (res.data.meta) {
        setPageSettings((prev) => ({
          ...prev,
          status: res.data.meta.status || "draft",
          menuLocation: res.data.meta.menu_location || "none",
          metaTitle: res.data.meta.meta_title || "",
          metaDescription: res.data.meta.meta_description || "",
          parentId: page?.parentId || "",
        }));
      }
      const sections = res.data.data || [];

      // const bannerSection = sections.find(
      //   (section) => section.section_key === "page_banner",
      // );

      // if (bannerSection) {
      //   const fields = {};

      //   bannerSection.fields.forEach((field) => {
      //     fields[field.field_key] = field.field_value;
      //   });

      //   setPageBanner((prev) => ({
      //     ...prev,
      //     ...fields,
      //   }));
      // }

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

      // SECTION 2.5
      const sectionTwoFiveData = sections.find(
        (section) => section.section_key === "section_2_5",
      );
      if (sectionTwoFiveData) {
        const fields = {};
        sectionTwoFiveData.fields.forEach((field) => {
          fields[field.field_key] = field.field_value;
        });
        setSectionTwoFive((prev) => ({ ...prev, ...fields }));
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

      // Section 8
      const sectionEightData = sections.find(
        (section) => section.section_key === "section_8",
      );

      if (sectionEightData) {
        const fields = {};

        sectionEightData.fields.forEach((field) => {
          fields[field.field_key] = field.field_value;
        });

        setSectionEight((prev) => ({
          ...prev,
          ...fields,
        }));
      }

      // Section 9
      const sectionNineData = sections.find(
        (section) => section.section_key === "section_9",
      );

      if (sectionNineData) {
        const fields = {};

        sectionNineData.fields.forEach((field) => {
          fields[field.field_key] = field.field_value;
        });

        setSectionNine((prev) => ({
          ...prev,
          ...fields,
        }));
      }

      // Section 10
      const sectionTenData = sections.find(
        (section) => section.section_key === "section_10",
      );

      if (sectionTenData) {
        const fields = {};

        sectionTenData.fields.forEach((field) => {
          fields[field.field_key] = field.field_value;
        });

        setSectionTen((prev) => ({
          ...prev,
          ...fields,
        }));
      }

      // Section 11
      const sectionElevenData = sections.find(
        (section) => section.section_key === "section_11",
      );

      if (sectionElevenData) {
        const fields = {};
        const tempCards = {};

        sectionElevenData.fields.forEach((field) => {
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

        setSectionEleven((prev) => ({
          ...prev,
          ...fields,
        }));

        setSectionElevenCards(
          Object.values(tempCards).map((card) => ({
            id:
              typeof crypto !== "undefined" && crypto.randomUUID
                ? crypto.randomUUID()
                : `${Date.now()}-${Math.random()}`,
            question: card.question || "",
            answer: card.answer || "",
          })),
        );
      }

      // Section 12
      const sectionTwelveData = sections.find(
        (section) => section.section_key === "section_12",
      );

      if (sectionTwelveData) {
        const fields = {};

        sectionTwelveData.fields.forEach((field) => {
          fields[field.field_key] = field.field_value;
        });

        setSectionTwelve((prev) => ({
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

      //   section 11
      const sectionElevenCardsData = {};

      sectionElevenCards.forEach((card, index) => {
        const i = index + 1;
        sectionElevenCardsData[`card_${i}_question`] = card.question || "";
        sectionElevenCardsData[`card_${i}_answer`] = stripApiBaseFromHtml(
          card.answer || "",
        );
      });

      const payload = {
        // page_banner: {
        //   page_title: pageBanner.page_title || "",
        // },
        section_2: {
          page_title: sectionTwo.page_title || "",
          button_text: sectionTwo.button_text || "",
          button_url: sectionTwo.button_url || "",
        },
        section_2_5: {
          section_title: sectionTwoFive.section_title || "",
          left_description: stripApiBaseFromHtml(sectionTwoFive.left_description || ""),
          right_points: sectionTwoFive.right_points || "",
          right_bottom_description: stripApiBaseFromHtml(sectionTwoFive.right_bottom_description || ""),
        },
        section_3: {
          section_image: sectionThree.section_image || "",
          section_title: sectionThree.section_title || "",
          section_description: stripApiBaseFromHtml(
            sectionThree.section_description || "",
          ),
          button_text: sectionThree.button_text || "",
          button_url: sectionThree.button_url || "",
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
          point_4: stripApiBaseFromHtml(sectionFive.point_4 || ""),
          point_5: stripApiBaseFromHtml(sectionFive.point_5 || ""),
          point_6: stripApiBaseFromHtml(sectionFive.point_6 || ""),
          point_7: stripApiBaseFromHtml(sectionFive.point_7 || ""),
          bottom_description: stripApiBaseFromHtml(sectionFive.bottom_description || ""),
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
        section_8: {
          section_image: sectionEight.section_image || "",
          section_title: sectionEight.section_title || "",
          section_description: stripApiBaseFromHtml(
            sectionEight.section_description || "",
          ),
          point_1: stripApiBaseFromHtml(sectionEight.point_1 || ""),
          point_2: stripApiBaseFromHtml(sectionEight.point_2 || ""),
          point_3: stripApiBaseFromHtml(sectionEight.point_3 || ""),
          bottom_description: stripApiBaseFromHtml(
            sectionEight.bottom_description || "",
          ),
        },
        section_9: {
          section_title: sectionNine.section_title || "",
          section_description: stripApiBaseFromHtml(
            sectionNine.section_description || "",
          ),
          section_image: sectionNine.section_image || "",
          step_1_title: sectionNine.step_1_title || "",
          step_1_description: stripApiBaseFromHtml(
            sectionNine.step_1_description || "",
          ),
          step_2_title: sectionNine.step_2_title || "",
          step_2_description: stripApiBaseFromHtml(
            sectionNine.step_2_description || "",
          ),
          step_3_title: sectionNine.step_3_title || "",
          step_3_description: stripApiBaseFromHtml(
            sectionNine.step_3_description || "",
          ),
          step_4_title: sectionNine.step_4_title || "",
          step_4_description: stripApiBaseFromHtml(
            sectionNine.step_4_description || "",
          ),
          step_5_title: sectionNine.step_5_title || "",
          step_5_description: stripApiBaseFromHtml(
            sectionNine.step_5_description || "",
          ),
        },
        section_10: {
          section_title: sectionTen.section_title || "",
          section_description: stripApiBaseFromHtml(
            sectionTen.section_description || "",
          ),
          left_image: sectionTen.left_image || "",
          right_image: sectionTen.right_image || "",
          point_1: stripApiBaseFromHtml(sectionTen.point_1 || ""),
          point_2: stripApiBaseFromHtml(sectionTen.point_2 || ""),
          point_3: stripApiBaseFromHtml(sectionTen.point_3 || ""),
          bottom_description: stripApiBaseFromHtml(
            sectionTen.bottom_description || "",
          ),
        },
        section_11: {
          section_title: sectionEleven.section_title || "",
          ...sectionElevenCardsData,
        },
        section_12: {
          section_title: sectionTwelve.section_title || "",
          section_description: stripApiBaseFromHtml(
            sectionTwelve.section_description || "",
          ),
          button_text: sectionTwelve.button_text || "",
          button_url: sectionTwelve.button_url || "",
        },
      };

      await payPerClickService.savePage({
        content: payload,
        page_meta: {
          status: pageSettings.status,
          menu_location: pageSettings.menuLocation,
          meta_title: pageSettings.metaTitle,
          meta_description: pageSettings.metaDescription,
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

  //   helper's for the section 11th
  const addSectionElevenCard = () => {
    setSectionElevenCards((prev) => [...prev, createFaqItem()]);
  };

  const deleteSectionElevenCard = (index) => {
    setSectionElevenCards((prev) => prev.filter((_, i) => i !== index));
  };

  const updateSectionElevenCard = (index, key, value) => {
    setSectionElevenCards((prev) =>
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
          {/* <div className={styles.sectionCard}>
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
          </div> */}

          {/* SECTION 1 */}
          <div className={styles.sectionCard}>
            <h3>Section 1</h3>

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

          {/* SECTION 2 */}
          <div className={styles.sectionCard}>
            <h3>Section 2</h3>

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

                <div className={styles.formGroup}>
                  <label>Button Text</label>
                  <input
                    type="text"
                    placeholder="e.g. Get Started"
                    value={sectionThree.button_text}
                    onChange={(e) =>
                      setSectionThree((prev) => ({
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
                    value={sectionThree.button_url}
                    onChange={(e) =>
                      setSectionThree((prev) => ({
                        ...prev,
                        button_url: e.target.value,
                      }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 2.5 — Strategy Text Block */}
          <div className={styles.sectionCard}>
            <h3>Section 2.5 — Strategy Text Block</h3>
            <p style={{ fontSize: '13px', color: '#888', marginBottom: '16px' }}>
              Displayed between Section 2 and Section 3. Has a title, left description, right bullet points, and optional bottom text.
            </p>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>
              <ReactQuill
                theme="snow"
                value={sectionTwoFive.section_title}
                onChange={(value) => setSectionTwoFive((prev) => ({ ...prev, section_title: value }))}
                modules={quillTitleModules}
                formats={quillFormats}
                placeholder="Paid Advertising Built Around Strategy, Not Guesswork"
              />
            </div>

            <div className={styles.grid}>
              <div>
                <div className={styles.formGroup}>
                  <label>Left Description</label>
                  <ReactQuill
                    ref={sectionTwoFiveLeftDescRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(sectionTwoFive.left_description)}
                    onChange={(value) => setSectionTwoFive((prev) => ({ ...prev, left_description: stripApiBaseFromHtml(value) }))}
                    modules={sectionTwoFiveLeftDescModules}
                    formats={quillFormats}
                    placeholder="Paid ads can work quickly, but only when the strategy is clear..."
                  />
                </div>
              </div>

              <div>
                <div className={styles.formGroup}>
                  <label>Right Bullet Points (one per line)</label>
                  <textarea
                    rows="6"
                    value={sectionTwoFive.right_points}
                    onChange={(e) => setSectionTwoFive((prev) => ({ ...prev, right_points: e.target.value }))}
                    placeholder="Better targeting&#10;Clear campaign goals&#10;Stronger ad messaging"
                    className={styles.textarea}
                  />
                  <small style={{ color: '#888', fontSize: '12px' }}>One point per line</small>
                </div>

                <div className={styles.formGroup}>
                  <label>Right Bottom Description</label>
                  <ReactQuill
                    ref={sectionTwoFiveRightBottomRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(sectionTwoFive.right_bottom_description)}
                    onChange={(value) => setSectionTwoFive((prev) => ({ ...prev, right_bottom_description: stripApiBaseFromHtml(value) }))}
                    modules={sectionTwoFiveRightBottomModules}
                    formats={quillFormats}
                    placeholder="Paid ads are especially powerful when they work alongside SEO..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3 */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 3</h3>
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

          {/* SECTION 4 */}
          <div className={styles.sectionCard}>
            <h3>Section 4</h3>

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

                  {[4,5,6,7].map(num => (
                    <div key={num} className={styles.formGroup}>
                      <label>Point {num}</label>
                      <input
                        type="text"
                        value={sectionFive[`point_${num}`] || ""}
                        placeholder={`Point ${num}`}
                        onChange={(e) =>
                          setSectionFive((prev) => ({
                            ...prev,
                            [`point_${num}`]: e.target.value,
                          }))
                        }
                      />
                    </div>
                  ))}

                  <div className={styles.formGroup}>
                    <label>Bottom Description</label>
                    <textarea
                      rows="4"
                      value={sectionFive.bottom_description || ""}
                      placeholder="Paid ads are not a replacement for SEO..."
                      className={styles.textarea}
                      onChange={(e) =>
                        setSectionFive((prev) => ({
                          ...prev,
                          bottom_description: e.target.value,
                        }))
                      }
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

          {/* SECTION 5 */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 5</h3>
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

          {/* SECTION 6 */}
          {/* <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 6</h3>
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
          </div> */}

          {/* SECTION 7 */}
          <div className={styles.sectionCard}>
            <h3>Section 7</h3>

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
                    setSectionEightImagePreview(preview);

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setSectionEight((prev) => ({
                        ...prev,
                        section_image: uploadedPath,
                      }));
                    } catch (error) {
                      console.error("Section 8 image upload failed:", error);
                      setAlert({
                        show: true,
                        type: "error",
                        message: "Image upload failed",
                      });
                    }
                  }}
                />

                {sectionEight.section_image && (
                  <div className={styles.preview}>
                    <img
                      src={
                        sectionEightImagePreview
                          ? sectionEightImagePreview
                          : `${API_BASE}${sectionEight.section_image}`
                      }
                      alt="Section 8 Preview"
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
                    value={sectionEight.section_title}
                    onChange={(value) =>
                      setSectionEight((prev) => ({
                        ...prev,
                        section_title: value,
                      }))
                    }
                    modules={quillTitleModules}
                    formats={["header", "bold", "italic", "underline", "color"]}
                    placeholder="What is PPC in Marketing and Why Does It Matter?"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Section Description</label>
                  <ReactQuill
                    ref={sectionEightDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      sectionEight.section_description,
                    )}
                    onChange={(value) =>
                      setSectionEight((prev) => ({
                        ...prev,
                        section_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={sectionEightDescriptionModules}
                    formats={quillFormats}
                    placeholder="PPC, or pay-per-click, is a form of digital advertising..."
                  />
                </div>

                <div className={styles.serviceCard}>
                  <div className={styles.formGroup}>
                    <label>Point 1</label>
                    <ReactQuill
                      ref={sectionEightPoint1Ref}
                      theme="snow"
                      value={addApiBaseToHtmlImages(sectionEight.point_1)}
                      onChange={(value) =>
                        setSectionEight((prev) => ({
                          ...prev,
                          point_1: stripApiBaseFromHtml(value),
                        }))
                      }
                      modules={quillTitleModules}
                      formats={quillFormats}
                      placeholder="Precision Targeting: Reach your ideal audience..."
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Point 2</label>
                    <ReactQuill
                      ref={sectionEightPoint2Ref}
                      theme="snow"
                      value={addApiBaseToHtmlImages(sectionEight.point_2)}
                      onChange={(value) =>
                        setSectionEight((prev) => ({
                          ...prev,
                          point_2: stripApiBaseFromHtml(value),
                        }))
                      }
                      modules={quillTitleModules}
                      formats={quillFormats}
                      placeholder="Measurable Results: Track every dollar spent..."
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Point 3</label>
                    <ReactQuill
                      ref={sectionEightPoint3Ref}
                      theme="snow"
                      value={addApiBaseToHtmlImages(sectionEight.point_3)}
                      onChange={(value) =>
                        setSectionEight((prev) => ({
                          ...prev,
                          point_3: stripApiBaseFromHtml(value),
                        }))
                      }
                      modules={quillTitleModules}
                      formats={quillFormats}
                      placeholder="Faster Results Than SEO: PPC provides immediate visibility..."
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label>Bottom Description</label>
                  <ReactQuill
                    ref={sectionEightBottomDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      sectionEight.bottom_description,
                    )}
                    onChange={(value) =>
                      setSectionEight((prev) => ({
                        ...prev,
                        bottom_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={sectionEightBottomDescriptionModules}
                    formats={quillFormats}
                    placeholder="With the right PPC advertising services, your business can achieve online success faster..."
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 8 */}
          {/* <div className={styles.sectionCard}>
            <h3>Section 8</h3>

            <div className={styles.grid}>
              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Section Title</label>
                  <ReactQuill
                    theme="snow"
                    value={sectionNine.section_title}
                    onChange={(value) =>
                      setSectionNine((prev) => ({
                        ...prev,
                        section_title: value,
                      }))
                    }
                    modules={quillTitleModules}
                    formats={["header", "bold", "italic", "underline", "color"]}
                    placeholder="Our PPC Campaign Workflow"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Section Description</label>
                  <ReactQuill
                    ref={sectionNineDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      sectionNine.section_description,
                    )}
                    onChange={(value) =>
                      setSectionNine((prev) => ({
                        ...prev,
                        section_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={sectionNineDescriptionModules}
                    formats={quillFormats}
                    placeholder="We've streamlined our process to ensure your campaigns achieve maximum impact:"
                  />
                </div>

                <div className={styles.serviceCard}>
                  <div className={styles.formGroup}>
                    <label>Step 1 Title</label>
                    <input
                      type="text"
                      value={sectionNine.step_1_title}
                      onChange={(e) =>
                        setSectionNine((prev) => ({
                          ...prev,
                          step_1_title: e.target.value,
                        }))
                      }
                      placeholder="Initial Consultation"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Step 1 Description</label>
                    <ReactQuill
                      ref={sectionNineStep1DescriptionRef}
                      theme="snow"
                      value={addApiBaseToHtmlImages(
                        sectionNine.step_1_description,
                      )}
                      onChange={(value) =>
                        setSectionNine((prev) => ({
                          ...prev,
                          step_1_description: stripApiBaseFromHtml(value),
                        }))
                      }
                      modules={quillTitleModules}
                      formats={quillFormats}
                      placeholder="We identify your business goals, target audience, and budget."
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Step 2 Title</label>
                    <input
                      type="text"
                      value={sectionNine.step_2_title}
                      onChange={(e) =>
                        setSectionNine((prev) => ({
                          ...prev,
                          step_2_title: e.target.value,
                        }))
                      }
                      placeholder="Keyword Research and Strategy Development"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Step 2 Description</label>
                    <ReactQuill
                      ref={sectionNineStep2DescriptionRef}
                      theme="snow"
                      value={addApiBaseToHtmlImages(
                        sectionNine.step_2_description,
                      )}
                      onChange={(value) =>
                        setSectionNine((prev) => ({
                          ...prev,
                          step_2_description: stripApiBaseFromHtml(value),
                        }))
                      }
                      modules={quillTitleModules}
                      formats={quillFormats}
                      placeholder="We find the most effective keywords and platforms for your business."
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Step 3 Title</label>
                    <input
                      type="text"
                      value={sectionNine.step_3_title}
                      onChange={(e) =>
                        setSectionNine((prev) => ({
                          ...prev,
                          step_3_title: e.target.value,
                        }))
                      }
                      placeholder="Ad Copy and Creative Development"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Step 3 Description</label>
                    <ReactQuill
                      ref={sectionNineStep3DescriptionRef}
                      theme="snow"
                      value={addApiBaseToHtmlImages(
                        sectionNine.step_3_description,
                      )}
                      onChange={(value) =>
                        setSectionNine((prev) => ({
                          ...prev,
                          step_3_description: stripApiBaseFromHtml(value),
                        }))
                      }
                      modules={quillTitleModules}
                      formats={quillFormats}
                      placeholder="Our team crafts engaging ads with clear calls to action."
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Step 4 Title</label>
                    <input
                      type="text"
                      value={sectionNine.step_4_title}
                      onChange={(e) =>
                        setSectionNine((prev) => ({
                          ...prev,
                          step_4_title: e.target.value,
                        }))
                      }
                      placeholder="Campaign Launch"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Step 4 Description</label>
                    <ReactQuill
                      ref={sectionNineStep4DescriptionRef}
                      theme="snow"
                      value={addApiBaseToHtmlImages(
                        sectionNine.step_4_description,
                      )}
                      onChange={(value) =>
                        setSectionNine((prev) => ({
                          ...prev,
                          step_4_description: stripApiBaseFromHtml(value),
                        }))
                      }
                      modules={quillTitleModules}
                      formats={quillFormats}
                      placeholder="We set up your campaigns and monitor them closely."
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Step 5 Title</label>
                    <input
                      type="text"
                      value={sectionNine.step_5_title}
                      onChange={(e) =>
                        setSectionNine((prev) => ({
                          ...prev,
                          step_5_title: e.target.value,
                        }))
                      }
                      placeholder="Optimization and Reporting"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Step 5 Description</label>
                    <ReactQuill
                      ref={sectionNineStep5DescriptionRef}
                      theme="snow"
                      value={addApiBaseToHtmlImages(
                        sectionNine.step_5_description,
                      )}
                      onChange={(value) =>
                        setSectionNine((prev) => ({
                          ...prev,
                          step_5_description: stripApiBaseFromHtml(value),
                        }))
                      }
                      modules={quillTitleModules}
                      formats={quillFormats}
                      placeholder="We analyze performance data to refine and improve results."
                    />
                  </div>
                </div>
              </div>

              <div className={styles.imageBox}>
                <label>Section Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files[0];
                    if (!file) return;

                    const preview = URL.createObjectURL(file);
                    setSectionNineImagePreview(preview);

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setSectionNine((prev) => ({
                        ...prev,
                        section_image: uploadedPath,
                      }));
                    } catch (error) {
                      console.error("Section 9 image upload failed:", error);
                      setAlert({
                        show: true,
                        type: "error",
                        message: "Image upload failed",
                      });
                    }
                  }}
                />

                {sectionNine.section_image && (
                  <div className={styles.preview}>
                    <img
                      src={
                        sectionNineImagePreview
                          ? sectionNineImagePreview
                          : `${API_BASE}${sectionNine.section_image}`
                      }
                      alt="Section 9 Preview"
                    />
                  </div>
                )}
              </div>
            </div>
          </div> */}

          {/* SECTION 9 */}
          <div className={styles.sectionCard}>
            <h3>Section 9</h3>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>
              <ReactQuill
                theme="snow"
                value={sectionTen.section_title}
                onChange={(value) =>
                  setSectionTen((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                modules={quillTitleModules}
                formats={["header", "bold", "italic", "underline", "color"]}
                placeholder="Why Choose Chooli Digital Marketing for PPC Management?"
              />
            </div>

            <div className={styles.formGroup}>
              <label>Section Description</label>
              <ReactQuill
                ref={sectionTenDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(sectionTen.section_description)}
                onChange={(value) =>
                  setSectionTen((prev) => ({
                    ...prev,
                    section_description: stripApiBaseFromHtml(value),
                  }))
                }
                modules={sectionTenDescriptionModules}
                formats={quillFormats}
                placeholder="As a trusted PPC marketing agency, we go above and beyond to ensure your campaigns succeed. Here’s what sets us apart:"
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
                    setSectionTenLeftImagePreview(preview);

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setSectionTen((prev) => ({
                        ...prev,
                        left_image: uploadedPath,
                      }));
                    } catch (error) {
                      console.error(
                        "Section 10 left image upload failed:",
                        error,
                      );
                      setAlert({
                        show: true,
                        type: "error",
                        message: "Image upload failed",
                      });
                    }
                  }}
                />

                {sectionTen.left_image && (
                  <div className={styles.preview}>
                    <img
                      src={
                        sectionTenLeftImagePreview
                          ? sectionTenLeftImagePreview
                          : `${API_BASE}${sectionTen.left_image}`
                      }
                      alt="Section 10 Left Preview"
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
                    setSectionTenRightImagePreview(preview);

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setSectionTen((prev) => ({
                        ...prev,
                        right_image: uploadedPath,
                      }));
                    } catch (error) {
                      console.error(
                        "Section 10 right image upload failed:",
                        error,
                      );
                      setAlert({
                        show: true,
                        type: "error",
                        message: "Image upload failed",
                      });
                    }
                  }}
                />

                {sectionTen.right_image && (
                  <div className={styles.preview}>
                    <img
                      src={
                        sectionTenRightImagePreview
                          ? sectionTenRightImagePreview
                          : `${API_BASE}${sectionTen.right_image}`
                      }
                      alt="Section 10 Right Preview"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className={styles.serviceCard}>
              <div className={styles.formGroup}>
                <label>Point 1</label>
                <ReactQuill
                  ref={sectionTenPoint1Ref}
                  theme="snow"
                  value={addApiBaseToHtmlImages(sectionTen.point_1)}
                  onChange={(value) =>
                    setSectionTen((prev) => ({
                      ...prev,
                      point_1: stripApiBaseFromHtml(value),
                    }))
                  }
                  modules={quillTitleModules}
                  formats={quillFormats}
                  placeholder="Dedicated PPC Experts: Our team of specialists knows how to create campaigns that convert."
                />
              </div>

              <div className={styles.formGroup}>
                <label>Point 2</label>
                <ReactQuill
                  ref={sectionTenPoint2Ref}
                  theme="snow"
                  value={addApiBaseToHtmlImages(sectionTen.point_2)}
                  onChange={(value) =>
                    setSectionTen((prev) => ({
                      ...prev,
                      point_2: stripApiBaseFromHtml(value),
                    }))
                  }
                  modules={quillTitleModules}
                  formats={quillFormats}
                  placeholder="Customized Strategies: We tailor every campaign to your unique business needs."
                />
              </div>

              <div className={styles.formGroup}>
                <label>Point 3</label>
                <ReactQuill
                  ref={sectionTenPoint3Ref}
                  theme="snow"
                  value={addApiBaseToHtmlImages(sectionTen.point_3)}
                  onChange={(value) =>
                    setSectionTen((prev) => ({
                      ...prev,
                      point_3: stripApiBaseFromHtml(value),
                    }))
                  }
                  modules={quillTitleModules}
                  formats={quillFormats}
                  placeholder="Transparent Reporting: You'll always know where your budget is going and what results you're achieving."
                />
              </div>

              <div className={styles.formGroup}>
                <label>Bottom Description</label>
                <ReactQuill
                  ref={sectionTenBottomDescriptionRef}
                  theme="snow"
                  value={addApiBaseToHtmlImages(sectionTen.bottom_description)}
                  onChange={(value) =>
                    setSectionTen((prev) => ({
                      ...prev,
                      bottom_description: stripApiBaseFromHtml(value),
                    }))
                  }
                  modules={quillTitleModules}
                  formats={quillFormats}
                  placeholder="Partner with Chooli Digital Marketing for all your PPC needs—whether it's Google Ads management, social media advertising, or targeted campaigns on Bing."
                />
              </div>
            </div>
          </div>

          {/* SECTION 10 */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 10</h3>
            </div>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>
              <ReactQuill
                theme="snow"
                value={sectionEleven.section_title}
                onChange={(value) =>
                  setSectionEleven((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                modules={quillTitleModules}
                formats={["header", "bold", "italic", "underline", "color"]}
                placeholder="Frequently Asked Questions"
              />
            </div>

            <button
              type="button"
              onClick={addSectionElevenCard}
              className={styles.addBtn}
            >
              + Add Card
            </button>

            {sectionElevenCards.map((card, index) => (
              <FaqEditorRow
                key={card.id}
                card={card}
                index={index}
                onQuestionChange={(i, value) =>
                  updateSectionElevenCard(i, "question", value)
                }
                onAnswerChange={(i, value) =>
                  updateSectionElevenCard(i, "answer", value)
                }
                onDelete={deleteSectionElevenCard}
                handleQuillImageUpload={handleQuillImageUpload}
                quillFormats={quillFormats}
                addApiBaseToHtmlImages={addApiBaseToHtmlImages}
                stripApiBaseFromHtml={stripApiBaseFromHtml}
                styles={styles}
              />
            ))}
          </div>

          {/* SECTION 11 */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section 11</h3>
            </div>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>
              <ReactQuill
                theme="snow"
                value={sectionTwelve.section_title}
                onChange={(value) =>
                  setSectionTwelve((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                modules={quillTitleModules}
                formats={["header", "bold", "italic", "underline", "color"]}
                placeholder="Ready to Drive Results with PPC in Louisville?"
              />
            </div>

            <div className={styles.formGroup}>
              <label>Section Description</label>
              <ReactQuill
                ref={sectionTwelveDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  sectionTwelve.section_description,
                )}
                onChange={(value) =>
                  setSectionTwelve((prev) => ({
                    ...prev,
                    section_description: stripApiBaseFromHtml(value),
                  }))
                }
                modules={sectionTwelveDescriptionModules}
                formats={quillFormats}
                placeholder="Contact Chooli Digital Marketing today and discover how our PPC campaign management can help your business achieve its goals."
              />
            </div>

            <div className={styles.grid}>
              <div className={styles.formGroup}>
                <label>Button Text</label>
                <input
                  type="text"
                  value={sectionTwelve.button_text}
                  onChange={(e) =>
                    setSectionTwelve((prev) => ({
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
                  value={sectionTwelve.button_url}
                  onChange={(e) =>
                    setSectionTwelve((prev) => ({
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
            value=""
            onChange={(e) => {
              const newParentId = e.target.value ? Number(e.target.value) : "";

              if (!newParentId) return;

              const selectedParent = parentPageOptions.find(
                (page) => page.id === newParentId,
              );

              setPageSettings((prev) => ({
                ...prev,
                parentId: newParentId,
              }));

              setCurrentParentPage(selectedParent || null);
              setParentPageOptions((prev) =>
                prev.filter((page) => page.id !== newParentId),
              );
            }}
          >
            <option value="">Select New Parent</option>
            {parentPageOptions.map((page) => (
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
          <h3>Pay-Per-Click</h3>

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

export default PayPerClick;
