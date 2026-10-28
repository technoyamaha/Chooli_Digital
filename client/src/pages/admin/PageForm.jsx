import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CKEditorField from "../../components/admin/CKEditorField";
import pageService from "../../services/pageService";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Select from "../../components/common/Select";
import Alert from "../../components/common/Alert";
import Loading from "../../components/common/Loading";
import { isFlexiblePageContent } from "../../utils/flexiblePage";
import styles from "./PageForm.module.css";

const PageForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    status: "draft",
    noindex: false,
    menuLocation: "none",
    parentId: '',
    metaTitle: "",
    metaDescription: "",
    ogTitle: "",
    ogDescription: "",
    ogImage: "",
    primaryKeyword: "",
    secondaryKeywords: "",
    template: "normal",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [parentPages, setParentPages] = useState([]);
  const [parentOptionsError, setParentOptionsError] = useState('');

  // FAQ state
  const createFaqItem = () => ({
    id: typeof crypto !== "undefined" && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random()}`,
    question: "",
    answer: "",
  });
  const [faqItems, setFaqItems] = useState([]);

  const addFaq = () => setFaqItems(prev => [...prev, createFaqItem()]);
  const deleteFaq = (index) => setFaqItems(prev => prev.filter((_, i) => i !== index));
  const updateFaq = (index, key, value) =>
    setFaqItems(prev => prev.map((faq, i) => (i === index ? { ...faq, [key]: value } : faq)));

  useEffect(() => {
    if (isEditMode) {
      fetchPage();
    }
  }, [id]);

  useEffect(() => {
    let cancelled = false;
    setParentOptionsError('');
    pageService.getParentPageOptions(id).then((data) => {
      if (!cancelled) setParentPages(data.pages || []);
    }).catch(() => {
      if (!cancelled) setParentOptionsError('Parent pages could not be loaded. Please reload before changing the parent.');
    });
    return () => { cancelled = true; };
  }, [id]);

  const fetchPage = async () => {
    try {
      setFetchLoading(true);
      const data = await pageService.getPageById(id);
      const page = data.page;

      if (page) {
        if (isFlexiblePageContent(page.content)) {
          navigate(`/admin/pages/builder/${page.id}`, { replace: true });
          return;
        }

        setFormData({
          title: page.title || "",
          slug: page.slug || "",
          content: page.content || "",
          status: page.status || "draft",
          noindex: Boolean(page.noindex),
          menuLocation: page.menuLocation || "none",
          parentId: page.parentId || '',
          metaTitle: page.metaTitle || "",
          metaDescription: page.metaDescription || "",
          ogTitle: page.ogTitle || "",
          ogDescription: page.ogDescription || "",
          ogImage: page.ogImage || "",
          primaryKeyword: page.primaryKeyword || "",
          secondaryKeywords: page.secondaryKeywords || "",
          template: page.template || "normal",
        });

        // Load FAQ
        let parsedFaq = [];
        if (page.faq) {
          try {
            parsedFaq = typeof page.faq === "string" ? JSON.parse(page.faq) : page.faq;
            if (typeof parsedFaq === "string") parsedFaq = JSON.parse(parsedFaq);
          } catch { parsedFaq = []; }
        }
        setFaqItems(Array.isArray(parsedFaq) ? parsedFaq : []);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch page");
    } finally {
      setFetchLoading(false);
    }
  };

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  const handleTitleBlur = () => {
    if (formData.title && !formData.slug) {
      setFormData((prev) => ({
        ...prev,
        slug: generateSlug(prev.title),
      }));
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

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Slug is required";
    } else if (!/^[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(formData.slug)) {
      newErrors.slug =
        "Use lowercase letters, numbers, and hyphens, with / between path segments";
    }

    if (!formData.content.trim() || formData.content === "<p><br></p>") {
      newErrors.content = "Content is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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

      const pageData = {
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        content: formData.content,
        status: formData.status,
        noindex: formData.noindex,
        menuLocation: formData.menuLocation,
        parentId: formData.parentId ? Number(formData.parentId) : null,
        metaTitle: formData.metaTitle.trim() || null,
        metaDescription: formData.metaDescription.trim() || null,
        ogTitle: formData.ogTitle.trim() || null,
        ogDescription: formData.ogDescription.trim() || null,
        ogImage: formData.ogImage.trim() || null,
        primaryKeyword: formData.primaryKeyword.trim() || null,
        secondaryKeywords: formData.secondaryKeywords.trim() || null,
        template: formData.template,
        faq: faqItems,
      };

      if (isEditMode) {
        await pageService.updatePage(id, pageData);
        setSuccess("Page updated successfully");
      } else {
        await pageService.createPage(pageData);
        setSuccess("Page created successfully");
      }

      setTimeout(() => {
        navigate("/admin/pages");
      }, 1500);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `Failed to ${isEditMode ? "update" : "create"} page`,
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className={styles.container}>
        <Loading text="Loading page..." />
      </div>
    );
  }

  return (
    <div className={styles.pageForm}>
      <div className={styles.header}>
        <h1>{isEditMode ? "Edit Page" : "Create New Page"}</h1>
        <Button variant="secondary" onClick={() => navigate("/admin/pages")}>
          Back to Pages
        </Button>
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
        <div className={styles.mainContent}>
          <div className={styles.formGroup}>
            <label htmlFor="title">
              Title <span className={styles.required}>*</span>
            </label>
            <Input
              id="title"
              type="text"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              onBlur={handleTitleBlur}
              error={errors.title}
              placeholder="Enter page title"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="slug">
              Slug <span className={styles.required}>*</span>
            </label>
            <Input
              id="slug"
              type="text"
              value={formData.slug}
              onChange={(e) => handleChange("slug", e.target.value)}
              error={errors.slug}
              placeholder="page-url-slug"
            />
            <small className={styles.hint}>
              URL-friendly version of the title. Only lowercase letters,
              numbers, hyphens, and / between path segments. Enter your full path, for example services/web-dev. Selecting a parent does not change this URL.
              <br />
              URL: /{formData.slug}
            </small>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="content">
              Content <span className={styles.required}>*</span>
            </label>
            <div className={styles.editorWrapper}>
              <CKEditorField
                value={formData.content}
                onChange={(value) => handleChange("content", value)}
              />
            </div>
            {errors.content && (
              <span className={styles.errorText}>{errors.content}</span>
            )}
          </div>

          {/* FAQ SECTION */}
          <div className={styles.formGroup}>
            <label style={{ marginBottom: '10px', display: 'block' }}>Frequently Asked Questions</label>
            <button
              type="button"
              onClick={addFaq}
              className={styles.addKeywordBtn}
              style={{ marginBottom: "15px" }}
            >
              + Add FAQ
            </button>

            {(Array.isArray(faqItems) ? faqItems : []).map((faq, index) => (
              <div
                key={faq.id}
                style={{
                  border: "1px solid #eee",
                  padding: "15px",
                  marginBottom: "15px",
                  borderRadius: "6px",
                }}
              >
                <div className={styles.formGroup}>
                  <label>Question</label>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => updateFaq(index, "question", e.target.value)}
                    placeholder="Enter question..."
                    className={styles.input}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label>Answer</label>
                  <textarea
                    rows="4"
                    value={faq.answer}
                    onChange={(e) => updateFaq(index, "answer", e.target.value)}
                    placeholder="Enter answer..."
                    className={styles.textarea}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => deleteFaq(index)}
                  className={styles.removeBtn}
                >
                  Delete FAQ
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.sidebarSection}>
            <h3>Publish</h3>
            <div className={styles.formGroup}>
              <label htmlFor="status">Status</label>
              <Select
                id="status"
                value={formData.status}
                onChange={(e) => handleChange("status", e.target.value)}
                options={[
                  { value: "draft", label: "Draft" },
                  { value: "published", label: "Published" },
                ]}
              />
            </div>
            <div className={styles.checkboxGroup}>
                          <label htmlFor="noindex"> <strong> Disable page for Google Indexing</strong></label>

              <label className={styles.checkboxLabel} htmlFor="noindex">
                <input
                  id="noindex"
                  type="checkbox"
                  checked={formData.noindex}
                  onChange={(e) => handleChange("noindex", e.target.checked)}
                />
                <span>
                  <strong>No index, no follow</strong>
                  <small>Keep this page out of search results and prevent crawlers from following its links.</small>
                </span>
              </label>
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="menuLocation">Menu Location</label>
              <Select
                id="menuLocation"
                value={formData.menuLocation}
                onChange={(e) => handleChange("menuLocation", e.target.value)}
                options={[
                  { value: "none", label: "None" },
                  { value: "header", label: "Header Menu" },
                  { value: "footer", label: "Footer Menu" },
                ]}
              />
              <small className={styles.hint}>
                Choose where this page link should appear
              </small>
            </div>
            <div className={styles.publishActions}>
              <div className={styles.formGroup}>
                <label htmlFor="parentId">Parent Page</label>
                <Select id="parentId" placeholder={null} value={formData.parentId}
                  disabled={Boolean(parentOptionsError)}
                  onChange={(event) => handleChange('parentId', event.target.value)}
                  options={[
                    { value: '', label: 'No Parent (Top-level Page)' },
                    ...parentPages.map((page) => ({ value: page.id, label: `${page.title} (${page.slug})` })),
                  ]}
                />
                {parentOptionsError && <p role="alert">{parentOptionsError}</p>}
                <small className={styles.hint}>For header dropdowns, publish this page and its ancestors and set their Menu Location to Header Menu.</small>
              </div>
              <Button type="submit" disabled={loading} fullWidth>
                {loading
                  ? "Saving..."
                  : isEditMode
                    ? "Update Page"
                    : "Create Page"}
              </Button>
            </div>
          </div>

          {/* <div className={styles.sidebarSection}>
            <h3>Template</h3>

            <div className={styles.formGroup}>
              <label htmlFor="template">Page Template</label>
              <Select
                id="template"
                value={formData.template}
                onChange={(e) => handleChange("template", e.target.value)}
                options={[
                  { value: "normal", label: "Normal Page" },
                  { value: "service_parent", label: "Services Parent Page" },
                  { value: "service_child", label: "Services Child Page" },
                ]}
              />
              <small className={styles.hint}>
                Select what type of page this is so the frontend can render it
                correctly.
              </small>
            </div>
          </div> */}

          <div className={styles.sidebarSection}>
            <h3>SEO</h3>
            <div className={styles.formGroup}>
              <label htmlFor="metaTitle">Meta Title</label>
              <Input
                id="metaTitle"
                type="text"
                value={formData.metaTitle}
                onChange={(e) => handleChange("metaTitle", e.target.value)}
                placeholder="Custom title for search engines"
              />
              <small className={styles.hint}>
                Leave empty to use the page title
              </small>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="metaDescription">Meta Description</label>
              <textarea
                id="metaDescription"
                value={formData.metaDescription}
                onChange={(e) =>
                  handleChange("metaDescription", e.target.value)
                }
                placeholder="Brief description for search engines"
                rows="4"
                className={styles.textarea}
              />
              <small className={styles.hint}>
                Recommended: 150-160 characters
              </small>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="primaryKeyword">Primary Keyword</label>
              <Input
                id="primaryKeyword"
                type="text"
                value={formData.primaryKeyword}
                onChange={(e) => handleChange("primaryKeyword", e.target.value)}
                placeholder="e.g. SEO for dentists"
              />
              <small className={styles.hint}>
                Used for editorial SEO planning; it is not rendered as a meta keywords tag.
              </small>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="secondaryKeywords">Secondary Keywords</label>
              <textarea
                id="secondaryKeywords"
                value={formData.secondaryKeywords}
                onChange={(e) => handleChange("secondaryKeywords", e.target.value)}
                placeholder="Comma-separated related keywords"
                rows="4"
                className={styles.textarea}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="ogTitle">OG Title</label>
              <Input
                id="ogTitle"
                type="text"
                value={formData.ogTitle}
                onChange={(e) => handleChange("ogTitle", e.target.value)}
                placeholder="Title used when this page is shared"
              />
              <small className={styles.hint}>Leave empty to use the Meta Title.</small>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="ogDescription">OG Description</label>
              <textarea
                id="ogDescription"
                value={formData.ogDescription}
                onChange={(e) => handleChange("ogDescription", e.target.value)}
                placeholder="Description used in social link previews"
                rows="4"
                className={styles.textarea}
              />
              <small className={styles.hint}>Leave empty to use the Meta Description.</small>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="ogImage">OG Image URL</label>
              <Input
                id="ogImage"
                type="text"
                value={formData.ogImage}
                onChange={(e) => handleChange("ogImage", e.target.value)}
                placeholder="https://example.com/images/social-preview.jpg"
              />
              <small className={styles.hint}>
                Use an absolute URL or an uploaded-media path such as /uploads/image.jpg.
              </small>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PageForm;
