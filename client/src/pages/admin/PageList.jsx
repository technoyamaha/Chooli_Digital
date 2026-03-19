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
    layout: "default",
    pageSlug: "",
    title: "",
    creating: false,
  });

  const [pageOptions, setPageOptions] = useState([]);

  // Drag & drop States
  const [draggedPageId, setDraggedPageId] = useState(null);
  const [reordering, setReordering] = useState(false);

  useEffect(() => {
    fetchPages();
  }, [currentPage, statusFilter]);

  useEffect(() => {
    fetchPageOptions();
  }, []);

  const fetchPageOptions = async () => {
    try {
      const data = await pageService.getAllPages({});

      setPageOptions(data.pages || []);
    } catch (err) {
      console.error("Failed to fetch page options:", err);
    }
  };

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

      const data = await pageService.getAllPagesPublic(params);
      setPages(data.pages || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch pages");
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

  const handleEdit = (page) => {
    // If homepage → go to homepage builder
    if (page.slug === "homepage") {
      navigate("/admin/home");
      return;
    }
    // If service page → go to service builder
    if (page.slug === "seo") {
      navigate("/admin/seo");
      return;
    }
    // If about-us page → go to About-Us builder
    if (page.slug === "about-us") {
      navigate("/admin/about-us");
      return;
    }

    // If service child page → go to its builder using slug dynamically
    // if (page.template === "service") {
    //   navigate(`/admin/services/${page.slug}`);
    //   return;
    // }

    // If contact-us page → go to Contact-Us builder
    if (page.slug === "contact") {
      navigate("/admin/contact");
      return;
    }

    if (page.slug === "pay-per-click") {
      navigate("/admin/pay-per-click");
      return;
    }

    // If web-development page → go to fixed Web Development builder
    if (page.slug === "web-dev") {
      navigate("/admin/seo/web-dev");
      return;
    }

    // Otherwise normal page edit
    navigate(`/admin/pages/edit/${page.id}`);
  };

  const handleDeleteClick = (page) => {
    setDeleteModal({
      isOpen: true,
      pageId: page.id,
      pageTitle: page.title,
    });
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
      layout: "default",
      pageSlug: "",
      title: "",
      creating: false,
    });
  };

  const getServicesParentPage = async () => {
    const data = await pageService.getAllPages({
      page: 1,
      limit: 100,
      slug: "seo",
    });

    return (
      (data.pages || []).find(
        (page) => page.template === "service" && page.pageType === "parent",
      ) || null
    );
  };

  const savePagePriorities = async (updatedPages) => {
    try {
      setReordering(true);

      const payload = updatedPages.map((page, index) => ({
        id: page.id,
        priority: index + 1,
      }));

      await pageService.reorderPages(payload);
      setSuccess("Page order updated successfully");
      fetchPages();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update page order");
      fetchPages();
    } finally {
      setReordering(false);
    }
  };

  const handleCreatePage = async () => {
    if (!createModal.title.trim()) {
      setError("Please enter a page title");
      return;
    }

    try {
      setCreateModal((prev) => ({ ...prev, creating: true }));
      setError("");
      setSuccess("");

      // let slug = generateSlug(createModal.title);

      let slug = generateSlug(createModal.title);

      if (slug === "contact-us") {
        slug = "contact";
      }

      // For the  web-development
      if (slug === "web-development") {
        slug = "web-dev";
      }

      //   OLD   =========================================================
      // let template = "normal";
      // let pageType = "none";
      // let parentId = null;

      // if (createModal.layout === "service") {
      //   template = "service";

      //   if (createModal.pageSlug) {
      //     pageType = "Child";
      //     parentId = createModal.pageSlug;
      //   } else {
      //     pageType = "Parent";
      //     parentId = null;
      //   }
      // }

      // NEW LOGIC  ===============================
      let template = createModal.layout === "service" ? "service" : "normal";
      let pageType = "none";
      let parentId = null;

      if (createModal.pageSlug) {
        parentId = createModal.pageSlug;
        pageType = "child";
      } else {
        pageType = "parent";
      }

      const createdPage = await pageService.createPage({
        title: createModal.title.trim(),
        slug,
        content: "",
        status: "draft",
        menuLocation: "none",
        metaTitle: null,
        metaDescription: null,
        template,
        pageType,
        parentId,
      });

      handleCreateModalClose();
      fetchPages();

      // Open respective editor/builder route immediately after create
      const newPage =
        createdPage?.page || createdPage?.data?.page || createdPage;

      // if (template === "service") {
      //   navigate(`/admin/services/${slug}`);
      //   return;
      // }

      if (slug === "seo") {
        navigate("/admin/seo");
        return;
      }

      if (slug === "contact") {
        navigate("/admin/contact");
        return;
      }

      if (slug === "pay-per-click") {
        navigate("/admin/pay-per-click");
        return;
      }

      if (slug === "web-dev") {
        navigate("/admin/seo/web-dev");
        return;
      }

      if (newPage?.id) {
        navigate(`/admin/pages/edit/${newPage.id}`);
        return;
      }

      // fallback if API doesn't return created page id
      const pageListRes = await pageService.getAllPages({
        page: 1,
        limit: 1,
        slug,
      });

      const matchedPage = pageListRes.pages?.[0];

      // if (matchedPage?.template === "service") {
      //   navigate(`/admin/services/${matchedPage.slug}`);
      //   return;
      // }

      if (matchedPage?.slug === "contact") {
        navigate("/admin/contact");
        return;
      }

      if (matchedPage?.slug === "pay-per-click") {
        navigate("/admin/pay-per-click");
        return;
      }

      if (matchedPage?.slug === "web-dev") {
        navigate("/admin/seo/web-dev");
        return;
      }

      if (matchedPage?.id) {
        navigate(`/admin/pages/edit/${matchedPage.id}`);
        return;
      }

      navigate("/admin/pages");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create page");
      console.log("ERORR HEREEE----- ", err.message);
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

  // Drah & Drop Helper Method's :
  const handleDragStart = (pageId) => {
    setDraggedPageId(pageId);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = async (targetPageId) => {
    if (!draggedPageId || draggedPageId === targetPageId) return;

    const updatedPages = [...pages];
    const draggedIndex = updatedPages.findIndex((p) => p.id === draggedPageId);
    const targetIndex = updatedPages.findIndex((p) => p.id === targetPageId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    const [draggedItem] = updatedPages.splice(draggedIndex, 1);
    updatedPages.splice(targetIndex, 0, draggedItem);

    setPages(updatedPages);
    setDraggedPageId(null);

    await savePagePriorities(updatedPages);
  };

  const handleDragEnd = () => {
    setDraggedPageId(null);
  };

  // Helper for not to add the delete button for the custom slug's
  const nonDeletableSlugs = ["homepage", "about-us", "contact", "seo"];
  const canDeletePage = (page) => {
    return page.template === "normal" && !nonDeletableSlugs.includes(page.slug);
  };

  return (
    <div className="main-create-page">
      <div className={styles.header}>
        <h1>Pages</h1>
        <Button
          onClick={() =>
            setCreateModal({
              isOpen: true,
              layout: "default",
              pageSlug: "",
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
                layout: "default",
                pageSlug: "",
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
          {reordering && (
            <div className={styles.reorderingText}>Updating page order...</div>
          )}

          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Priority</th>
                  <th>Title</th>
                  <th>Status</th>
                  <th>Menu Location</th>
                  <th>Created</th>
                  <th>Updated</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pages.map((page, index) => (
                  <tr
                    key={page.id}
                    draggable
                    onDragStart={() => handleDragStart(page.id)}
                    onDragOver={handleDragOver}
                    onDrop={() => handleDrop(page.id)}
                    onDragEnd={handleDragEnd}
                    className={
                      draggedPageId === page.id ? styles.draggingRow : ""
                    }
                  >
                    <td>
                      <div className={styles.priorityCell}>
                        <span className={styles.dragHandle}>⋮⋮</span>
                        <span>{(currentPage - 1) * 10 + index + 1}</span>
                      </div>
                    </td>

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
                        className="editBtnCustom"
                        onClick={() => handleEdit(page)}
                      >
                        Edit
                      </Button>

                      {canDeletePage(page) && (
                        <Button
                          variant="danger"
                          size="small"
                          className="deleteBtnCustom"
                          onClick={() => handleDeleteClick(page)}
                        >
                          Delete
                        </Button>
                      )}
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
          <p className={styles.createPageText}>
            Choose what kind of page you want to create.
          </p>

          <div className={styles.createField}>
            <label htmlFor="layout">Layout</label>
            <select
              id="layout"
              value={createModal.layout}
              onChange={(e) =>
                setCreateModal((prev) => ({
                  ...prev,
                  layout: e.target.value,
                  pageSlug: "",
                }))
              }
              className={styles.createSelect}
            >
              <option value="default">Default</option>
              <option value="service">Service Layout</option>
            </select>
          </div>

          {/* {createModal.layout === "service" && (
            <div className={styles.createField}>
              <label htmlFor="pageSlug">Pages</label>
              <select
                id="pageSlug"
                value={createModal.pageSlug}
                onChange={(e) =>
                  setCreateModal((prev) => ({
                    ...prev,
                    pageSlug: e.target.value,
                  }))
                }
                className={styles.createSelect}
              >
                <option value="">Select Page</option>
                {pageOptions.map((page) => (
                  <option key={page.id} value={page.slug}>
                    {page.title}
                  </option>
                ))}
              </select>
            </div>
          )} */}

          <div className={styles.createField}>
            <label htmlFor="pageSlug">Parent Page</label>
            <select
              id="pageSlug"
              value={createModal.pageSlug}
              onChange={(e) =>
                setCreateModal((prev) => ({
                  ...prev,
                  pageSlug: e.target.value,
                }))
              }
              className={styles.createSelect}
            >
              <option value="">No Parent</option>
              {/* {pageOptions.map((page) => (
                <option key={page.id} value={page.slug}>
                  {page.title}
                </option>
              ))} */}
              {/* NEW=============== */}
              {pageOptions
                .filter((page) => !page.parentId)
                .map((page) => (
                  <option key={page.id} value={page.slug}>
                    {page.title}
                  </option>
                ))}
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

          {/* OLD============ */}
          {/* <div className={styles.createHintBox}>
            {createModal.layout === "default"
              ? "This will create a normal page."
              : "Select a page if you want to link it under Services, otherwise it will be created as a parent service page."}
          </div> */}
          {/* ===================== */}

          {/* NEW ================= */}

          <div className={styles.createHintBox}>
            {createModal.layout === "default"
              ? "This will create a normal page. You can also optionally assign a parent page."
              : "This will create a service page. You can optionally select a parent page, otherwise it will be created as a parent service page."}
          </div>

          <div className={styles.createModalActions}>
            <Button
              variant="secondary"
              className="cancelBtnCustom"
              onClick={handleCreateModalClose}
            >
              Cancel
            </Button>
            <Button
              className="continueBtnCustom"
              onClick={handleCreatePage}
              disabled={createModal.creating}
            >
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
            className="cancelBtnCustom"
            onClick={handleDeleteCancel}
            disabled={deleting}
          >
            Cancel
          </Button>
          <Button
            variant="danger"
            className="deleteBtnCustom"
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
