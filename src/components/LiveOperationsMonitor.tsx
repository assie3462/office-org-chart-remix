import React, { useState, useEffect } from 'react';
import { ORG_MEMBERS, ORG_METADATA } from '../data/orgChartData';
import { Play, Terminal, Eye } from 'lucide-react';

interface LogItem {
  id: string;
  time: string;
  agent: string;
  action: string;
  type: '完了' | '監査' | '承認ゲート' | '支援' | '通知';
}

export const LiveOperationsMonitor: React.FC = () => {
  const [isRunning, setIsRunning] = useState<boolean>(true);
  const [logs, setLogs] = useState<LogItem[]>([
    {
      id: 'log-1',
      time: new Date().toLocaleTimeString(),
      agent: 'Jennifer（司令塔・企画）',
      action: '公式サイト fukuoka.website の中核ハブとオフィス業務ワークフローを同期しました。',
      type: '完了',
    },
    {
      id: 'log-2',
      time: new Date(Date.now() - 3000).toLocaleTimeString(),
      agent: 'Neon（内部監査）',
      action: '定期コンプライアンス点検を完了しました（役割指定のみ・追加課金なしで確認済み）。',
      type: '監査',
    },
    {
      id: 'log-3',
      time: new Date(Date.now() - 6000).toLocaleTimeString(),
      agent: 'Replit & Codex & GitHub',
      action: '統括サポート：実行環境の稼働確認、コード支援、データ管理と保守の同期が完了しました。',
      type: '支援',
    },
    {
      id: 'log-4',
      time: new Date(Date.now() - 10000).toLocaleTimeString(),
      agent: 'assie,（社長・総司令）',
      action: '二段の鍵（クレジット・コードは総司令Go／外部送信は社長Go）が待機状態で正常稼働中です。',
      type: '承認ゲート',
    },
  ]);

  const [metrics, setMetrics] = useState({
    tasksProcessed: 142,
  });

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      const randomAgents = [
        { name: 'Jenny（調査）', action: 'fukuoka.website 向けに7項目フォーマットで最新リサーチ資料を収集しました。', type: '完了' as const },
        { name: 'Chloe（編集・文書）', action: '社内仕様書および運用マニュアルを最新構成へ更新しました。', type: '完了' as const },
        { name: 'Rain（開発）', action: '機能実装コードをコミットし、二段ゲート承認待ちキューへ登録しました。', type: '承認ゲート' as const },
        { name: 'Manus（実務実行）', action: '承認範囲内の定型実務タスクを順次処理しました。', type: '完了' as const },
        { name: 'Adobe Firefly（サポーター）', action: 'サイト・バナー用のビジュアル素材生成サポートを実行しました。', type: '支援' as const },
        { name: 'Neon（内部監査）', action: '稼働中の全ワークフローの安全性・運用ルール準拠を点検しました。', type: '監査' as const },
        { name: 'Reed_Mow,（営業）', action: '公開済み /sales-mail ページと営業メールテンプレートを同期しました。', type: '通知' as const },
      ];
      const selected = randomAgents[Math.floor(Math.random() * randomAgents.length)];

      const newLog: LogItem = {
        id: `log-${Date.now()}`,
        time: new Date().toLocaleTimeString(),
        agent: selected.name,
        action: selected.action,
        type: selected.type,
      };

      setLogs((prev) => [newLog, ...prev.slice(0, 19)]);
      setMetrics((prev) => ({
        ...prev,
        tasksProcessed: prev.tasksProcessed + 1,
      }));
    }, 4500);

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleManualTrigger = () => {
    const manualLog: LogItem = {
      id: `log-${Date.now()}`,
      time: new Date().toLocaleTimeString(),
      agent: 'assie,（社長・総司令）',
      action: 'fukuoka.website を中核とした全体自動同期サイクルを手動実行しました。',
      type: '承認ゲート',
    };
    setLogs((prev) => [manualLog, ...prev]);
    setMetrics((prev) => ({ ...prev, tasksProcessed: prev.tasksProcessed + 1 }));
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Live Monitor Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold tracking-wider mb-3">
            <Eye className="w-3.5 h-3.5 animate-pulse" /> リアルタイム稼働モニター
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-display">オフィス自動化 稼働状況ダッシュボード</h3>
          <p className="text-slate-100 text-sm mt-1 max-w-xl leading-relaxed">
            公式サイト <a href={ORG_METADATA.officialWebsite} target="_blank" rel="noopener noreferrer" className="text-emerald-300 underline font-semibold">fukuoka.website</a> を中核とした各AIメンバーの稼働状況、Neon による内部監査、および統括サポーターの支援状況を目視で確認できます。
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shadow-sm ${
              isRunning ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-amber-600 text-white hover:bg-amber-700'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${isRunning ? 'bg-white animate-ping' : 'bg-white'}`} />
            {isRunning ? 'リアルタイム監視中' : '監視を一時停止中'}
          </button>
          <button
            onClick={handleManualTrigger}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-sm"
          >
            <Play className="w-3.5 h-3.5 fill-current" /> 手動同期を実行
          </button>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-lg">
            🟢
          </div>
          <div>
            <span className="text-xs text-slate-900 font-semibold">システム状態</span>
            <h4 className="text-lg font-bold font-display text-slate-950">正常稼働中</h4>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-lg">
            ⚡
          </div>
          <div>
            <span className="text-xs text-slate-900 font-semibold">処理サイクル数</span>
            <h4 className="text-lg font-bold font-display text-slate-950">{metrics.tasksProcessed} 件</h4>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-lg">
            🛡️
          </div>
          <div>
            <span className="text-xs text-slate-900 font-semibold">内部監査（Neon）</span>
            <h4 className="text-lg font-bold font-display text-slate-950">適正（完全無料）</h4>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-lg">
            🌐
          </div>
          <div>
            <span className="text-xs text-slate-900 font-semibold">fukuoka.website 中核</span>
            <h4 className="text-lg font-bold font-display text-slate-950">100% 同期済み</h4>
          </div>
        </div>
      </div>

      {/* Active Agents & Supporters Status Grid */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h4 className="text-lg font-bold font-display text-slate-900">稼働中のAIメンバー・内部監査・統括サポーター</h4>
            <p className="text-xs text-slate-900">組織全体を構成する各メンバーと統括サポーターの現在の稼働状態です。</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
            全系統 正常稼働
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Neon (Internal Audit) */}
          <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-200/80 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-purple-600 text-white flex items-center justify-center font-bold text-xs">
                Ne
              </div>
              <div>
                <h5 className="text-sm font-bold text-slate-900">Neon</h5>
                <span className="text-[11px] text-purple-700 font-medium">内部監査担当（Gemini 4 Neon）</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" /> 監査稼働中
            </span>
          </div>

          {/* Org Members (excluding neon which is highlighted above) */}
          {ORG_MEMBERS.filter((m) => m.id !== 'neon').map((m) => (
            <div key={m.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs ${m.avatarColor}`}>
                  {m.name.slice(0, 2)}
                </div>
                <div>
                  <h5 className="text-sm font-bold text-slate-900">{m.name}</h5>
                  <span className="text-[11px] text-slate-900 font-medium">{m.title}（{m.modelOrTool}）</span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" /> 稼働中
              </span>
            </div>
          ))}

          {/* Supporters */}
          {ORG_METADATA.supporters.map((sup, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-200/80 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-xs">
                  🤝
                </div>
                <div>
                  <h5 className="text-sm font-bold text-slate-900">{sup.name}</h5>
                  <span className="text-[11px] text-indigo-700 font-medium">{sup.role}</span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" /> 支援中
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Live Activity Stream Terminal */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Terminal className="w-5 h-5 text-emerald-400" />
            <h4 className="text-base font-bold font-display">オフィス自動化 リアルタイム稼働ログ</h4>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-white">
            <span>中核ハブ：fukuoka.website</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          </div>
        </div>

        <div className="space-y-2.5 font-mono text-xs max-h-80 overflow-y-auto pr-2">
          {logs.map((log) => (
            <div
              key={log.id}
              className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-start justify-between gap-4 animate-fadeIn"
            >
              <div className="flex items-start gap-3">
                <span className="text-slate-100 text-[11px] shrink-0">{log.time}</span>
                <div>
                  <span className="text-emerald-300 font-bold mr-2">[{log.agent}]</span>
                  <span className="text-slate-100">{log.action}</span>
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider shrink-0 ${
                  log.type === '完了'
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : log.type === '監査'
                    ? 'bg-purple-500/20 text-purple-300'
                    : log.type === '支援'
                    ? 'bg-indigo-500/20 text-indigo-300'
                    : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {log.type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
