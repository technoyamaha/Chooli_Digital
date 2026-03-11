import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import tagService from '../../services/tagService';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Modal from '../../components/common/Modal';
import Loading from '../../components/common/Loading';
import styles from './TagList.module.css';

const TagList = () => {
  const navigate = useNavigate();
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, tagId: null, tagName: '' });

  useEffect(() => {
    fetchTags();
  }, []);

  const fetchTags = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await tagService.getAllTags();
      setTags(data.tags || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tags');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (tagId) => {
    navigate(`/admin/tags/edit/${tagId}`);
  };

  const handleDeleteClick = (tag) => {
    setDeleteModal({
      isOpen: true,
      tagId: tag.id,
      tagName: tag.name,
    });
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await tagService.deleteTag(deleteModal.tagId);
      setSuccess('Tag deleted successfully');
      setDeleteModal({ isOpen: false, tagId: null, tagName: '' });
      fetchTags();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete tag');
      setDeleteModal({ isOpen: false, tagId: null, tagName: '' });
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ isOpen: false, tagId: null, tagName: '' });
  };

  if (loading && tags.length === 0) {
    return (
      <div className={styles.tagList}>
        <h1>Tags</h1>
        <Loading text="Loading tags..." />
      </div>
    );
  }

  return (
    <div className={styles.tagList}>
      <div className={styles.header}>
        <h1>Tags</h1>
        <Button onClick={() => navigate('/admin/tags/new')}>
          Create New Tag
        </Button>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} autoClose={true} duration={3000} />}

      {tags.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No tags found. Create your first tag to get started!</p>
          <Button onClick={() => navigate('/admin/tags/new')}>
            Create New Tag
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
              {tags.map((tag) => (
                <tr key={tag.id}>
                  <td className={styles.nameCell}>
                    {tag.name}
                  </td>
                  <td className={styles.slugCell}>
                    {tag.slug}
                  </td>
                  <td className={styles.actions}>
                    <Button
                      variant="secondary"
                      className='editBtnCustom'
                      size="small"
                      onClick={() => handleEdit(tag.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      className='DeleteBtnCustom'
                      size="small"
                      onClick={() => handleDeleteClick(tag)}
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
        title="Delete Tag"
      >
        <p>Are you sure you want to delete "{deleteModal.tagName}"?</p>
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

export default TagList;
