import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CKEditorField from "../../components/admin/CKEditorField";
import postService from "../../services/postService";
import categoryService from "../../services/categoryService";
import tagService from "../../services/tagService";
import mediaService from "../../services/mediaService";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Textarea from "../../components/common/Textarea";
import Select from "../../components/common/Select";
import Alert from "../../components/common/Alert";
import Loading from "../../components/common/Loading";
import styles from "./PostForm.module.css";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const PostForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);

  // Form data
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
    featuredImage: "",
    status: "draft",
    noindex: false,
    metaTitle: "",
    metaDescription: "",
    // sourav
    keywords: [],
    categoryIds: [],
    tagIds: [],
  });

  // Image upload state
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  // sourav
  const [keywordInput, setKeywordInput] = useState("");

  // FAQ STATE
  const createFaqItem = () => ({
    id:
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
    question: "",
    answer: "",
  });

  const [faqItems, setFaqItems] = useState([]);

  // Validation errors
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchCategoriesAndTags();
    if (isEditMode) {
      fetchPost();
    }
  }, [id]);

  // sourav
  const handleAddKeyword = () => {
    const value = keywordInput.trim();

    if (!value) return;

    if (!formData.keywords.includes(value)) {
      setFormData((prev) => ({
        ...prev,
        keywords: [...prev.keywords, value],
      }));
    }

    setKeywordInput("");
  };

  const handleRemoveKeyword = (keyword) => {
    setFormData((prev) => ({
      ...prev,
      keywords: prev.keywords.filter((k) => k !== keyword),
    }));
  };

  // FAQ HELPERS
  const addFaq = () => {
    setFaqItems((prev) => [...prev, createFaqItem()]);
  };

  const deleteFaq = (index) => {
    setFaqItems((prev) => prev.filter((_, i) => i !== index));
  };

  const updateFaq = (index, key, value) => {
    setFaqItems((prev) =>
      prev.map((faq, i) => (i === index ? { ...faq, [key]: value } : faq)),
    );
  };

  const fetchCategoriesAndTags = async () => {
    try {
      const [categoriesData, tagsData] = await Promise.all([
        categoryService.getAllCategories(),
        tagService.getAllTags(),
      ]);
      setCategories(categoriesData.categories || []);
      setTags(tagsData.tags || []);
    } catch (err) {
      console.error("Error fetching categories/tags:", err);
      setError("Failed to load categories and tags");
    }
  };

  const fetchPost = async () => {
    try {
      setLoading(true);
      const data = await postService.getPostById(id);
      const post = data.post;

      setFormData({
        title: post.title || "",
        slug: post.slug || "",
        content: post.content || "",
        featuredImage: post.featuredImage || "",
        status: post.status || "draft",
        noindex: Boolean(post.noindex),
        metaTitle: post.metaTitle || "",
        metaDescription: post.metaDescription || "",

        // categoryIds: post.Categories?.map((cat) => cat.id) || [],
        // tagIds: post.Tags?.map((tag) => tag.id) || [],
        // sourav
        categoryIds: post.categories?.map((cat) => cat.id) || [],
        tagIds: post.tags?.map((tag) => tag.id) || [],
        keywords: post.keywords ? post.keywords.split(",") : [],
        faqTitle: post.faqTitle || "",
      });
      // setFaqItems(post.faq || []);

      let parsedFaq = [];

      if (post.faq) {
        try {
          parsedFaq =
            typeof post.faq === "string" ? JSON.parse(post.faq) : post.faq;

          // Handle double encoded JSON
          if (typeof parsedFaq === "string") {
            parsedFaq = JSON.parse(parsedFaq);
          }
        } catch (err) {
          parsedFaq = [];
        }
      }

      setFaqItems(Array.isArray(parsedFaq) ? parsedFaq : []);

      if (post.featuredImage) {
        setImagePreview(post.featuredImage);
      }
    } catch (err) {
      console.error("Error fetching post:", err);
      setError("Failed to load post");
    } finally {
      setLoading(false);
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleContentChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      content: value,
    }));
  };

  const handleCategoryChange = (categoryId) => {
    setFormData((prev) => {
      const categoryIds = prev.categoryIds.includes(categoryId)
        ? prev.categoryIds.filter((id) => id !== categoryId)
        : [...prev.categoryIds, categoryId];
      return { ...prev, categoryIds };
    });
  };

  const handleTagChange = (tagId) => {
    setFormData((prev) => {
      const tagIds = prev.tagIds.includes(tagId)
        ? prev.tagIds.filter((id) => id !== tagId)
        : [...prev.tagIds, tagId];
      return { ...prev, tagIds };
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const uploadImage = async () => {
    if (!imageFile) return formData.featuredImage;

    try {
      setUploadingImage(true);
      const formDataObj = new FormData();
      formDataObj.append("file", imageFile);

      const data = await mediaService.uploadMedia(formDataObj);
      return data.file.path;
    } catch (err) {
      console.error("Error uploading image:", err);
      throw new Error("Failed to upload image");
    } finally {
      setUploadingImage(false);
    }
  };

  // sourav
  const getImageSrc = (src) => {
    if (!src) return "";
    if (src.startsWith("http") || src.startsWith("data:")) {
      return src;
    }
    return `${API_BASE}${src}`;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!formData.slug.trim()) {
      newErrors.slug = "Slug is required";
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      newErrors.slug =
        "Slug can only contain lowercase letters, numbers, and hyphens";
    }

    if (!formData.content.trim() || formData.content === "<p><br></p>") {
      newErrors.content = "Content is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // sourav
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setError("Please fix the validation errors");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      let finalFeaturedImage = formData.featuredImage;

      // If new image selected → upload it
      if (imageFile) {
        finalFeaturedImage = await uploadImage();
      }

      // Build post data safely
      const postData = {
        title: formData.title,
        slug: formData.slug,
        content: formData.content,
        status: formData.status,
        noindex: formData.noindex,
        metaTitle: formData.metaTitle,
        metaDescription: formData.metaDescription,
        categoryIds: formData.categoryIds,
        tagIds: formData.tagIds,
        keywords: formData.keywords.join(","),
        faq: faqItems,
      };

      // Only include featuredImage if it has a real value
      if (finalFeaturedImage && finalFeaturedImage.trim() !== "") {
        postData.featuredImage = finalFeaturedImage;
      }

      if (isEditMode) {
        await postService.updatePost(id, postData);
        setSuccess("Post updated successfully");
      } else {
        await postService.createPost(postData);
        setSuccess("Post created successfully");
      }

      setTimeout(() => {
        navigate("/admin/posts");
      }, 1500);
    } catch (err) {
      console.error("Error saving post:", err);
      setError(err.response?.data?.message || "Failed to save post");
    } finally {
      setLoading(false);
    }
  };

  const quillModules = {};

  if (loading && isEditMode) {
    return (
      <div className={styles.container}>
        <Loading text="Loading post..." />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>{isEditMode ? "Edit Post" : "Create New Post"}</h1>
        <Button variant="secondary" onClick={() => navigate("/admin/posts")}>
          Back to Posts
        </Button>
      </div>

      {error && (
        <Alert type="error" message={error} onClose={() => setError(null)} />
      )}
      {success && (
        <Alert
          type="success"
          message={success}
          onClose={() => setSuccess(null)}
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
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              onBlur={handleTitleBlur}
              placeholder="Enter post title"
              error={errors.title}
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="slug">
              Slug <span className={styles.required}>*</span>
            </label>
            <Input
              id="slug"
              name="slug"
              value={formData.slug}
              onChange={handleInputChange}
              placeholder="post-url-slug"
              error={errors.slug}
            />
            <small className={styles.hint}>
              URL-friendly version of the title. Auto-generated from title if
              left empty.
            </small>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="content">
              Content <span className={styles.required}>*</span>
            </label>
            <CKEditorField
              value={formData.content}
              onChange={handleContentChange}
            />
            {errors.content && (
              <span className={styles.error}>{errors.content}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="metaTitle">Meta Title (SEO)</label>
            <Input
              id="metaTitle"
              name="metaTitle"
              value={formData.metaTitle}
              onChange={handleInputChange}
              placeholder="SEO title (defaults to post title)"
            />
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="metaDescription">Meta Description (SEO)</label>
            <Textarea
              id="metaDescription"
              name="metaDescription"
              value={formData.metaDescription}
              onChange={handleInputChange}
              placeholder="SEO description (max 160 characters)"
              rows={3}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Keywords (SEO)</label>

            <div className={styles.keywordInputWrapper}>
              <input
                type="text"
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                placeholder="Enter keyword.."
                className={styles.input}
              />

              <button
                type="button"
                className={styles.addKeywordBtn}
                onClick={handleAddKeyword}
              >
                Add
              </button>
            </div>

            <div className={styles.keywordList}>
              {formData.keywords.map((keyword) => (
                <span key={keyword} className={styles.keywordTag}>
                  {keyword}
                  <button
                    type="button"
                    onClick={() => handleRemoveKeyword(keyword)}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <small className={styles.hint}>
              Press Add to include keywords for SEO.
            </small>
          </div>

          {/* FAQ SECTION */}
          <div className={styles.formGroup}>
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
                    onChange={(e) =>
                      updateFaq(index, "question", e.target.value)
                    }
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
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                className={styles.select}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <div className={styles.checkboxGroup}>
                          <label htmlFor="noindex"> <strong> Disable page for Google Indexing</strong></label>

              <label className={styles.checkboxLabel} htmlFor="noindex">
                <input
                  id="noindex"
                  type="checkbox"
                  checked={formData.noindex}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, noindex: e.target.checked }))
                  }
                />
                <span>
                  <strong>No index, no follow</strong>
                  <small>Keep this post out of search results and prevent crawlers from following its links.</small>
                </span>
              </label>
            </div>
            <div className={styles.formActions}>
              <Button type="submit" disabled={loading || uploadingImage}>
                {loading
                  ? "Saving..."
                  : isEditMode
                    ? "Update Post"
                    : "Create Post"}
              </Button>
            </div>
          </div>

          <div className={styles.sidebarSection}>
            <h3>Featured Image</h3>
            <div className={styles.imageUpload}>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className={styles.fileInput}
                id="featured-image"
              />
              <label htmlFor="featured-image" className={styles.fileLabel}>
                Choose Image
              </label>
              {imagePreview && (
                <div className={styles.imagePreview}>
                  {/* sourav */}
                  <img src={getImageSrc(imagePreview)} alt="Preview" />
                </div>
              )}
            </div>
          </div>

          <div className={styles.sidebarSection}>
            <h3>Categories</h3>
            <div className={styles.checkboxGroup}>
              {categories.length === 0 ? (
                <p className={styles.emptyMessage}>No categories available</p>
              ) : (
                categories.map((category) => (
                  <label key={category.id} className={styles.checkbox}>
                    <input
                      type="checkbox"
                      checked={formData.categoryIds.includes(category.id)}
                      onChange={() => handleCategoryChange(category.id)}
                    />
                    <span>{category.name}</span>
                  </label>
                ))
              )}
            </div>
          </div>

          <div className={styles.sidebarSection}>
            <h3>Tags</h3>
            <div className={styles.checkboxGroup}>
              {tags.length === 0 ? (
                <p className={styles.emptyMessage}>No tags available</p>
              ) : (
                tags.map((tag) => (
                  <label key={tag.id} className={styles.checkbox}>
                    <input
                      type="checkbox"
                      checked={formData.tagIds.includes(tag.id)}
                      onChange={() => handleTagChange(tag.id)}
                    />
                    <span>{tag.name}</span>
                  </label>
                ))
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PostForm;
