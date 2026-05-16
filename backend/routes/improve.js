const express = require('express');
const router = express.Router();
const { generateChatCompletion, isOllamaError } = require('../utils/llm');

router.post('/', async (req, res) => {
  try {
    const { existingText, goal } = req.body;

    if (!existingText || !goal) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields',
        message: 'Please provide existing text and the improvement goal.',
      });
    }

    const analysis = await generateChatCompletion([
      {
        role: 'user',
        content: `Analyze the following text and identify specific areas for improvement to achieve the goal: ${goal}.
Text: "${existingText}"

Provide a concise analysis of what needs to change.`,
      },
    ]);

    const improvedText = await generateChatCompletion([
      {
        role: 'user',
        content: `Based on this analysis: "${analysis}", rewrite the following text to achieve the goal: ${goal}.
Original Text: "${existingText}"

Return only the improved text.`,
      },
    ]);

    res.json({
      success: true,
      data: {
        improvedText,
        explanation: analysis,
      },
    });
  } catch (error) {
    console.error('Improvement error:', error);
    res.status(isOllamaError(error) ? 502 : 500).json({
      success: false,
      error: 'Improvement Failed',
      message: error.message,
    });
  }
});

module.exports = router;
