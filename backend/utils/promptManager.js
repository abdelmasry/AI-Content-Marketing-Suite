const fs = require('fs');
const path = require('path');

/**
 * Loads a prompt template from the file system and replaces placeholders with actual values.
 * @param {string} contentType - The content type (e.g., 'blog_post', 'email').
 * @param {Object} values - The values to replace in the template.
 * @returns {string} The formatted prompt.
 */
function getPrompt(contentType, values) {
  const filePath = path.join(__dirname, '..', 'prompts', `${contentType}.txt`);

  if (!fs.existsSync(filePath)) {
    throw new Error(`Prompt template for ${contentType} not found.`);
  }

  let prompt = fs.readFileSync(filePath, 'utf8');

  for (const [key, value] of Object.entries(values)) {
    prompt = prompt.replace(`{{${key}}}`, value);
  }

  return prompt;
}

module.exports = { getPrompt };
