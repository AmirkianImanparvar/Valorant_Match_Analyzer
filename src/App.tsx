import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Upload, X } from 'lucide-react';
import { AgentProfileModal } from './components/AgentProfileModal';
import { ChartsSection } from './components/ChartsSection';
import { CompareView } from './components/CompareView';
import { HeaderBar } from './components/HeaderBar';
import { HorizontalRosterStrip } from './components/HorizontalRosterStrip';
import { MatchLogTable } from './components/MatchLogTable';
import { OutcomeImpactCard } from './components/OutcomeImpactCard';
import { PerformanceTable } from './components/PerformanceTable';
import { Sidebar, type DashboardTab } from './components/Sidebar';
import { SummarySection } from './components/SummarySection';
import { ValorantOverviewBento } from './components/ValorantOverviewBento';
import type { CSSProperties } from 'react';
import { AgentElementBackdrop } from './components/AgentElementBackdrop';
import type { GroupedStats, MatchRecord } from './types/match';
import {
  MAX_CSV_FILE_SIZE_BYTES,
  REQUIRED_COLUMNS,
  computeAgentPerformance,
  computeBasicSummary,
  computeMapPerformance,
  computeOutcomeComparison,
  parseMatchesCsv,
} from './utils/analyzer';
import { getAgentTheme } from './utils/assets';

interface UploadFeedback {
  type: 'error' | 'success';
  message: string;
  fileName?: string;
  missingColumns?: string[];
  foundColumns?: string[];
  rowCount?: number;
}

export function App() {
  const [matches, setMatches] = useState<MatchRecord[]>([]);
  const [sourceName, setSourceName] = useState<string>('Data/Matches.csv');
  const [isCustomData, setIsCustomData] = useState(false);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<UploadFeedback | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectedAgent, setInspectedAgent] = useState<GroupedStats | null>(null);
  const [activeAgentName, setActiveAgentName] = useState<string>('');
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('valorant-analyzer-theme');
      return saved ? saved === 'dark' : true;
    } catch {
      return true;
    }
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const dragDepthRef = useRef(0);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(
        'valorant-analyzer-theme',
        isDark ? 'dark' : 'light'
      );
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  const loadSampleCsv = async () => {
    setLoading(true);
    setFeedback(null);
    try {
      const response = await fetch('/data/matches.csv');
      if (!response.ok) {
        throw new Error('Failed to load sample Matches.csv dataset.');
      }
      const csvText = await response.text();
      const { matches: parsed, validation } = parseMatchesCsv(csvText);
      if (!validation.valid) {
        setFeedback({
          type: 'error',
          message: validation.error ?? 'Invalid CSV dataset.',
          fileName: 'Data/Matches.csv',
          missingColumns: validation.missingColumns,
          foundColumns: validation.foundColumns,
        });
      } else {
        setMatches(parsed);
        setSourceName('Data/Matches.csv');
        setIsCustomData(false);
        setSearchQuery('');
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        message:
          err instanceof Error ? err.message : 'Unable to load match data.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadSampleCsv();
  }, []);

  const processCsvFile = async (file: File) => {
    const isCsv =
      file.name.toLowerCase().endsWith('.csv') ||
      file.type === 'text/csv' ||
      file.type === 'application/vnd.ms-excel';

    if (!isCsv) {
      setFeedback({
        type: 'error',
        fileName: file.name,
        message: 'Please upload a valid .csv file.',
      });
      return;
    }

    if (file.size > MAX_CSV_FILE_SIZE_BYTES) {
      setFeedback({
        type: 'error',
        fileName: file.name,
        message: 'File exceeds the maximum allowed size of 5 MB.',
      });
      return;
    }

    setFeedback(null);
    try {
      const text = await file.text();
      const { matches: parsed, validation } = parseMatchesCsv(text);
      if (!validation.valid) {
        setFeedback({
          type: 'error',
          fileName: file.name,
          message: validation.error ?? 'Invalid CSV file.',
          missingColumns: validation.missingColumns,
          foundColumns: validation.foundColumns,
        });
        return;
      }
      setMatches(parsed);
      setSourceName(file.name);
      setIsCustomData(true);
      setSearchQuery('');
      const notes: string[] = [];
      if (validation.skippedRows && validation.skippedRows > 0) {
        const reasonDetail =
          validation.rejectionReasons && validation.rejectionReasons.length > 0
            ? ` (${validation.rejectionReasons.join('; ')})`
            : '';
        notes.push(
          `skipped ${validation.skippedRows} invalid row${validation.skippedRows === 1 ? '' : 's'}${reasonDetail}`
        );
      }
      if (validation.duplicateRows && validation.duplicateRows > 0) {
        notes.push(
          `ignored ${validation.duplicateRows} duplicate row${validation.duplicateRows === 1 ? '' : 's'}`
        );
      }
      setFeedback({
        type: 'success',
        fileName: file.name,
        message: `Validated ${REQUIRED_COLUMNS.length}/${REQUIRED_COLUMNS.length} required columns and loaded ${parsed.length} matches${notes.length > 0 ? `; ${notes.join(', ')}` : ''}.`,
        foundColumns: validation.foundColumns,
        rowCount: parsed.length,
      });
    } catch {
      setFeedback({
        type: 'error',
        fileName: file.name,
        message: 'Error: Unable to read the selected CSV file.',
      });
    }
  };

  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    await processCsvFile(file);
    event.target.value = '';
  };

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!event.dataTransfer.types.includes('Files')) return;
    dragDepthRef.current += 1;
    setIsDragging(true);
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (event.dataTransfer.types.includes('Files')) {
      event.dataTransfer.dropEffect = 'copy';
    }
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
    if (dragDepthRef.current === 0) {
      setIsDragging(false);
    }
  };

  const handleDrop = async (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragDepthRef.current = 0;
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      await processCsvFile(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const filteredMatches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matches;
    return matches.filter(
      (m) =>
        m.agent.toLowerCase().includes(q) ||
        m.map.toLowerCase().includes(q) ||
        m.date.toLowerCase().includes(q) ||
        m.result.toLowerCase().includes(q)
    );
  }, [matches, searchQuery]);

  const summary = useMemo(
    () => computeBasicSummary(filteredMatches),
    [filteredMatches]
  );
  const allAgentStats = useMemo(
    () => computeAgentPerformance(matches),
    [matches]
  );
  const allMapStats = useMemo(
    () => computeMapPerformance(matches),
    [matches]
  );
  const agentStats = useMemo(
    () => computeAgentPerformance(filteredMatches),
    [filteredMatches]
  );
  const mapStats = useMemo(
    () => computeMapPerformance(filteredMatches),
    [filteredMatches]
  );
  const outcomeComparison = useMemo(
    () => computeOutcomeComparison(filteredMatches),
    [filteredMatches]
  );

  const handleInspectAgentByName = (agentName: string) => {
    const found = allAgentStats.find(
      (a) => a.name.toLowerCase() === agentName.toLowerCase()
    );
    if (found) {
      setActiveAgentName(found.name);
      setInspectedAgent(found);
    }
  };

  const ambientAgentName = useMemo(() => {
    if (inspectedAgent?.name) return inspectedAgent.name;
    const filterMatch = allAgentStats.find(
      (a) => a.name.toLowerCase() === searchQuery.trim().toLowerCase()
    );
    if (filterMatch) return filterMatch.name;
    if (
      activeAgentName &&
      allAgentStats.some(
        (a) => a.name.toLowerCase() === activeAgentName.toLowerCase()
      )
    ) {
      return activeAgentName;
    }
    if (allAgentStats.length === 0) return '';
    return [...allAgentStats].sort((a, b) => {
      if (Math.abs(b.winRate - a.winRate) > 0.001) return b.winRate - a.winRate;
      if (Math.abs(b.kdRatio - a.kdRatio) > 0.001) return b.kdRatio - a.kdRatio;
      return b.averageKills - a.averageKills;
    })[0].name;
  }, [inspectedAgent, allAgentStats, searchQuery, activeAgentName]);

  const ambientTheme = useMemo(
    () => getAgentTheme(ambientAgentName || 'Jett'),
    [ambientAgentName]
  );

  const ambientStyle = useMemo(
    () =>
      ({
        '--agent-primary': ambientTheme.accentHex,
        '--agent-secondary': ambientTheme.secondaryHex,
      }) as CSSProperties,
    [ambientTheme]
  );

  return (
    <div
      style={ambientStyle}
      className="agent-bg-outer relative min-h-screen overflow-x-hidden text-zinc-900 transition-colors dark:text-zinc-100 sm:p-4 lg:p-6"
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={(e) => void handleDrop(e)}
    >
      <AgentElementBackdrop theme={ambientTheme} isDark={isDark} />
      <input
        ref={fileInputRef}
        type="file"
        accept=".csv,text/csv"
        onChange={handleFileUpload}
        className="hidden"
      />

      {isDragging && (
        <div
          aria-live="polite"
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#18191D]/85 p-6"
        >
          <div className="w-full max-w-lg rounded-[32px] border-2 border-dashed border-[#FB7185] bg-[#23252A] p-8 text-center shadow-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FB7185]/15 text-[#FB7185]">
              <Upload className="h-7 w-7" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-white">
              Drop your match CSV to analyze
            </h2>
            <p className="mt-1.5 text-sm text-zinc-400">
              Columns will be validated automatically before updating the dashboard
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {REQUIRED_COLUMNS.map((col) => (
                <span
                  key={col}
                  className="rounded-lg border border-white/[0.08] bg-[#1B1C20] px-2.5 py-1 font-mono-num text-[11px] font-medium text-zinc-300"
                >
                  {col}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="agent-bg-panel relative z-10 mx-auto flex min-h-screen max-w-[1440px] flex-col overflow-hidden shadow-2xl sm:min-h-[calc(100vh-3rem)] sm:rounded-[32px] sm:border lg:flex-row">
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          sourceName={sourceName}
          matchCount={matches.length}
          isDark={isDark}
          onToggleTheme={setIsDark}
          onUploadClick={triggerUpload}
        />

        <div className="relative flex-1 overflow-y-auto p-5 sm:p-7 lg:p-8">
          <AgentElementBackdrop theme={ambientTheme} isDark={isDark} variant="panel" />
          <div className="relative z-10">
          <HeaderBar
            activeTab={activeTab}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onUploadClick={triggerUpload}
            onResetSample={() => void loadSampleCsv()}
            isCustomData={isCustomData}
            filteredCount={filteredMatches.length}
            totalCount={matches.length}
          />

          <main className="space-y-6">
            {feedback && (
              <div
                role={feedback.type === 'error' ? 'alert' : 'status'}
                className={`rounded-2xl border p-4 text-sm ${
                  feedback.type === 'error'
                    ? 'border-rose-500/35 bg-rose-500/10 text-rose-800 dark:text-rose-200'
                    : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    {feedback.type === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-[#FB7185]" />
                    ) : (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    )}
                    <div>
                      <p className="font-semibold">
                        {feedback.fileName ? `${feedback.fileName}: ` : ''}
                        {feedback.message}
                      </p>

                      {((feedback.missingColumns &&
                        feedback.missingColumns.length > 0) ||
                        (feedback.foundColumns &&
                          feedback.foundColumns.length > 0)) && (
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {REQUIRED_COLUMNS.map((col) => {
                            const isMissing =
                              feedback.missingColumns?.includes(col) ?? false;
                            const isFound =
                              feedback.foundColumns?.includes(col) ?? false;
                            if (!isMissing && !isFound) return null;
                            return (
                              <span
                                key={col}
                                className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-mono-num text-[11px] font-medium ${
                                  isMissing
                                    ? 'border-rose-500/40 bg-rose-500/15 text-rose-700 dark:text-rose-200'
                                    : 'border-emerald-500/30 bg-emerald-500/15 text-emerald-700 dark:text-emerald-200'
                                }`}
                              >
                                {isMissing ? 'Missing:' : 'OK:'} {col}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFeedback(null)}
                    aria-label="Dismiss message"
                    className="rounded-lg p-1 opacity-70 transition hover:bg-black/5 hover:opacity-100 dark:hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {loading ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {[0, 1, 2].map((skeleton) => (
                  <div
                    key={skeleton}
                    className="h-64 animate-pulse rounded-3xl border border-zinc-200 bg-white/70 dark:border-white/[0.06] dark:bg-[#272A30]/70"
                  />
                ))}
              </div>
            ) : activeTab !== 'compare' && filteredMatches.length === 0 ? (
              <div className="rounded-3xl border border-zinc-200 bg-white p-10 text-center dark:border-white/[0.06] dark:bg-[#272A30]">
                <p className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                  No matches match "{searchQuery}"
                </p>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  Try searching for an agent (e.g. Jett), map (e.g. Ascent), or result (Win / Loss).
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-4 rounded-xl bg-[#FB7185] px-4 py-2 text-sm font-semibold text-[#181115] transition hover:brightness-105"
                >
                  Clear Filter
                </button>
              </div>
            ) : (
              <>
                {activeTab === 'overview' && (
                  <>
                    <ValorantOverviewBento
                      matches={matches}
                      agentStats={allAgentStats}
                      mapStats={allMapStats}
                      activeFilter={searchQuery}
                      onSelectFilter={setSearchQuery}
                      onInspectAgent={setInspectedAgent}
                      onOpenHistory={() => setActiveTab('history')}
                      onActiveAgentChange={setActiveAgentName}
                    />
                    <SummarySection
                      summary={summary}
                      matches={filteredMatches}
                      sourceName={sourceName}
                      isCustomData={isCustomData}
                      onUploadClick={triggerUpload}
                      onResetSample={() => void loadSampleCsv()}
                      onNavigateTab={setActiveTab}
                    />
                    <ChartsSection
                      matches={filteredMatches}
                      agentStats={agentStats}
                      mapStats={mapStats}
                      isDark={isDark}
                      mode="all"
                    />
                    <OutcomeImpactCard comparison={outcomeComparison} />
                    <PerformanceTable
                      title="Agent Performance"
                      entityLabel="Agent"
                      rows={agentStats}
                      onSelectEntity={handleInspectAgentByName}
                    />
                    <PerformanceTable
                      title="Map Performance"
                      entityLabel="Map"
                      rows={mapStats}
                    />
                    <MatchLogTable
                      matches={filteredMatches}
                      onInspectAgent={handleInspectAgentByName}
                    />
                  </>
                )}

                {activeTab === 'breakdown' && (
                  <>
                    <HorizontalRosterStrip
                      agentStats={allAgentStats}
                      mapStats={allMapStats}
                      activeFilter={searchQuery}
                      onSelectFilter={setSearchQuery}
                      onActiveAgentChange={setActiveAgentName}
                    />
                    <ChartsSection
                      matches={filteredMatches}
                      agentStats={agentStats}
                      mapStats={mapStats}
                      isDark={isDark}
                      mode="breakdown"
                    />
                    <PerformanceTable
                      title="Agent Performance"
                      entityLabel="Agent"
                      rows={agentStats}
                      onSelectEntity={handleInspectAgentByName}
                    />
                    <PerformanceTable
                      title="Map Performance"
                      entityLabel="Map"
                      rows={mapStats}
                    />
                  </>
                )}

                {activeTab === 'compare' && (
                  <CompareView
                    agentStats={allAgentStats}
                    mapStats={allMapStats}
                    isDark={isDark}
                  />
                )}

                {activeTab === 'trends' && (
                  <>
                    <ChartsSection
                      matches={filteredMatches}
                      agentStats={agentStats}
                      mapStats={mapStats}
                      isDark={isDark}
                      mode="trends"
                    />
                    <OutcomeImpactCard comparison={outcomeComparison} />
                  </>
                )}

                {activeTab === 'history' && (
                  <MatchLogTable
                    matches={filteredMatches}
                    onInspectAgent={handleInspectAgentByName}
                  />
                )}
              </>
            )}
          </main>
          </div>
        </div>
      </div>

      <AgentProfileModal
        agent={inspectedAgent}
        allMatches={matches}
        activeFilter={searchQuery}
        onSelectFilter={setSearchQuery}
        onClose={() => setInspectedAgent(null)}
      />
    </div>
  );
}

export default App;
