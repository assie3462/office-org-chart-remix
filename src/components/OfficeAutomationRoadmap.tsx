import React, { useState, useEffect } from 'react';
import { ORG_MEMBERS, ORG_METADATA } from '../data/orgChartData';
import { Globe, Check, ArrowRight } from 'lucide-react';

interface AutomationPhase {
  id: string;
  phaseNumber: number;
  title: string;
  subtitle: string;
  description: string;
  status: 'not-started' | 'in-progress' | 'completed';
  primaryAgentIds: string[];
  supporterInvolvement: string[];
  deliverables: string[];
  flowSummary: string;
}

const STORAGE_KEY = 'assie-automation-phases-ja-v1';

const INITIAL_PHASES: AutomationPhase[] = [
  {
    id: 'phase-1',
    phaseNumber: 1,
    title: 'フェーズ 1：fukuoka.website 基盤構築と初期データ統合',
    subtitle: '中核ハブの整備と情報収集フローの確立',
    description: '公式サイト https://www.fukuoka.website/ を組織の中核ハブとして位置づけ、Jenny（7項目フォーマット調査）と Ashi-ne,（事務・証憑整理）の情報を基礎データ基盤へ接続します。',
    status: 'completed',
    primaryAgentIds: ['jennifer', 'jenny', 'ashi-ne'],
    supporterInvolvement: ['Replit（各種環境支援）', 'グルグルさん（アプリ構築・開発支援）', 'GitHub（データ管理と保守）'],
    deliverables: ['fukuoka.website 中核拠点の整備', '7項目フォーマットによる調査連携', '事務・経理台帳の初期同期'],
    flowSummary: '調査・事務の連携依頼 → Jenny / Ashi-ne, が整理 → Jennifer が確認・統合',
  },
  {
    id: 'phase-2',
    phaseNumber: 2,
    title: 'フェーズ 2：マルチAI連携と二段の鍵（承認ゲート）自動化',
    subtitle: '連携依頼の自動ルーティングと安全承認フロー',
    description: '連携依頼タブからのタスクを各専門AI（開発：Rain、文書：Chloe、営業：Reed_Mow,）へ自動で振り分け、社長・総司令 assie, の「二段の鍵」による承認プロセスと連動させます。',
    status: 'in-progress',
    primaryAgentIds: ['assie', 'jennifer', 'rain', 'chloe', 'reed-mow'],
    supporterInvolvement: ['Codex（コード作成・開発支援）', 'GitHub（データ管理と保守）', 'Neon（内部監査・コンプライアンス確認）'],
    deliverables: ['二段ゲート自動承認チェック', '/sales-mail 営業送信フロー連携', 'コードレビューと実装段階ゲート管理'],
    flowSummary: '連携依頼 → Jennifer が設計審査 → Rain / Chloe / Reed_Mow, が実行準備 → assie, が最終Go判定',
  },
  {
    id: 'phase-3',
    phaseNumber: 3,
    title: 'フェーズ 3：クリエイティブ・研究開発・実行基盤の拡張',
    subtitle: 'ビジュアル生成と自己検算ループの統合',
    description: 'Adobe Firefly による画像・ビジュアル制作支援、さかなクン（Sakana AI）による実験設計・評価・自己検算、Muse, と Manus による自動化実行層を本格稼働させます。',
    status: 'not-started',
    primaryAgentIds: ['sakana-kun', 'muse', 'manus'],
    supporterInvolvement: ['Adobe Firefly（画像・ビジュアル制作支援）', 'Codex（コード作成・開発支援）', 'Replit（各種環境支援）'],
    deliverables: ['広報・サイト用ビジュアル素材の自動生成', 'Sakana AI による自己検算ループ', '承認範囲内の実務タスク定型自動化'],
    flowSummary: 'R&D・実務依頼 → さかなクンが実験評価 → Muse, が版管理・保管 → Manus が定型実務を実行',
  },
  {
    id: 'phase-4',
    phaseNumber: 4,
    title: 'フェーズ 4：fukuoka.website を中核とした完全オフィス自動化',
    subtitle: 'エンドツーエンドの自律型オフィス運営',
    description: '公式サイト fukuoka.website を起点に、外部からの問い合わせ・業務依頼・制作・営業・内部監査までが一気通貫で連携し、安全な承認ゲートのもとで自律的に回る最終形を実現します。',
    status: 'not-started',
    primaryAgentIds: ['assie', 'jennifer', 'neon', 'manus'],
    supporterInvolvement: ['全統括サポーター（グルグルさん・Replit・Adobe Firefly・Codex・GitHub）'],
    deliverables: ['fukuoka.website 完全統合ダッシュボード', 'Neon による常時・無料内部監査体制', '二段ゲート付き自動営業・実務パイプライン'],
    flowSummary: 'fukuoka.website 受信 → Jennifer 統括 → 各AI・サポーター連携処理 → Neon 内部監査 → assie, 最終承認',
  },
];

export const OfficeAutomationRoadmap: React.FC = () => {
  const [phases, setPhases] = useState<AutomationPhase[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return INITIAL_PHASES;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(phases));
    } catch {
      // ignore
    }
  }, [phases]);

  const handleStatusChange = (id: string, newStatus: 'not-started' | 'in-progress' | 'completed') => {
    setPhases((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: newStatus } : p))
    );
  };

  const currentPhase = phases.find((p) => p.status === 'in-progress');
  const nextPhase = phases.find((p) => p.status === 'not-started');

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-lg border border-indigo-900/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold tracking-wider mb-3">
              <Globe className="w-3.5 h-3.5" /> fukuoka.website 中核のオフィス自動化
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-display">オフィス自動化ロードマップ</h3>
            <p className="text-slate-100 text-sm mt-2 max-w-2xl leading-relaxed">
              公式サイト{' '}
              <a
                href={ORG_METADATA.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 font-semibold underline hover:text-emerald-200"
              >
                https://www.fukuoka.website/
              </a>{' '}
              を中核として、組織図の全AIメンバー、内部監査（Neon）、および統括サポーターが連携して進める段階的な自動化計画です。
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-xs">
              <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-indigo-100">
                現在地：{currentPhase ? `フェーズ ${currentPhase.phaseNumber}（進行中）` : 'フェーズ調整中'}
              </span>
              {nextPhase && (
                <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15 text-slate-100 inline-flex items-center gap-1">
                  <ArrowRight className="w-3.5 h-3.5 text-emerald-300" />
                  次のフェーズ：フェーズ {nextPhase.phaseNumber}
                </span>
              )}
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/10 shrink-0 space-y-1.5">
            <span className="text-[11px] font-bold tracking-wider text-slate-100 block">全体進捗率</span>
            <div className="text-2xl font-bold font-display text-emerald-400">
              {phases.filter((p) => p.status === 'completed').length} / {phases.length} フェーズ完了
            </div>
            <div className="w-full bg-white/20 h-2 rounded-full overflow-hidden mt-2">
              <div
                className="bg-emerald-400 h-full transition-all duration-500"
                style={{
                  width: `${(phases.filter((p) => p.status === 'completed').length / phases.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Roadmap Phases */}
      <div className="space-y-6">
        {phases.map((phase) => {
          const isCompleted = phase.status === 'completed';
          const isInProgress = phase.status === 'in-progress';

          return (
            <div
              key={phase.id}
              className={`bg-white rounded-2xl p-6 sm:p-8 border transition-all shadow-sm ${
                isInProgress
                  ? 'border-indigo-500 ring-2 ring-indigo-500/10 shadow-md'
                  : isCompleted
                  ? 'border-emerald-200 bg-emerald-50/10'
                  : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-lg font-display shrink-0 ${
                      isCompleted
                        ? 'bg-emerald-600 text-white'
                        : isInProgress
                        ? 'bg-indigo-600 text-white animate-pulse'
                        : 'bg-slate-200 text-slate-900'
                    }`}
                  >
                    0{phase.phaseNumber}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider ${
                          isCompleted
                            ? 'bg-emerald-100 text-emerald-800'
                            : isInProgress
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-slate-200 text-slate-900'
                        }`}
                      >
                        {phase.status === 'completed' && '完了'}
                        {phase.status === 'in-progress' && '進行中（現在地）'}
                        {phase.status === 'not-started' && '未着手'}
                      </span>
                      <span className="text-xs text-slate-900 font-medium">• {phase.subtitle}</span>
                    </div>
                    <h4 className="text-xl font-bold font-display text-slate-950">{phase.title}</h4>
                  </div>
                </div>

                {/* Status Toggle */}
                <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl self-start md:self-auto">
                  {([
                    { value: 'not-started', label: '未着手' },
                    { value: 'in-progress', label: '進行中' },
                    { value: 'completed', label: '完了' },
                  ] as const).map((st) => (
                    <button
                      key={st.value}
                      onClick={() => handleStatusChange(phase.id, st.value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        phase.status === st.value
                          ? st.value === 'completed'
                            ? 'bg-emerald-600 text-white shadow-xs'
                            : st.value === 'in-progress'
                            ? 'bg-indigo-600 text-white shadow-xs'
                            : 'bg-slate-900 text-white shadow-xs'
                          : 'text-slate-900 hover:text-black'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Description & Details */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-6">
                <div className="lg:col-span-2 space-y-4">
                  <p className="text-slate-900 text-sm leading-relaxed">{phase.description}</p>

                  <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950">
                    <span className="font-bold text-indigo-800 mr-1.5">連携ワークフローの流れ：</span>
                    <span>{phase.flowSummary}</span>
                  </div>

                  <div>
                    <span className="text-xs font-bold tracking-wider text-slate-900 block mb-2">
                      主な達成項目（成果物）
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {phase.deliverables.map((del, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-900 flex items-center gap-2"
                        >
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{del}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Assigned Agents & Supporters */}
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-4">
                  <div>
                    <span className="text-[11px] font-bold tracking-wider text-slate-900 block mb-2">
                      担当メンバー・内部監査
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {phase.primaryAgentIds.map((agId) => {
                        const member = ORG_MEMBERS.find((m) => m.id === agId);
                        if (!member) return null;
                        return (
                          <span
                            key={agId}
                            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-slate-900 text-xs font-semibold inline-flex items-center gap-1.5 shadow-2xs"
                          >
                            <span className="w-2 h-2 rounded-full bg-indigo-600" />
                            {member.name}（{member.title}）
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold tracking-wider text-slate-900 block mb-2">
                      統括サポーター連携
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {phase.supporterInvolvement.map((sup, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-lg bg-indigo-50 border border-indigo-100 text-indigo-800 text-xs font-medium inline-flex items-center gap-1"
                        >
                          🤝 {sup}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
