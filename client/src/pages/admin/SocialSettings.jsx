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
    const data = await socialService.getLinks();
    setLinks(data.links || []);
  };

  const addRow = () => {
    setLinks([
      ...links,
      {
        id: "new-" + Date.now(),
        name: "",
        url: "",
        icon: "",
        isNew: true,
      },
    ]);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Social Links</h1>

        <button onClick={addRow} className={styles.addBtn}>
          + Add Social Link
        </button>
      </div>

      <div className={styles.list}>
        {links.map((link, index) => (
          <SocialRow
            key={link.id}
            link={link}
            refresh={fetchLinks}
          />
        ))}
      </div>
    </div>
  );
};

export default SocialSettings;


const SocialRow = ({ link, refresh }) => {
  const [name, setName] = useState(link.name || "");
  const [url, setUrl] = useState(link.url || "");
  const [iconFile, setIconFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const uploadIcon = async () => {
    if (!iconFile) return link.icon;

    const fd = new FormData();
    fd.append("file", iconFile);

    const res = await mediaService.uploadMedia(fd);
    return res.file.path;
  };

  const save = async () => {
    const icon = await uploadIcon();

    if (link.isNew) {
      await socialService.createLink({
        name,
        url,
        icon,
      });
    } else {
      await socialService.updateLink(link.id, {
        name,
        url,
        icon,
      });
    }

    refresh();
  };

  const remove = async () => {
    if (!link.isNew) {
      await socialService.deleteLink(link.id);
    }
    refresh();
  };

 return (
  <div className={styles.row}>
    
    <div className={styles.iconCell}>
      {(preview || link.icon) ? (
        <img
          src={preview ? preview : `${API_BASE}${link.icon}`}
          className={styles.icon}
        />
      ) : (
        <div className={styles.iconPlaceholder}>No Icon</div>
      )}
    </div>

    <div className={styles.nameCell}>
      <input
        className={styles.input}
        value={name}
        placeholder="Platform name"
        onChange={(e) => setName(e.target.value)}
      />
    </div>

    <div className={styles.urlCell}>
      <input
        className={styles.input}
        value={url}
        placeholder="https://example.com"
        onChange={(e) => setUrl(e.target.value)}
      />
    </div>

    <div className={styles.uploadCell}>
      <label className={styles.uploadBtn}>
        Upload
        <input
          type="file"
          hidden
          onChange={(e) => {
            const file = e.target.files[0];
            setIconFile(file);

            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result);
            reader.readAsDataURL(file);
          }}
        />
      </label>
    </div>

    <div className={styles.actions}>
      <button onClick={save} className={styles.saveBtn}>
        Save
      </button>

      <button onClick={remove} className={styles.deleteBtn}>
        Delete
      </button>
    </div>

  </div>
);
};
