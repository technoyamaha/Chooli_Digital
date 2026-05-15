import React, { useEffect, useMemo, useRef, useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import aboutPageService from "../../services/aboutPageService";
import styles from "./AboutUs.module.css";
import uploadService from "../../services/uploadService";
import Alert from "../../components/common/Alert";
import pageService from "../../services/pageService";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const DEFAULT_ABOUT_PAGE_BANNER = {
  page_title: "About Us",
};

const DEFAULT_WHY_CHOOLI_STORY_SECTION = {
  section_title: "<h2>Why Chooli Exists</h2>",
  section_description:
    "<p><span>Chooli</span> is a Native American word translated to mountain, or mountaintop.</p><p>That meaning matters to us because business growth is not usually a straight path. It takes strategy, patience, consistency, and a clear view of where you are trying to go.</p><p>The marketing industry has a serious problem.</p><p>Too many agencies rely on smoke and mirrors. They talk about branding, impressions, engagement, and reach. However, when business owners ask about leads, traffic, phone calls, or real revenue, the answers often become vague.</p><p>At Chooli Digital Marketing, we believe marketing should be measurable, transparent, and accountable.</p><p>If something is not helping your business get found, generate leads, or grow with more clarity, then it needs to be improved.</p><p>It is that simple.</p><p>That is why we focus on marketing strategies that can be tracked, tested, and improved over time.</p>",
};

const DEFAULT_BUSINESSES_WORK_INTRO_SECTION = {
  section_image: "/images/ppc-campaigns-img.png",
  section_image_preview: "/images/ppc-campaigns-img.png",
  section_title: "<h2>Why Businesses Work With Chooli</h2>",
  description_1:
    "<p>There are thousands of marketing agencies out there.</p><p>Most of them promise the same thing.</p><p>Chooli takes a different approach.</p>",
  bullet_box_title: "<h3>Businesses work with us because they want:</h3>",
  bullet_points:
    "<ul><li>Clear strategy instead of vague promises</li><li>Honest communication instead of confusing jargon</li><li>Real data instead of vanity metrics</li><li>Marketing that supports leads, calls, and growth</li><li>A team that explains what is happening and why</li><li>A website and marketing plan that work together</li></ul>",
  bottom_description:
    "<p>We believe business owners deserve to understand their marketing.</p><p>You should not have to guess what is being done, why it matters, or whether it is helping your business move forward.</p>",
};

const DEFAULT_LOCAL_BUSINESSES_SECTION = {
  section_image: "/images/ppc-marketing-img.png",
  section_image_preview: "/images/ppc-marketing-img.png",
  section_title:
    "<h2>Built for Louisville and Southern Indiana Businesses</h2>",
  description_1:
    "<p>Chooli Digital Marketing works with small businesses in Louisville and surrounding Southern Indiana communities.</p><p>We help businesses serving:</p>",
  bullet_points:
    "<ul><li>Louisville, KY</li><li>Jeffersonville, IN</li><li>New Albany, IN</li><li>Clarksville, IN</li><li>Sellersburg, IN</li></ul>",
  bottom_description:
    "<p>Whether you need help with search rankings, Google Maps visibility, paid advertising, or a better website, our goal is to help you create a marketing foundation that supports long-term growth.</p>",
};

const DEFAULT_READY_TO_WORK_SECTION = {
  section_title: "<h2>Ready to Work With a Legend?</h2>",
  intro_description:
    "<p>If your marketing feels confusing, expensive, or ineffective, you are not alone.</p>",
  description_1:
    "<p>However, it does not have to stay that way.</p><p>Chooli was built to help businesses cut through the noise and focus on what actually works. That means clearer strategy, better visibility, stronger websites, and marketing that connects back to real business goals.</p><p>If you are ready to bring clarity, direction, and measurable progress to your marketing, let's talk.</p><p>Just follow the footprints.</p>",
  button_text: "Contact Chooli Digital Marketing",
  button_url: "/contact",
};

const AboutUs = () => {
  const [alert, setAlert] = useState({
    show: false,
    type: "success",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // SideBar States's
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

  // Page Banner
  const [pageBanner, setPageBanner] = useState(DEFAULT_ABOUT_PAGE_BANNER);

  // Section 1 — About Us Hero
  const [aboutHero, setAboutHero] = useState({
    about_title: "",
    about_description: "",
  });

  // Section 2 — Message From Bigfoot
  const [messageFromBigfootSection, setMessageFromBigfootSection] = useState({
    section_image: "",
    section_image_preview: "",
    section_title: "",
    description_1: "",
    description_2: "",
    description_3: "",
    description_4: "",
    description_5: "",
    description_6: "",
    description_7: "",
  });

  // Section 3 — Why Chooli Exists Story
  const [whyChooliStorySection, setWhyChooliStorySection] = useState(
    DEFAULT_WHY_CHOOLI_STORY_SECTION,
  );

  // Section 4 — Why Chooli Exists Details
  const [whyChooliExistsSection, setWhyChooliExistsSection] = useState({
    section_title: "",
    section_subtitle: "",
    intro_description_1: "",
    intro_description_2: "",
    right_description_1: "",
    right_description_2: "",
    bullet_box_title: "",
    bullet_points: "",
    bottom_description_1: "",
    bottom_description_2: "",
    section_image: "",
    section_image_preview: "",
  });

  // Section 5 — The Nerds Behind the Legend
  const [nerdsBehindLegendSection, setNerdsBehindLegendSection] = useState({
    section_title: "",
    section_subtitle: "",
    intro_description: "",
    bullet_box_title: "",
    bullet_points: "",
    bottom_description_1: "",
    bottom_description_2: "",
    bottom_description_3: "",
    section_image: "",
    section_image_preview: "",
  });

  // Section 6 — What We Actually Do
  const [whatWeActuallyDoSection, setWhatWeActuallyDoSection] = useState({
    section_title: "",
    section_subtitle: "",
    card_1_title: "",
    card_1_description: "",
    card_2_title: "",
    card_2_description: "",
    card_3_title: "",
    card_3_description: "",
    card_4_title: "",
    card_4_description: "",
    bottom_description: "",
  });

  // Section 7 — Why Businesses Work With Chooli Intro
  const [businessesWorkIntroSection, setBusinessesWorkIntroSection] =
    useState(DEFAULT_BUSINESSES_WORK_INTRO_SECTION);

  // Section 8 — Why Businesses Work With Chooli Details
  const [
    whyBusinessesWorkWithChooliSection,
    setWhyBusinessesWorkWithChooliSection,
  ] = useState({
    section_title: "",
    description_1: "",
    description_2: "",
    description_3: "",
    bullet_box_title: "",
    bullet_points: "",
    bottom_description: "",
    section_image: "",
    section_image_preview: "",
  });

  // Section 9 — Built for Louisville and Southern Indiana Businesses
  const [localBusinessesSection, setLocalBusinessesSection] = useState(
    DEFAULT_LOCAL_BUSINESSES_SECTION,
  );

  // Section 10 — Ready to Work With a Legend
  const [readyToWorkWithLegendSection, setReadyToWorkWithLegendSection] =
    useState({
      ...DEFAULT_READY_TO_WORK_SECTION,
      section_image: "",
      section_image_preview: "",
      description_2: "",
      description_3: "",
      description_4: "",
      description_5: "",
    });

  // Refs for editors
  const bigfootDescription1Ref = useRef(null);
  const nerdsIntroDescriptionRef = useRef(null);
  const nerdsBulletPointsRef = useRef(null);
  const nerdsBottomDescription1Ref = useRef(null);
  const whyChooliIntroDescription1Ref = useRef(null);
  const whyChooliRightDescription1Ref = useRef(null);
  const whyChooliBulletPointsRef = useRef(null);
  const whyChooliBottomDescription1Ref = useRef(null);
  const whatWeActuallyDoSubtitleRef = useRef(null);
  const whatWeActuallyDoCard1DescriptionRef = useRef(null);
  const whatWeActuallyDoCard2DescriptionRef = useRef(null);
  const whatWeActuallyDoCard3DescriptionRef = useRef(null);
  const whatWeActuallyDoCard4DescriptionRef = useRef(null);
  const whatWeActuallyDoBottomDescriptionRef = useRef(null);
  const whyBusinessesDescription1Ref = useRef(null);
  const whyBusinessesBulletPointsRef = useRef(null);
  const whyBusinessesBottomDescriptionRef = useRef(null);
  const readyLegendDescription1Ref = useRef(null);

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

  const getSectionFields = (sections, sectionKey) => {
    const section = sections.find((s) => s.section_key === sectionKey);

    if (!section) return null;

    return section.fields.reduce((fields, field) => {
      fields[field.field_key] = field.field_value;
      return fields;
    }, {});
  };

  const getPreviewSrc = (imageValue) => {
    if (!imageValue) return "";
    return imageValue.startsWith("/uploads") ? `${API_BASE}${imageValue}` : imageValue;
  };

  const handleSectionImageUpload = async (event, setter) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const preview = URL.createObjectURL(file);

    setter((prev) => ({
      ...prev,
      section_image_preview: preview,
    }));

    try {
      const uploadedPath = await uploadService.uploadImage(file);

      setter((prev) => ({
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
  };

  const quillTitleModules = {
    toolbar: [
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      ["bold", "italic", "underline"],
      [{ color: ["#F07027", "#000000", "#FFFFFF"] }],
      ["clean"],
    ],
  };

  const simpleQuillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [
        { color: ["#F07027", "#000000", "#FFFFFF"] },
        { background: ["#F07027", "#000000", "#FFFFFF"] },
      ],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"],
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

  const bigfootDescription1Modules = useMemo(
    () => getQuillModules(bigfootDescription1Ref),
    [],
  );

  const nerdsIntroDescriptionModules = useMemo(
    () => getQuillModules(nerdsIntroDescriptionRef),
    [],
  );

  const nerdsBulletPointsModules = useMemo(
    () => getQuillModules(nerdsBulletPointsRef),
    [],
  );

  const nerdsBottomDescription1Modules = useMemo(
    () => getQuillModules(nerdsBottomDescription1Ref),
    [],
  );

  const whyChooliIntroDescription1Modules = useMemo(
    () => getQuillModules(whyChooliIntroDescription1Ref),
    [],
  );

  const whyChooliRightDescription1Modules = useMemo(
    () => getQuillModules(whyChooliRightDescription1Ref),
    [],
  );

  const whyChooliBulletPointsModules = useMemo(
    () => getQuillModules(whyChooliBulletPointsRef),
    [],
  );

  const whyChooliBottomDescription1Modules = useMemo(
    () => getQuillModules(whyChooliBottomDescription1Ref),
    [],
  );

  const whatWeActuallyDoSubtitleModules = useMemo(
    () => getQuillModules(whatWeActuallyDoSubtitleRef),
    [],
  );

  const whatWeActuallyDoCard1DescriptionModules = useMemo(
    () => getQuillModules(whatWeActuallyDoCard1DescriptionRef),
    [],
  );

  const whatWeActuallyDoCard2DescriptionModules = useMemo(
    () => getQuillModules(whatWeActuallyDoCard2DescriptionRef),
    [],
  );

  const whatWeActuallyDoCard3DescriptionModules = useMemo(
    () => getQuillModules(whatWeActuallyDoCard3DescriptionRef),
    [],
  );

  const whatWeActuallyDoCard4DescriptionModules = useMemo(
    () => getQuillModules(whatWeActuallyDoCard4DescriptionRef),
    [],
  );

  const whatWeActuallyDoBottomDescriptionModules = useMemo(
    () => getQuillModules(whatWeActuallyDoBottomDescriptionRef),
    [],
  );

  const whyBusinessesDescription1Modules = useMemo(
    () => getQuillModules(whyBusinessesDescription1Ref),
    [],
  );

  const whyBusinessesBulletPointsModules = useMemo(
    () => getQuillModules(whyBusinessesBulletPointsRef),
    [],
  );

  const whyBusinessesBottomDescriptionModules = useMemo(
    () => getQuillModules(whyBusinessesBottomDescriptionRef),
    [],
  );

  const readyLegendDescription1Modules = useMemo(
    () => getQuillModules(readyLegendDescription1Ref),
    [],
  );

  useEffect(() => {
    fetchAboutPage();
  }, []);

  const fetchAboutPage = async () => {
    try {
      const [res, pageRes] = await Promise.all([
        aboutPageService.getAboutPage(),
        pageService.getAllPagesAdmin({
          slug: "about-us",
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

      // Section 1 — About Us Hero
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

      // Section 2 — Message From Bigfoot
      const bigfootSection = sections.find(
        (s) => s.section_key === "about_message_bigfoot_section",
      );

      if (bigfootSection) {
        const fields = {};

        bigfootSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setMessageFromBigfootSection((prev) => ({
          ...prev,
          ...fields,
          section_image_preview: fields.section_image || "",
        }));
      }

      // Section 3 — Why Chooli Exists Story
      const whyChooliStoryFields = getSectionFields(
        sections,
        "about_why_chooli_story_section",
      );

      if (whyChooliStoryFields) {
        setWhyChooliStorySection((prev) => ({
          ...prev,
          ...whyChooliStoryFields,
        }));
      }

      // Section 4 — Why Chooli Exists Details
      const whyChooliSection = sections.find(
        (s) => s.section_key === "about_why_chooli_exists_section",
      );

      if (whyChooliSection) {
        const fields = {};

        whyChooliSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setWhyChooliExistsSection((prev) => ({
          ...prev,
          ...fields,
          section_image_preview: fields.section_image || "",
        }));
      }

      // Section 5 — The Nerds Behind the Legend
      const nerdsSection = sections.find(
        (s) => s.section_key === "about_nerds_behind_legend_section",
      );

      if (nerdsSection) {
        const fields = {};

        nerdsSection.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setNerdsBehindLegendSection((prev) => ({
          ...prev,
          ...fields,
          section_image_preview: fields.section_image || "",
        }));
      }

      // Section 6 — What We Actually Do
      const whatWeActuallyDo = sections.find(
        (s) => s.section_key === "about_what_we_actually_do_section",
      );

      if (whatWeActuallyDo) {
        const fields = {};

        whatWeActuallyDo.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setWhatWeActuallyDoSection((prev) => ({
          ...prev,
          ...fields,
        }));
      }

      // Section 7 — Why Businesses Work With Chooli Intro
      const businessesWorkIntroFields = getSectionFields(
        sections,
        "about_businesses_work_with_chooli_intro_section",
      );

      if (businessesWorkIntroFields) {
        setBusinessesWorkIntroSection((prev) => ({
          ...prev,
          ...businessesWorkIntroFields,
          section_image_preview:
            businessesWorkIntroFields.section_image ||
            businessesWorkIntroFields.section_image_preview ||
            prev.section_image_preview,
        }));
      }

      // Section 8 — Why Businesses Work With Chooli Details
      const whyBusinessesWorkWithChooli = sections.find(
        (s) =>
          s.section_key === "about_why_businesses_work_with_chooli_section",
      );

      if (whyBusinessesWorkWithChooli) {
        const fields = {};

        whyBusinessesWorkWithChooli.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setWhyBusinessesWorkWithChooliSection((prev) => ({
          ...prev,
          ...fields,
          section_image_preview: fields.section_image || "",
        }));
      }

      // Section 9 — Built for Louisville and Southern Indiana Businesses
      const localBusinessesFields = getSectionFields(
        sections,
        "about_local_businesses_section",
      );

      if (localBusinessesFields) {
        setLocalBusinessesSection((prev) => ({
          ...prev,
          ...localBusinessesFields,
          section_image_preview:
            localBusinessesFields.section_image ||
            localBusinessesFields.section_image_preview ||
            prev.section_image_preview,
        }));
      }

      // Section 10 — Ready to Work With a Legend
      const readyToWorkWithLegend = sections.find(
        (s) => s.section_key === "about_ready_to_work_with_legend_section",
      );

      if (readyToWorkWithLegend) {
        const fields = {};

        readyToWorkWithLegend.fields.forEach((f) => {
          fields[f.field_key] = f.field_value;
        });

        setReadyToWorkWithLegendSection((prev) => ({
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

      await aboutPageService.saveAboutPage({
        about_page_banner: {
          page_title: stripApiBaseFromHtml(pageBanner.page_title || ""),
        },
        about_hero_section: {
          ...aboutHero,
          about_description: stripApiBaseFromHtml(
            aboutHero.about_description || "",
          ),
        },
        about_message_bigfoot_section: {
          section_image: messageFromBigfootSection.section_image,
          section_title: stripApiBaseFromHtml(
            messageFromBigfootSection.section_title || "",
          ),
          description_1: stripApiBaseFromHtml(
            messageFromBigfootSection.description_1 || "",
          ),
          description_2: stripApiBaseFromHtml(
            messageFromBigfootSection.description_2 || "",
          ),
          description_3: stripApiBaseFromHtml(
            messageFromBigfootSection.description_3 || "",
          ),
          description_4: stripApiBaseFromHtml(
            messageFromBigfootSection.description_4 || "",
          ),
          description_5: stripApiBaseFromHtml(
            messageFromBigfootSection.description_5 || "",
          ),
          description_6: stripApiBaseFromHtml(
            messageFromBigfootSection.description_6 || "",
          ),
          description_7: stripApiBaseFromHtml(
            messageFromBigfootSection.description_7 || "",
          ),
        },
        about_why_chooli_story_section: {
          section_title: stripApiBaseFromHtml(
            whyChooliStorySection.section_title || "",
          ),
          section_description: stripApiBaseFromHtml(
            whyChooliStorySection.section_description || "",
          ),
        },
        about_why_chooli_exists_section: {
          section_title: stripApiBaseFromHtml(
            whyChooliExistsSection.section_title || "",
          ),
          section_subtitle: stripApiBaseFromHtml(
            whyChooliExistsSection.section_subtitle || "",
          ),
          intro_description_1: stripApiBaseFromHtml(
            whyChooliExistsSection.intro_description_1 || "",
          ),
          intro_description_2: stripApiBaseFromHtml(
            whyChooliExistsSection.intro_description_2 || "",
          ),
          right_description_1: stripApiBaseFromHtml(
            whyChooliExistsSection.right_description_1 || "",
          ),
          right_description_2: stripApiBaseFromHtml(
            whyChooliExistsSection.right_description_2 || "",
          ),
          bullet_box_title: stripApiBaseFromHtml(
            whyChooliExistsSection.bullet_box_title || "",
          ),
          bullet_points: stripApiBaseFromHtml(
            whyChooliExistsSection.bullet_points || "",
          ),
          bottom_description_1: stripApiBaseFromHtml(
            whyChooliExistsSection.bottom_description_1 || "",
          ),
          bottom_description_2: stripApiBaseFromHtml(
            whyChooliExistsSection.bottom_description_2 || "",
          ),
          section_image: whyChooliExistsSection.section_image,
        },
        about_nerds_behind_legend_section: {
          section_title: stripApiBaseFromHtml(
            nerdsBehindLegendSection.section_title || "",
          ),
          section_subtitle: stripApiBaseFromHtml(
            nerdsBehindLegendSection.section_subtitle || "",
          ),
          intro_description: stripApiBaseFromHtml(
            nerdsBehindLegendSection.intro_description || "",
          ),
          bullet_box_title: stripApiBaseFromHtml(
            nerdsBehindLegendSection.bullet_box_title || "",
          ),
          bullet_points: stripApiBaseFromHtml(
            nerdsBehindLegendSection.bullet_points || "",
          ),
          bottom_description_1: stripApiBaseFromHtml(
            nerdsBehindLegendSection.bottom_description_1 || "",
          ),
          bottom_description_2: stripApiBaseFromHtml(
            nerdsBehindLegendSection.bottom_description_2 || "",
          ),
          bottom_description_3: stripApiBaseFromHtml(
            nerdsBehindLegendSection.bottom_description_3 || "",
          ),
          section_image: nerdsBehindLegendSection.section_image,
        },
        about_what_we_actually_do_section: {
          section_title: stripApiBaseFromHtml(
            whatWeActuallyDoSection.section_title || "",
          ),
          section_subtitle: stripApiBaseFromHtml(
            whatWeActuallyDoSection.section_subtitle || "",
          ),
          card_1_title: stripApiBaseFromHtml(
            whatWeActuallyDoSection.card_1_title || "",
          ),
          card_1_description: stripApiBaseFromHtml(
            whatWeActuallyDoSection.card_1_description || "",
          ),
          card_2_title: stripApiBaseFromHtml(
            whatWeActuallyDoSection.card_2_title || "",
          ),
          card_2_description: stripApiBaseFromHtml(
            whatWeActuallyDoSection.card_2_description || "",
          ),
          card_3_title: stripApiBaseFromHtml(
            whatWeActuallyDoSection.card_3_title || "",
          ),
          card_3_description: stripApiBaseFromHtml(
            whatWeActuallyDoSection.card_3_description || "",
          ),
          card_4_title: stripApiBaseFromHtml(
            whatWeActuallyDoSection.card_4_title || "",
          ),
          card_4_description: stripApiBaseFromHtml(
            whatWeActuallyDoSection.card_4_description || "",
          ),
          bottom_description: stripApiBaseFromHtml(
            whatWeActuallyDoSection.bottom_description || "",
          ),
        },
        about_businesses_work_with_chooli_intro_section: {
          section_image: businessesWorkIntroSection.section_image || "",
          section_title: stripApiBaseFromHtml(
            businessesWorkIntroSection.section_title || "",
          ),
          description_1: stripApiBaseFromHtml(
            businessesWorkIntroSection.description_1 || "",
          ),
          bullet_box_title: stripApiBaseFromHtml(
            businessesWorkIntroSection.bullet_box_title || "",
          ),
          bullet_points: stripApiBaseFromHtml(
            businessesWorkIntroSection.bullet_points || "",
          ),
          bottom_description: stripApiBaseFromHtml(
            businessesWorkIntroSection.bottom_description || "",
          ),
        },
        about_why_businesses_work_with_chooli_section: {
          section_title: stripApiBaseFromHtml(
            whyBusinessesWorkWithChooliSection.section_title || "",
          ),
          description_1: stripApiBaseFromHtml(
            whyBusinessesWorkWithChooliSection.description_1 || "",
          ),
          description_2: stripApiBaseFromHtml(
            whyBusinessesWorkWithChooliSection.description_2 || "",
          ),
          description_3: stripApiBaseFromHtml(
            whyBusinessesWorkWithChooliSection.description_3 || "",
          ),
          bullet_box_title: stripApiBaseFromHtml(
            whyBusinessesWorkWithChooliSection.bullet_box_title || "",
          ),
          bullet_points: stripApiBaseFromHtml(
            whyBusinessesWorkWithChooliSection.bullet_points || "",
          ),
          bottom_description: stripApiBaseFromHtml(
            whyBusinessesWorkWithChooliSection.bottom_description || "",
          ),
          section_image: whyBusinessesWorkWithChooliSection.section_image,
        },
        about_local_businesses_section: {
          section_image: localBusinessesSection.section_image || "",
          section_title: stripApiBaseFromHtml(
            localBusinessesSection.section_title || "",
          ),
          description_1: stripApiBaseFromHtml(
            localBusinessesSection.description_1 || "",
          ),
          bullet_points: stripApiBaseFromHtml(
            localBusinessesSection.bullet_points || "",
          ),
          bottom_description: stripApiBaseFromHtml(
            localBusinessesSection.bottom_description || "",
          ),
        },
        about_ready_to_work_with_legend_section: {
          section_title: stripApiBaseFromHtml(
            readyToWorkWithLegendSection.section_title || "",
          ),
          intro_description: stripApiBaseFromHtml(
            readyToWorkWithLegendSection.intro_description || "",
          ),
          description_1: stripApiBaseFromHtml(
            readyToWorkWithLegendSection.description_1 || "",
          ),
          description_2: stripApiBaseFromHtml(
            readyToWorkWithLegendSection.description_2 || "",
          ),
          description_3: stripApiBaseFromHtml(
            readyToWorkWithLegendSection.description_3 || "",
          ),
          description_4: stripApiBaseFromHtml(
            readyToWorkWithLegendSection.description_4 || "",
          ),
          description_5: stripApiBaseFromHtml(
            readyToWorkWithLegendSection.description_5 || "",
          ),
          button_text: readyToWorkWithLegendSection.button_text || "",
          button_url: readyToWorkWithLegendSection.button_url || "",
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

      await fetchAboutPage();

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
        <h2>About Us Page Builder</h2>

        <button onClick={handleSubmit} className={styles.saveBtn}>
          {loading ? "Saving..." : "Save Page"}
        </button>
      </div>

      <div className={styles.pageLayout}>
        <div className={styles.mainContent}>
          {/* PAGE BANNER */}
          <div className={styles.sectionCard}>
            <h3>Page Banner</h3>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Banner Title</label>

              <ReactQuill
                theme="snow"
                value={pageBanner.page_title}
                onChange={(value) =>
                  setPageBanner((prev) => ({
                    ...prev,
                    page_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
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
          </div>

          {/* SECTION 2 — MESSAGE FROM BIGFOOT */}
          <div className={styles.sectionCard}>
            <h3>Section 2 — Message From Bigfoot</h3>

            <div className={styles.grid}>
              {/* LEFT IMAGE */}
              <div className={styles.imageBox}>
                <label>Section Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;

                    const preview = URL.createObjectURL(file);

                    setMessageFromBigfootSection((prev) => ({
                      ...prev,
                      section_image_preview: preview,
                    }));

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setMessageFromBigfootSection((prev) => ({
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

                {messageFromBigfootSection.section_image_preview && (
                  <div className={styles.preview}>
                    <img
                      src={
                        messageFromBigfootSection.section_image_preview.startsWith(
                          "/uploads",
                        )
                          ? `${API_BASE}${messageFromBigfootSection.section_image_preview}`
                          : messageFromBigfootSection.section_image_preview
                      }
                      alt="Message from Bigfoot preview"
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
                    value={messageFromBigfootSection.section_title}
                    onChange={(value) =>
                      setMessageFromBigfootSection((prev) => ({
                        ...prev,
                        section_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Description 1</label>
                  <ReactQuill
                    ref={bigfootDescription1Ref}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      messageFromBigfootSection.description_1,
                    )}
                    onChange={(value) =>
                      setMessageFromBigfootSection((prev) => ({
                        ...prev,
                        description_1: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={bigfootDescription1Modules}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3 — WHY CHOOLI EXISTS STORY */}
          <div className={styles.sectionCard}>
            <h3>Section 3 — Why Chooli Exists Story</h3>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>

              <ReactQuill
                theme="snow"
                value={whyChooliStorySection.section_title}
                onChange={(value) =>
                  setWhyChooliStorySection((prev) => ({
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
                value={addApiBaseToHtmlImages(
                  whyChooliStorySection.section_description,
                )}
                onChange={(value) =>
                  setWhyChooliStorySection((prev) => ({
                    ...prev,
                    section_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={simpleQuillModules}
              />
            </div>
          </div>

          {/* SECTION 4 — WHY CHOOLI EXISTS DETAILS */}
          <div className={styles.sectionCard}>
            <h3>Section 4 — Why Chooli Exists Details</h3>

            <div className={styles.formGroup}>
              <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                <label>Section Title</label>

                <ReactQuill
                  theme="snow"
                  value={whyChooliExistsSection.section_title}
                  onChange={(value) =>
                    setWhyChooliExistsSection((prev) => ({
                      ...prev,
                      section_title: value,
                    }))
                  }
                  formats={quillFormats}
                  modules={quillTitleModules}
                />
              </div>
            </div>

            {/* <div className={styles.formGroup}>
          <label>Section Subtitle</label>

          <input
            type="text"
            placeholder="The marketing industry has a serious problem."
            value={whyChooliExistsSection.section_subtitle}
            onChange={(e) =>
              setWhyChooliExistsSection((prev) => ({
                ...prev,
                section_subtitle: e.target.value,
              }))
            }
          />
        </div> */}

            <div className={styles.formGroup}>
              <label>Intro Description 1</label>

              <ReactQuill
                ref={whyChooliIntroDescription1Ref}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  whyChooliExistsSection.intro_description_1,
                )}
                onChange={(value) =>
                  setWhyChooliExistsSection((prev) => ({
                    ...prev,
                    intro_description_1: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={whyChooliIntroDescription1Modules}
              />
            </div>

            {/* <div className={styles.formGroup}>
          <label>Intro Description 2</label>

          <ReactQuill
            ref={whyChooliIntroDescription2Ref}
            theme="snow"
            value={addApiBaseToHtmlImages(
              whyChooliExistsSection.intro_description_2,
            )}
            onChange={(value) =>
              setWhyChooliExistsSection((prev) => ({
                ...prev,
                intro_description_2: stripApiBaseFromHtml(value),
              }))
            }
            formats={quillFormats}
            modules={whyChooliIntroDescription2Modules}
          />
        </div> */}

            <div className={styles.grid}>
              {/* LEFT IMAGE */}
              <div className={styles.imageBox}>
                <label>Section Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;

                    const preview = URL.createObjectURL(file);

                    setWhyChooliExistsSection((prev) => ({
                      ...prev,
                      section_image_preview: preview,
                    }));

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setWhyChooliExistsSection((prev) => ({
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

                {whyChooliExistsSection.section_image_preview && (
                  <div className={styles.preview}>
                    <img
                      src={
                        whyChooliExistsSection.section_image_preview.startsWith(
                          "/uploads",
                        )
                          ? `${API_BASE}${whyChooliExistsSection.section_image_preview}`
                          : whyChooliExistsSection.section_image_preview
                      }
                      alt="Why Chooli Exists preview"
                    />
                  </div>
                )}
              </div>

              {/* RIGHT CONTENT */}
              <div>
                <div className={styles.formGroup}>
                  <label>Right Description 1</label>

                  <ReactQuill
                    ref={whyChooliRightDescription1Ref}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      whyChooliExistsSection.right_description_1,
                    )}
                    onChange={(value) =>
                      setWhyChooliExistsSection((prev) => ({
                        ...prev,
                        right_description_1: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={whyChooliRightDescription1Modules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bullet Box Title</label>

                  <input
                    type="text"
                    placeholder="That's why we focus on strategies that can actually be tracked and improved over time:"
                    value={whyChooliExistsSection.bullet_box_title}
                    onChange={(e) =>
                      setWhyChooliExistsSection((prev) => ({
                        ...prev,
                        bullet_box_title: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bullet Points</label>

                  <ReactQuill
                    ref={whyChooliBulletPointsRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      whyChooliExistsSection.bullet_points,
                    )}
                    onChange={(value) =>
                      setWhyChooliExistsSection((prev) => ({
                        ...prev,
                        bullet_points: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={whyChooliBulletPointsModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bottom Description 1</label>

                  <ReactQuill
                    ref={whyChooliBottomDescription1Ref}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      whyChooliExistsSection.bottom_description_1,
                    )}
                    onChange={(value) =>
                      setWhyChooliExistsSection((prev) => ({
                        ...prev,
                        bottom_description_1: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={whyChooliBottomDescription1Modules}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 5 — THE NERDS BEHIND THE LEGEND */}
          <div className={styles.sectionCard}>
            <h3>Section 5 — The Nerds Behind the Legend</h3>

            <div className={styles.formGroup}>
              <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                <label>Section Title</label>

                <ReactQuill
                  theme="snow"
                  value={nerdsBehindLegendSection.section_title}
                  onChange={(value) =>
                    setNerdsBehindLegendSection((prev) => ({
                      ...prev,
                      section_title: value,
                    }))
                  }
                  formats={quillFormats}
                  modules={quillTitleModules}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Section Subtitle</label>

              <input
                type="text"
                placeholder="Even a legend needs a good team."
                value={nerdsBehindLegendSection.section_subtitle}
                onChange={(e) =>
                  setNerdsBehindLegendSection((prev) => ({
                    ...prev,
                    section_subtitle: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Intro Description</label>

              <ReactQuill
                ref={nerdsIntroDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  nerdsBehindLegendSection.intro_description,
                )}
                onChange={(value) =>
                  setNerdsBehindLegendSection((prev) => ({
                    ...prev,
                    intro_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={nerdsIntroDescriptionModules}
              />
            </div>

            <div className={styles.grid}>
              {/* LEFT CONTENT */}
              <div>
                <div className={styles.formGroup}>
                  <label>Bullet Box Title</label>

                  <input
                    type="text"
                    placeholder="They're the people who:"
                    value={nerdsBehindLegendSection.bullet_box_title}
                    onChange={(e) =>
                      setNerdsBehindLegendSection((prev) => ({
                        ...prev,
                        bullet_box_title: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bullet Points</label>

                  <ReactQuill
                    ref={nerdsBulletPointsRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      nerdsBehindLegendSection.bullet_points,
                    )}
                    onChange={(value) =>
                      setNerdsBehindLegendSection((prev) => ({
                        ...prev,
                        bullet_points: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={nerdsBulletPointsModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bottom Description 1</label>

                  <ReactQuill
                    ref={nerdsBottomDescription1Ref}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      nerdsBehindLegendSection.bottom_description_1,
                    )}
                    onChange={(value) =>
                      setNerdsBehindLegendSection((prev) => ({
                        ...prev,
                        bottom_description_1: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={nerdsBottomDescription1Modules}
                  />
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className={styles.imageBox}>
                <label>Section Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;

                    const preview = URL.createObjectURL(file);

                    setNerdsBehindLegendSection((prev) => ({
                      ...prev,
                      section_image_preview: preview,
                    }));

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setNerdsBehindLegendSection((prev) => ({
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

                {nerdsBehindLegendSection.section_image_preview && (
                  <div className={styles.preview}>
                    <img
                      src={
                        nerdsBehindLegendSection.section_image_preview.startsWith(
                          "/uploads",
                        )
                          ? `${API_BASE}${nerdsBehindLegendSection.section_image_preview}`
                          : nerdsBehindLegendSection.section_image_preview
                      }
                      alt="The nerds behind the legend preview"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SECTION 6 — WHAT WE ACTUALLY DO */}
          <div className={styles.sectionCard}>
            <h3>Section 6 — What We Actually Do</h3>

            <div className={styles.formGroup}>
              <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                <label>Section Title</label>

                <ReactQuill
                  theme="snow"
                  value={whatWeActuallyDoSection.section_title}
                  onChange={(value) =>
                    setWhatWeActuallyDoSection((prev) => ({
                      ...prev,
                      section_title: value,
                    }))
                  }
                  formats={quillFormats}
                  modules={quillTitleModules}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Section Subtitle</label>

              <ReactQuill
                ref={whatWeActuallyDoSubtitleRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  whatWeActuallyDoSection.section_subtitle,
                )}
                onChange={(value) =>
                  setWhatWeActuallyDoSection((prev) => ({
                    ...prev,
                    section_subtitle: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={whatWeActuallyDoSubtitleModules}
              />
            </div>

            <div className={styles.cardsGrid}>
              <div className={styles.miniCard}>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Card 1 Title</label>

                  <ReactQuill
                    theme="snow"
                    value={whatWeActuallyDoSection.card_1_title}
                    onChange={(value) =>
                      setWhatWeActuallyDoSection((prev) => ({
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
                    ref={whatWeActuallyDoCard1DescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      whatWeActuallyDoSection.card_1_description,
                    )}
                    onChange={(value) =>
                      setWhatWeActuallyDoSection((prev) => ({
                        ...prev,
                        card_1_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={whatWeActuallyDoCard1DescriptionModules}
                  />
                </div>
              </div>

              <div className={styles.miniCard}>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Card 2 Title</label>

                  <ReactQuill
                    theme="snow"
                    value={whatWeActuallyDoSection.card_2_title}
                    onChange={(value) =>
                      setWhatWeActuallyDoSection((prev) => ({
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
                    ref={whatWeActuallyDoCard2DescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      whatWeActuallyDoSection.card_2_description,
                    )}
                    onChange={(value) =>
                      setWhatWeActuallyDoSection((prev) => ({
                        ...prev,
                        card_2_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={whatWeActuallyDoCard2DescriptionModules}
                  />
                </div>
              </div>

              <div className={styles.miniCard}>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Card 3 Title</label>

                  <ReactQuill
                    theme="snow"
                    value={whatWeActuallyDoSection.card_3_title}
                    onChange={(value) =>
                      setWhatWeActuallyDoSection((prev) => ({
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
                    ref={whatWeActuallyDoCard3DescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      whatWeActuallyDoSection.card_3_description,
                    )}
                    onChange={(value) =>
                      setWhatWeActuallyDoSection((prev) => ({
                        ...prev,
                        card_3_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={whatWeActuallyDoCard3DescriptionModules}
                  />
                </div>
              </div>

              <div className={styles.miniCard}>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Card 4 Title</label>

                  <ReactQuill
                    theme="snow"
                    value={whatWeActuallyDoSection.card_4_title}
                    onChange={(value) =>
                      setWhatWeActuallyDoSection((prev) => ({
                        ...prev,
                        card_4_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Card 4 Description</label>

                  <ReactQuill
                    ref={whatWeActuallyDoCard4DescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      whatWeActuallyDoSection.card_4_description,
                    )}
                    onChange={(value) =>
                      setWhatWeActuallyDoSection((prev) => ({
                        ...prev,
                        card_4_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={whatWeActuallyDoCard4DescriptionModules}
                  />
                </div>
              </div>
            </div>

            <div className={styles.formGroup}>
              <label>Bottom Description</label>

              <ReactQuill
                ref={whatWeActuallyDoBottomDescriptionRef}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  whatWeActuallyDoSection.bottom_description,
                )}
                onChange={(value) =>
                  setWhatWeActuallyDoSection((prev) => ({
                    ...prev,
                    bottom_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={whatWeActuallyDoBottomDescriptionModules}
              />
            </div>
          </div>

          {/* SECTION 7 — WHY BUSINESSES WORK WITH CHOOLI INTRO */}
          <div className={styles.sectionCard}>
            <h3>Section 7 — Why Businesses Work With Chooli Intro</h3>

            <div className={styles.grid}>
              <div className={styles.imageBox}>
                <label>Section Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) =>
                    handleSectionImageUpload(
                      event,
                      setBusinessesWorkIntroSection,
                    )
                  }
                />

                {businessesWorkIntroSection.section_image_preview && (
                  <div className={styles.preview}>
                    <img
                      src={getPreviewSrc(
                        businessesWorkIntroSection.section_image_preview,
                      )}
                      alt="Why Businesses Work With Chooli intro preview"
                    />
                  </div>
                )}
              </div>

              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Section Title</label>

                  <ReactQuill
                    theme="snow"
                    value={businessesWorkIntroSection.section_title}
                    onChange={(value) =>
                      setBusinessesWorkIntroSection((prev) => ({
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
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      businessesWorkIntroSection.description_1,
                    )}
                    onChange={(value) =>
                      setBusinessesWorkIntroSection((prev) => ({
                        ...prev,
                        description_1: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={simpleQuillModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bullet Box Title</label>

                  <ReactQuill
                    theme="snow"
                    value={businessesWorkIntroSection.bullet_box_title}
                    onChange={(value) =>
                      setBusinessesWorkIntroSection((prev) => ({
                        ...prev,
                        bullet_box_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bullet Points</label>

                  <ReactQuill
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      businessesWorkIntroSection.bullet_points,
                    )}
                    onChange={(value) =>
                      setBusinessesWorkIntroSection((prev) => ({
                        ...prev,
                        bullet_points: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={simpleQuillModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bottom Description</label>

                  <ReactQuill
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      businessesWorkIntroSection.bottom_description,
                    )}
                    onChange={(value) =>
                      setBusinessesWorkIntroSection((prev) => ({
                        ...prev,
                        bottom_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={simpleQuillModules}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 8 — WHY BUSINESSES WORK WITH CHOOLI DETAILS */}
          <div className={styles.sectionCard}>
            <h3>Section 8 — Why Businesses Work With Chooli Details</h3>

            <div className={styles.grid}>
              {/* LEFT CONTENT */}
              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Section Title</label>

                  <ReactQuill
                    theme="snow"
                    value={whyBusinessesWorkWithChooliSection.section_title}
                    onChange={(value) =>
                      setWhyBusinessesWorkWithChooliSection((prev) => ({
                        ...prev,
                        section_title: value,
                      }))
                    }
                    formats={quillFormats}
                    modules={quillTitleModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Description 1</label>

                  <ReactQuill
                    ref={whyBusinessesDescription1Ref}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      whyBusinessesWorkWithChooliSection.description_1,
                    )}
                    onChange={(value) =>
                      setWhyBusinessesWorkWithChooliSection((prev) => ({
                        ...prev,
                        description_1: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={whyBusinessesDescription1Modules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bullet Box Title</label>

                  <input
                    type="text"
                    placeholder="Businesses choose Chooli because they want:"
                    value={whyBusinessesWorkWithChooliSection.bullet_box_title}
                    onChange={(e) =>
                      setWhyBusinessesWorkWithChooliSection((prev) => ({
                        ...prev,
                        bullet_box_title: e.target.value,
                      }))
                    }
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bullet Points</label>

                  <ReactQuill
                    ref={whyBusinessesBulletPointsRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      whyBusinessesWorkWithChooliSection.bullet_points,
                    )}
                    onChange={(value) =>
                      setWhyBusinessesWorkWithChooliSection((prev) => ({
                        ...prev,
                        bullet_points: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={whyBusinessesBulletPointsModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bottom Description</label>

                  <ReactQuill
                    ref={whyBusinessesBottomDescriptionRef}
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      whyBusinessesWorkWithChooliSection.bottom_description,
                    )}
                    onChange={(value) =>
                      setWhyBusinessesWorkWithChooliSection((prev) => ({
                        ...prev,
                        bottom_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={whyBusinessesBottomDescriptionModules}
                  />
                </div>
              </div>

              {/* RIGHT IMAGE */}
              <div className={styles.imageBox}>
                <label>Section Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;

                    const preview = URL.createObjectURL(file);

                    setWhyBusinessesWorkWithChooliSection((prev) => ({
                      ...prev,
                      section_image_preview: preview,
                    }));

                    try {
                      const uploadedPath =
                        await uploadService.uploadImage(file);

                      setWhyBusinessesWorkWithChooliSection((prev) => ({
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

                {whyBusinessesWorkWithChooliSection.section_image_preview && (
                  <div className={styles.preview}>
                    <img
                      src={
                        whyBusinessesWorkWithChooliSection.section_image_preview.startsWith(
                          "/uploads",
                        )
                          ? `${API_BASE}${whyBusinessesWorkWithChooliSection.section_image_preview}`
                          : whyBusinessesWorkWithChooliSection.section_image_preview
                      }
                      alt="Why Businesses Work With Chooli preview"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* SECTION 9 — BUILT FOR LOUISVILLE AND SOUTHERN INDIANA */}
          <div className={styles.sectionCard}>
            <h3>Section 9 — Built for Louisville and Southern Indiana</h3>

            <div className={styles.grid}>
              <div className={styles.imageBox}>
                <label>Section Image</label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) =>
                    handleSectionImageUpload(event, setLocalBusinessesSection)
                  }
                />

                {localBusinessesSection.section_image_preview && (
                  <div className={styles.preview}>
                    <img
                      src={getPreviewSrc(
                        localBusinessesSection.section_image_preview,
                      )}
                      alt="Built for Louisville and Southern Indiana preview"
                    />
                  </div>
                )}
              </div>

              <div>
                <div className={`${styles.formGroup} ${styles.titleEditor}`}>
                  <label>Section Title</label>

                  <ReactQuill
                    theme="snow"
                    value={localBusinessesSection.section_title}
                    onChange={(value) =>
                      setLocalBusinessesSection((prev) => ({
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
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      localBusinessesSection.description_1,
                    )}
                    onChange={(value) =>
                      setLocalBusinessesSection((prev) => ({
                        ...prev,
                        description_1: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={simpleQuillModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Locations</label>

                  <ReactQuill
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      localBusinessesSection.bullet_points,
                    )}
                    onChange={(value) =>
                      setLocalBusinessesSection((prev) => ({
                        ...prev,
                        bullet_points: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={simpleQuillModules}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label>Bottom Description</label>

                  <ReactQuill
                    theme="snow"
                    value={addApiBaseToHtmlImages(
                      localBusinessesSection.bottom_description,
                    )}
                    onChange={(value) =>
                      setLocalBusinessesSection((prev) => ({
                        ...prev,
                        bottom_description: stripApiBaseFromHtml(value),
                      }))
                    }
                    formats={quillFormats}
                    modules={simpleQuillModules}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 10 — READY TO WORK WITH A LEGEND */}
          <div className={styles.sectionCard}>
            <h3>Section 10 — Ready to Work With a Legend</h3>

            <div className={`${styles.formGroup} ${styles.titleEditor}`}>
              <label>Section Title</label>

              <ReactQuill
                theme="snow"
                value={readyToWorkWithLegendSection.section_title}
                onChange={(value) =>
                  setReadyToWorkWithLegendSection((prev) => ({
                    ...prev,
                    section_title: value,
                  }))
                }
                formats={quillFormats}
                modules={quillTitleModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Intro Description</label>

              <ReactQuill
                theme="snow"
                value={addApiBaseToHtmlImages(
                  readyToWorkWithLegendSection.intro_description,
                )}
                onChange={(value) =>
                  setReadyToWorkWithLegendSection((prev) => ({
                    ...prev,
                    intro_description: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={simpleQuillModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>

              <ReactQuill
                ref={readyLegendDescription1Ref}
                theme="snow"
                value={addApiBaseToHtmlImages(
                  readyToWorkWithLegendSection.description_1,
                )}
                onChange={(value) =>
                  setReadyToWorkWithLegendSection((prev) => ({
                    ...prev,
                    description_1: stripApiBaseFromHtml(value),
                  }))
                }
                formats={quillFormats}
                modules={readyLegendDescription1Modules}
              />
            </div>

            <div className={styles.grid}>
              <div className={styles.formGroup}>
                <label>Button Text</label>

                <input
                  type="text"
                  value={readyToWorkWithLegendSection.button_text}
                  onChange={(event) =>
                    setReadyToWorkWithLegendSection((prev) => ({
                      ...prev,
                      button_text: event.target.value,
                    }))
                  }
                />
              </div>

              <div className={styles.formGroup}>
                <label>Button URL</label>

                <input
                  type="text"
                  value={readyToWorkWithLegendSection.button_url}
                  onChange={(event) =>
                    setReadyToWorkWithLegendSection((prev) => ({
                      ...prev,
                      button_url: event.target.value,
                    }))
                  }
                />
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
            <h4>About US</h4>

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

export default AboutUs;
