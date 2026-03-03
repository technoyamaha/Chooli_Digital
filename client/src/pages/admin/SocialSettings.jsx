import { useEffect, useState } from "react";
import socialService from "../../services/socialService";
import mediaService from "../../services/mediaService";
import styles from "./SocialSettings.module.css";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const SocialSettings = () => {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    try {
      const data = await socialService.getLinks();
      setLinks(data.links || []);
    } catch (err) {
      console.error("Failed to load social links");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Social Links</h1>
      </div>

      <div className={styles.list}>
        {links.map((link) => (
          <SocialRow key={link.id} link={link} onUpdated={fetchLinks} />
        ))}
      </div>
    </div>
  );
};

export default SocialSettings;

/* ================= ROW COMPONENT ================= */

const SocialRow = ({ link, onUpdated }) => {
  const [url, setUrl] = useState(link.url || "");
  const [iconFile, setIconFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleIconChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIconFile(file);

    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result);
    reader.readAsDataURL(file);
  };

  const uploadIcon = async () => {
    if (!iconFile) return link.icon;

    const fd = new FormData();
    fd.append("file", iconFile);

    const res = await mediaService.uploadMedia(fd);
    return res.file.path;
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);

      const icon = await uploadIcon();

      await socialService.updateLink(link.id, {
        url,
        icon,
      });

      onUpdated();
    } catch (err) {
      console.error("Update failed");
    } finally {
      setLoading(false);
    }
  };

 return (
  <div className={styles.row}>
    <div className={styles.left}>
      {(preview || link.icon) && (
        <img
          src={preview ? preview : `${API_BASE}${link.icon}`}
          alt={link.name}
          className={styles.icon}
        />
      )}
      <span className={styles.platformName}>{link.name}</span>
    </div>

    <input
      type="text"
      value={url}
      placeholder="Enter URL"
      onChange={(e) => setUrl(e.target.value)}
      className={styles.urlInput}
    />

    <label className={styles.fileUpload}>
      Upload
      <input type="file" onChange={handleIconChange} hidden />
    </label>

    <button
      onClick={handleUpdate}
      disabled={loading}
      className={styles.updateBtn}
    >
      {loading ? "Saving..." : "Update"}
    </button>
  </div>
);
};
