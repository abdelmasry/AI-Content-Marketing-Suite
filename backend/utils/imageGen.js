const HF_IMAGE_MODEL = 'black-forest-labs/FLUX.1-schnell';

function getHfToken() {
  const token = (process.env.HUGGINGFACE_API_KEY || process.env.HF_TOKEN || '').trim();
  return token || null;
}

function getInferenceUrl() {
  const modelId = process.env.HF_IMAGE_MODEL || HF_IMAGE_MODEL;
  return `https://router.huggingface.co/hf-inference/models/${modelId}`;
}

function getModelId() {
  return process.env.HF_IMAGE_MODEL || HF_IMAGE_MODEL;
}

/**
 * Generate an image via Hugging Face Inference (Stable Diffusion 3 Medium).
 * @param {string} prompt
 * @returns {Promise<{ url: string, model: string, prompt: string }>}
 */
async function generateImage(prompt) {
  const token = getHfToken();
  if (!token) {
    throw new Error(
      'HUGGINGFACE_API_KEY is not set. Add it to backend/.env (create a token at https://huggingface.co/settings/tokens and accept the model license on the model page).'
    );
  }

  const model = getModelId();
  const response = await fetch(getInferenceUrl(), {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ inputs: prompt }),
  });

  const contentType = response.headers.get('content-type') || '';

  if (response.status === 503) {
    let estimated = 'a few';
    try {
      const body = await response.json();
      if (body.estimated_time) estimated = String(body.estimated_time);
    } catch {
      /* ignore */
    }
    throw new Error(`Hugging Face model is loading. Retry in ${estimated} seconds.`);
  }

  if (!response.ok) {
    const detail = contentType.includes('application/json')
      ? JSON.stringify(await response.json())
      : await response.text();
    throw new Error(`Hugging Face image generation failed (${response.status}): ${detail}`);
  }

  if (contentType.includes('application/json')) {
    const body = await response.json();
    throw new Error(body.error || `Unexpected JSON response: ${JSON.stringify(body)}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const mime = contentType.split(';')[0].trim() || 'image/jpeg';

  return {
    url: `data:${mime};base64,${buffer.toString('base64')}`,
    model,
    prompt,
  };
}

function isImageGenError(error) {
  return (
    error.message?.includes('Hugging Face') ||
    error.message?.includes('HUGGINGFACE_API_KEY')
  );
}

module.exports = {
  generateImage,
  isImageGenError,
  getModelId,
};
