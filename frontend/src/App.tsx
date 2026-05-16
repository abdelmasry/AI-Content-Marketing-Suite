import { useState } from 'react';
import AppShell, { type AppTab } from './components/layout/AppShell';
import Generator from './components/Generator';
import Improver from './components/Improver';
import HistoryDashboard from './components/HistoryDashboard';

const App = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('generate');

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'generate' && <Generator onNavigateImprove={() => setActiveTab('improve')} />}
      {activeTab === 'improve' && <Improver />}
      {activeTab === 'history' && (
        <HistoryDashboard
          onNewGeneration={() => setActiveTab('generate')}
          onImprove={() => setActiveTab('improve')}
        />
      )}
    </AppShell>
  );
};

export default App;
