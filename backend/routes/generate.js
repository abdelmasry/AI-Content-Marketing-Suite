const express = require('express');
const router = express.Router();
const { getPrompt } = require('../utils/promptManager');
const { generateChatCompletion, isOllamaError } = require('../utils/llm');
const db = require('../utils/db');

router.post('/', async (req, res) => {
  try {
    const { topic, tone, targetAudience, contentType } = req.body;

    if (!topic || !tone || !targetAudience || !contentType) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        message: 'Please provide topic, tone, target audience, and content type.',
      });
    }

    const systemPrompt = getPrompt(contentType, { topic, tone, targetAudience });

    const generatedText = await generateChatCompletion([
      { role: 'system', content: systemPrompt },
      { role: 'user', content: `Generate a ${contentType} about ${topic}.` },
    ]);

    const newGeneration = {
      id: Date.now(),
      topic,
      tone,
      targetAudience,
      contentType,
      content: generatedText,
      image: null,
      createdAt: new Date().toISOString(),
    };

    db.get('generations').push(newGeneration).write();

    res.json({
      success: true,
      data: {
        id: newGeneration.id,
        content: generatedText,
      },
    });
  } catch (error) {
    console.error('Text generation error:', error);
    res.status(isOllamaError(error) ? 502 : 500).json({
      success: false,
      error: 'Generation Failed',
      message: error.message,
    });
  }
});

module.exports = router;
