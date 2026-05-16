import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { generateContent, generateImage } from '../api';
import Icon from './ui/Icon';

const CONTENT_TYPES = [
  { id: 'blog_post', label: 'Blog', icon: 'article' },
  { id: 'linkedin_post', label: 'LinkedIn', icon: 'share' },
  { id: 'ad_copy', label: 'Ad Copy', icon: 'ad_units' },
  { id: 'email', label: 'Email', icon: 'mail' },
] as const;

const TONES = [
  { value: 'professional', label: 'Authoritative & Professional' },
  { value: 'friendly', label: 'Friendly & Approachable' },
  { value: 'bold', label: 'Provocative & Bold' },
  { value: 'witty', label: 'Witty & Humorous' },
];

type GeneratorProps = {
  onNavigateImprove?: () => void;
};

const Generator = ({ onNavigateImprove }: GeneratorProps) => {
  const [formData, setFormData] = useState({
    topic: '',
    tone: 'professional',
    targetAudience: '',
    contentType: 'blog_post',
    llmProvider: 'huggingface:deepseek-ai/DeepSeek-V3.2',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ content: string; id?: number } | null>(null);
  const [imageLoading, setImageLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const onGenerateText = async () => {
    if (!formData.topic.trim()) {
      alert('Please enter a topic or keyword.');
      return;
    }
    setLoading(true);
    setResult(null);
    setImageUrl(null);
    try {
      const response = await generateContent(formData);
      setResult(response.data.data);
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      alert(message || 'Failed to generate content');
    } finally {
      setLoading(false);
    }
  };

  const onGenerateImage = async () => {
    setImageLoading(true);
    try {
      const response = await generateImage({ ...formData, generationId: result?.id });
      setImageUrl(response.data.data.url);
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      alert(message || 'Failed to generate image');
    } finally {
      setImageLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const draftLabel = formData.topic
    ? `Draft — ${formData.topic.slice(0, 40)}${formData.topic.length > 40 ? '…' : ''}`
    : 'Awaiting configuration';

  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden md:flex-row">
      {/* Config panel */}
      <section className="flex w-full shrink-0 flex-col gap-lg overflow-y-auto border-r border-outline-variant/30 bg-surface-container-low p-md md:h-full md:w-[380px] max-md:max-h-[45vh]">
        <div>
          <h1 className="text-headline-sm font-semibold text-on-surface">Configure Content Generator</h1>
          <p className="mt-xs text-body-sm text-on-surface-variant">
            Define the parameters for your next high-performing content piece.
          </p>
        </div>

        <div className="flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            <label className="font-label-md text-on-surface-variant">Content Type</label>
            <div className="grid grid-cols-2 gap-xs">
              {CONTENT_TYPES.map((type) => {
                const selected = formData.contentType === type.id;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, contentType: type.id })}
                    className={`flex items-center justify-center gap-xs rounded-xl border p-3 font-label-md transition-all ${selected
                        ? 'border-secondary bg-secondary-fixed text-on-secondary-fixed'
                        : 'border-outline-variant bg-surface text-on-surface-variant hover:bg-surface-container'
                      }`}
                  >
                    <Icon name={type.icon} size={18} />
                    {type.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-xs">
            <label className="font-label-md text-on-surface-variant">Topic or Keyword</label>
            <input
              name="topic"
              value={formData.topic}
              onChange={handleInputChange}
              placeholder="e.g. Sustainable Fashion Trends 2024"
              className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-md py-3 text-body-md outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label className="font-label-md text-on-surface-variant">Target Audience</label>
            <input
              name="targetAudience"
              value={formData.targetAudience}
              onChange={handleInputChange}
              placeholder="e.g. Eco-conscious Gen Z"
              className="w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-md py-3 text-body-md outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            />
          </div>

          <div className="flex flex-col gap-xs">
            <label className="font-label-md text-on-surface-variant">Tone</label>
            <select
              name="tone"
              value={formData.tone}
              onChange={handleInputChange}
              className="w-full appearance-none rounded-xl border border-outline-variant bg-surface-container-lowest px-md py-3 text-body-md outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            >
              {TONES.map((t) => (
                <option key={t.value} value={t.value}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-xs">
            <label className="font-label-md text-on-surface-variant">Text Model</label>
            <select
              name="llmProvider"
              value={formData.llmProvider}
              onChange={handleInputChange}
              className="w-full appearance-none rounded-xl border border-outline-variant bg-surface-container-lowest px-md py-3 text-body-md outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/20"
            >
              <option value="huggingface:deepseek-ai/DeepSeek-V3.2">DeepSeek V3.2 (Hugging Face)</option>
              <option value="openai">OpenAI (GPT-4o mini)</option>
              <option value="ollama:ministral-3:3b-cloud">Ollama Ministral 3</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onGenerateText}
            disabled={loading}
            className="ai-gradient-btn flex w-full items-center justify-center gap-sm rounded-xl py-4 text-headline-sm font-semibold text-on-secondary shadow-lg shadow-secondary/20 transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-on-secondary border-t-transparent" />
            ) : (
              <Icon name="magic_button" />
            )}
            {loading ? 'Generating…' : 'Generate Draft'}
          </button>
        </div>
      </section>

      {/* Preview panel */}
      <section className="flex min-h-[50vh] flex-1 flex-col overflow-hidden bg-surface md:min-h-0">
        <div className="flex h-14 shrink-0 items-center justify-between gap-sm border-b border-outline-variant/30 bg-surface-container-lowest/50 px-4 backdrop-blur-sm lg:px-6">
          <div className="flex min-w-0 flex-1 items-center gap-3 overflow-hidden">
            <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-surface-variant px-2 py-1">
              <span
                className={`h-2 w-2 rounded-full ${result ? 'bg-secondary' : 'bg-outline-variant'} ${loading ? 'animate-pulse' : ''}`}
              />
              <span className="whitespace-nowrap text-xs font-semibold text-on-secondary-fixed-variant">
                {loading ? 'AI Working' : result ? 'AI Ready' : 'AI Idle'}
              </span>
            </div>
            <span className="hidden shrink-0 font-light text-outline-variant sm:inline" aria-hidden>
              |
            </span>
            <p
              className="hidden min-w-0 flex-1 truncate text-sm text-on-surface-variant sm:block"
              title={draftLabel}
            >
              {draftLabel}
            </p>
          </div>
          {result && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => copyToClipboard(result.content)}
                className="rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container"
                title="Copy"
              >
                <Icon name="content_copy" />
              </button>
              {onNavigateImprove && (
                <button
                  type="button"
                  onClick={onNavigateImprove}
                  className="hidden rounded-full bg-primary px-4 py-1.5 text-sm text-on-primary sm:block"
                >
                  Improve
                </button>
              )}
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="mx-auto w-full max-w-3xl space-y-6">
            {!result && !loading && (
              <div className="flex min-h-[360px] flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-8">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary-fixed-dim text-secondary">
                  <Icon name="auto_awesome" size={32} />
                </div>
                <div className="max-w-[280px] text-center">
                  <h3 className="mb-2 text-xl font-semibold tracking-tight text-on-surface text-balance">
                    Ready to create
                  </h3>
                  <p className="text-sm leading-relaxed text-on-surface-variant text-balance">
                    Configure your content parameters and generate a marketing-ready draft in seconds.
                  </p>
                </div>
              </div>
            )}

            {loading && (
              <div className="flex min-h-[360px] flex-col items-center justify-center gap-4 text-on-surface-variant">
                <span className="inline-block h-10 w-10 animate-spin rounded-full border-2 border-secondary border-t-transparent" />
                <p className="text-sm font-medium">AI is crafting your content…</p>
              </div>
            )}

            {result && (
              <article className="rounded-xl border border-outline-variant bg-surface-container-lowest p-6 shadow-sm lg:p-8">
                <div className="markdown-body text-on-surface">
                  <ReactMarkdown
                    components={{
                      h1: ({ children }) => (
                        <h1 className="mb-4 text-3xl font-semibold tracking-tight text-on-surface">
                          {children}
                        </h1>
                      ),
                      h2: ({ children }) => (
                        <h2 className="mb-3 mt-8 text-2xl font-semibold tracking-tight text-on-surface">
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="mb-3 mt-6 text-xl font-semibold text-on-surface">{children}</h3>
                      ),
                      p: ({ children }) => (
                        <p className="mb-4 text-base leading-7 text-on-surface lg:text-lg">{children}</p>
                      ),
                      ul: ({ children }) => (
                        <ul className="mb-4 list-disc space-y-2 pl-6 text-base leading-7 text-on-surface lg:text-lg">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="mb-4 list-decimal space-y-2 pl-6 text-base leading-7 text-on-surface lg:text-lg">
                          {children}
                        </ol>
                      ),
                      li: ({ children }) => <li>{children}</li>,
                      strong: ({ children }) => <strong className="font-semibold text-on-surface">{children}</strong>,
                      blockquote: ({ children }) => (
                        <blockquote className="mb-4 border-l-4 border-secondary/40 bg-surface-container-low px-4 py-3 italic text-on-surface-variant">
                          {children}
                        </blockquote>
                      ),
                      code: ({ children, className }) => (
                        <code className={`rounded bg-surface-container px-1.5 py-0.5 text-sm text-secondary ${className ?? ''}`}>
                          {children}
                        </code>
                      ),
                    }}
                  >
                    {result.content}
                  </ReactMarkdown>
                </div>
              </article>
            )}

            {result && (
              <div className="flex min-h-[280px] flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-outline-variant bg-surface-container-low p-8">
                {imageUrl ? (
                  <div className="w-full overflow-hidden rounded-lg border border-outline-variant">
                    <img src={imageUrl} alt="AI generated visual" className="aspect-video w-full object-cover" />
                    <div className="flex justify-end gap-2 border-t border-outline-variant/20 bg-surface-container-lowest p-3">
                      <a
                        href={imageUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-lg p-1.5 text-on-surface-variant transition-colors hover:bg-surface-container hover:text-secondary"
                        title="Download"
                      >
                        <Icon name="download" size={20} />
                      </a>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary-fixed-dim text-secondary">
                      <Icon name="image" size={32} />
                    </div>
                    <div className="max-w-[280px] text-center">
                      <h3 className="mb-2 text-xl font-semibold tracking-tight text-on-surface text-balance">
                        Complement with Visuals
                      </h3>
                      <p className="text-sm leading-relaxed text-on-surface-variant text-balance">
                        Generate high-resolution imagery tailored to your written content.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onGenerateImage}
                      disabled={imageLoading}
                      className="mt-2 flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-on-primary transition-all hover:opacity-90 disabled:opacity-50"
                    >
                      {imageLoading ? (
                        <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-on-primary border-t-transparent" />
                      ) : (
                        <Icon name="photo_camera" />
                      )}
                      {imageLoading ? 'Generating…' : 'Generate Matching Image'}
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile FAB */}
      <button
        type="button"
        onClick={onGenerateText}
        disabled={loading}
        className="ai-gradient-btn fixed bottom-20 right-sm z-40 flex h-14 w-14 items-center justify-center rounded-full text-on-secondary shadow-xl md:hidden disabled:opacity-50"
        aria-label="Generate draft"
      >
        <Icon name="magic_button" />
      </button>
    </div>
  );
};


export default Generator;
