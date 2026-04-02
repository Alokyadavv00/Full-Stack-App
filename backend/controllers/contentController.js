/**
 * Content Controller
 *
 * Handles the business logic for content-related API endpoints.
 * Receives validated data from routes and returns structured responses.
 */

const { validateContent } = require("../validators/contentValidator");

/**
 * POST /api/content
 *
 * Receives content data from the frontend form, validates it,
 * and returns a success response with the validated data
 * or an error response with detailed validation errors.
 *
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
const createContent = async (req, res) => {
  try {
    const { heading, paragraph, backgroundImage, textColor } = req.body;

    // Run server-side validation
    const validation = await validateContent({
      heading,
      paragraph,
      backgroundImage,
      textColor,
    });

    // Log the unified form data and validation result clearly in the terminal
    console.log("\nForm Data:");
    console.log(JSON.stringify(req.body, null, 2));
    console.log(validation);

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: "Validation failed. Please fix the errors below.",
        errors: validation.errors,
      });
    }

    // Build the validated content object
    const content = {
      heading: heading.trim(),
      paragraph: paragraph,
      backgroundImage: backgroundImage.trim(),
      textColor: textColor.trim(),
      createdAt: new Date().toISOString(),
    };

    return res.status(200).json({
      success: true,
      message: "Content submitted successfully!",
      data: content,
    });
  } catch (error) {
    console.error("Error in createContent controller:", error.message);
    return res.status(500).json({
      success: false,
      message: "An internal server error occurred. Please try again later.",
      errors: [error.message],
    });
  }
};

module.exports = { createContent };
