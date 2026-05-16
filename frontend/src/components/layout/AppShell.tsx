import type { ReactNode } from 'react';
import Icon from '../ui/Icon';

export type AppTab = 'history' | 'generate' | 'improve';

type NavItem = {
  id: AppTab;
  label: string;
  icon: string;
};

const NAV_ITEMS: NavItem[] = [
  { id: 'history', label: 'Dashboard', icon: 'dashboard' },
  { id: 'generate', label: 'Generator', icon: 'auto_awesome' },
  { id: 'improve', label: 'Improver', icon: 'auto_fix_high' },
];

type AppShellProps = {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  children: ReactNode;
};

const AppShell = ({ activeTab, onTabChange, children }: AppShellProps) => {
  const pageTitle =
    activeTab === 'history' ? 'Dashboard' : activeTab === 'generate' ? 'Generator' : 'Improver';

  return (
    <div className="min-h-screen bg-background text-on-surface pb-16 md:pb-0">
      <aside className="hidden md:flex flex-col gap-xs p-md h-screen w-64 fixed left-0 top-0 bg-surface-container-lowest border-r border-outline-variant/30 z-50">
        <div className="mb-lg">
          <span className="text-headline-sm font-black text-secondary">Marketing Suite</span>
          <p className="text-body-sm text-on-surface-variant mt-0.5">ContentFlow AI</p>
        </div>

        <nav className="flex-1 flex flex-col gap-xs">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-sm px-md py-xs rounded-xl font-label-md text-left transition-all duration-200 ${
                  isActive
                    ? 'bg-secondary-container text-on-secondary-container font-bold'
                    : 'text-on-surface-variant hover:bg-surface-container-high hover:translate-x-1'
                }`}
              >
                <Icon name={item.icon} filled={isActive} className="text-[22px]" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => onTabChange('generate')}
          className="mt-md bg-primary text-on-primary py-sm px-md rounded-xl font-bold flex items-center justify-center gap-xs active:scale-95 transition-transform"
        >
          <Icon name="add" size={20} />
          New Generation
        </button>

        <div className="mt-auto pt-md flex flex-col gap-xs border-t border-outline-variant/20">
          <button
            type="button"
            className="flex items-center gap-sm px-md py-xs text-on-surface-variant hover:bg-surface-container-high rounded-xl transition-colors"
          >
            <Icon name="help" />
            <span className="font-label-md">Help Center</span>
          </button>
        </div>
      </aside>

      <main className="md:ml-64 flex h-[100dvh] flex-col overflow-hidden">
        <header className="z-40 flex h-16 shrink-0 items-center justify-between border-b border-outline-variant/30 bg-surface/90 px-md shadow-sm backdrop-blur-md">
          <div className="flex items-center gap-md">
            <span className="hidden lg:inline text-label-md text-on-surface-variant">{pageTitle}</span>
          </div>
          <div className="flex items-center gap-sm">
            <button
              type="button"
              className="hidden sm:block rounded-full px-md py-xs text-label-md font-semibold text-primary transition-colors hover:bg-surface-container"
            >
              Upgrade
            </button>
            <button
              type="button"
              className="rounded-full p-xs text-on-surface-variant transition-colors hover:bg-surface-container"
              aria-label="Notifications"
            >
              <Icon name="notifications" />
            </button>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary-fixed text-secondary font-bold text-label-sm">
              AI
            </div>
          </div>
        </header>

        <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
      </main>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t border-outline-variant/30 bg-surface/90 px-md backdrop-blur-md">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center gap-0.5 ${isActive ? 'text-secondary' : 'text-on-surface-variant'}`}
            >
              <Icon name={item.icon} filled={isActive} className="text-[22px]" />
              <span className={`text-[10px] ${isActive ? 'font-bold' : ''}`}>
                {item.id === 'history' ? 'Home' : item.label.slice(0, 4)}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default AppShell;
