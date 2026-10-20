const isFlexiblePageContent = (content) => {
  try {
    const data = typeof content === "string" ? JSON.parse(content) : content;
    return data?.layout === "flexible" && Array.isArray(data.sections);
  } catch {
    return false;
  }
};

module.exports = { isFlexiblePageContent };
