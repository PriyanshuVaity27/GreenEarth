// client/src/utils/utils.js

/**
 * Capitalizes the first letter of a string.
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Formats a string to be URL-safe (kebab-case).
 */
export const slugify = (str) => {
  return str.toLowerCase().trim()
    .replace(/[^\w\s-]/g, '') // Remove non-word chars
    .replace(/[\s_-]+/g, '-') // Replace space/underscore with -
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing -
};

/**
 * Safely access nested object properties.
 */
export const getNestedValue = (obj, path, defaultValue = '') => {
  const value = path.split('.').reduce((acc, part) => acc && acc[part], obj);
  return value !== undefined && value !== null ? value : defaultValue;
};