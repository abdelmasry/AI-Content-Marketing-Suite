const DEFAULT_TEXT_MODEL = 'deepseek-ai/DeepSeek-V3.2';

function getHfToken() {
  return (process.env.HUGGINGFACE_API_KEY || process.env.HF_TOKEN || '').trim();
}

function getTextModel() {
  return process.env.HF_TEXT_MODEL || DEFAULT_TEXT_MODEL;
}

async function chatHuggingFace(messages, model = getTextModel()) {
  const token = getHfToken();
  if (!token) {
    throw new Error('HUGGINGFACE_API_KEY is not set. Add it to backend/.env');
  }

  // Using Hugging Face's OpenAI-compatible chat endpoint
  const response = await fetch(`https://api-inference.huggingface.co/models/${model}/v1/chat/completions`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: model,
      messages: messages,
      max_tokens: 2048,
      stream: false
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`Hugging Face chat failed (${response.status}): ${detail}`);
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content ?? '';
}

async function generateChatCompletion(messages) {
  return chatHuggingFace(messages);
}

function isOllamaError(error) {
  // Keeping the name for compatibility with routes, but checking for HF errors too
  return error.message?.includes('Hugging Face') || error.message?.includes('Ollama');
}

module.exports = {
  generateChatCompletion,
  getTextModel,
  isOllamaError,
};
