const express = require('express');
const router = express.Router();
const { generateImage, isImageGenError } = require('../utils/imageGen');
const db = require('../utils/db');

router.post('/', async (req, res) => {
  try {
    const { topic, tone, contentType, generationId } = req.body;

    if (!topic || !tone || !contentType) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        message: 'Please provide topic, tone, and content type.',
      });
    }

    const imagePrompt = `${tone} visual representation of ${topic}, suitable for ${contentType}, professional marketing style, high quality`;

    const { url: imageUrl, model } = await generateImage(imagePrompt);

    if (generationId) {
      const generation = db.get('generations').find({ id: parseInt(generationId) }).value();
      if (generation) {
        db.get('generations')
          .find({ id: parseInt(generationId) })
          .assign({ image: imageUrl })
          .write();
      }
    }

    res.json({
      success: true,
      data: {
        url: imageUrl,
        prompt: imagePrompt,
        model,
      },
    });
  } catch (error) {
    console.error('Image generation error:', error);
    res.status(isImageGenError(error) ? 502 : 500).json({
      success: false,
      error: 'Image Generation Failed',
      message: error.message,
    });
  }
});

module.exports = router;
