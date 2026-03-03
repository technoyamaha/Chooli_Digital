import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import tagService from '../../services/tagService';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Alert from '../../components/common/Alert';
import Loading from '../../components/common/Loading';
import styles from './TagForm.module.css';

const TagForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    slug: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (isEditMode) {
      fetchTag();
    }
  }, [id]);

  const fetchTag = async () => {
    try {
      setFetchLoading(true);
      const data = await tagService.getAllTags();
      const tag = data.tags?.find(t => t.id === parseInt(id));
      
      if (tag) {
        setFormData({
          name: tag.name || '',
          slug: tag.slug || '',
        });
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tag');
    } finally {
      setFetchLoading(false);
    }
  };

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  };

  const handleNameBlur = () => {
    if (formData.name && !formData.slug) {
      setFormData((prev) => ({
        ...prev,
        slug: generateSlug(prev.name),
      }));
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
        [field]: '',
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.slug.trim()) {
      newErrors.slug = 'Slug is required';
    } else if (!/^[a-z0-9-]+$/.test(formData.slug)) {
      newErrors.slug = 'Slug can only contain lowercase letters, numbers, and hyphens';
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

      const tagData = {
        name: formData.name.trim(),
        slug: formData.slug.trim(),
      };

      if (isEditMode) {
        await tagService.updateTag(id, tagData);
        setSuccess('Tag updated successfully');
      } else {
        await tagService.createTag(tagData);
        setSuccess('Tag created successfully');
      }

      setTimeout(() => {
        navigate('/admin/tags');
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'create'} tag`);
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className={styles.container}>
        <Loading text="Loading tag..." />
      </div>
    );
  }

  return (
    <div className={styles.tagForm}>
      <div className={styles.header}>
        <h1>{isEditMode ? 'Edit Tag' : 'Create New Tag'}</h1>
        <Button variant="secondary" onClick={() => navigate('/admin/tags')}>
          Back to Tags
        </Button>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} autoClose={true} duration={3000} />}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formContent}>
          <div className={styles.formGroup}>
            <label htmlFor="name">
              Name <span className={styles.required}>*</span>
            </label>
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={handleNameBlur}
              error={errors.name}
              placeholder="Enter tag name"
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
              placeholder="tag-url-slug"
            />
            <small className={styles.hint}>
              URL-friendly version of the name. Only lowercase letters, numbers, and hyphens.
            </small>
          </div>

          <div className={styles.formActions}>
            <Button
              type="submit"
              disabled={loading}
            >
              {loading ? 'Saving...' : isEditMode ? 'Update Tag' : 'Create Tag'}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/admin/tags')}
            >
              Cancel
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default TagForm;
