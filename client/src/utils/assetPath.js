/**
 * Get the correct asset path based on environment
 * @param {string} path - The asset path (e.g., '/images/logo.svg')
 * @returns {string} - The full asset path with base URL
 */
export const getAssetPath = (path) => {
  const base = import.meta.env.BASE_URL || '/'
  // Remove leading slash from path if present
  const cleanPath = path.startsWith('/') ? path.slice(1) : path
  // Ensure base ends with slash
  const baseWithSlash = base.endsWith('/') ? base : `${base}/`
  // Combine base and path
  return `${baseWithSlash}${cleanPath}`
}

export default getAssetPath
