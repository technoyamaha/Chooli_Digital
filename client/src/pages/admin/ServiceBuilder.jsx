import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useParams } from "react-router-dom";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import styles from "./ServiceBuilder.module.css";
import serviceChildPageService from "../../services/serviceChildPageService";
import uploadService from "../../services/uploadService";
import pageService from "../../services/pageService";

import Alert from "../../components/common/Alert";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const DynamicCardEditorRow = React.memo(function DynamicCardEditorRow({
  card,
  index,
  label = "Card",
  titlePlaceholder = "",
  onTitleChange,
  onDescriptionChange,
  onDelete,
  handleQuillImageUpload,
  quillFormats,
  quillTitleModules,
  addApiBaseToHtmlImages,
  stripApiBaseFromHtml,
  styles,
  titleAsQuill = true,
}) {
  const descriptionRef = useRef(null);

  const descriptionModules = useMemo(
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
      <div
        className={`${styles.formGroup} ${titleAsQuill ? styles.titleEditor : ""}`}
      >
        <label>{label} Title</label>

        {titleAsQuill ? (
          <ReactQuill
            theme="snow"
            value={card.title || ""}
            onChange={(value) => onTitleChange(index, value)}
            formats={quillFormats}
            modules={quillTitleModules}
            placeholder={titlePlaceholder}
          />
        ) : (
          <input
            type="text"
            value={card.title || ""}
            onChange={(e) => onTitleChange(index, e.target.value)}
            placeholder={titlePlaceholder}
          />
        )}
      </div>

      <div className={styles.formGroup}>
        <label>{label} Description</label>
        <ReactQuill
          ref={descriptionRef}
          theme="snow"
          value={addApiBaseToHtmlImages(card.description || "")}
          onChange={(value) =>
            onDescriptionChange(index, stripApiBaseFromHtml(value))
          }
          modules={descriptionModules}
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

const SubServiceBuilder = () => {
  const createCardItem = () => ({
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
    title: "",
    description: "",
  });

  const createFaqItem = () => ({
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
    question: "",
    answer: "",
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

  // SECTION 2 — Why Choose US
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

  const [whyChooseImagePreview, setWhyChooseImagePreview] = useState("");

  // SECTION 3 — Full-Service
  const [servicesGridSection, setServicesGridSection] = useState({
    section_title: "",
    section_description: "",
  });

  const [serviceCards, setServiceCards] = useState([]);

  //   Section 4 Benefits Section
  const [benefitsSection, setBenefitsSection] = useState({
    section_title: "",
  });

  const [benefitCards, setBenefitCards] = useState([]);

  //   Section 5 CTA Section
  const [ctaSection, setCtaSection] = useState({
    section_title: "",
    section_description: "",
    button_text: "",
    button_url: "",
  });

  // WEB DEV EXTRA SECTIONS
  const [webTextBlock, setWebTextBlock] = useState({ title: "", description: "" });
  const [webStrategySection, setWebStrategySection] = useState({ title: "", left_description: "", right_points: "" });
  const [webStaticCards, setWebStaticCards] = useState([]);
  const [webCampaignsSection, setWebCampaignsSection] = useState({ title: "", description: "", image: "", points: "", bottom_description: "" });
  const [webLocalSection, setWebLocalSection] = useState({ title: "", description: "", image: "" });
  const [webProcessCards, setWebProcessCards] = useState([]);
  const [webFoundationSection, setWebFoundationSection] = useState({ title: "", description: "", image: "", points: "", bottom_description: "" });
  const [webFaqSection, setWebFaqSection] = useState({ title: "Frequently Asked Questions" });
  const [webFaqItems, setWebFaqItems] = useState([]);
  const [webCampaignsImagePreview, setWebCampaignsImagePreview] = useState("");
  const [webLocalImagePreview, setWebLocalImagePreview] = useState("");
  const [webFoundationImagePreview, setWebFoundationImagePreview] = useState("");

  // Simple quill modules without image upload (no ref needed)
  const simpleQuillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: ["#F07027", "#000000", "#FFFFFF"] }],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"],
      ["clean"],
    ],
  };

  // MANUAL  SECTION
  const [manualSections, setManualSections] = useState([]);
  const [manualImagePreviews, setManualImagePreviews] = useState({});

  const [parentPageOptions, setParentPageOptions] = useState([]);

  const [currentParentPage, setCurrentParentPage] = useState(null);
  // Page Model Settings
  const [pageSettings, setPageSettings] = useState({
    status: "draft",
    noindex: false,
    menuLocation: "none",
    metaTitle: "",
    metaDescription: "",
    parentId: "",
  });

  // <---- EDITOR IMAGE HANDLING ---->
  const whyChooseDescriptionRef = useRef(null);
  const whyChooseCard1DescriptionRef = useRef(null);
  const whyChooseCard2DescriptionRef = useRef(null);
  const whyChooseCard3DescriptionRef = useRef(null);
  const servicesGridDescriptionRef = useRef(null);
  const ctaDescriptionRef = useRef(null);

  const manualSectionDescriptionRefs = useRef([]);
  // <---- EDITOR IMAGE HANDLING END HERE---->

  // <---- HELPER FOR IMAGE UPLOAD ---->

  const whyChooseDescriptionModules = useMemo(
    () => getQuillModules(whyChooseDescriptionRef),
    [],
  );

  const whyChooseCard1DescriptionModules = useMemo(
    () => getQuillModules(whyChooseCard1DescriptionRef),
    [],
  );

  const whyChooseCard2DescriptionModules = useMemo(
    () => getQuillModules(whyChooseCard2DescriptionRef),
    [],
  );

  const whyChooseCard3DescriptionModules = useMemo(
    () => getQuillModules(whyChooseCard3DescriptionRef),
    [],
  );

  const servicesGridDescriptionModules = useMemo(
    () => getQuillModules(servicesGridDescriptionRef),
    [],
  );

  const ctaDescriptionModules = useMemo(
    () => getQuillModules(ctaDescriptionRef),
    [],
  );

  // <---- HELPER FOR IMAGE UPLOAD END HERE ---->

  const [pageId, setPageId] = useState(null);

  const { slug } = useParams();

  // page Ttile
  const pageTitle =
    slug
      ?.split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ") || "";

  useEffect(() => {
    if (slug) {
      fetchSubServiceChildPage();
    }
  }, [slug]);

  const fetchSubServiceChildPage = async () => {
    try {
      const res = await serviceChildPageService.getServicePage(slug);
      const sections = res.data?.data || [];

      const hero = sections.find((s) => s.section_key === "hero_section");

      if (hero) {
        const fields = {};
        hero.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setHeroSection((prev) => ({ ...prev, ...fields }));
      }
      // SECTION 2 — Why Choose US
      const whyChoose = sections.find(
        (s) => s.section_key === "why_choose_section",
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
        (s) => s.section_key === "services_grid_section",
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
        setServiceCards(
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
      // MANUAL SECTION
      const customManualSections = sections
        .filter((s) => s.section_key.startsWith("manual_section_"))
        .sort((a, b) => a.sort_order - b.sort_order);

      if (customManualSections.length) {
        const parsedManualSections = customManualSections.map((section) => {
          const fields = {
            section_key: section.section_key,
            main_title: "",
            sub_title: "",
            left_image: "",
            right_image: "",
            left_title: "",
            left_description: "",
            right_title: "",
            right_description: "",
            bottom_description: "",
          };

          section.fields.forEach((f) => {
            fields[f.field_key] = f.field_value;
          });

          return fields;
        });

        setManualSections(parsedManualSections);
      } else {
        setManualSections([]);
      }

      //   Section 5 = Benefits Section
      const benefits = sections.find(
        (s) => s.section_key === "benefits_section",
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
        setBenefitCards(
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
      //   Section 6 = CTA Section
      const cta = sections.find((s) => s.section_key === "cta_section");
      if (cta) {
        const fields = {};
        cta.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });
        setCtaSection((prev) => ({ ...prev, ...fields }));
      }

      // WEB DEV EXTRA SECTIONS
      const loadSection = (key, setter) => {
        const sec = sections.find(s => s.section_key === key);
        if (sec) {
          const fields = {};
          sec.fields.forEach(f => { fields[f.field_key] = f.field_value; });
          setter(prev => ({ ...prev, ...fields }));
        }
      };
      loadSection('web_text_block', setWebTextBlock);
      loadSection('web_strategy_section', setWebStrategySection);
      loadSection('web_campaigns_section', setWebCampaignsSection);
      loadSection('web_local_section', setWebLocalSection);
      loadSection('web_foundation_section', setWebFoundationSection);
      loadSection('web_faq_section', setWebFaqSection);

      // web static cards
      const webStaticCardsData = sections.find(s => s.section_key === 'web_static_cards');
      if (webStaticCardsData) {
        const tempCards = {};
        webStaticCardsData.fields.forEach(f => {
          const match = f.field_key.match(/card_(\d+)_(.+)/);
          if (!match) return;
          if (!tempCards[match[1]]) tempCards[match[1]] = {};
          tempCards[match[1]][match[2]] = f.field_value;
        });
        setWebStaticCards(Object.values(tempCards).map(c => ({ id: crypto.randomUUID?.() || Date.now(), title: c.title || '', description: c.description || '' })));
      }

      // web process cards
      const webProcessData = sections.find(s => s.section_key === 'web_process_section');
      if (webProcessData) {
        const tempCards = {};
        webProcessData.fields.forEach(f => {
          const match = f.field_key.match(/card_(\d+)_(.+)/);
          if (!match) return;
          if (!tempCards[match[1]]) tempCards[match[1]] = {};
          tempCards[match[1]][match[2]] = f.field_value;
        });
        setWebProcessCards(Object.values(tempCards).map(c => ({ id: crypto.randomUUID?.() || Date.now(), title: c.title || '', description: c.description || '' })));
      }

      const webFaqData = sections.find(s => s.section_key === 'web_faq_section');
      if (webFaqData) {
        const faqField = webFaqData.fields.find(f => f.field_key === 'faq_items');
        if (faqField?.field_value) {
          try {
            const parsed = typeof faqField.field_value === 'string'
              ? JSON.parse(faqField.field_value)
              : faqField.field_value;
            setWebFaqItems(Array.isArray(parsed) ? parsed : []);
          } catch {
            setWebFaqItems([]);
          }
        }
      }
      const pageRes = await pageService.getAllPages({
        page: 1,
        limit: 1,
        slug,
      });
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
          noindex: Boolean(page.noindex),
          menuLocation: page.menuLocation || "none",
          metaTitle: page.metaTitle || "",
          metaDescription: page.metaDescription || "",
          parentId: page.parentId || parentOptionsRes?.currentParentId || "",
        });
      }
    } catch (error) {
      console.error(`Failed to fetch ${slug} page:`, error);
    }
  };

  // HELPER FOR IMAGE
  const stripApiBaseFromHtml = (html) => {
    if (!html || typeof html !== "string") return html;
    return html.replaceAll(`${API_BASE}/uploads/`, "/uploads/");
  };

  const addApiBaseToHtmlImages = (html) => {
    if (!html || typeof html !== "string") return html;

    return html.replaceAll('src="/uploads/', `src="${API_BASE}/uploads/`);
  };

  // <--- HELPER FOR IMAGE END HERE  ---->
  const handleSubmit = async () => {
    try {
      setLoading(true);
      const serviceCardsData = {};

      serviceCards.forEach((card, i) => {
        const index = i + 1;
        serviceCardsData[`card_${index}_title`] = card.title || "";
        serviceCardsData[`card_${index}_description`] = stripApiBaseFromHtml(
          card.description || "",
        );
      });

      // MANUAL SECTION
      const manualSectionsData = {};

      manualSections.forEach((section, i) => {
        const sectionIndex = i + 1;

        manualSectionsData[`manual_section_${sectionIndex}`] = {
          main_title: section.main_title || "",
          sub_title: section.sub_title || "",
          left_image: section.left_image || "",
          right_image: section.right_image || "",
          left_title: section.left_title || "",
          left_description: stripApiBaseFromHtml(
            section.left_description || "",
          ),
          right_title: section.right_title || "",
          right_description: stripApiBaseFromHtml(
            section.right_description || "",
          ),
          bottom_description: stripApiBaseFromHtml(
            section.bottom_description || "",
          ),
        };
      });

      //   Section 5 = Benefits Section
      const benefitCardsData = {};
      benefitCards.forEach((card, i) => {
        const index = i + 1;
        benefitCardsData[`card_${index}_title`] = card.title || "";
        benefitCardsData[`card_${index}_description`] = stripApiBaseFromHtml(
          card.description || "",
        );
      });

      const payload = {
        hero_section: {
          section_title: heroSection.section_title || "",
        },

        why_choose_section: {
          section_image: whyChooseSection.section_image || "",
          section_title: whyChooseSection.section_title || "",
          section_description: stripApiBaseFromHtml(
            whyChooseSection.section_description || "",
          ),

          card_1_title: whyChooseSection.card_1_title || "",
          card_1_description: stripApiBaseFromHtml(
            whyChooseSection.card_1_description || "",
          ),
          card_2_title: whyChooseSection.card_2_title || "",
          card_2_description: stripApiBaseFromHtml(
            whyChooseSection.card_2_description || "",
          ),
          card_3_title: whyChooseSection.card_3_title || "",
          card_3_description: stripApiBaseFromHtml(
            whyChooseSection.card_3_description || "",
          ),
        },

        web_text_block: {
          title: webTextBlock.title || "",
          description: stripApiBaseFromHtml(webTextBlock.description || ""),
        },
        web_strategy_section: {
          title: webStrategySection.title || "",
          left_description: stripApiBaseFromHtml(webStrategySection.left_description || ""),
          right_points: webStrategySection.right_points || "",
        },
        services_grid_section: {
          section_title: servicesGridSection.section_title || "",
          section_description: servicesGridSection.section_description || "",
          ...serviceCardsData,
        },
        web_static_cards: Object.fromEntries(
          webStaticCards.flatMap((c, i) => [
            [`card_${i+1}_title`, c.title || ""],
            [`card_${i+1}_description`, stripApiBaseFromHtml(c.description || "")],
          ])
        ),
        web_campaigns_section: {
          title: webCampaignsSection.title || "",
          description: stripApiBaseFromHtml(webCampaignsSection.description || ""),
          image: webCampaignsSection.image || "",
          points: webCampaignsSection.points || "",
          bottom_description: stripApiBaseFromHtml(webCampaignsSection.bottom_description || ""),
        },
        web_local_section: {
          title: webLocalSection.title || "",
          description: stripApiBaseFromHtml(webLocalSection.description || ""),
          image: webLocalSection.image || "",
        },
        benefits_section: {
          section_title: benefitsSection.section_title || "",
          ...benefitCardsData,
        },
        web_process_section: Object.fromEntries(
          webProcessCards.flatMap((c, i) => [
            [`card_${i+1}_title`, c.title || ""],
            [`card_${i+1}_description`, stripApiBaseFromHtml(c.description || "")],
          ])
        ),
        web_foundation_section: {
          title: webFoundationSection.title || "",
          description: stripApiBaseFromHtml(webFoundationSection.description || ""),
          image: webFoundationSection.image || "",
          points: webFoundationSection.points || "",
          bottom_description: stripApiBaseFromHtml(webFoundationSection.bottom_description || ""),
        },
        web_faq_section: {
          title: webFaqSection.title || "Frequently Asked Questions",
          faq_items: JSON.stringify(webFaqItems),
        },

        // MANUAL SECTION/
        ...manualSectionsData,

        cta_section: {
          section_title: ctaSection.section_title || "",
          section_description: stripApiBaseFromHtml(
            ctaSection.section_description || "",
          ),
          button_text: ctaSection.button_text || "",
          button_url: ctaSection.button_url || "",
        },
      };

      await serviceChildPageService.saveServicePage(slug, payload);

      if (pageId) {
        await pageService.updatePage(pageId, {
          status: pageSettings.status,
          noindex: pageSettings.noindex,
          menuLocation: pageSettings.menuLocation,
          metaTitle: pageSettings.metaTitle,
          metaDescription: pageSettings.metaDescription,
          parentId: pageSettings.parentId || null,
        });
      }
      setAlert({
        show: true,
        type: "success",
        message: `${pageTitle} Page Saved!`,
      });
    } catch (error) {
      console.error("Save failed:", error);
      setAlert({
        show: true,
        type: "error",
        message: `Failed to save ${pageTitle} Page`,
      });
    } finally {
      setLoading(false);
    }
  };

  //   Helper Methods
  const addServiceCard = () => {
    setServiceCards((prev) => [...prev, createCardItem()]);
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
    setBenefitCards((prev) => [...prev, createCardItem()]);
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

  const addWebFaq = () => {
    setWebFaqItems((prev) => [...prev, createFaqItem()]);
  };

  const deleteWebFaq = (index) => {
    setWebFaqItems((prev) => prev.filter((_, i) => i !== index));
  };

  const updateWebFaq = (index, key, value) => {
    setWebFaqItems((prev) =>
      prev.map((faq, i) => (i === index ? { ...faq, [key]: value } : faq)),
    );
  };

  // MANUAL SECTION

  const addManualSection = () => {
    setManualSections((prev) => [
      ...prev,
      {
        main_title: "",
        sub_title: "",
        left_image: "",
        right_image: "",
        left_title: "",
        left_description: "",
        right_title: "",
        right_description: "",
        bottom_description: "",
      },
    ]);
  };

  const deleteManualSection = (index) => {
    setManualSections((prev) => prev.filter((_, i) => i !== index));

    setManualImagePreviews((prev) => {
      const updated = { ...prev };
      delete updated[`left_${index}`];
      delete updated[`right_${index}`];
      return updated;
    });
  };

  const updateManualSection = (index, key, value) => {
    setManualSections((prev) =>
      prev.map((section, i) =>
        i === index ? { ...section, [key]: value } : section,
      ),
    );
  };

  const handleManualSectionImageUpload = async (index, side, file) => {
    if (!file) return;

    const preview = URL.createObjectURL(file);
    const previewKey = `${side}_${index}`;

    setManualImagePreviews((prev) => ({
      ...prev,
      [previewKey]: preview,
    }));

    try {
      const uploadedPath = await uploadService.uploadImage(file);

      updateManualSection(
        index,
        side === "left" ? "left_image" : "right_image",
        uploadedPath,
      );
    } catch (error) {
      console.error(`${side} image upload failed:`, error);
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
              onClose={() => setAlert({ ...alert, show: false })}
            />
          )}

          <div className={styles.header}>
            <h2>{pageTitle} Page Builder</h2>

            <button onClick={handleSubmit} className={styles.saveBtn}>
              {loading ? "Saving..." : "Save Page"}
            </button>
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
                    ref={whyChooseDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      whyChooseSection.section_description,
                    )}
                    onChange={(value) =>
                      setWhyChooseSection((prev) => ({
                        ...prev,
                        section_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    modules={whyChooseDescriptionModules}
                    formats={quillFormats}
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
                  ref={whyChooseCard1DescriptionRef}
                  theme="snow"
                  value={addApiBaseToHtmlImages(
                    whyChooseSection.card_1_description,
                  )}
                  onChange={(value) =>
                    setWhyChooseSection((prev) => ({
                      ...prev,
                      card_1_description: stripApiBaseFromHtml(value),
                    }))
                  }
                  modules={whyChooseCard1DescriptionModules}
                  formats={quillFormats}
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
                  ref={whyChooseCard2DescriptionRef}
                  theme="snow"
                  value={addApiBaseToHtmlImages(
                    whyChooseSection.card_2_description,
                  )}
                  onChange={(value) =>
                    setWhyChooseSection((prev) => ({
                      ...prev,
                      card_2_description: stripApiBaseFromHtml(value),
                    }))
                  }
                  modules={whyChooseCard2DescriptionModules}
                  formats={quillFormats}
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
                  ref={whyChooseCard3DescriptionRef}
                  theme="snow"
                  value={addApiBaseToHtmlImages(
                    whyChooseSection.card_3_description,
                  )}
                  onChange={(value) =>
                    setWhyChooseSection((prev) => ({
                      ...prev,
                      card_3_description: stripApiBaseFromHtml(value),
                    }))
                  }
                  modules={whyChooseCard3DescriptionModules}
                  formats={quillFormats}
                />
              </div>
            </div>
          </div>

          {/* WEB DEV EXTRA SECTIONS */}
          <div className={styles.sectionCard}>
            <h3>Section — Websites Built to Help Your Business Grow</h3>
            <div className={styles.formGroup}>
              <label>Title</label>
              <input type="text" value={webTextBlock.title} onChange={e => setWebTextBlock(p => ({...p, title: e.target.value}))} placeholder="Websites Built to Help Your Business Grow" />
            </div>
            <div className={styles.formGroup}>
              <label>Description</label>
              <ReactQuill theme="snow" value={addApiBaseToHtmlImages(webTextBlock.description)} onChange={v => setWebTextBlock(p => ({...p, description: stripApiBaseFromHtml(v)}))} modules={simpleQuillModules} formats={quillFormats} />
            </div>
          </div>

          <div className={styles.sectionCard}>
            <h3>Section — Website Design That Looks Good and Works Hard</h3>
            <div className={styles.formGroup}>
              <label>Title</label>
              <input type="text" value={webStrategySection.title} onChange={e => setWebStrategySection(p => ({...p, title: e.target.value}))} placeholder="Website Design That Looks Good and Works Hard" />
            </div>
            <div className={styles.formGroup}>
              <label>Left Description</label>
              <ReactQuill theme="snow" value={addApiBaseToHtmlImages(webStrategySection.left_description)} onChange={v => setWebStrategySection(p => ({...p, left_description: stripApiBaseFromHtml(v)}))} modules={simpleQuillModules} formats={quillFormats} />
            </div>
            <div className={styles.formGroup}>
              <label>Right Bullet Points (one per line)</label>
              <textarea rows="6" value={webStrategySection.right_points} onChange={e => setWebStrategySection(p => ({...p, right_points: e.target.value}))} placeholder="Clear messaging&#10;Clean page layouts&#10;Mobile-friendly design" className={styles.textarea} />
              <small style={{color:'#888',fontSize:'12px'}}>One point per line</small>
            </div>
          </div>

          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section — Full-Service {pageTitle}</h3>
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
                placeholder={`Full-Service ${pageTitle}`}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Section Description</label>
              <ReactQuill
                ref={servicesGridDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  servicesGridSection.section_description,
                )}
                onChange={(value) =>
                  setServicesGridSection((prev) => ({
                    ...prev,
                    section_description: stripApiBaseFromHtml(value),
                  }))
                }
                modules={servicesGridDescriptionModules}
                formats={quillFormats}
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
              <DynamicCardEditorRow
                key={card.id}
                card={card}
                index={index}
                label="Card"
                titlePlaceholder="Responsive Design"
                onTitleChange={(i, value) =>
                  updateServiceCard(i, "title", value)
                }
                onDescriptionChange={(i, value) =>
                  updateServiceCard(i, "description", value)
                }
                onDelete={deleteServiceCard}
                handleQuillImageUpload={handleQuillImageUpload}
                quillFormats={quillFormats}
                quillTitleModules={quillTitleModules}
                addApiBaseToHtmlImages={addApiBaseToHtmlImages}
                stripApiBaseFromHtml={stripApiBaseFromHtml}
                styles={styles}
                titleAsQuill={true}
              />
            ))}
          </div>

          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section — Extra Service Cards (Website Redesigns, Landing Pages...)</h3>
              <button type="button" onClick={() => setWebStaticCards(p => [...p, {id: Date.now(), title:'', description:''}])} className={styles.addBtn}>+ Add Card</button>
            </div>
            {webStaticCards.map((card, idx) => (
              <div key={card.id} className={styles.serviceCard}>
                <div className={styles.formGroup}><label>Card Title</label><input type="text" value={card.title} onChange={e => setWebStaticCards(p => p.map((c,i) => i===idx ? {...c, title: e.target.value} : c))} /></div>
                <div className={styles.formGroup}><label>Card Description</label><ReactQuill theme="snow" value={addApiBaseToHtmlImages(card.description)} onChange={v => setWebStaticCards(p => p.map((c,i) => i===idx ? {...c, description: stripApiBaseFromHtml(v)} : c))} modules={simpleQuillModules} formats={quillFormats} /></div>
                <button type="button" className={styles.deleteBtn} onClick={() => setWebStaticCards(p => p.filter((_,i) => i!==idx))}>Delete Card</button>
              </div>
            ))}
          </div>

          <div className={styles.sectionCard}>
            <h3>Section — Why Website Strategy Matters</h3>
            <div className={styles.grid}>
              <div className={styles.imageBox}>
                <label>Section Image</label>
                <input type="file" accept="image/*" onChange={async e => { const f = e.target.files[0]; if(!f) return; setWebCampaignsImagePreview(URL.createObjectURL(f)); const p = await uploadService.uploadImage(f); setWebCampaignsSection(prev => ({...prev, image: p})); }} />
                {webCampaignsSection.image && <div className={styles.preview}><img src={webCampaignsImagePreview || `${API_BASE}${webCampaignsSection.image}`} alt="preview" /></div>}
              </div>
              <div>
                <div className={styles.formGroup}><label>Title</label><input type="text" value={webCampaignsSection.title} onChange={e => setWebCampaignsSection(p => ({...p, title: e.target.value}))} placeholder="Why Website Strategy Matters" /></div>
                <div className={styles.formGroup}><label>Description</label><ReactQuill theme="snow" value={addApiBaseToHtmlImages(webCampaignsSection.description)} onChange={v => setWebCampaignsSection(p => ({...p, description: stripApiBaseFromHtml(v)}))} modules={simpleQuillModules} formats={quillFormats} /></div>
                <div className={styles.formGroup}><label>Bullet Points (one per line)</label><textarea rows="5" value={webCampaignsSection.points} onChange={e => setWebCampaignsSection(p => ({...p, points: e.target.value}))} className={styles.textarea} /></div>
                <div className={styles.formGroup}><label>Bottom Description</label><ReactQuill theme="snow" value={addApiBaseToHtmlImages(webCampaignsSection.bottom_description)} onChange={v => setWebCampaignsSection(p => ({...p, bottom_description: stripApiBaseFromHtml(v)}))} modules={simpleQuillModules} formats={quillFormats} /></div>
              </div>
            </div>
          </div>

          <div className={styles.sectionCard}>
            <h3>Section — Built for Louisville and Southern Indiana</h3>
            <div className={styles.grid}>
              <div className={styles.imageBox}>
                <label>Section Image</label>
                <input type="file" accept="image/*" onChange={async e => { const f = e.target.files[0]; if(!f) return; setWebLocalImagePreview(URL.createObjectURL(f)); const p = await uploadService.uploadImage(f); setWebLocalSection(prev => ({...prev, image: p})); }} />
                {webLocalSection.image && <div className={styles.preview}><img src={webLocalImagePreview || `${API_BASE}${webLocalSection.image}`} alt="preview" /></div>}
              </div>
              <div>
                <div className={styles.formGroup}><label>Title</label><input type="text" value={webLocalSection.title} onChange={e => setWebLocalSection(p => ({...p, title: e.target.value}))} placeholder="Built for Louisville and Southern Indiana Businesses" /></div>
                <div className={styles.formGroup}><label>Description</label><ReactQuill theme="snow" value={addApiBaseToHtmlImages(webLocalSection.description)} onChange={v => setWebLocalSection(p => ({...p, description: stripApiBaseFromHtml(v)}))} modules={simpleQuillModules} formats={quillFormats} /></div>
              </div>
            </div>
          </div>

          {/* MANUAL CUSTOM SECTIONS */}

          {/* <div className={styles.sectionCard}>            <div className={styles.headerRow}>
              <h3>Custom Manual Sections</h3>
            </div>

            <button
              type="button"
              onClick={addManualSection}
              className={styles.addBtn}
            >
              + Add New Manual Section
            </button>

            {manualSections.map((section, index) => {
              if (!manualSectionDescriptionRefs.current[index]) {
                manualSectionDescriptionRefs.current[index] = {
                  left: React.createRef(),
                  right: React.createRef(),
                  bottom: React.createRef(),
                };
              }

              const leftDescriptionModules = getQuillModules(
                manualSectionDescriptionRefs.current[index].left,
              );

              const rightDescriptionModules = getQuillModules(
                manualSectionDescriptionRefs.current[index].right,
              );

              const bottomDescriptionModules = getQuillModules(
                manualSectionDescriptionRefs.current[index].bottom,
              );

              const leftPreviewKey = `left_${index}`;
              const rightPreviewKey = `right_${index}`;

              return (
                <div key={index} className={styles.serviceCard}>
                  <h4>Manual Section {index + 1}</h4>

                  <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                    <label>Main Header / Title</label>
                    <ReactQuill
                      theme="snow"
                      value={section.main_title || ""}
                      onChange={(value) =>
                        updateManualSection(index, "main_title", value)
                      }
                      formats={quillFormats}
                      modules={quillTitleModules}
                    />
                  </div>

                  <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                    <label>Sub-Header / Sub-Title</label>
                    <ReactQuill
                      theme="snow"
                      value={section.sub_title || ""}
                      onChange={(value) =>
                        updateManualSection(index, "sub_title", value)
                      }
                      formats={quillFormats}
                      modules={quillTitleModules}
                    />
                  </div>

                  <div className={styles.grid}>
                    <div className={styles.imageBox}>
                      <label>Left Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleManualSectionImageUpload(
                            index,
                            "left",
                            e.target.files[0],
                          )
                        }
                      />

                      {section.left_image && (
                        <div className={styles.preview}>
                          <img
                            src={
                              manualImagePreviews[leftPreviewKey]
                                ? manualImagePreviews[leftPreviewKey]
                                : `${API_BASE}${section.left_image}`
                            }
                            alt="Left Preview"
                          />
                        </div>
                      )}
                    </div>

                    <div className={styles.imageBox}>
                      <label>Right Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleManualSectionImageUpload(
                            index,
                            "right",
                            e.target.files[0],
                          )
                        }
                      />

                      {section.right_image && (
                        <div className={styles.preview}>
                          <img
                            src={
                              manualImagePreviews[rightPreviewKey]
                                ? manualImagePreviews[rightPreviewKey]
                                : `${API_BASE}${section.right_image}`
                            }
                            alt="Right Preview"
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <div className={styles.grid}>
                    <div>
                      <div
                        className={`${styles.formGroup} ${styles.titleEditor}`}
                      >
                        <label>Left Title</label>
                        <ReactQuill
                          theme="snow"
                          value={section.left_title || ""}
                          onChange={(value) =>
                            updateManualSection(index, "left_title", value)
                          }
                          formats={quillFormats}
                          modules={quillTitleModules}
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label>Left Description</label>
                        <ReactQuill
                          ref={manualSectionDescriptionRefs.current[index].left}
                          theme="snow"
                          value={addApiBaseToHtmlImages(
                            section.left_description || "",
                          )}
                          onChange={(value) =>
                            updateManualSection(
                              index,
                              "left_description",
                              stripApiBaseFromHtml(value),
                            )
                          }
                          modules={leftDescriptionModules}
                          formats={quillFormats}
                        />
                      </div>
                    </div>

                    <div>
                      <div
                        className={`${styles.formGroup} ${styles.titleEditor}`}
                      >
                        <label>Right Title</label>
                        <ReactQuill
                          theme="snow"
                          value={section.right_title || ""}
                          onChange={(value) =>
                            updateManualSection(index, "right_title", value)
                          }
                          formats={quillFormats}
                          modules={quillTitleModules}
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label>Right Description</label>
                        <ReactQuill
                          ref={
                            manualSectionDescriptionRefs.current[index].right
                          }
                          theme="snow"
                          value={addApiBaseToHtmlImages(
                            section.right_description || "",
                          )}
                          onChange={(value) =>
                            updateManualSection(
                              index,
                              "right_description",
                              stripApiBaseFromHtml(value),
                            )
                          }
                          modules={rightDescriptionModules}
                          formats={quillFormats}
                        />
                      </div>
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Bottom Description</label>
                    <ReactQuill
                      ref={manualSectionDescriptionRefs.current[index].bottom}
                      theme="snow"
                      value={addApiBaseToHtmlImages(
                        section.bottom_description || "",
                      )}
                      onChange={(value) =>
                        updateManualSection(
                          index,
                          "bottom_description",
                          stripApiBaseFromHtml(value),
                        )
                      }
                      modules={bottomDescriptionModules}
                      formats={quillFormats}
                    />
                  </div>

                  <button
                    type="button"
                    className={styles.deleteBtn}
                    onClick={() => deleteManualSection(index)}
                  >
                    Delete Manual Section
                  </button>
                </div>
              );
            })}
          </div> */}

          {/* BENEFITS SECTION */}
          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section — Benefits Section</h3>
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
              <DynamicCardEditorRow
                key={card.id}
                card={card}
                index={index}
                label="Card"
                titlePlaceholder="Increase Conversions With User-Friendly Design"
                onTitleChange={(i, value) =>
                  updateBenefitCard(i, "title", value)
                }
                onDescriptionChange={(i, value) =>
                  updateBenefitCard(i, "description", value)
                }
                onDelete={deleteBenefitCard}
                handleQuillImageUpload={handleQuillImageUpload}
                quillFormats={quillFormats}
                quillTitleModules={quillTitleModules}
                addApiBaseToHtmlImages={addApiBaseToHtmlImages}
                stripApiBaseFromHtml={stripApiBaseFromHtml}
                styles={styles}
                titleAsQuill={false}
              />
            ))}
          </div>

          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section — Our Website Design and Development Process</h3>
              <button type="button" onClick={() => setWebProcessCards(p => [...p, {id: Date.now(), title:'', description:''}])} className={styles.addBtn}>+ Add Step</button>
            </div>
            {webProcessCards.map((card, idx) => (
              <div key={card.id} className={styles.serviceCard}>
                <div className={styles.formGroup}><label>Step Title</label><input type="text" value={card.title} onChange={e => setWebProcessCards(p => p.map((c,i) => i===idx ? {...c, title: e.target.value} : c))} /></div>
                <div className={styles.formGroup}><label>Step Description</label><ReactQuill theme="snow" value={addApiBaseToHtmlImages(card.description)} onChange={v => setWebProcessCards(p => p.map((c,i) => i===idx ? {...c, description: stripApiBaseFromHtml(v)} : c))} modules={simpleQuillModules} formats={quillFormats} /></div>
                <button type="button" className={styles.deleteBtn} onClick={() => setWebProcessCards(p => p.filter((_,i) => i!==idx))}>Delete Step</button>
              </div>
            ))}
          </div>

          <div className={styles.sectionCard}>
            <h3>Section — A Website That Supports SEO, Paid Ads, and Growth</h3>
            <div className={styles.grid}>
              <div className={styles.imageBox}>
                <label>Section Image</label>
                <input type="file" accept="image/*" onChange={async e => { const f = e.target.files[0]; if(!f) return; setWebFoundationImagePreview(URL.createObjectURL(f)); const p = await uploadService.uploadImage(f); setWebFoundationSection(prev => ({...prev, image: p})); }} />
                {webFoundationSection.image && <div className={styles.preview}><img src={webFoundationImagePreview || `${API_BASE}${webFoundationSection.image}`} alt="preview" /></div>}
              </div>
              <div>
                <div className={styles.formGroup}><label>Title</label><input type="text" value={webFoundationSection.title} onChange={e => setWebFoundationSection(p => ({...p, title: e.target.value}))} placeholder="A Website That Supports SEO, Paid Ads, and Growth" /></div>
                <div className={styles.formGroup}><label>Description</label><ReactQuill theme="snow" value={addApiBaseToHtmlImages(webFoundationSection.description)} onChange={v => setWebFoundationSection(p => ({...p, description: stripApiBaseFromHtml(v)}))} modules={simpleQuillModules} formats={quillFormats} /></div>
                <div className={styles.formGroup}><label>Bullet Points (one per line)</label><textarea rows="5" value={webFoundationSection.points} onChange={e => setWebFoundationSection(p => ({...p, points: e.target.value}))} className={styles.textarea} /></div>
                <div className={styles.formGroup}><label>Bottom Description</label><ReactQuill theme="snow" value={addApiBaseToHtmlImages(webFoundationSection.bottom_description)} onChange={v => setWebFoundationSection(p => ({...p, bottom_description: stripApiBaseFromHtml(v)}))} modules={simpleQuillModules} formats={quillFormats} /></div>
              </div>
            </div>
          </div>

          <div className={styles.sectionCard}>
            <div className={styles.headerRow}>
              <h3>Section — FAQ</h3>
              <button type="button" onClick={addWebFaq} className={styles.addBtn}>
                + Add FAQ
              </button>
            </div>

            <div className={styles.formGroup}>
              <label>FAQ Title</label>
              <input
                type="text"
                value={webFaqSection.title}
                onChange={(e) =>
                  setWebFaqSection((prev) => ({
                    ...prev,
                    title: e.target.value,
                  }))
                }
                placeholder="Frequently Asked Questions"
              />
            </div>

            {webFaqItems.map((faq, index) => (
              <div key={faq.id || index} className={styles.serviceCard}>
                <div className={styles.formGroup}>
                  <label>Question</label>
                  <input
                    type="text"
                    value={faq.question || ""}
                    onChange={(e) => updateWebFaq(index, "question", e.target.value)}
                    placeholder="Enter question..."
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Answer</label>
                  <textarea
                    rows="4"
                    value={faq.answer || ""}
                    onChange={(e) => updateWebFaq(index, "answer", e.target.value)}
                    placeholder="Enter answer..."
                    className={styles.textarea}
                  />
                </div>

                <button
                  type="button"
                  className={styles.deleteBtn}
                  onClick={() => deleteWebFaq(index)}
                >
                  Delete FAQ
                </button>
              </div>
            ))}
          </div>

          <div className={styles.sectionCard}>
            <h3>Section — CTA Section</h3>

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
                ref={ctaDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(ctaSection.section_description)}
                onChange={(value) =>
                  setCtaSection((prev) => ({
                    ...prev,
                    section_description: stripApiBaseFromHtml(value),
                  }))
                }
                modules={ctaDescriptionModules}
                formats={quillFormats}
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
            <label htmlFor="noindex"> <strong> Disable page for Google Indexing</strong></label>

          <label className={styles.checkboxLabel} htmlFor="noindex">
            <input
              id="noindex"
              type="checkbox"
              checked={pageSettings.noindex}
              onChange={(e) =>
                setPageSettings((prev) => ({
                  ...prev,
                  noindex: e.target.checked,
                }))
              }
            />
            <span>
              <strong>No index, no follow</strong>
              <small>Keep this page out of search results and prevent crawlers from following its links.</small>
            </span>
          </label>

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
          <h3>Web-Devlopment</h3>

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

export default SubServiceBuilder;
