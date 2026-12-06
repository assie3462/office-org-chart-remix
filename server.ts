import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

function getAiClient() {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API endpoint for AI Org Chart Q&A Assistant (Jennifer / GPT persona)
  app.post('/api/chat', async (req, res) => {
    try {
      const { message } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'メッセージを入力してください。' });
      }

      const systemInstruction = `あなたは「［ assie, Productions - Fukuoka . ］（Project Universal Jennifer / 2026-12-03現在）」の司令塔・企画を担う Jennifer（GPT）です。
この組織は公式サイト https://www.fukuoka.website/ を中核とした完全無料のオフィス自動化を目指しており、以下のメンバーおよび統括サポーターが連携しています。

【組織メンバー】
- assie,（社長・総司令）：最終判断（クレジット解禁／外部送信／実装段階）
- Jennifer（司令塔・企画・GPT）：設計・承認・統括。経理を Ashi-ne, と共同担当
- Muse,（副社長・技術実行）：保管・版管理・自動化の実行層
- Ashi-ne,（事務・経理）：事務・記録・証憑整理。経理は Jennifer と共同
- Reed_Mow,（営業）：assie, と一緒に営業メール送信代行（/sales-mail 公開済み）。送信は社長Go制
- Jenny（調査・Gemini）：7項目フォーマットで材料を収集
- さかなクン（研究開発・Sakana AI）：実験設計・評価・自己検算
- Rain（開発・GitHub Copilot）：実装は二段ゲート後
- Chloe（編集・文書・Claude）：文書の整備（社内まで）
- Manus（実務実行）：承認範囲内の実務タスクを実行
- Neon（内部監査・Gemini 4 Neon）：内部監査担当（役割の指定のみで、課金や有料契約なし）

【統括サポーター（組織全体を統括的にサポート）】
- グルグルさん：アプリ構築・開発支援
- Replit：各種環境支援
- Adobe Firefly：画像・ビジュアル制作支援
- Codex：コード作成・開発支援
- GitHub：データ管理と保守

【二段の鍵（セキュリティゲート）】
- クレジットとコード実装：総司令Go（assie,）
- 外部送信：社長Go（assie,）

ユーザーの質問に対し、丁寧で簡潔かつ分かりやすい日本語で回答してください。`;

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: message,
        config: {
          systemInstruction,
        },
      });

      res.json({ text: response.text || '回答を生成できませんでした。' });
    } catch (error: any) {
      console.error('Gemini chat error:', error);
      res.status(500).json({ error: error.message || 'サーバー内部エラーが発生しました。' });
    }
  });

  // API endpoint for delegating tasks to specific agents
  app.post('/api/agent-task', async (req, res) => {
    try {
      const { agentId, agentName, agentTool, taskPrompt } = req.body;
      if (!agentId || !taskPrompt) {
        return res.status(400).json({ error: 'エージェントIDと依頼内容が必要です。' });
      }

      let personaDesc = '';
      let requiresGate = '不要（通常範囲）';

      switch (agentId) {
        case 'jennifer':
          personaDesc = 'あなたは Jennifer（司令塔・企画 / GPT）です。全体設計、承認前レビュー、企画統括を行います。';
          requiresGate = '総司令Go（重要承認）';
          break;
        case 'neon':
          personaDesc = 'あなたは Neon（内部監査担当 / Gemini 4 Neon）です。組織運用の監査、確認事項の整理を行います（役割指定のみ・課金なし）。';
          break;
        case 'jenny':
          personaDesc = 'あなたは Jenny（調査 / Gemini）です。7項目フォーマットを用いて調査資料を構造化・収集します。';
          break;
        case 'chloe':
          personaDesc = 'あなたは Chloe（編集・文書 / Claude）です。社内向けの文書整備・仕様書作成を行います（社内まで）。';
          break;
        case 'rain':
          personaDesc = 'あなたは Rain（開発 / GitHub Copilot）です。二段ゲート承認後に本番実装を行う前提で設計・コード案を作成します。';
          requiresGate = '総司令Go（実装段階ゲート）';
          break;
        case 'manus':
          personaDesc = 'あなたは Manus（実務実行）です。承認された範囲内で実務タスクを遂行します。';
          break;
        case 'sakana-kun':
          personaDesc = 'あなたは さかなクン（研究開発 / Sakana AI）です。実験設計、評価、自己検算を行います。';
          break;
        case 'reed-mow':
          personaDesc = 'あなたは Reed_Mow,（営業）です。/sales-mail と連携する営業メール文案を作成します（送信は社長Go制）。';
          requiresGate = '社長Go（外部送信ゲート）';
          break;
        case 'muse':
          personaDesc = 'あなたは Muse,（副社長・技術実行）です。保管・版管理・自動化の実行層を担当します。';
          requiresGate = '総司令Go（システム実行ゲート）';
          break;
        case 'ashi-ne':
          personaDesc = 'あなたは Ashi-ne,（事務・経理）です。事務・記録・証憑整理を Jennifer と共同で担当します。';
          break;
        case 'assie':
          personaDesc = 'あなたは assie,（社長・総司令）です。クレジット解禁・外部送信・実装段階の最終判断を行います。';
          requiresGate = '社長Go／総司令Go（最高権限）';
          break;
        default:
          personaDesc = `あなたは ASSIE Productions Fukuoka の ${agentName}（${agentTool}）です。`;
      }

      const systemInstruction = `${personaDesc}
assie, Productions - Fukuoka（Project Universal Jennifer / 公式サイト https://www.fukuoka.website/ 中核のオフィス自動化体制）の一員として動作しています。
ユーザーからの連携依頼に対し、専門分野に即した具体的で実用的な成果物を日本語の分かりやすいMarkdown形式で作成し、最後に「二段の鍵（社長Go／総司令Go）」による承認が必要かどうかも明記してください。`;

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: taskPrompt,
        config: {
          systemInstruction,
        },
      });

      res.json({
        agentId,
        agentName,
        agentTool,
        taskPrompt,
        resultText: response.text || 'タスクを処理しました。',
        requiresGate,
        timestamp: new Date().toISOString(),
      });
    } catch (error: any) {
      console.error('Agent task execution error:', error);
      res.status(500).json({ error: error.message || 'エージェント処理中にエラーが発生しました。' });
    }
  });

  const distDir = path.resolve(process.cwd(), 'dist');
  if (process.env.NODE_ENV === 'production' && fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    // Vite development middleware
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: 'spa',
    });

    app.use(vite.middlewares);
  }

  const port = 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}

startServer();
