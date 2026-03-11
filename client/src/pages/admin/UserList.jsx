import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import userService from '../../services/userService';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Modal from '../../components/common/Modal';
import Loading from '../../components/common/Loading';
import styles from './UserList.module.css';

const UserList = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, userId: null, userName: '' });

  // Check if user is Admin
  useEffect(() => {
    if (user && user.role !== 'Admin') {
      navigate('/admin/dashboard');
    }
  }, [user, navigate]);

  useEffect(() => {
    fetchUsers();
  }, [roleFilter]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const params = roleFilter !== 'all' ? { role: roleFilter } : {};
      const data = await userService.getAllUsers(params);
      setUsers(data.users || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (userId) => {
    navigate(`/admin/users/edit/${userId}`);
  };

  const handleDeleteClick = (userToDelete) => {
    setDeleteModal({
      isOpen: true,
      userId: userToDelete.id,
      userName: userToDelete.name,
    });
  };

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await userService.deleteUser(deleteModal.userId);
      setSuccess('User deleted successfully');
      setDeleteModal({ isOpen: false, userId: null, userName: '' });
      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete user');
      setDeleteModal({ isOpen: false, userId: null, userName: '' });
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ isOpen: false, userId: null, userName: '' });
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading && users.length === 0) {
    return (
      <div className={styles.userList}>
        <h1>Users</h1>
        <Loading text="Loading users..." />
      </div>
    );
  }

  return (
    <div className={styles.userList}>
      <div className={styles.header}>
        <h1>Users</h1>
        <Button onClick={() => navigate('/admin/users/new')}>
          Create New User
        </Button>
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} autoClose={true} duration={3000} />}

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label htmlFor="roleFilter">Filter by Role:</label>
          <select
            id="roleFilter"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className={styles.roleSelect}
          >
            <option value="all">All Roles</option>
            <option value="Admin">Admin</option>
            <option value="Editor">Editor</option>
            <option value="Author">Author</option>
            <option value="User">User</option>
          </select>
        </div>
      </div>

      {users.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No users found.</p>
        </div>
      ) : (
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Created Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((userItem) => (
                <tr key={userItem.id}>
                  <td className={styles.nameCell}>
                    {userItem.name}
                  </td>
                  <td className={styles.emailCell}>
                    {userItem.email}
                  </td>
                  <td className={styles.roleCell}>
                    <span className={`${styles.roleBadge} ${styles[`role${userItem.role}`]}`}>
                      {userItem.role}
                    </span>
                  </td>
                  <td className={styles.dateCell}>
                    {formatDate(userItem.createdAt)}
                  </td>
                  <td className={styles.actions}>
                    <Button
                      variant="secondary"
                      className='editBtnCustom'
                      size="small"
                      onClick={() => handleEdit(userItem.id)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      className='deleteBtnCustom'
                      size="small"
                      onClick={() => handleDeleteClick(userItem)}
                      disabled={userItem.id === user?.id}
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
        title="Delete User"
      >
        <p>Are you sure you want to delete "{deleteModal.userName}"?</p>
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

export default UserList;
