import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import pageService from "../../services/pageService";
import Button from "../../components/common/Button";
import Alert from "../../components/common/Alert";
import Modal from "../../components/common/Modal";
import Loading from "../../components/common/Loading";
import {
  createFlexiblePageData,
  isFlexiblePageContent,
  serializeFlexiblePageContent,
} from "../../utils/flexiblePage";

import styles from "./PageList.module.css";

const PageList = () => {
  const navigate = useNavigate();
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [duplicatingId, setDuplicatingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [statusFilter, setStatusFilter] = useState("all");
  const [indexingFilter, setIndexingFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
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

  // States for the priority
  const [priorityEdits, setPriorityEdits] = useState({});

  useEffect(() => {
    const timer = setTimeout(fetchPages, 250);
    return () => clearTimeout(timer);
  }, [currentPage, statusFilter, indexingFilter, searchTerm]);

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
      if (indexingFilter !== "all") {
        params.noindex = indexingFilter;
      }
      if (searchTerm.trim()) {
        params.search = searchTerm.trim();
      }

      const data = await pageService.getAllPagesAdmin(params);
      const fetchedPages = data.pages || [];
      setPages(fetchedPages);
      setTotalPages(data.totalPages || 1);

      const priorityMap = {};
      fetchedPages.forEach((page) => {
        priorityMap[page.id] = page.priority ?? "";
      });
      setPriorityEdits(priorityMap);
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

  const handleEdit = async (page) => {
    // If homepage → go to homepage builder
    if (page.slug === "homepage") {
      navigate("/admin/home");
      return;
    }

    // If giving-back → go to giving-back builder
    if (page.slug === "giving-back") {
      navigate("/admin/giving-back");
      return;
    }

    // If service page → go to service builder
    // if (page.slug === "seo") {
    //   navigate("/admin/seo");
    //   return;
    // }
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

    try {
      const pageDetails = await pageService.getPageById(page.id);
      const pageContent = pageDetails?.page?.content || "";

      if (isFlexiblePageContent(pageContent)) {
        navigate(`/admin/pages/builder/${page.id}`);
        return;
      }
    } catch (err) {
      console.error("Failed to check page layout:", err);
    }

    // Otherwise normal page edit
    navigate(`/admin/pages/edit/${page.id}`);
  };

  const handleDuplicate = async (page) => {
    setDuplicatingId(page.id);
    setError("");
    setSuccess("");
    try {
      const result = await pageService.duplicatePage(page.id);
      navigate(`/admin/pages/builder/${result.page.id}`);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to duplicate page");
    } finally {
      setDuplicatingId(null);
    }
  };

  const handleDeleteClick = (page) => {
    setDeleteModal({
      isOpen: true,
      pageId: page.id,
      pageTitle: page.title,
    });
  };

  // helper's for the priority
  const handlePriorityChange = (pageId, value) => {
    setPriorityEdits((prev) => ({
      ...prev,
      [pageId]: value,
    }));
  };

  const handlePrioritySave = async (pageId) => {
    try {
      const newPriority = Number(priorityEdits[pageId]);

      if (!Number.isInteger(newPriority) || newPriority < 1) {
        setError("Priority must be a positive number");
        return;
      }

      setError("");
      setSuccess("");

      const allPagesRes = await pageService.getAllPagesAdmin({
        page: 1,
        limit: 1000,
      });

      const allPages = [...(allPagesRes.pages || [])].sort((a, b) => {
        if (a.priority !== b.priority) return a.priority - b.priority;
        return new Date(a.createdAt) - new Date(b.createdAt);
      });

      const movedPage = allPages.find((page) => page.id === pageId);

      if (!movedPage) {
        setError("Page not found");
        return;
      }

      const remainingPages = allPages.filter((page) => page.id !== pageId);

      let insertIndex = newPriority - 1;

      if (insertIndex < 0) insertIndex = 0;
      if (insertIndex > remainingPages.length) {
        insertIndex = remainingPages.length;
      }

      remainingPages.splice(insertIndex, 0, movedPage);

      const reorderedPayload = remainingPages.map((page, index) => ({
        id: page.id,
        priority: index + 1,
      }));

      await pageService.reorderPages(reorderedPayload);

      setSuccess("Page priorities updated successfully");

      const nextTotalPages = Math.max(
        1,
        Math.ceil(reorderedPayload.length / 10),
      );

      if (currentPage > nextTotalPages) {
        setCurrentPage(nextTotalPages);
      } else {
        await fetchPages();
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update priority");
    }
  };

  // helper's Method
  const handleDeleteConfirm = async () => {
    try {
      setDeleting(true);

      await pageService.deletePage(deleteModal.pageId);

      setSuccess("Page deleted successfully");
      setDeleteModal({ isOpen: false, pageId: null, pageTitle: "" });

      const remainingRowsOnCurrentPage = pages.length - 1;

      if (remainingRowsOnCurrentPage === 0 && currentPage > 1) {
        setCurrentPage((prev) => prev - 1);
      } else {
        await fetchPages();
      }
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

  const handleCreatePage = async () => {
    if (!createModal.title.trim()) {
      setError("Please enter a page title");
      return;
    }

    try {
      setCreateModal((prev) => ({ ...prev, creating: true }));
      setError("");
      setSuccess("");

      let slug = generateSlug(createModal.title);

      if (slug === "contact-us") {
        slug = "contact";
      }

      // For the  web-development
      if (slug === "web-development") {
        slug = "web-dev";
      }

      let template = createModal.layout === "service" ? "service" : "normal";
      let pageType = "none";
      let parentId = null;

      if (createModal.pageSlug) {
        parentId = Number(createModal.pageSlug);
        pageType = "child";
      } else if (createModal.layout === "service") {
        pageType = "parent";
      } else {
        pageType = "none";
      }

      const flexibleContent =
        createModal.layout === "flexible"
          ? serializeFlexiblePageContent(
              createFlexiblePageData({
                sections: [],
              }),
            )
          : "";

      const createdPage = await pageService.createPage({
        title: createModal.title.trim(),
        slug,
        content: flexibleContent,
        status: "draft",
        menuLocation: "none",
        metaTitle: null,
        metaDescription: null,
        template,
        pageType,
        parentId,
      });

      handleCreateModalClose();
      await fetchPages();

      // Open respective editor/builder route immediately after create
      const newPage =
        createdPage?.page || createdPage?.data?.page || createdPage;

      if (createModal.layout === "flexible" && newPage?.id) {
        navigate(`/admin/pages/builder/${newPage.id}`);
        return;
      }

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

      if (slug === "giving-back") {
        navigate("/admin/giving-back");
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

      if (createModal.layout === "flexible" && matchedPage?.id) {
        navigate(`/admin/pages/builder/${matchedPage.id}`);
        return;
      }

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

      if (matchedPage?.slug === "giving-back") {
        navigate("/admin/giving-back");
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

  // Helper for not to add the delete button for the custom slug's
  const nonDeletableSlugs = [
    "homepage",
    "about-us",
    "contact",
    "seo",
    "giving-back",
  ];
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
        <div className={styles.searchGroup}>
          <label htmlFor="page-search">Search:</label>
          <input
            id="page-search"
            type="search"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search title or slug"
            className={styles.searchInput}
          />
        </div>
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
        <div className={styles.filterGroup}>
          <label htmlFor="indexing">Indexing:</label>
          <select
            id="indexing"
            value={indexingFilter}
            onChange={(e) => {
              setIndexingFilter(e.target.value);
              setCurrentPage(1);
            }}
            className={styles.filterSelect}
          >
            <option value="all">All</option>
            <option value="true">Noindex, nofollow</option>
            <option value="false">Index, follow</option>
          </select>
        </div>
      </div>

      {pages.length === 0 ? (
        <div className={styles.emptyState}>
          <p>{searchTerm ? "No pages match your search." : "No pages found. Create your first page to get started!"}</p>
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
                  <tr key={page.id}>
                    <td>
                      <div className={styles.priorityCell}>
                        <span className={styles.priorityBadge}>
                          #{page.priority}
                        </span>

                        <div className={styles.priorityEditor}>
                          <input
                            type="number"
                            min="1"
                            value={priorityEdits[page.id] ?? ""}
                            onChange={(e) =>
                              handlePriorityChange(page.id, e.target.value)
                            }
                            className={styles.priorityInput}
                          />
                          <button
                            type="button"
                            className={styles.prioritySaveBtn}
                            onClick={() => handlePrioritySave(page.id)}
                            title="Update priority"
                          >
                            Save
                          </button>
                        </div>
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

                      {page.isFlexible && (
                        <Button
                          variant="secondary"
                          size="small"
                          disabled={duplicatingId !== null}
                          onClick={() => handleDuplicate(page)}
                           className="duplicateBtnCustm"
                        >
                          {duplicatingId === page.id ? "Duplicating..." : "Duplicate"}
                        </Button>
                      )}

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
              <option value="flexible">Flexible Section Layout</option>
            </select>
          </div>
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
              {pageOptions
                .map((page) => (
                  <option key={page.id} value={page.id}>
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
          <div className={styles.createHintBox}>
            {createModal.layout === "default" &&
              "This will create a normal page. You can also optionally assign a parent page."}
            {createModal.layout === "service" &&
              "This will create a service page. You can optionally select a parent page, otherwise it will be created as a parent service page."}
            {createModal.layout === "flexible" &&
              "This will create a page that uses the flexible section builder with optional images, cards, tabs, FAQs, CTAs, and custom CSS classes."}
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
