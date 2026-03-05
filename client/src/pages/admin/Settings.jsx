import { useState, useEffect } from "react";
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

const Settings = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    siteTitle: "",
    siteDescription: "",
    siteButtonText: "",
    siteButtonUrl: "",
    activeTheme: "default",
    footerDescription: "",
    contactPhone: "",
    contactEmail: "",
    contactDescription: "",
    bannerImage: "",
  });

  const [bannerPreview, setBannerPreview] = useState("");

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
          footerDescription: data.settings.footerDescription || "",
          contactPhone: data.settings.contactPhone || "",
          contactEmail: data.settings.contactEmail || "",
          contactDescription: data.settings.contactDescription || "",
          bannerImage: data.settings.bannerImage || "",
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

    // Clear error for this field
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
        footerDescription: formData.footerDescription.trim(),
        contactPhone: formData.contactPhone.trim(),
        contactEmail: formData.contactEmail.trim(),
        contactDescription: formData.contactDescription.trim(),
        bannerImage: formData.bannerImage,
      };

      await settingService.updateSettings(settingsData);

      // Apply the new theme immediately (don't fail if theme loading fails)
      try {
        await loadTheme(settingsData.activeTheme);
      } catch (themeError) {
        console.error("Failed to load theme:", themeError);
        // Continue - settings were saved successfully even if theme loading failed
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
          <div className={styles.formGroup}>
            <label htmlFor="siteTitle">
              Banner Title <span className={styles.required}>*</span>
            </label>
            <Input
              id="siteTitle"
              type="text"
              value={formData.siteTitle}
              onChange={(e) => handleChange("siteTitle", e.target.value)}
              error={errors.siteTitle}
              placeholder="Enter site title"
            />
            <small className={styles.hint}>The name of your website</small>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="siteDescription">Banner Description</label>
            <ReactQuill
              theme="snow"
              value={formData.siteDescription}
              onChange={(value) => handleChange("siteDescription", value)}
              modules={quillModules}
            />
            <small className={styles.hint}>
              A brief description of your website
            </small>
          </div>

          <div className={styles.formGroup}>
            <label>Banner Button Text</label>

            <Input
              type="text"
              value={formData.siteButtonText}
              onChange={(e) => handleChange("siteButtonText", e.target.value)}
              placeholder="Get Started"
            />
          </div>

          <div className={styles.formGroup}>
            <label>Banner Button URL</label>

            <Input
              type="text"
              value={formData.siteButtonUrl}
              onChange={(e) => handleChange("siteButtonUrl", e.target.value)}
              placeholder="/contact or https://example.com"
            />
          </div>

          <hr />
          <h2>Homepage Banner</h2>

          <div className={styles.formGroup}>
            <label>Banner Image</label>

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

          <hr />

          <h2>Contact Section</h2>
          <div className={styles.formGroup}>
            <label>Contact Title</label>
            <Input
              type="text"
              value={formData.footerDescription}
              onChange={(e) =>
                handleChange("footerDescription", e.target.value)
              }
              placeholder="We'd Love To Hear From You"
            />
          </div>

          <div className={styles.formGroup}>
            <label>Contact Description</label>

            <ReactQuill
              theme="snow"
              value={formData.contactDescription}
              onChange={(value) => handleChange("contactDescription", value)}
              modules={quillModules}
            />
          </div>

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
