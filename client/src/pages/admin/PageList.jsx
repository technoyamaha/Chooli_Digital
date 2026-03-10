import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import pageService from "../../services/pageService";
import Button from "../../components/common/Button";
import Alert from "../../components/common/Alert";
import Modal from "../../components/common/Modal";
import Loading from "../../components/common/Loading";

import styles from "./PageList.module.css";

const PageList = () => {
  const navigate = useNavigate();
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState("all");
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    pageId: null,
    pageTitle: "",
  });

  const [createModal, setCreateModal] = useState({
    isOpen: false,
    pageKind: "default",
    builderType: "",
    title: "",
    creating: false,
  });

  useEffect(() => {
    fetchPages();
  }, [currentPage, statusFilter]);

  const fetchPages = async () => {
    try {
      setLoading(true);
      setError("");
      const params = {
        page: currentPage,
        limit: 10,
      };

      if (statusFilter !== "all") {
        params.status = statusFilter;
      }

      const data = await pageService.getAllPages(params);
      setPages(data.pages || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch pages");
    } finally {
      setLoading(false);
    }
  };

  // NEW
  const getServicesParentPage = async () => {
    const data = await pageService.getAllPages({ page: 1, limit: 100 });
    return (data.pages || []).find(
      (page) =>
        page.slug === "services" &&
        page.template === "service" &&
        page.pageType === "parent",
    );
  };

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  const handleEdit = (page) => {
    // If homepage → go to homepage builder
    if (page.slug === "homepage") {
      navigate("/admin/home");
      return;
    }
    // If service page → go to services builder
    if (page.slug === "services") {
      navigate("/admin/services");
      return;
    }
    // If about-us page → go to About-Us builder
    if (page.slug === "about-us") {
      navigate("/admin/about-us");
      return;
    }

    // If service child page → go to its builder
    if (page.template === "service") {
      if (page.slug === "web-development") {
        navigate("/admin/web-development");
        return;
      }
    }

    // Otherwise normal page edit
    navigate(`/admin/pages/edit/${page.id}`);
  };

  // helper's Method

  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);
      await pageService.deletePage(deleteModal.pageId);
      setSuccess("Page deleted successfully");
      setDeleteModal({ isOpen: false, pageId: null, pageTitle: "" });
      fetchPages();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete page");
      setDeleteModal({ isOpen: false, pageId: null, pageTitle: "" });
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ isOpen: false, pageId: null, pageTitle: "" });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const handleCreateModalClose = () => {
    setCreateModal({
      isOpen: false,
      pageKind: "default",
      builderType: "",
      title: "",
      creating: false,
    });
  };

  const handleCreatePage = async () => {
    if (createModal.pageKind === "default") {
      navigate("/admin/pages/new", {
        state: { pageKind: "default" },
      });
      handleCreateModalClose();
      return;
    }

    if (!createModal.builderType) {
      setError("Please select a service builder");
      return;
    }

    if (!createModal.title.trim()) {
      setError("Please enter a page title");
      return;
    }

    try {
      setCreateModal((prev) => ({ ...prev, creating: true }));
      setError("");
      setSuccess("");

      let slug = generateSlug(createModal.title);
      let pageType = "parent";
      let serviceId = null;

      if (createModal.builderType === "services") {
        slug = "services";
        pageType = "parent";
        serviceId = null;
      }

      if (createModal.builderType === "web-development") {
        const servicesParent = await getServicesParentPage();

        if (!servicesParent) {
          setError("Please add a Service parent first");
          setCreateModal({
            isOpen: true,
            pageKind: "default",
            builderType: "",
            title: "",
            creating: false,
          });
          return;
        }

        slug = "web-development";
        pageType = "child";
        serviceId = servicesParent.id;
      }

      await pageService.createPage({
        title: createModal.title.trim(),
        slug,
        content: "",
        status: "draft",
        menuLocation: "none",
        metaTitle: null,
        metaDescription: null,
        template: "service",
        pageType,
        serviceId,
      });

      handleCreateModalClose();
      fetchPages();

      if (createModal.builderType === "services") {
        navigate("/admin/services");
        return;
      }

      if (createModal.builderType === "web-development") {
        navigate("/admin/web-development");
        return;
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create page");
      setCreateModal((prev) => ({ ...prev, creating: false }));
    }
  };

  if (loading && pages.length === 0) {
    return (
      <div className={styles.pageList}>
        <h1>Pages</h1>
        <Loading text="Loading pages..." />
      </div>
    );
  }

  return (
    <div className={styles.pageList}>
      <div className={styles.header}>
        <h1>Pages</h1>
        <Button
          onClick={() =>
            setCreateModal({
              isOpen: true,
              pageKind: "default",
              builderType: "",
              title: "",
              creating: false,
            })
          }
        >
          Create New Page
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

      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
            className={styles.filterSelect}
          >
            <option value="all">All</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
      </div>

      {pages.length === 0 ? (
        <div className={styles.emptyState}>
          <p>No pages found. Create your first page to get started!</p>
          <Button
            onClick={() =>
              setCreateModal({
                isOpen: true,
                pageKind: "default",
                builderType: "",
                title: "",
                creating: false,
              })
            }
          >
            Create New Page
          </Button>
        </div>
      ) : (
        <>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Menu Location</th>
                  <th>Created</th>
                  <th>Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((page) => (
                  <tr key={page.id}>
                    <td className={styles.titleCell}>
                      <div className={styles.title}>{page.title}</div>
                      <div className={styles.slug}>/{page.slug}</div>
                    </td>
                    <td>
                      <span
                        className={`${styles.badge} ${styles[page.status]}`}
                      >
                        {page.status}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`${styles.badge} ${styles.menuLocation}`}
                      >
                        {page.menuLocation === "header"
                          ? "Header"
                          : page.menuLocation === "footer"
                            ? "Footer"
                            : "None"}
                      </span>
                    </td>
                    <td>{formatDate(page.createdAt)}</td>
                    <td>{formatDate(page.updatedAt)}</td>
                    <td className={styles.actions}>
                      <Button
                        variant="secondary"
                        size="small"
                        onClick={() => handleEdit(page)}
                      >
                        Edit
                      </Button>
                      {/* <Button
                        variant="danger"
                        size="small"
                        onClick={() => handleDeleteClick(page)}
                      >
                        Delete
                      </Button> */}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className={styles.pagination}>
              <Button
                variant="secondary"
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              <span className={styles.pageInfo}>
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="secondary"
                onClick={() =>
                  setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                }
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}

      <Modal
        isOpen={createModal.isOpen}
        onClose={handleCreateModalClose}
        title="Create New Page"
      >
        <div className={styles.createPageModal}>
          <div className={styles.createPageIcon}>＋</div>

          <p className={styles.createPageText}>
            Choose what kind of page you want to create.
          </p>

          <div className={styles.createField}>
            <label htmlFor="pageKind">Page Type</label>
            <select
              id="pageKind"
              value={createModal.pageKind}
              onChange={(e) =>
                setCreateModal((prev) => ({
                  ...prev,
                  pageKind: e.target.value,
                  builderType: "",
                  title: "",
                }))
              }
              className={styles.createSelect}
            >
              <option value="default">Default Page</option>
              <option value="service">Service Page</option>
            </select>
          </div>

          {createModal.pageKind === "service" && (
            <>
              <div className={styles.createField}>
                <label htmlFor="builderType">Builder Type</label>
                <select
                  id="builderType"
                  value={createModal.builderType}
                  onChange={(e) =>
                    setCreateModal((prev) => ({
                      ...prev,
                      builderType: e.target.value,
                      title:
                        e.target.value === "services"
                          ? "Services"
                          : e.target.value === "web-development"
                            ? "Web Development"
                            : prev.title,
                    }))
                  }
                  className={styles.createSelect}
                >
                  <option value="">Select Builder</option>
                  <option value="services">Services</option>
                  <option value="web-development">Web Development</option>
                </select>
              </div>

              <div className={styles.createField}>
                <label htmlFor="pageTitle">Page Title</label>
                <input
                  id="pageTitle"
                  type="text"
                  value={createModal.title}
                  onChange={(e) =>
                    setCreateModal((prev) => ({
                      ...prev,
                      title: e.target.value,
                    }))
                  }
                  className={styles.createInput}
                  placeholder="Enter page title"
                />
              </div>
            </>
          )}

          <div className={styles.createHintBox}>
            {createModal.pageKind === "default"
              ? "This will open the regular page form with content editor."
              : createModal.builderType === "services"
                ? "This will create the Services parent page and open its builder."
                : createModal.builderType === "web-development"
                  ? "This will create the Web Development child page and open its builder."
                  : "Select a builder and title to continue."}
          </div>

          <div className={styles.createModalActions}>
            <Button variant="secondary" onClick={handleCreateModalClose}>
              Cancel
            </Button>
            <Button onClick={handleCreatePage} disabled={createModal.creating}>
              {createModal.creating ? "Creating..." : "Continue"}
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={deleteModal.isOpen}
        onClose={handleDeleteCancel}
        title="Delete Page"
      >
        <p>Are you sure you want to delete "{deleteModal.pageTitle}"?</p>
        <p>This action cannot be undone.</p>
        <div className={styles.modalActions}>
          <Button
            variant="secondary"
            onClick={handleDeleteCancel}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={handleDeleteConfirm}
            disabled={deleting}
          >
            {deleting ? "Deleting..." : "Delete"}
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default PageList;
