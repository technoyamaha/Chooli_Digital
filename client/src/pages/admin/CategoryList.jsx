import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import categoryService from '../../services/categoryService';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Modal from '../../components/common/Modal';
import Loading from '../../components/common/Loading';
import styles from './CategoryList.module.css';

const CategoryList = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, categoryId: null, categoryName: '' });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await categoryService.getAllCategories();
      setCategories(data.categories || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch categories');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (categoryId) => {
    navigate(`/admin/categories/edit/${categoryId}`);
  };

  const handleDeleteClick = (category) => {
    setDeleteModal({
      isOpen: true,
      categoryId: category.id,
      categoryName: category.name,
    });
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await categoryService.deleteCategory(deleteModal.categoryId);
      setSuccess('Category deleted successfully');
      setDeleteModal({ isOpen: false, categoryId: null, categoryName: '' });
      fetchCategories();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete category');
      setDeleteModal({ isOpen: false, categoryId: null, categoryName: '' });
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ isOpen: false, categoryId: null, categoryName: '' });
  };

  if (loading && categories.length === 0) {
    return (
      <div className={styles.categoryList}>
        <h1>Categories</h1>
        <Loading text="Loading categories..." />
      </div>
    );
  }

  return (
    <div className={styles.categoryList}>
      <div className={styles.header}>
        <h1>Categories</h1>
        <Button onClick={() => navigate('/admin/categories/new')}>
          Create New Category
        </Button>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} autoClose={true} duration={3000} />}

      {categories.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No categories found. Create your first category to get started!</p>
          <Button onClick={() => navigate('/admin/categories/new')}>
            Create New Category
          </Button>
        </div>
      ) : (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Slug</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category.id}>
                  <td className={styles.nameCell}>
                    {category.name}
                  </td>
                  <td className={styles.slugCell}>
                    {category.slug}
                  </td>
                  <td className={styles.actions}>
                    <Button
                      variant="secondary"
                      size="small"
                      className='editBtnCustom'
                      onClick={() => handleEdit(category.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="small"
                      className='DeleteBtnCustom'
                      onClick={() => handleDeleteClick(category)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        isOpen={deleteModal.isOpen}
        onClose={handleDeleteCancel}
        title="Delete Category"
      >
        <p>Are you sure you want to delete "{deleteModal.categoryName}"?</p>
        <p>This action cannot be undone.</p>
        <div className={styles.modalActions}>
          <Button variant="secondary" onClick={handleDeleteCancel} disabled={deleting}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteConfirm} disabled={deleting}>
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default CategoryList;
