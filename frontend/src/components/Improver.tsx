import { useState } from 'react';
import { improveContent } from '../api';
import Icon from './ui/Icon';

const GOALS = [
  { id: 'shorter', label: 'Shorter & Concise', icon: 'compress', desc: 'Trim filler and tighten copy' },
  { id: 'more_persuasive', label: 'Highly Persuasive', icon: 'campaign', desc: 'Boost conversion hooks' },
  { id: 'more_formal', label: 'Professional & Formal', icon: 'business_center', desc: 'Corporate tone' },
  { id: 'seo_optimized', label: 'SEO Optimized', icon: 'search_check', desc: 'Keywords and structure' },
  { id: 'new_audience', label: 'New Audience', icon: 'groups', desc: 'Adapt for a different reader' },
];

const Improver = () => {
  const [text, setText] = useState('');
  const [goal, setGoal] = useState('more_persuasive');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ improvedText: string; explanation: string } | null>(null);

  const handleImprove = async () => {
    if (!text.trim()) {
      alert('Please enter some text to improve.');
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const response = await improveContent({ existingText: text, goal });
      setResult(response.data.data);
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      alert(message || 'Failed to improve content');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const wordCount = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

  return (
    <div className="h-[calc(100vh-4rem)] overflow-y-auto p-md lg:p-xl">
      <section className="mx-auto max-w-6xl space-y-md">
        <div className="grid grid-cols-1 gap-md lg:grid-cols-12">
          {/* Source content */}
          <div className="space-y-sm lg:col-span-8">
            <label className="block font-label-md text-on-surface-variant">Source Content</label>
            <div className="relative">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste your text here to let ContentFlow AI refine it…"
                className="h-[360px] w-full resize-none rounded-xl border border-outline-variant bg-surface-container-lowest p-md text-body-md outline-none transition-all focus:border-secondary focus:ring-2 focus:ring-secondary/10 lg:h-[400px]"
              />
              <div className="glass-panel absolute bottom-sm right-sm flex gap-xs rounded-full p-1 shadow-lg">
                <button
                  type="button"
                  onClick={() => setText(text.trim())}
                  className="rounded-full p-1.5 transition-colors hover:bg-surface-container-high"
                  title="Clean formatting"
                >
                  <Icon name="cleaning_services" className="text-on-surface-variant" />
                </button>
              </div>
            </div>
          </div>

          {/* Goals panel */}
          <div className="flex flex-col gap-md lg:col-span-4">
            <div className="space-y-md rounded-xl border border-outline-variant/30 bg-surface-container-low p-md">
              <div className="flex items-center gap-sm">
                <Icon name="magic_button" className="text-secondary" />
                <h3 className="font-label-md font-bold text-primary">Optimization Goal</h3>
              </div>

              <div className="space-y-xs">
                {GOALS.map((g) => {
                  const selected = goal === g.id;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setGoal(g.id)}
                      className={`flex w-full items-center justify-between rounded-xl border p-sm transition-colors ${
                        selected
                          ? 'border-secondary bg-secondary/5'
                          : 'border-outline-variant bg-surface-container-lowest hover:border-secondary'
                      }`}
                    >
                      <div className="flex items-center gap-sm text-left">
                        <Icon
                          name={g.icon}
                          filled={selected}
                          className={selected ? 'text-secondary' : 'text-on-surface-variant'}
                        />
                        <div>
                          <span
                            className={`font-label-md ${selected ? 'font-semibold text-secondary' : 'text-on-surface'}`}
                          >
                            {g.label}
                          </span>
                          <p className="text-body-sm text-on-surface-variant">{g.desc}</p>
                        </div>
                      </div>
                      <div
                        className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                          selected ? 'border-secondary' : 'border-outline-variant'
                        }`}
                      >
                        {selected && <div className="h-2 w-2 rounded-full bg-secondary" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleImprove}
                disabled={loading}
                className="ai-gradient-btn w-full rounded-xl py-sm font-label-md font-bold text-on-secondary shadow-lg shadow-secondary/20 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
              >
                {loading ? 'Analyzing & Rewriting…' : 'Improve Content'}
              </button>
            </div>

            <div className="flex items-start gap-sm rounded-xl border border-dashed border-outline-variant bg-surface-container-highest/30 p-md">
              <Icon name="info" className="mt-0.5 text-on-surface-variant" />
              <div>
                <h4 className="mb-1 text-label-sm uppercase tracking-wider text-on-surface-variant">
                  AI Recommendation
                </h4>
                <p className="text-body-sm text-on-primary-fixed-variant">
                  Select a goal that matches your intent — persuasive for CTAs, shorter for ads, SEO for blog posts.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Comparison */}
        {(result || loading) && (
          <section className="space-y-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-headline-sm font-semibold text-primary">Analysis & Comparison</h2>
            </div>

            {loading ? (
              <div className="flex min-h-[200px] items-center justify-center gap-md text-on-surface-variant">
                <span className="inline-block h-8 w-8 animate-spin rounded-full border-2 border-secondary border-t-transparent" />
                <span className="font-label-md">AI is analyzing and optimizing…</span>
              </div>
            ) : result ? (
              <>
                <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
                  <div className="overflow-hidden rounded-xl border border-outline-variant bg-surface-container-lowest shadow-sm">
                    <div className="flex items-center justify-between border-b border-outline-variant/30 bg-surface-container-low px-md py-xs">
                      <span className="text-label-sm uppercase tracking-widest text-on-surface-variant">Original</span>
                      <span className="text-label-sm text-outline">{wordCount(text)} Words</span>
                    </div>
                    <div className="p-md text-body-md leading-relaxed text-on-surface-variant">{text}</div>
                  </div>

                  <div className="relative overflow-hidden rounded-xl border-2 border-secondary/20 bg-surface-container-lowest shadow-md">
                    <div className="flex items-center justify-between border-b border-secondary/10 bg-secondary/5 px-md py-xs">
                      <div className="flex items-center gap-xs">
                        <Icon name="auto_fix_high" filled className="text-secondary text-lg" />
                        <span className="text-label-sm font-bold uppercase tracking-widest text-secondary">
                          Refined
                        </span>
                      </div>
                      <span className="text-label-sm text-secondary/60">
                        {wordCount(result.improvedText)} Words
                      </span>
                    </div>
                    <div className="p-md text-body-md leading-relaxed text-on-surface">{result.improvedText}</div>
                    <div className="absolute bottom-md right-md flex gap-xs">
                      <button
                        type="button"
                        onClick={() => copyToClipboard(result.improvedText)}
                        className="rounded-full bg-primary px-sm py-xs text-label-sm text-on-primary shadow-lg"
                      >
                        Copy Results
                      </button>
                    </div>
                  </div>
                </div>

                <div className="glass-panel flex items-center gap-md rounded-xl border border-secondary/20 p-md">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-secondary/10">
                    <Icon name="psychology" className="text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-label-md font-bold text-primary">Optimization Strategy</h4>
                    <p className="mt-1 text-body-sm text-on-surface-variant">{result.explanation}</p>
                  </div>
                </div>
              </>
            ) : null}
          </section>
        )}
      </section>
    </div>
  );
};

export default Improver;
