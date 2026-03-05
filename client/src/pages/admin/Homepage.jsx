import React, { useEffect, useState } from "react";
import homepageService from "../../services/homepageService";
import uploadService from "../../services/uploadService";
import styles from "./Homepage.module.css";

import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const API_BASE = import.meta.env.VITE_API_URL.replace("/api", "");

const Homepage = () => {
  const quillModules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link", "image"],
      ["clean"],
    ],
  };

  // 1st About Us
  const [about, setAbout] = useState({
    about_title: "",
    about_description: "",
    about_button_text: "",
    about_button_url: "",
    about_image: "",
  });

  // 2nd section - Why Us
  const [whyus, setWhyus] = useState({
    whyus_title: "",
    whyus_description: "",
    whyus_strip1: "",
    whyus_strip2: "",
    whyus_strip3: "",
    whyus_strip4: "",
  });

  // 3rd section - Services (dynamic)
  const [services, setServices] = useState([]);

  // 4th section - Let's Start With Us
  const [startus, setStartus] = useState({
    startus_title: "",
    startus_description: "",
    startus_button_text: "",
    startus_button_url: "",
  });

  const [loading, setLoading] = useState(false);
  useEffect(() => {
    fetchHomepage();
  }, []);

  const fetchHomepage = async () => {
    const res = await homepageService.getHomepage();
    const sections = res.data.data;

    // 1st  ABOUT section
    const aboutSection = sections.find(
      (s) => s.section_key === "about_section",
    );

    if (aboutSection) {
      const fields = {};
      aboutSection.fields.forEach((f) => {
        fields[f.field_key] = f.field_value;
      });

      setAbout((prev) => ({ ...prev, ...fields }));
    }

    // 2nd whyusSection Section
    const whyusSection = sections.find(
      (s) => s.section_key === "whyus_section",
    );

    if (whyusSection) {
      const fields = {};
      whyusSection.fields.forEach((f) => {
        fields[f.field_key] = f.field_value;
      });

      setWhyus((prev) => ({ ...prev, ...fields }));
    }

    // 3rd Services Section
    const servicesSection = sections.find(
      (s) => s.section_key === "services_section",
    );

    if (servicesSection) {
      const temp = {};

      servicesSection.fields.forEach((f) => {
        const match = f.field_key.match(/service_(\d+)_(.+)/);
        if (!match) return;

        const index = match[1];
        const key = match[2];

        if (!temp[index]) temp[index] = {};

        temp[index][key] = f.field_value;
      });

      setServices(Object.values(temp));
    }

    // 5th Start With Us Section
    const startusSection = sections.find(
      (s) => s.section_key === "startus_section",
    );

    if (startusSection) {
      const fields = {};
      startusSection.fields.forEach((f) => {
        fields[f.field_key] = f.field_value;
      });

      setStartus((prev) => ({ ...prev, ...fields }));
    }
  };

  const handleSubmit = async () => {
    setLoading(true);

    const servicesData = {};

    services.forEach((service, i) => {
      const index = i + 1;

      servicesData[`service_${index}_title`] = service.title;
      servicesData[`service_${index}_description`] = service.description;
      servicesData[`service_${index}_keywords`] = service.keywords;
    });

    await homepageService.saveHomepage({
      about_section: about,
      whyus_section: whyus,
      services_section: servicesData,
      startus_section: startus,
    });

    setLoading(false);
    alert("Homepage Saved Successfully!");
  };

  // New Method to handle services
  const addService = () => {
    setServices([...services, { title: "", description: "", keywords: "" }]);
  };

  const deleteService = (index) => {
    const updated = [...services];
    updated.splice(index, 1);
    setServices(updated);
  };

  const updateService = (index, key, value) => {
    const updated = [...services];
    updated[index][key] = value;
    setServices(updated);
  };

  // END HERE ---- >> New Method to handle services

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2>Homepage Builder</h2>
        <button onClick={handleSubmit} className={styles.saveBtn}>
          {loading ? "Saving..." : "Save Homepage"}
        </button>
      </div>

      {/* 1st About Section */}
      <div className={styles.sectionCard}>
        <h3>Section 1 — About / SEO Section</h3>

        <div className={styles.grid}>
          {/* LEFT IMAGE */}
          <div className={styles.imageBox}>
            <label>Section Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files[0];
                if (!file) return;

                const preview = URL.createObjectURL(file);
                setAbout((prev) => ({ ...prev, about_image: preview }));

                uploadService.uploadImage(file).then((uploadedPath) => {
                  setAbout((prev) => ({
                    ...prev,
                    about_image: uploadedPath,
                  }));
                });
              }}
            />

            {about.about_image && (
              <div className={styles.preview}>
                <img
                  src={
                    about.about_image.startsWith("/uploads")
                      ? `${API_BASE}${about.about_image}`
                      : about.about_image
                  }
                  alt="preview"
                />
              </div>
            )}
          </div>

          {/* RIGHT CONTENT */}
          <div>
            <div className={styles.formGroup}>
              <label>Section Title</label>
              <input
                type="text"
                value={about.about_title}
                onChange={(e) =>
                  setAbout((prev) => ({
                    ...prev,
                    about_title: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Button Text</label>
              <input
                type="text"
                value={about.about_button_text}
                onChange={(e) =>
                  setAbout((prev) => ({
                    ...prev,
                    about_button_text: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Button URL</label>
              <input
                type="text"
                placeholder="/services or https://example.com"
                value={about.about_button_url || ""}
                onChange={(e) =>
                  setAbout((prev) => ({
                    ...prev,
                    about_button_url: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>

              <ReactQuill
                theme="snow"
                value={about.about_description}
                onChange={(value) =>
                  setAbout((prev) => ({
                    ...prev,
                    about_description: value,
                  }))
                }
                modules={quillModules}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2nd Why Us Section */}
      <div className={styles.sectionCard}>
        <h3>Section 2 — Why Us</h3>

        <div className={styles.grid}>
          {/* LEFT CONTENT */}
          <div>
            <div className={styles.formGroup}>
              <label>Section Title</label>
              <input
                type="text"
                value={whyus.whyus_title}
                onChange={(e) =>
                  setWhyus((prev) => ({
                    ...prev,
                    whyus_title: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>

              <ReactQuill
                theme="snow"
                value={whyus.whyus_description}
                onChange={(value) =>
                  setWhyus((prev) => ({
                    ...prev,
                    whyus_description: value,
                  }))
                }
                modules={quillModules}
              />
            </div>
          </div>

          {/* RIGHT SIDE STRIPS */}
          <div>
            <div className={styles.formGroup}>
              <label>Strip 1 Text</label>
              <input
                type="text"
                value={whyus.whyus_strip1}
                onChange={(e) =>
                  setWhyus((prev) => ({
                    ...prev,
                    whyus_strip1: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Strip 2 Text</label>
              <input
                type="text"
                value={whyus.whyus_strip2}
                onChange={(e) =>
                  setWhyus((prev) => ({
                    ...prev,
                    whyus_strip2: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Strip 3 Text</label>
              <input
                type="text"
                value={whyus.whyus_strip3}
                onChange={(e) =>
                  setWhyus((prev) => ({
                    ...prev,
                    whyus_strip3: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Strip 4 Text</label>
              <input
                type="text"
                value={whyus.whyus_strip4}
                onChange={(e) =>
                  setWhyus((prev) => ({
                    ...prev,
                    whyus_strip4: e.target.value,
                  }))
                }
              />
            </div>
          </div>
        </div>
      </div>

      {/* 3rd Services Section */}
      <div className={styles.sectionCard}>
        <div className={styles.headerRow}>
          <h3>Section 3 — Services</h3>

          <button onClick={addService} className={styles.addBtn}>
            + Add Service
          </button>
        </div>

        {services.map((service, index) => (
          <div key={index} className={styles.serviceCard}>
            <div className={styles.formGroup}>
              <label>Service Title</label>
              <input
                value={service.title}
                onChange={(e) => updateService(index, "title", e.target.value)}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Description</label>

              <ReactQuill
                theme="snow"
                value={service.description}
                onChange={(value) => updateService(index, "description", value)}
                modules={quillModules}
              />
            </div>

            <div className={styles.formGroup}>
              <label>Keywords</label>
              <input
                value={service.keywords}
                placeholder="Keyword1, Keyword2, Keyword3"
                onChange={(e) =>
                  updateService(index, "keywords", e.target.value)
                }
              />
            </div>

            <button
              className={styles.deleteBtn}
              onClick={() => deleteService(index)}
            >
              Delete Service
            </button>
          </div>
        ))}
      </div>

      {/* 4th Start With Us Section */}
      <div className={styles.sectionCard}>
        <h3>Section 4 — Let's Start With Us</h3>

        <div className={styles.grid}>
          <div>
            <div className={styles.formGroup}>
              <label>Title</label>
              <input
                type="text"
                value={startus.startus_title}
                onChange={(e) =>
                  setStartus((prev) => ({
                    ...prev,
                    startus_title: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Button Text</label>
              <input
                type="text"
                value={startus.startus_button_text}
                onChange={(e) =>
                  setStartus((prev) => ({
                    ...prev,
                    startus_button_text: e.target.value,
                  }))
                }
              />
            </div>

            <div className={styles.formGroup}>
              <label>Button URL</label>
              <input
                type="text"
                placeholder="/contact or https://example.com"
                value={startus.startus_button_url || ""}
                onChange={(e) =>
                  setStartus((prev) => ({
                    ...prev,
                    startus_button_url: e.target.value,
                  }))
                }
              />
            </div>
          </div>

          <div>
            <div className={styles.formGroup}>
              <label>Description</label>

              <ReactQuill
                theme="snow"
                value={startus.startus_description}
                onChange={(value) =>
                  setStartus((prev) => ({
                    ...prev,
                    startus_description: value,
                  }))
                }
                modules={quillModules}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
