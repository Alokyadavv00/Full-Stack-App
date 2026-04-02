const axios = require("axios");
const isValidHexColor = (color) => {
  return /^#([0-9A-Fa-f]{3}){1,2}$/.test(color);
};
const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};
const validateImageUrl = async (url) => {
  try {
    const response = await axios.head(url, {
      timeout: 5000,
      maxRedirects: 5,
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "image/webp,image/apng,image*;q=0.8"
      }
    });
    const contentType = response.headers["content-type"] || "";
    if (!contentType.startsWith("image/")) {
      return {
        valid: false,
        message: `URL does not point to an image. Received content-type: ${contentType}`,
      };
    }
    return { valid: true, message: "Image URL is valid and accessible." };
  } catch (error) {
    try {
      const response = await axios.get(url, {
        timeout: 5000,
        maxRedirects: 5,
        responseType: "stream",
        headers: {
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
          "Accept": "image/webp,image/apng,image*;q=0.8"
        }
      });
      const contentType = response.headers["content-type"] || "";
      response.data.destroy();
      if (!contentType.startsWith("image/")) {
        return {
          valid: false,
          message: `URL does not point to an image. Received content-type: ${contentType}`,
        };
      }
      return { valid: true, message: "Image URL is valid and accessible." };
    } catch {
      return {
        valid: false,
        message:
          "Background image URL is not accessible. Please provide a valid, publicly accessible image URL.",
      };
    }
  }
};
const validateContent = async (data) => {
  const errors = [];
  const { heading, paragraph, backgroundImage, textColor } = data;
  if (!heading || typeof heading !== "string" || heading.trim() === "") {
    errors.push("Heading is required and must be a non-empty string.");
  }
  if (
    !paragraph ||
    typeof paragraph !== "string" ||
    paragraph.trim() === "" ||
    paragraph.trim() === "<p><br></p>"
  ) {
    errors.push("Paragraph content is required and must not be empty.");
  }
  if (
    !backgroundImage ||
    typeof backgroundImage !== "string" ||
    backgroundImage.trim() === ""
  ) {
    errors.push("Background image URL is required.");
  }
  if (!textColor || typeof textColor !== "string" || textColor.trim() === "") {
    errors.push("Text color is required.");
  }
  if (errors.length > 0) {
    return { isValid: false, errors };
  }
  if (!isValidHexColor(textColor.trim())) {
    errors.push(
      `Invalid HEX color code: "${textColor}". Expected format: #RGB or #RRGGBB (e.g., #FFF or #FF5733).`
    );
  }
  if (!isValidUrl(backgroundImage.trim())) {
    errors.push(
      `Invalid URL format for background image: "${backgroundImage}".`
    );
  }
  if (errors.length > 0) {
    return { isValid: false, errors };
  }
  const imageValidation = await validateImageUrl(backgroundImage.trim());
  if (!imageValidation.valid) {
    errors.push(imageValidation.message);
  }
  return {
    isValid: errors.length === 0,
    errors,
  };
};
module.exports = { validateContent, isValidHexColor, isValidUrl };
