import React, { useState, useEffect } from 'react';
import { OrgChartGrid } from './components/OrgChartGrid';
import { MemberModal } from './components/MemberModal';
import { GateSimulator } from './components/GateSimulator';
import { AiAssistantChat } from './components/AiAssistantChat';
import { AgentDelegationPanel } from './components/AgentDelegationPanel';
import { OfficeAutomationRoadmap } from './components/OfficeAutomationRoadmap';
import { LiveOperationsMonitor } from './components/LiveOperationsMonitor';
import { GoogleDrivePanel } from './components/GoogleDrivePanel';
import { DocumentViewerModal } from './components/DocumentViewerModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { ORG_METADATA, type OrgMember } from './data/orgChartData';
import { initAuth } from './lib/googleAuth';
import { Users, ShieldCheck, FileText, Bot, Sparkles, Building2, Send, Globe, Heart, Workflow, Eye, CheckCircle2, HardDrive } from 'lucide-react';

export default function App() {
  const [selectedMember, setSelectedMember] = useState<OrgMember | null>(null);
  const [activeTab, setActiveTab] = useState<'monitor' | 'automation' | 'org-chart' | 'delegate' | 'gates' | 'drive' | 'assistant'>('monitor');
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = initAuth();
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Top Free Tier Notice Banner */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white px-4 py-2 text-xs font-semibold text-center flex items-center justify-center gap-2 shadow-sm">
        <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
        <span>【 完全無料組織構築 】 ゼロコスト・役割指定・fukuoka.website 中核のオフィス自動化システム稼働中！</span>
      </div>

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-600 to-slate-900 flex items-center justify-center text-white font-bold text-xl shadow-md shrink-0">
              🏢
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold font-display tracking-tight text-slate-900 whitespace-nowrap">
                  Office Org Chart
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider shrink-0">
                  福岡
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-900 font-medium whitespace-nowrap truncate">
                <span className="truncate">{ORG_METADATA.systemName}</span>
                <span>•</span>
                <a
                  href={ORG_METADATA.officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-600 hover:underline inline-flex items-center gap-1 shrink-0"
                >
                  <Globe className="w-3 h-3" /> fukuoka.website
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav aria-label="主要メニュー" className="hidden lg:flex items-center gap-1 bg-slate-100 p-1.5 rounded-2xl border border-slate-200/80">
            {[
              { id: 'monitor', label: '稼働モニター', icon: Eye },
              { id: 'automation', label: '自動化', icon: Workflow },
              { id: 'org-chart', label: '組織図', icon: Users },
              { id: 'delegate', label: '連携依頼', icon: Send },
              { id: 'gates', label: '承認ゲート', icon: ShieldCheck },
              { id: 'drive', label: 'Google Drive', icon: HardDrive },
              { id: 'assistant', label: 'AI 相談', icon: Bot },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'bg-white text-slate-900 shadow-sm border border-slate-200/60'
                      : 'text-slate-900 hover:text-black hover:bg-slate-200/60'
                  }`}
                >
                  <Icon className="w-4 h-4 text-indigo-600 shrink-0" />
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Action buttons */}
          <div className="flex items-center gap-2">
            <PWAInstallButton />
            <button
              onClick={() => setIsDocModalOpen(true)}
              aria-label="原典PDF・仕様を表示"
              className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl bg-slate-900 text-white font-medium text-xs hover:bg-slate-800 transition-colors shadow-sm shrink-0"
            >
              <FileText className="w-4 h-4" />
              <span className="hidden sm:inline">原典PDF・仕様を表示</span>
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Nav bar */}
        <div className="lg:hidden flex items-center justify-start sm:justify-around bg-slate-100 border-t border-slate-200 p-2 gap-1 overflow-x-auto">
          {[
            { id: 'monitor', label: '稼働モニター', icon: Eye },
            { id: 'automation', label: '自動化', icon: Workflow },
            { id: 'org-chart', label: '組織図', icon: Users },
            { id: 'delegate', label: '連携依頼', icon: Send },
            { id: 'gates', label: 'ゲート', icon: ShieldCheck },
            { id: 'drive', label: 'Drive', icon: HardDrive },
            { id: 'assistant', label: 'AI相談', icon: Bot },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 ${
                  activeTab === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-indigo-600" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white py-12 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-950/50 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold tracking-wider mb-3">
              <CheckCircle2 className="w-3.5 h-3.5" />
              完全無料組織構築・ライブ稼働中
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display tracking-tight text-white">
              【 fukuoka.website 】 オフィス自動化・統合指令センター
            </h2>
            <p className="text-slate-100 text-sm mt-2 max-w-2xl leading-relaxed">
              公式サイト <a href={ORG_METADATA.officialWebsite} target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline font-semibold">fukuoka.website</a> を中核としたオフィス自動化の稼働状況とAI連携を一元管理します。
              組織全体を統括的に支援するサポーター（<strong className="text-indigo-200">グルグルさん</strong>・<strong className="text-indigo-200">Replit</strong>・<strong className="text-indigo-200">Adobe Firefly</strong>・<strong className="text-indigo-200">Codex</strong>・<strong className="text-indigo-200">GitHub</strong>）と連携し、内部監査は <strong className="text-purple-200">Neon（Gemini 4 Neon）</strong> が担当しています（役割指定のみ・追加課金なし）。
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 shrink-0 space-y-2">
            <div className="text-xs font-bold tracking-wider text-slate-100 flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-rose-400 fill-current" /> 公式サポーター一覧（組織全体統括）
            </div>
            <div className="space-y-1.5 text-xs text-white">
              <div className="flex items-center justify-between gap-4">
                <span>🤖 グルグルさん</span>
                <span className="text-emerald-300 font-mono text-[11px]">アプリ構築・開発支援</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>⚡ Replit</span>
                <span className="text-indigo-300 font-mono text-[11px]">各種環境支援</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>🎨 Adobe Firefly</span>
                <span className="text-amber-300 font-mono text-[11px]">画像・ビジュアル制作支援</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>💻 Codex</span>
                <span className="text-cyan-300 font-mono text-[11px]">コード作成・開発支援</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>🐙 GitHub</span>
                <span className="text-purple-300 font-mono text-[11px]">データ管理と保守</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 flex-1 w-full space-y-8">
        {activeTab === 'monitor' && <LiveOperationsMonitor />}
        {activeTab === 'automation' && <OfficeAutomationRoadmap />}
        {activeTab === 'org-chart' && <OrgChartGrid onSelectMember={setSelectedMember} />}
        {activeTab === 'delegate' && <AgentDelegationPanel />}
        {activeTab === 'gates' && <GateSimulator />}
        {activeTab === 'drive' && <GoogleDrivePanel />}
        {activeTab === 'assistant' && <AiAssistantChat />}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-4 sm:px-6 text-center text-xs text-slate-900">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-slate-900" />
            <span className="font-semibold text-slate-950">{ORG_METADATA.systemName}</span>
            <span>— {ORG_METADATA.projectName}（完全無料組織構築・ライブ稼働モニター）</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={ORG_METADATA.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-600 font-semibold hover:underline inline-flex items-center gap-1"
            >
              <Globe className="w-3.5 h-3.5" /> fukuoka.website
            </a>
            <span>•</span>
            <span>統括サポーター：グルグルさん / Replit / Adobe Firefly / Codex / GitHub</span>
            <button
              onClick={() => setIsDocModalOpen(true)}
              className="text-indigo-600 font-semibold hover:underline"
            >
              仕様PDFを見る
            </button>
          </div>
        </div>
      </footer>

      {/* Modals & PWA Offline Indicator */}
      <MemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />
      <DocumentViewerModal isOpen={isDocModalOpen} onClose={() => setIsDocModalOpen(false)} />
      <OfflineIndicator />
    </div>
  );
};
