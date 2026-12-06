import React, { useState } from 'react';
import { Send, Bot, User, Sparkles, Loader2, HelpCircle } from 'lucide-react';

interface Message {
  sender: 'user' | 'assistant';
  text: string;
}

export const AiAssistantChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'assistant',
      text: 'こんにちは！［ assie, Productions - Fukuoka . ］の司令塔・企画を担当している Jennifer（GPT）です。組織図のメンバー構成、役割分担、二段の鍵（承認ゲート）、および fukuoka.website を中核としたオフィス自動化について、何でもご質問ください。',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userText = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userText }),
      });
      const data = await res.json();
      if (res.ok && data.text) {
        setMessages((prev) => [...prev, { sender: 'assistant', text: data.text }]);
      } else {
        setMessages((prev) => [
          ...prev,
          { sender: 'assistant', text: data.error || '回答の生成中にエラーが発生しました。' },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: 'assistant', text: 'Jennifer AI アシスタントへの接続中にネットワークエラーが発生しました。' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const samplePrompts = [
    '社長・総司令 assie, の役割と最終権限について教えてください',
    'クレジットやコード実装の「二段の鍵（二段ゲート）」の仕組みを教えてください',
    '営業メールの担当者と公開済みページについて教えてください',
    '内部監査の Neon や各サポーター（グルグルさん・Replit・Firefly・Codex・GitHub）の役割は？',
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-[600px]">
      {/* Header */}
      <div className="bg-slate-900 text-white p-4 sm:p-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold font-display">Jennifer AI 組織相談窓口</h3>
              <span className="px-2 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 text-[10px] font-semibold tracking-wider">
                Gemini 連携
              </span>
            </div>
            <p className="text-xs text-slate-100">ASSIE OFFICE の組織構成・業務フロー・運用ルールを対話で確認できます</p>
          </div>
        </div>
        <Sparkles className="w-5 h-5 text-indigo-400 hidden sm:block" />
      </div>

      {/* Suggested Prompts */}
      <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
        <span className="text-xs font-semibold text-slate-900 shrink-0 flex items-center gap-1">
          <HelpCircle className="w-3.5 h-3.5" /> 質問例：
        </span>
        {samplePrompts.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => setInput(prompt)}
            className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-900 text-xs font-medium hover:bg-slate-100 whitespace-nowrap shadow-xs transition-colors"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Message List */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 bg-slate-50/50">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
          >
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                msg.sender === 'user' ? 'bg-slate-900 text-white' : 'bg-indigo-600 text-white'
              }`}
            >
              {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>
            <div
              className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                msg.sender === 'user'
                  ? 'bg-slate-900 text-white rounded-tr-none'
                  : 'bg-white text-slate-900 border border-slate-200 shadow-sm rounded-tl-none'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white text-slate-900 border border-slate-200 p-4 rounded-2xl rounded-tl-none text-sm flex items-center gap-2 shadow-sm">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
              Jennifer が回答を整理しています...
            </div>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200 flex items-center gap-3">
        <input
          type="text"
          placeholder="メンバーの役割や業務フローについて Jennifer に質問する..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-5 py-3 rounded-xl bg-slate-900 text-white font-medium text-sm hover:bg-slate-800 disabled:opacity-50 transition-colors flex items-center gap-2 shadow-sm shrink-0"
        >
          <span>送信</span>
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
