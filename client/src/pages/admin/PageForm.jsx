// import { useState, useEffect } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";
// import pageService from "../../services/pageService";
// import Button from "../../components/common/Button";
// import Input from "../../components/common/Input";
// import Select from "../../components/common/Select";
// import Alert from "../../components/common/Alert";
// import Loading from "../../components/common/Loading";
// import styles from "./PageForm.module.css";

// const PageForm = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const isEditMode = Boolean(id);

//   const [formData, setFormData] = useState({
//     title: "",
//     slug: "",
//     content: "",
//     status: "draft",
//     menuLocation: "none",
//     metaTitle: "",
//     metaDescription: "",
//     template: "normal",
//   });

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [fetchLoading, setFetchLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   useEffect(() => {
//     if (isEditMode) {
//       fetchPage();
//     }
//   }, [id]);

//   const fetchPage = async () => {
//     try {
//       setFetchLoading(true);
//       const data = await pageService.getPageById(id);
//       const page = data.page;

//       if (page) {
//         setFormData({
//           title: page.title || "",
//           slug: page.slug || "",
//           content: page.content || "",
//           status: page.status || "draft",
//           menuLocation: page.menuLocation || "none",
//           metaTitle: page.metaTitle || "",
//           metaDescription: page.metaDescription || "",
//           template: page.template || "normal",
//         });
//       }
//     } catch (err) {
//       setError(err.response?.data?.message || "Failed to fetch page");
//     } finally {
//       setFetchLoading(false);
//     }
//   };

//   const generateSlug = (title) => {
//     return title
//       .toLowerCase()
//       .trim()
//       .replace(/[^\w\s-]/g, "")
//       .replace(/\s+/g, "-")
//       .replace(/-+/g, "-");
//   };

//   const handleTitleBlur = () => {
//     if (formData.title && !formData.slug) {
//       setFormData((prev) => ({
//         ...prev,
//         slug: generateSlug(prev.title),
//       }));
//     }
//   };

//   const handleChange = (field, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [field]: value,
//     }));

//     if (errors[field]) {
//       setErrors((prev) => ({
//         ...prev,
//         [field]: "",
//       }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.title.trim()) {
//       newErrors.title = "Title is required";
//     }

//     if (!formData.slug.trim()) {
//       newErrors.slug = "Slug is required";
//     } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
//       newErrors.slug =
//         "Slug can only contain lowercase letters, numbers, and hyphens";
//     }

//     if (!formData.content.trim() || formData.content === "<p><br></p>") {
//       newErrors.content = "Content is required";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateForm()) {
//       return;
//     }

//     try {
//       setLoading(true);
//       setError("");
//       setSuccess("");

//       const pageData = {
//         title: formData.title.trim(),
//         slug: formData.slug.trim(),
//         content: formData.content,
//         status: formData.status,
//         menuLocation: formData.menuLocation,
//         metaTitle: formData.metaTitle.trim() || null,
//         metaDescription: formData.metaDescription.trim() || null,
//         template: formData.template,
//       };

//       if (isEditMode) {
//         await pageService.updatePage(id, pageData);
//         setSuccess("Page updated successfully");
//       } else {
//         await pageService.createPage(pageData);
//         setSuccess("Page created successfully");
//       }

//       setTimeout(() => {
//         navigate("/admin/pages");
//       }, 1500);
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           `Failed to ${isEditMode ? "update" : "create"} page`,
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   const quillModules = {
//     toolbar: [
//       [{ header: [1, 2, 3, false] }],
//       ["bold", "italic", "underline", "strike"],
//       [{ list: "ordered" }, { list: "bullet" }],
//       ["link", "image"],
//       ["clean"],
//     ],
//   };

//   const quillFormats = [
//     "header",
//     "bold",
//     "italic",
//     "underline",
//     "strike",
//     "list",
//     "bullet",
//     "link",
//     "image",
//   ];

//   if (fetchLoading) {
//     return (
//       <div className={styles.container}>
//         <Loading text="Loading page..." />
//       </div>
//     );
//   }

//   return (
//     <div className={styles.pageForm}>
//       <div className={styles.header}>
//         <h1>{isEditMode ? "Edit Page" : "Create New Page"}</h1>
//         <Button variant="secondary" onClick={() => navigate("/admin/pages")}>
//           Back to Pages
//         </Button>
//       </div>

//       {error && (
//         <Alert type="error" message={error} onClose={() => setError("")} />
//       )}
//       {success && (
//         <Alert
//           type="success"
//           message={success}
//           onClose={() => setSuccess("")}
//           autoClose={true}
//           duration={3000}
//         />
//       )}

//       <form onSubmit={handleSubmit} className={styles.form}>
//         <div className={styles.mainContent}>
//           <div className={styles.formGroup}>
//             <label htmlFor="title">
//               Title <span className={styles.required}>*</span>
//             </label>
//             <Input
//               id="title"
//               type="text"
//               value={formData.title}
//               onChange={(e) => handleChange("title", e.target.value)}
//               onBlur={handleTitleBlur}
//               error={errors.title}
//               placeholder="Enter page title"
//             />
//           </div>

//           <div className={styles.formGroup}>
//             <label htmlFor="slug">
//               Slug <span className={styles.required}>*</span>
//             </label>
//             <Input
//               id="slug"
//               type="text"
//               value={formData.slug}
//               onChange={(e) => handleChange("slug", e.target.value)}
//               error={errors.slug}
//               placeholder="page-url-slug"
//             />
//             <small className={styles.hint}>
//               URL-friendly version of the title. Only lowercase letters,
//               numbers, and hyphens.
//             </small>
//           </div>

//           <div className={styles.formGroup}>
//             <label htmlFor="content">
//               Content <span className={styles.required}>*</span>
//             </label>
//             <div className={styles.editorWrapper}>
//               <ReactQuill
//                 theme="snow"
//                 value={formData.content}
//                 onChange={(value) => handleChange("content", value)}
//                 modules={quillModules}
//                 formats={quillFormats}
//                 placeholder="Write your page content here..."
//               />
//             </div>
//             {errors.content && (
//               <span className={styles.errorText}>{errors.content}</span>
//             )}
//           </div>
//         </div>

//         <div className={styles.sidebar}>
//           <div className={styles.sidebarSection}>
//             <h3>Publish</h3>
//             <div className={styles.formGroup}>
//               <label htmlFor="status">Status</label>
//               <Select
//                 id="status"
//                 value={formData.status}
//                 onChange={(e) => handleChange("status", e.target.value)}
//                 options={[
//                   { value: "draft", label: "Draft" },
//                   { value: "published", label: "Published" },
//                 ]}
//               />
//             </div>
//             <div className={styles.formGroup}>
//               <label htmlFor="menuLocation">Menu Location</label>
//               <Select
//                 id="menuLocation"
//                 value={formData.menuLocation}
//                 onChange={(e) => handleChange("menuLocation", e.target.value)}
//                 options={[
//                   { value: "none", label: "None" },
//                   { value: "header", label: "Header Menu" },
//                   { value: "footer", label: "Footer Menu" },
//                 ]}
//               />
//               <small className={styles.hint}>
//                 Choose where this page link should appear
//               </small>
//             </div>
//             <div className={styles.publishActions}>
//               <Button type="submit" disabled={loading} fullWidth>
//                 {loading
//                   ? "Saving..."
//                   : isEditMode
//                     ? "Update Page"
//                     : "Create Page"}
//               </Button>
//             </div>
//           </div>

//           <div className={styles.sidebarSection}>
//             <h3>Template</h3>

//             <div className={styles.formGroup}>
//               <label htmlFor="template">Page Template</label>
//               <Select
//                 id="template"
//                 value={formData.template}
//                 onChange={(e) => handleChange("template", e.target.value)}
//                 options={[
//                   { value: "normal", label: "Normal Page" },
//                   { value: "service_parent", label: "Services Parent Page" },
//                   { value: "service_child", label: "Services Child Page" },
//                 ]}
//               />
//               <small className={styles.hint}>
//                 Select what type of page this is so the frontend can render it
//                 correctly.
//               </small>
//             </div>
//           </div>

//           <div className={styles.sidebarSection}>
//             <h3>SEO</h3>
//             <div className={styles.formGroup}>
//               <label htmlFor="metaTitle">Meta Title</label>
//               <Input
//                 id="metaTitle"
//                 type="text"
//                 value={formData.metaTitle}
//                 onChange={(e) => handleChange("metaTitle", e.target.value)}
//                 placeholder="Custom title for search engines"
//               />
//               <small className={styles.hint}>
//                 Leave empty to use the page title
//               </small>
//             </div>

//             <div className={styles.formGroup}>
//               <label htmlFor="metaDescription">Meta Description</label>
//               <textarea
//                 id="metaDescription"
//                 value={formData.metaDescription}
//                 onChange={(e) =>
//                   handleChange("metaDescription", e.target.value)
//                 }
//                 placeholder="Brief description for search engines"
//                 rows="4"
//                 className={styles.textarea}
//               />
//               <small className={styles.hint}>
//                 Recommended: 150-160 characters
//               </small>
//             </div>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default PageForm;


import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import pageService from '../../services/pageService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Select from '../../components/common/Select';
import Alert from '../../components/common/Alert';
import Loading from '../../components/common/Loading';
import styles from './PageForm.module.css';

const PageForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: '',
    status: 'draft',
    menuLocation: 'none',
    template: 'normal',
    parentId: '',
    metaTitle: '',
    metaDescription: '',
  });

  const [serviceParentOptions, setServiceParentOptions] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchServiceParents();
  }, []);

  useEffect(() => {
    if (isEditMode) {
      fetchPage();
    }
  }, [id]);

  const fetchServiceParents = async () => {
    try {
      const data = await pageService.getAllPages({
        limit: 100,
        template: 'service_parent',
      });

      const options = (data.pages || []).map((page) => ({
        value: String(page.id),
        label: page.title,
      }));

      setServiceParentOptions(options);
    } catch (err) {
      console.error('Failed to fetch service parent pages', err);
    }
  };

  const fetchPage = async () => {
    try {
      setFetchLoading(true);
      const data = await pageService.getPageById(id);
      const page = data.page;

      if (page) {
        setFormData({
          title: page.title || '',
          slug: page.slug || '',
          content: page.content || '',
          status: page.status || 'draft',
          menuLocation: page.menuLocation || 'none',
          template: page.template || 'normal',
          parentId: page.parentId ? String(page.parentId) : '',
          metaTitle: page.metaTitle || '',
          metaDescription: page.metaDescription || '',
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch page');
    } finally {
      setFetchLoading(false);
    }
  };

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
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
    setFormData((prev) => {
      const updated = {
        ...prev,
        [field]: value,
      };

      if (field === 'template' && value !== 'service_child') {
        updated.parentId = '';
      }

      return updated;
    });

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: '',
      }));
    }

    if (field === 'template' && value !== 'service_child' && errors.parentId) {
      setErrors((prev) => ({
        ...prev,
        parentId: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.slug.trim()) {
      newErrors.slug = 'Slug is required';
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      newErrors.slug = 'Slug can only contain lowercase letters, numbers, and hyphens';
    }

    if (!formData.content.trim() || formData.content === '<p><br></p>') {
      newErrors.content = 'Content is required';
    }

    if (formData.template === 'service_child' && !formData.parentId) {
      newErrors.parentId = 'Parent page is required for service child pages';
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
      setError('');
      setSuccess('');

      const pageData = {
        title: formData.title.trim(),
        slug: formData.slug.trim(),
        content: formData.content,
        status: formData.status,
        menuLocation: formData.menuLocation,
        template: formData.template,
        parentId: formData.template === 'service_child' ? Number(formData.parentId) : null,
        metaTitle: formData.metaTitle.trim() || null,
        metaDescription: formData.metaDescription.trim() || null,
      };

      if (isEditMode) {
        await pageService.updatePage(id, pageData);
        setSuccess('Page updated successfully');
      } else {
        await pageService.createPage(pageData);
        setSuccess('Page created successfully');
      }

      setTimeout(() => {
        navigate('/admin/pages');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'create'} page`);
    } finally {
      setLoading(false);
    }
  };

  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'image'],
      ['clean'],
    ],
  };

  const quillFormats = [
    'header',
    'bold',
    'italic',
    'underline',
    'strike',
    'list',
    'bullet',
    'link',
    'image',
  ];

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
        <h1>{isEditMode ? 'Edit Page' : 'Create New Page'}</h1>
        <Button variant="secondary" onClick={() => navigate('/admin/pages')}>
          Back to Pages
        </Button>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} autoClose={true} duration={3000} />}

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
              onChange={(e) => handleChange('title', e.target.value)}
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
              onChange={(e) => handleChange('slug', e.target.value)}
              error={errors.slug}
              placeholder="page-url-slug"
            />
            <small className={styles.hint}>
              URL-friendly version of the title. Only lowercase letters, numbers, and hyphens.
            </small>
          </div>

          <div className={styles.formGroup}>
            <label htmlFor="content">
              Content <span className={styles.required}>*</span>
            </label>
            <div className={styles.editorWrapper}>
              <ReactQuill
                theme="snow"
                value={formData.content}
                onChange={(value) => handleChange('content', value)}
                modules={quillModules}
                formats={quillFormats}
                placeholder="Write your page content here..."
              />
            </div>
            {errors.content && (
              <span className={styles.errorText}>{errors.content}</span>
            )}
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
                onChange={(e) => handleChange('status', e.target.value)}
                options={[
                  { value: 'draft', label: 'Draft' },
                  { value: 'published', label: 'Published' },
                ]}
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="menuLocation">Menu Location</label>
              <Select
                id="menuLocation"
                value={formData.menuLocation}
                onChange={(e) => handleChange('menuLocation', e.target.value)}
                options={[
                  { value: 'none', label: 'None' },
                  { value: 'header', label: 'Header Menu' },
                  { value: 'footer', label: 'Footer Menu' },
                ]}
              />
              <small className={styles.hint}>
                Choose where this page link should appear
              </small>
            </div>

            <div className={styles.publishActions}>
              <Button
                type="submit"
                disabled={loading}
                fullWidth
              >
                {loading ? 'Saving...' : isEditMode ? 'Update Page' : 'Create Page'}
              </Button>
            </div>
          </div>

          <div className={styles.sidebarSection}>
            <h3>Template</h3>

            <div className={styles.formGroup}>
              <label htmlFor="template">Page Template</label>
              <Select
                id="template"
                value={formData.template}
                onChange={(e) => handleChange('template', e.target.value)}
                options={[
                  { value: 'normal', label: 'Normal Page' },
                  { value: 'service_parent', label: 'Services Parent Page' },
                  { value: 'service_child', label: 'Services Child Page' },
                ]}
              />
              <small className={styles.hint}>
                Select the type of page so the frontend can render it correctly.
              </small>
            </div>

            {formData.template === 'service_child' && (
              <div className={styles.formGroup}>
                <label htmlFor="parentId">
                  Parent Service Page <span className={styles.required}>*</span>
                </label>
                <Select
                  id="parentId"
                  value={formData.parentId}
                  onChange={(e) => handleChange('parentId', e.target.value)}
                  options={[
                    { value: '', label: 'Select Parent Service Page' },
                    ...serviceParentOptions,
                  ]}
                />
                {errors.parentId && (
                  <span className={styles.errorText}>{errors.parentId}</span>
                )}
                <small className={styles.hint}>
                  Choose the parent services page for this child service page.
                </small>
              </div>
            )}
          </div>

          <div className={styles.sidebarSection}>
            <h3>SEO</h3>
            <div className={styles.formGroup}>
              <label htmlFor="metaTitle">Meta Title</label>
              <Input
                id="metaTitle"
                type="text"
                value={formData.metaTitle}
                onChange={(e) => handleChange('metaTitle', e.target.value)}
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
                onChange={(e) => handleChange('metaDescription', e.target.value)}
                placeholder="Brief description for search engines"
                rows="4"
                className={styles.textarea}
              />
              <small className={styles.hint}>
                Recommended: 150-160 characters
              </small>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default PageForm;