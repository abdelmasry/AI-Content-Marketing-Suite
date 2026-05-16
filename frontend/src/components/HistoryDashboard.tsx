import { useState, useEffect } from 'react';
import { getHistory, deleteHistoryItem } from '../api';
import Icon from './ui/Icon';

type HistoryItem = {
  id: number;
  content: string;
  contentType: string;
  image?: string;
  topic?: string;
  createdAt: string;
};

const CONTENT_TYPE_META: Record<string, { label: string; icon: string }> = {
  blog_post: { label: 'Blog Post', icon: 'article' },
  linkedin_post: { label: 'LinkedIn', icon: 'share' },
  ad_copy: { label: 'Ad Copy', icon: 'ad_units' },
  email: { label: 'Email', icon: 'mail' },
};

type HistoryDashboardProps = {
  onNewGeneration?: () => void;
  onImprove?: () => void;
};

const HistoryDashboard = ({ onNewGeneration, onImprove }: HistoryDashboardProps) => {
  const [generations, setGenerations] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await getHistory();
      setGenerations(response.data.data);
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      alert(message || 'Failed to fetch history');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Delete this generation?')) return;
    try {
      await deleteHistoryItem(id);
      setGenerations((prev) => prev.filter((item) => item.id !== id));
    } catch (err: unknown) {
      const message =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : undefined;
      alert(message || 'Failed to delete item');
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const filtered = generations.filter((item) => {
    if (filter === 'all') return true;
    return item.contentType === filter;
  });

  const filters = [
    { id: 'all', label: 'All Assets' },
    { id: 'blog_post', label: 'Blog Posts' },
    { id: 'linkedin_post', label: 'Social Media' },
    { id: 'ad_copy', label: 'Ad Copies' },
    { id: 'email', label: 'Emails' },
  ];

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    const diff = Date.now() - d.getTime();
    const hours = Math.floor(diff / 3600000);
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString();
  };

  const getTitle = (item: HistoryItem) => {
    if (item.topic) return item.topic;
    const firstLine = item.content.split('\n')[0];
    return firstLine.length > 60 ? `${firstLine.slice(0, 60)}…` : firstLine;
  };

  return (
    <div className="h-[calc(100vh-4rem)] overflow-y-auto p-md md:p-xl">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-md md:flex-row md:items-end">
          <div>
            <h1 className="text-headline-md font-semibold text-primary">Content Overview</h1>
            <p className="mt-base text-body-lg text-on-surface-variant">
              Manage and review your AI-generated marketing assets.
            </p>
          </div>
          <div className="flex gap-sm">
            {onImprove && (
              <button
                type="button"
                onClick={onImprove}
                className="flex items-center gap-xs rounded-xl border border-outline-variant bg-surface-container-lowest px-lg py-xs font-bold text-primary transition-all hover:bg-surface-container active:scale-95"
              >
                <Icon name="auto_fix_high" />
                Improve Content
              </button>
            )}
            {onNewGeneration && (
              <button
                type="button"
                onClick={onNewGeneration}
                className="ai-gradient-btn flex items-center gap-xs rounded-xl px-lg py-xs font-bold text-on-secondary shadow-lg transition-all active:scale-95"
              >
                <Icon name="add_circle" />
                New Generation
              </button>
            )}
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-1 gap-md md:grid-cols-3">
          <div className="flex flex-col justify-between rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-lg shadow-sm md:col-span-2">
            <div>
              <span className="flex items-center gap-xs font-label-md text-on-surface-variant">
                <Icon name="analytics" className="text-secondary" />
                Total Content Generated
              </span>
              <div className="mt-xs flex items-baseline gap-sm">
                <span className="text-display-lg font-bold text-primary">{generations.length}</span>
                <span className="flex items-center font-label-md text-[#008545]">
                  <Icon name="trending_up" className="text-sm" />
                  {generations.length > 0 ? 'Active' : '—'}
                </span>
              </div>
            </div>
            <div className="mt-lg flex h-20 w-full items-end gap-1">
              {[40, 60, 50, 80, 70, 90, 100].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-secondary"
                  style={{ height: `${h}%`, opacity: 0.1 + i * 0.12 }}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl bg-secondary-container p-lg text-on-secondary-container">
            <span className="font-label-md opacity-80">With Images</span>
            <h3 className="mt-xs text-display-lg font-bold">
              {generations.filter((g) => g.image).length}
            </h3>
            <p className="mt-sm text-body-sm opacity-80">Visual assets paired with copy</p>
          </div>
        </div>

        {/* Filters + grid */}
        <section className="flex flex-col gap-md">
          <div className="flex flex-wrap items-center justify-between gap-md">
            <h2 className="text-headline-sm font-semibold text-primary">Recent Content</h2>
            <div className="flex flex-wrap gap-xs">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-sm py-xs font-label-sm transition-colors ${
                    filter === f.id
                      ? 'bg-primary text-on-primary'
                      : 'border border-outline-variant/30 bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="flex min-h-[240px] flex-col items-center justify-center gap-md text-on-surface-variant">
              <span className="inline-block h-10 w-10 animate-spin rounded-full border-2 border-secondary border-t-transparent" />
              <p className="font-label-md">Loading your assets…</p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex min-h-[240px] flex-col items-center justify-center rounded-xl border border-dashed border-outline-variant p-xl text-center">
              <Icon name="folder_open" className="mb-md text-5xl text-outline-variant opacity-40" />
              <p className="text-body-md text-on-surface-variant">No content yet. Start your first generation!</p>
              {onNewGeneration && (
                <button
                  type="button"
                  onClick={onNewGeneration}
                  className="ai-gradient-btn mt-md rounded-xl px-lg py-sm font-label-md text-on-secondary"
                >
                  Create Content
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-md sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => {
                const meta = CONTENT_TYPE_META[item.contentType] ?? {
                  label: item.contentType.replace('_', ' '),
                  icon: 'article',
                };
                return (
                  <article
                    key={item.id}
                    className="group overflow-hidden rounded-xl border border-outline-variant/30 bg-surface-container-lowest shadow-sm transition-all hover:shadow-md ai-glow"
                  >
                    <div className="relative h-48 overflow-hidden bg-surface-variant">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt=""
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center text-on-surface-variant">
                          <Icon name="auto_fix_high" className="text-5xl opacity-30" />
                          <p className="mt-xs font-label-md opacity-60">Text only</p>
                        </div>
                      )}
                      <div className="absolute top-sm right-sm">
                        <span className="flex items-center gap-xs rounded-full border border-secondary/20 bg-surface/90 px-sm py-0.5 text-label-sm text-secondary backdrop-blur-md">
                          <Icon name="auto_awesome" filled size={14} />
                          AI Draft
                        </span>
                      </div>
                    </div>

                    <div className="p-md">
                      <div className="mb-xs flex items-center gap-xs">
                        <Icon name={meta.icon} className="text-[16px] text-on-surface-variant" />
                        <span className="text-label-sm capitalize text-on-surface-variant">{meta.label}</span>
                      </div>
                      <h4 className="line-clamp-2 text-lg font-semibold leading-tight text-primary">
                        {getTitle(item)}
                      </h4>
                      <p className="mt-sm line-clamp-2 text-body-sm text-on-surface-variant">{item.content}</p>
                      <div className="mt-md flex items-center justify-between border-t border-outline-variant/20 pt-sm">
                        <span className="text-label-sm text-on-surface-variant">{formatDate(item.createdAt)}</span>
                        <div className="flex gap-xs">
                          <button
                            type="button"
                            onClick={() => copyToClipboard(item.content)}
                            className="rounded-lg p-xs transition-colors hover:bg-surface-container"
                            title="Copy"
                          >
                            <Icon name="content_copy" className="text-[20px]" />
                          </button>
                          {item.image && (
                            <a
                              href={item.image}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-lg p-xs transition-colors hover:bg-surface-container"
                              title="Open image"
                            >
                              <Icon name="download" className="text-[20px]" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDelete(item.id)}
                            className="rounded-lg p-xs transition-colors hover:bg-error-container hover:text-error"
                            title="Delete"
                          >
                            <Icon name="delete" className="text-[20px]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default HistoryDashboard;
