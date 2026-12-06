import React, { useState } from 'react';
import { ORG_MEMBERS } from '../data/orgChartData';
import { getAccessToken, googleSignIn } from '../lib/googleAuth';
import { createDriveTextFile } from '../lib/driveClient';
import { Send, Bot, Loader2, Sparkles, ShieldCheck, CheckCircle2, ArrowRight, Workflow, HardDrive } from 'lucide-react';

interface DelegatedTask {
  id: string;
  agentName: string;
  agentTool: string;
  taskPrompt: string;
  resultText: string;
  requiresGate: string;
  timestamp: string;
}

const AGENT_WORKFLOW_MAP: Record<string, { phase: string; flow: string }> = {
  jennifer: {
    phase: 'フェーズ 1・2（設計・統括）',
    flow: '連携依頼 → Jennifer が全体設計・承認前レビュー → 関係各所へ割り振り → assie, へ上申',
  },
  jenny: {
    phase: 'フェーズ 1（調査・情報収集）',
    flow: '連携依頼 → Jenny が7項目フォーマットで収集 → Jennifer が確認 → fukuoka.website 企画へ反映',
  },
  chloe: {
    phase: 'フェーズ 2（編集・文書整備）',
    flow: '連携依頼 → Chloe が社内向け文書を整備 → Jennifer が内容レビュー → 社内ナレッジ保管',
  },
  rain: {
    phase: 'フェーズ 2（開発・コード実装）',
    flow: '連携依頼 → Rain がコード実装案作成 → Codex/GitHub 連携 → 二段ゲート（総司令Go）後に本番反映',
  },
  manus: {
    phase: 'フェーズ 3・4（実務実行）',
    flow: '連携依頼 → Muse, 実行基盤経由 → Manus が承認範囲内の実務タスクを遂行 → 完了ログ記録',
  },
  'sakana-kun': {
    phase: 'フェーズ 3（研究開発・自己検算）',
    flow: '連携依頼 → さかなクン が実験設計・評価・自己検算 → Jennifer へ検証結果を報告',
  },
  'reed-mow': {
    phase: 'フェーズ 2・4（営業・外部送信）',
    flow: '連携依頼 → Reed_Mow, が /sales-mail 下書き作成 → 社長Go（assie, 承認）後に送信実行',
  },
  muse: {
    phase: 'フェーズ 3（保管・版管理・自動化）',
    flow: '連携依頼 → Muse, が保管・版管理・自動化層を実行 → GitHub 連携保守',
  },
  'ashi-ne': {
    phase: 'フェーズ 1（事務・経理）',
    flow: '連携依頼 → Ashi-ne, が証憑整理・記帳 → Jennifer と共同で経理確認',
  },
  neon: {
    phase: 'フェーズ 2・4（内部監査）',
    flow: '連携依頼 → Neon がプロセス・規程遵守を監査（完全無料・役割指定のみ）→ assie, へ報告',
  },
  assie: {
    phase: '全フェーズ（最終判断・社長/総司令Go）',
    flow: '上申案件 → assie, がクレジット解禁／外部送信／実装段階の最終可否を承認',
  },
};

export const AgentDelegationPanel: React.FC = () => {
  const [selectedAgentId, setSelectedAgentId] = useState<string>('jennifer');
  const [taskPrompt, setTaskPrompt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [tasks, setTasks] = useState<DelegatedTask[]>([]);
  const [activeTab, setActiveTab] = useState<'delegate' | 'ledger'>('delegate');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [savingTaskId, setSavingTaskId] = useState<string | null>(null);
  const [savedDriveNotice, setSavedDriveNotice] = useState<Record<string, string>>({});

  const handleSaveTaskToDrive = async (task: DelegatedTask) => {
    setSavingTaskId(task.id);
    setErrorMessage(null);
    try {
      let token = await getAccessToken();
      if (!token) {
        const res = await googleSignIn();
        token = res?.accessToken ?? null;
      }
      if (!token) return;

      const fileName = `ASSIE_${task.agentName}_${new Date().toISOString().slice(0, 10)}.md`;
      const markdown = `# ${task.agentName}（${task.agentTool}）連携成果物\n\n- 作成時刻: ${task.timestamp}\n- 必要承認ゲート: ${task.requiresGate}\n\n## 依頼内容\n${task.taskPrompt}\n\n## 成果物\n${task.resultText}\n`;
      const created = await createDriveTextFile(token, fileName, markdown, 'text/markdown');
      setSavedDriveNotice((prev) => ({
        ...prev,
        [task.id]: `Google Drive に「${created.name}」として保存しました`,
      }));
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Google Drive への保存中にエラーが発生しました。'
      );
    } finally {
      setSavingTaskId(null);
    }
  };

  const selectedAgent = ORG_MEMBERS.find((m) => m.id === selectedAgentId) || ORG_MEMBERS[0];

  const samplePrompts: Record<string, string[]> = {
    jennifer: [
      'fukuoka.website を中核とした次期四半期のオフィス自動化計画を設計してください',
      '各AIメンバーのタスク配分と承認前レビュー基準を整理してください',
    ],
    jenny: [
      '7項目フォーマットでオフィス自動化の最新事例・競合動向を収集してください',
      'fukuoka.website 連携に役立つ最新のLLM活用手法を調査してください',
    ],
    chloe: [
      'Project Universal Jennifer の社内向け運用マニュアルを整備してください',
      '二段ゲート運用ルールの社内周知用ドキュメントを作成してください',
    ],
    rain: [
      '二段ゲート承認フローと連動するフロントエンド画面の構成案を作成してください',
      'fukuoka.website 連携用のAPIデータ構造と実装コードを設計してください',
    ],
    manus: [
      '承認された範囲内で本日の定型実務タスクのチェックリストを実行してください',
      '日次オペレーションの定型確認手順を整理してください',
    ],
    'sakana-kun': [
      '各AIエージェントの出力品質を検証する実験設計と評価基準を作成してください',
      '自動ワークフローの誤動作を防ぐ自己検算チェック項目を設計してください',
    ],
    'reed-mow': [
      '/sales-mail ページ向けの営業メール文面案を作成してください（送信は社長Go後）',
      '見込み顧客へのフォローアップ用メッセージテンプレートを作成してください',
    ],
    muse: [
      'GitHub リポジトリの版管理と成果物保管の自動バックアップ手順を整理してください',
      '自動化実行層におけるエラー時のリカバリ手順を作成してください',
    ],
    'ashi-ne': [
      '月次の領収書・証憑整理と経理記録のチェックリストを作成してください',
      'Jennifer と共同管理する経費精算の記録フォーマットを整理してください',
    ],
    neon: [
      '現在の組織運用における二段ゲート遵守状況の内部監査チェックリストを作成してください',
      '無料枠・役割指定の範囲内で運用されているかの監査項目を点検してください',
    ],
    assie: [
      'クレジット解禁・外部送信・実装段階の最終判断チェックシートを作成してください',
      '現在の自動化フェーズ移行に向けた総司令承認事項を整理してください',
    ],
  };

  const currentPrompts = samplePrompts[selectedAgentId] || [
    '承認範囲内の担当タスクを実行してください',
  ];

  const workflowInfo = AGENT_WORKFLOW_MAP[selectedAgentId] || {
    phase: 'オフィス自動化ワークフロー',
    flow: '連携依頼 → 担当AI処理 → Jennifer 確認 → assie, 最終承認',
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskPrompt.trim() || loading) return;

    const promptText = taskPrompt.trim();
    setTaskPrompt('');
    setLoading(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/agent-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          agentId: selectedAgent.id,
          agentName: selectedAgent.name,
          agentTool: selectedAgent.modelOrTool,
          taskPrompt: promptText,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        const newTask: DelegatedTask = {
          id: `task-${Date.now()}`,
          agentName: data.agentName,
          agentTool: data.agentTool,
          taskPrompt: data.taskPrompt,
          resultText: data.resultText,
          requiresGate: data.requiresGate,
          timestamp: new Date().toLocaleTimeString(),
        };
        setTasks((prev) => [newTask, ...prev]);
        setActiveTab('ledger');
      } else {
        setErrorMessage(data.error || 'エージェントへの連携依頼に失敗しました。');
      }
    } catch {
      setErrorMessage('サーバーとの通信中にネットワークエラーが発生しました。');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/30 text-indigo-300 text-xs font-bold tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            AIメンバー連携依頼・成果物管理
          </div>
          <h3 className="text-2xl font-bold font-display">AI連携依頼センター</h3>
          <p className="text-xs text-slate-100 mt-1">
            Jennifer、Jenny、Chloe、Rain、Manus、さかなクン、Neon など組織図の専門AIへ直接業務を依頼できます。
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center bg-slate-800 p-1.5 rounded-xl border border-slate-700 shrink-0">
          <button
            onClick={() => setActiveTab('delegate')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'delegate' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-100 hover:text-white'
            }`}
          >
            新規連携依頼
          </button>
          <button
            onClick={() => setActiveTab('ledger')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'ledger' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-100 hover:text-white'
            }`}
          >
            <span>依頼履歴・成果物</span>
            {tasks.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-white text-[10px] font-bold">
                {tasks.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {activeTab === 'delegate' ? (
        <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Agent Selector */}
          <div className="space-y-4">
            <label className="block text-xs font-semibold tracking-wider text-slate-900">
              依頼先のAIメンバー／役職を選択
            </label>
            <div className="space-y-2 max-h-[460px] overflow-y-auto pr-2">
              {ORG_MEMBERS.map((member) => (
                <div
                  key={member.id}
                  onClick={() => setSelectedAgentId(member.id)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                    selectedAgentId === member.id
                      ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                        selectedAgentId === member.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-900'
                      }`}
                    >
                      {member.name.slice(0, 2)}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold font-display">{member.name}</h4>
                      <p
                        className={`text-[11px] truncate max-w-[160px] ${
                          selectedAgentId === member.id ? 'text-slate-100' : 'text-slate-900'
                        }`}
                      >
                        {member.title}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-1 rounded-md font-mono shrink-0 ${
                      selectedAgentId === member.id ? 'bg-white/10 text-indigo-200' : 'bg-slate-100 text-slate-900'
                    }`}
                  >
                    {member.modelOrTool}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Task Prompt & Preset Prompts */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                    {selectedAgent.name.slice(0, 2)}
                  </span>
                  <div>
                    <h4 className="text-base font-bold font-display text-slate-950">{selectedAgent.name}</h4>
                    <p className="text-xs text-slate-900 font-medium">{selectedAgent.title} • {selectedAgent.modelOrTool}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  連携受付中
                </span>
              </div>
              <p className="text-xs text-slate-900 leading-relaxed">{selectedAgent.summary}</p>

              {/* Automation Workflow Linkage Box */}
              <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200/80 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900">
                  <Workflow className="w-3.5 h-3.5" />
                  <span>自動化ロードマップ連動：{workflowInfo.phase}</span>
                </div>
                <p className="text-xs text-indigo-950 leading-relaxed">{workflowInfo.flow}</p>
              </div>

              {/* Preset Prompts */}
              <div>
                <span className="block text-[11px] font-semibold tracking-wider text-slate-900 mb-2">
                  よく使う依頼テンプレート
                </span>
                <div className="space-y-2">
                  {currentPrompts.map((prompt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setTaskPrompt(prompt)}
                      className="w-full text-left p-3 rounded-lg bg-white border border-slate-200 text-slate-900 text-xs font-medium hover:bg-slate-100 hover:border-slate-300 transition-all flex items-center justify-between group shadow-2xs"
                    >
                      <span>{prompt}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-indigo-600 group-hover:translate-x-1 transition-transform shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                {errorMessage}
              </div>
            )}

            {/* Task Submission Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold tracking-wider text-slate-900 mb-2">
                  依頼内容・指示文
                </label>
                <textarea
                  rows={4}
                  placeholder={`${selectedAgent.name} への具体的な依頼内容を入力してください...`}
                  value={taskPrompt}
                  onChange={(e) => setTaskPrompt(e.target.value)}
                  className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all resize-none"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-slate-900">
                  承認ポリシー：<strong className="text-slate-950">二段の鍵（二段階承認プロトコル）</strong>
                </span>
                <button
                  type="submit"
                  disabled={loading || !taskPrompt.trim()}
                  className="px-6 py-3 rounded-xl bg-slate-900 text-white font-medium text-sm hover:bg-slate-800 disabled:opacity-50 transition-colors flex items-center gap-2 shadow-sm"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
                      <span>依頼を送信中...</span>
                    </>
                  ) : (
                    <>
                      <span>{selectedAgent.name} に連携依頼する</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        /* Task Ledger View */
        <div className="p-6 md:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h4 className="text-lg font-bold font-display text-slate-950">連携依頼履歴・成果物レジャー</h4>
              <p className="text-xs text-slate-900">各AIが作成した成果物と必要な二段ゲート承認条件を確認できます。</p>
            </div>
            <button
              onClick={() => setActiveTab('delegate')}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors shadow-xs"
            >
              + 新しい依頼を作成
            </button>
          </div>

          {tasks.length === 0 ? (
            <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200/80">
              <Bot className="w-12 h-12 text-slate-600 mx-auto mb-3" />
              <h5 className="text-base font-bold text-slate-950">まだ連携依頼の履歴がありません</h5>
              <p className="text-xs text-slate-900 mt-1 max-w-sm mx-auto">
                組織メンバーから担当AIを選択し、最初の連携依頼を送信してください。
              </p>
              <button
                onClick={() => setActiveTab('delegate')}
                className="mt-4 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors"
              >
                連携依頼を作成する
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {tasks.map((task) => (
                <div key={task.id} className="bg-slate-50 rounded-2xl border border-slate-200 p-6 space-y-4 shadow-xs">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/60 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                        {task.agentName.slice(0, 2)}
                      </div>
                      <div>
                        <h5 className="text-sm font-bold font-display text-slate-950">
                          {task.agentName} <span className="text-slate-800 font-normal">({task.agentTool})</span>
                        </h5>
                        <span className="text-xs text-slate-900">{task.timestamp}</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-semibold flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        承認ゲート：{task.requiresGate}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        処理完了
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold tracking-wider text-slate-900 block mb-1">
                      依頼内容
                    </span>
                    <p className="text-sm font-medium text-slate-950 bg-white p-3.5 rounded-xl border border-slate-200">
                      {task.taskPrompt}
                    </p>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold tracking-wider text-slate-900 block mb-1">
                      エージェント出力・成果物
                    </span>
                    <div className="text-sm text-slate-900 bg-white p-5 rounded-xl border border-slate-200 leading-relaxed whitespace-pre-wrap font-sans">
                      {task.resultText}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    {savedDriveNotice[task.id] ? (
                      <span className="text-xs font-semibold text-emerald-700 inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4" />
                        {savedDriveNotice[task.id]}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-600">
                        Muse, 保管・版管理：Google Drive へ Markdown 出力可能
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleSaveTaskToDrive(task)}
                      disabled={savingTaskId === task.id}
                      className="px-3.5 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs font-semibold hover:bg-slate-100 disabled:opacity-50 inline-flex items-center gap-1.5 shadow-2xs"
                    >
                      {savingTaskId === task.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600" />
                      ) : (
                        <HardDrive className="w-3.5 h-3.5 text-indigo-600" />
                      )}
                      Google Drive に保存
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
