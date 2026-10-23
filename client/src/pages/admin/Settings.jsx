import React, { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import settingService from "../../services/settingService";
import uploadService from "../../services/uploadService";
import { loadTheme } from "../../utils/themeLoader";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Textarea from "../../components/common/Textarea";
import Alert from "../../components/common/Alert";
import Loading from "../../components/common/Loading";

import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

import styles from "./Settings.module.css";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const Settings = () => {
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
        setError("Image upload failed");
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

  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    siteTitle: "",
    siteDescription: "",
    siteButtonText: "",
    siteButtonUrl: "",
    activeTheme: "default",
    contactPhone: "",
    contactEmail: "",
    whatsappTooltip: "",
    phoneTooltip: "",
    emailTooltip: "",
    bannerImage: "",
    logoImage: "",
    footerLogo: "",
    mobileInnerBanner: "",
    innerPagesBanner: "",
    headerScripts: [""],
    preFooterCtaText: "",
    preFooterCtaButtonText: "",
    preFooterCtaButtonUrl: "",
  });

  const [bannerPreview, setBannerPreview] = useState("");
  const [logoPreview, setLogoPreview] = useState("");
  const [footerLogoPreview, setFooterLogoPreview] = useState("");
  const [innerPagesBannerPreview, setInnerPagesBannerPreview] = useState("");
  const [mobileInnerBannerPreview, setMobileInnerBannerPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"],
      ["clean"],
    ],
  };

  // <---- EDITOR IMAGE HANDLING ---->
  const preFooterCtaTextRef = useRef(null);

  // <---- EDITOR IMAGE HANDLING END HERE---->

  const preFooterCtaTextModules = useMemo(
    () => getQuillModules(preFooterCtaTextRef),
    [],
  );

  // Check if user is Admin
  useEffect(() => {
    if (user && user.role !== "Admin") {
      navigate("/admin/dashboard");
    }
  }, [user, navigate]);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setFetchLoading(true);
      const data = await settingService.getSettings();

      if (data.settings) {
        setFormData({
          siteTitle: data.settings.siteTitle || "",
          siteDescription: data.settings.siteDescription || "",
          siteButtonText: data.settings.siteButtonText || "",
          siteButtonUrl: data.settings.siteButtonUrl || "",
          activeTheme: data.settings.activeTheme || "default",
          bannerImage: data.settings.bannerImage || "",
          logoImage: data.settings.logoImage || "",
          footerLogo: data.settings.footerLogo || "",
          innerPagesBanner: data.settings.innerPagesBanner || "",
          mobileInnerBanner: data.settings.mobileInnerBanner || "",
          contactPhone: data.settings.contactPhone || "",
          contactEmail: data.settings.contactEmail || "",
          whatsappTooltip: data.settings.whatsappTooltip || "",
          phoneTooltip: data.settings.phoneTooltip || "",
          emailTooltip: data.settings.emailTooltip || "",
          headerScripts:
            Array.isArray(data.settings.headerScripts) &&
            data.settings.headerScripts.length > 0
              ? data.settings.headerScripts
              : [""],
          preFooterCtaText: data.settings.preFooterCtaText || "",
          preFooterCtaButtonText: data.settings.preFooterCtaButtonText || "",
          preFooterCtaButtonUrl: data.settings.preFooterCtaButtonUrl || "",
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch settings");
    } finally {
      setFetchLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.siteTitle.trim()) {
      newErrors.siteTitle = "Site title is required";
    }

    if (!formData.activeTheme.trim()) {
      newErrors.activeTheme = "Active theme is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBannerUpload = async (file) => {
    if (!file) return;

    // Preview for UI only
    const preview = URL.createObjectURL(file);
    setBannerPreview(preview);

    // Upload to server
    const uploadedPath = await uploadService.uploadImage(file);

    // Save actual path
    setFormData((prev) => ({
      ...prev,
      bannerImage: uploadedPath,
    }));
  };

  // Logo Upload Method
  const handleLogoUpload = async (file) => {
    if (!file) return;

    const preview = URL.createObjectURL(file);
    setLogoPreview(preview);

    const uploadedPath = await uploadService.uploadImage(file);

    setFormData((prev) => ({
      ...prev,
      logoImage: uploadedPath,
    }));
  };

  // Helper for the Footer Logo Upload
  const handleFooterLogoUpload = async (file) => {
    if (!file) return;

    const preview = URL.createObjectURL(file);
    setFooterLogoPreview(preview);

    const uploadedPath = await uploadService.uploadImage(file);

    setFormData((prev) => ({
      ...prev,
      footerLogo: uploadedPath,
    }));
  };

  // Helper for the Inner pages logo
  const handleInnerPagesBannerUpload = async (file) => {
    if (!file) return;

    const preview = URL.createObjectURL(file);
    setInnerPagesBannerPreview(preview);

    const uploadedPath = await uploadService.uploadImage(file);

    setFormData((prev) => ({
      ...prev,
      innerPagesBanner: uploadedPath,
    }));
  };

  // Helper for the Mobile pages Banner
  const handleMobileInnerBannerUpload = async (file) => {
    if (!file) return;

    const preview = URL.createObjectURL(file);
    setMobileInnerBannerPreview(preview);

    const uploadedPath = await uploadService.uploadImage(file);

    setFormData((prev) => ({
      ...prev,
      mobileInnerBanner: uploadedPath,
    }));
  };

  // Helper for the Script Cards
  const handleHeaderScriptChange = (index, value) => {
    setFormData((prev) => {
      const updatedScripts = [...prev.headerScripts];
      updatedScripts[index] = value;

      return {
        ...prev,
        headerScripts: updatedScripts,
      };
    });
  };

  const handleAddHeaderScript = () => {
    setFormData((prev) => ({
      ...prev,
      headerScripts: [...prev.headerScripts, ""],
    }));
  };

  const handleRemoveHeaderScript = (index) => {
    setFormData((prev) => {
      const updatedScripts = prev.headerScripts.filter((_, i) => i !== index);

      return {
        ...prev,
        headerScripts: updatedScripts.length ? updatedScripts : [""],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const settingsData = {
        siteTitle: formData.siteTitle.trim(),
        siteDescription: formData.siteDescription.trim(),
        siteButtonText: formData.siteButtonText.trim(),
        siteButtonUrl: formData.siteButtonUrl.trim(),
        activeTheme: formData.activeTheme.trim(),
        bannerImage: formData.bannerImage,
        logoImage: formData.logoImage,
        footerLogo: formData.footerLogo,
        innerPagesBanner: formData.innerPagesBanner,
        mobileInnerBanner: formData.mobileInnerBanner,
        contactPhone: formData.contactPhone.trim(),
        contactEmail: formData.contactEmail.trim(),
        whatsappTooltip: formData.whatsappTooltip.trim(),
        phoneTooltip: formData.phoneTooltip.trim(),
        emailTooltip: formData.emailTooltip.trim(),
        headerScripts: formData.headerScripts
          .map((script) => script.trim())
          .filter(Boolean),
        preFooterCtaText: formData.preFooterCtaText.trim(),
        preFooterCtaButtonText: formData.preFooterCtaButtonText.trim(),
        preFooterCtaButtonUrl: formData.preFooterCtaButtonUrl.trim(),
      };

      await settingService.updateSettings(settingsData);
      try {
        await loadTheme(settingsData.activeTheme);
      } catch (themeError) {
        console.error("Failed to load theme:", themeError);
      }

      setSuccess("Settings updated successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update settings");
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className={styles.container}>
        <h1>Settings</h1>
        <Loading text="Loading settings..." />
      </div>
    );
  }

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

  return (
    <div className={styles.settings}>
      <div className={styles.header}>
        <h1>Website Settings</h1>
      </div>

      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}
      {success && (
        <Alert
          type="success"
          message={success}
          onClose={() => setSuccess("")}
          autoClose={true}
          duration={3000}
        />
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formContent}>
          <hr />
          <h2>Branding For All Pages</h2>
          <div className={styles.rowGrid}>
            {/* WEBSITE LOGO */}
            <div className={styles.formGroup}>
              <label>Website Logo</label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleLogoUpload(e.target.files[0])}
              />

              {(logoPreview || formData.logoImage) && (
                <div className={styles.preview}>
                  <img
                    src={
                      logoPreview
                        ? logoPreview
                        : `${import.meta.env.VITE_API_URL.replace("/api", "")}${formData.logoImage}`
                    }
                    alt="logo preview"
                  />
                </div>
              )}
            </div>

            {/* FOOTER LOGO */}
            <div className={styles.formGroup}>
              <label>Footer Logo</label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFooterLogoUpload(e.target.files[0])}
              />

              {(footerLogoPreview || formData.footerLogo) && (
                <div className={styles.preview}>
                  <img
                    src={
                      footerLogoPreview
                        ? footerLogoPreview
                        : `${import.meta.env.VITE_API_URL.replace("/api", "")}${formData.footerLogo}`
                    }
                    alt="footer logo preview"
                  />
                </div>
              )}
            </div>

            {/* HOMEPAGE BANNER */}
            <div className={styles.formGroup}>
              <label> Banner</label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleBannerUpload(e.target.files[0])}
              />

              {(bannerPreview || formData.bannerImage) && (
                <div className={styles.preview}>
                  <img
                    src={
                      bannerPreview
                        ? bannerPreview
                        : `${import.meta.env.VITE_API_URL.replace("/api", "")}${formData.bannerImage}`
                    }
                    alt="banner preview"
                  />
                </div>
              )}
            </div>
            {/* INNER PAGES BANNER */}
            <div className={styles.formGroup}>
              <label>Inner Pages Banner</label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  handleInnerPagesBannerUpload(e.target.files[0])
                }
              />

              {(innerPagesBannerPreview || formData.innerPagesBanner) && (
                <div className={styles.preview}>
                  <img
                    src={
                      innerPagesBannerPreview
                        ? innerPagesBannerPreview
                        : `${import.meta.env.VITE_API_URL.replace("/api", "")}${formData.innerPagesBanner}`
                    }
                    alt="inner pages banner preview"
                  />
                </div>
              )}
            </div>

            {/* MOBILE INNER BANNER */}
            <div className={styles.formGroup}>
              <label>Mobile Inner Banner</label>

              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  handleMobileInnerBannerUpload(e.target.files[0])
                }
              />

              {(mobileInnerBannerPreview || formData.mobileInnerBanner) && (
                <div className={styles.preview}>
                  <img
                    src={
                      mobileInnerBannerPreview
                        ? mobileInnerBannerPreview
                        : `${import.meta.env.VITE_API_URL.replace("/api", "")}${formData.mobileInnerBanner}`
                    }
                    alt="mobile inner banner preview"
                  />
                </div>
              )}
            </div>
          </div>

          <hr />

          <h2>Add Header Script's Here</h2>

          {formData.headerScripts.map((script, index) => (
            <div key={index} className={styles.scriptBlock}>
              <div className={styles.scriptHeader}>
                <label>Header Script {index + 1}</label>

                <button
                  type="button"
                  className={styles.removeScriptBtn}
                  onClick={() => handleRemoveHeaderScript(index)}
                >
                  Delete
                </button>
              </div>

              <Textarea
                value={script}
                onChange={(e) =>
                  handleHeaderScriptChange(index, e.target.value)
                }
                placeholder={`Paste header script ${index + 1} here`}
                rows={6}
              />
            </div>
          ))}

          <div className={styles.scriptActions}>
            <Button
              type="button"
              variant="secondary"
              onClick={handleAddHeaderScript}
            >
              Add New Script
            </Button>
          </div>

          <hr />

          <h2>Pre Footer CTA Section</h2>
          <div className={styles.formGroup}>
            <label>CTA Text</label>
            <ReactQuill
              ref={preFooterCtaTextRef}
              theme="snow"
              value={addApiBaseToHtmlImages(formData.preFooterCtaText || "")}
              onChange={(value) =>
                handleChange("preFooterCtaText", stripApiBaseFromHtml(value))
              }
              modules={preFooterCtaTextModules}
              formats={quillFormats}
              placeholder="Let's Start Driving More Leads And Growing Your Business—Together!"
            />
          </div>

          <div className={styles.rowGrid}>
            <div className={styles.formGroup}>
              <label>Button Text</label>
              <Input
                type="text"
                value={formData.preFooterCtaButtonText}
                onChange={(e) =>
                  handleChange("preFooterCtaButtonText", e.target.value)
                }
                placeholder="Let's Get Started!"
              />
            </div>

            <div className={styles.formGroup}>
              <label>Button URL</label>
              <Input
                type="text"
                value={formData.preFooterCtaButtonUrl}
                onChange={(e) =>
                  handleChange("preFooterCtaButtonUrl", e.target.value)
                }
                placeholder="/contact"
              />
            </div>
          </div>

          <h2>Contact Section</h2>
          <div className={styles.formGroup}>
            <label>Contact Phone Number</label>
            <Input
              type="text"
              value={formData.contactPhone}
              onChange={(e) => handleChange("contactPhone", e.target.value)}
              placeholder="812-987-7007"
            />
          </div>

          <div className={styles.formGroup}>
            <label>Contact Email</label>
            <Input
              type="email"
              value={formData.contactEmail}
              onChange={(e) => handleChange("contactEmail", e.target.value)}
              placeholder="support@choolidigitalmarketing.com"
            />
          </div>

          <h3>Floating Contact Button Tooltips</h3>
          <div className={styles.formGroup}>
            <label>WhatsApp tooltip</label>
            <Input
              value={formData.whatsappTooltip}
              onChange={(e) => handleChange("whatsappTooltip", e.target.value)}
              placeholder="Chat with Chooli on WhatsApp"
            />
          </div>
          <div className={styles.formGroup}>
            <label>Phone tooltip</label>
            <Input
              value={formData.phoneTooltip}
              onChange={(e) => handleChange("phoneTooltip", e.target.value)}
              placeholder={`Call Chooli at ${formData.contactPhone || "812-987-7007"}`}
            />
          </div>
          <div className={styles.formGroup}>
            <label>Email tooltip</label>
            <Input
              value={formData.emailTooltip}
              onChange={(e) => handleChange("emailTooltip", e.target.value)}
              placeholder={`Email Chooli at ${formData.contactEmail || "support@choolidigitalmarketing.com"}`}
            />
          </div>

          <div className={styles.formActions}>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save Settings"}
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Settings;
