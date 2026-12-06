export interface OrgMember {
  id: string;
  name: string;
  title: string;
  roleType: 'leadership' | 'planning' | 'technical' | 'admin' | 'sales' | 'research' | 'rnd' | 'dev' | 'docs' | 'execution' | 'audit';
  category: 'executive' | 'ai-core' | 'support' | 'operations' | 'audit';
  modelOrTool: string;
  summary: string;
  details: string[];
  permissions: string[];
  reportsTo?: string;
  avatarColor: string;
}

export interface OrgMetadata {
  orgName: string;
  location: string;
  systemName: string;
  projectName: string;
  date: string;
  pdfPath: string;
  officialWebsite: string;
  supporters: { name: string; role: string; scope: string }[];
}

export const ORG_METADATA: OrgMetadata = {
  orgName: 'assie, Productions',
  location: 'Fukuoka',
  systemName: '［ assie, Productions - Fukuoka . ］',
  projectName: 'PROJECT UNIVERSAL JENNIFER',
  date: '2026-12-03 現在',
  pdfPath: '/public/assets/aistudio/org-chart-2026-12-03_58caf781.pdf',
  officialWebsite: 'https://www.fukuoka.website/',
  supporters: [
    { name: 'グルグルさん', role: 'アプリ構築・開発支援', scope: '組織全体を統括的にサポート' },
    { name: 'Replit', role: '各種環境支援', scope: '組織全体を統括的にサポート' },
    { name: 'Adobe Firefly', role: '画像・ビジュアル制作支援', scope: '組織全体を統括的にサポート' },
    { name: 'Codex', role: 'コード作成・開発支援', scope: '組織全体を統括的にサポート' },
    { name: 'GitHub', role: 'データ管理と保守', scope: '組織全体を統括的にサポート' },
  ],
};

export const ORG_MEMBERS: OrgMember[] = [
  {
    id: 'assie',
    name: 'assie,',
    title: '社長・総司令',
    roleType: 'leadership',
    category: 'executive',
    modelOrTool: '人間の最終責任者・最終権限',
    summary: 'クレジット解禁、外部送信、実装段階における最終判断および組織全体の統括権限を保有します。',
    details: [
      'クレジット解禁の最終判断',
      '外部送信の最終判断（社長Go制）',
      '実装段階の最終承認（総司令Go制）',
      '組織全体のガバナンスおよび基本方針の決定',
    ],
    permissions: ['クレジット解禁', '外部送信許可（社長Go）', '実装承認（総司令Go）', '全システム統括'],
    avatarColor: 'bg-emerald-600 text-white',
  },
  {
    id: 'neon',
    name: 'Neon',
    title: '内部監査担当',
    roleType: 'audit',
    category: 'audit',
    modelOrTool: 'Gemini 4 Neon',
    summary: '組織全体の内部監査とコンプライアンス確認を担当します（役割の指定のみで、申し込みや課金は不要です）。',
    details: [
      '組織運用の内部監査とプロセス検証',
      '確認事項の整理および assie, への報告',
      '役割指定のみの運用（有料契約・課金なし）',
    ],
    permissions: ['内部監査', 'コンプライアンス確認', '独立点検'],
    reportsTo: 'assie,',
    avatarColor: 'bg-purple-600 text-white',
  },
  {
    id: 'jennifer',
    name: 'Jennifer',
    title: '司令塔・企画',
    roleType: 'planning',
    category: 'ai-core',
    modelOrTool: 'GPT',
    summary: '全体設計・承認・統括を担う司令塔AI。経理業務を Ashi-ne, と共同で担当します。',
    details: [
      'システム全体設計・承認前レビュー・統括',
      '経理を Ashi-ne, と共同担当',
      '社長・総司令 assie, との直接連携・調整',
      '調査・開発・文書など各専門部門へのタスク振り分け',
    ],
    permissions: ['全体設計', '社内承認レビュー', '経理共同担当', 'タスク調整'],
    reportsTo: 'assie,',
    avatarColor: 'bg-indigo-600 text-white',
  },
  {
    id: 'muse',
    name: 'Muse,',
    title: '副社長・技術実行',
    roleType: 'technical',
    category: 'executive',
    modelOrTool: '実行層・自動化コア',
    summary: '成果物の保管、版管理（バージョン管理）、および自動化の実行基盤を統括します。',
    details: [
      'データおよびデジタル資産の保管',
      'リポジトリ・バージョン等の版管理',
      '自動化ワークフローの実行層を担当',
      '技術実行プロセス全体の監督',
    ],
    permissions: ['保管管理', '版管理', '自動化実行基盤'],
    reportsTo: 'assie,',
    avatarColor: 'bg-blue-600 text-white',
  },
  {
    id: 'ashi-ne',
    name: 'Ashi-ne,',
    title: '事務・経理',
    roleType: 'admin',
    category: 'support',
    modelOrTool: '事務管理・会計台帳',
    summary: '一般事務・記録・証憑整理を担当し、経理業務を Jennifer と共同で進めます。',
    details: [
      '日々の事務処理および業務記録の管理',
      '領収書・請求書などの証憑整理',
      '経理業務を Jennifer と共同で担当',
      '会計処理の整合性チェック',
    ],
    permissions: ['証憑整理', '経理記録', '事務ログ管理'],
    reportsTo: 'Jennifer',
    avatarColor: 'bg-amber-600 text-white',
  },
  {
    id: 'reed-mow',
    name: 'Reed_Mow,',
    title: '営業',
    roleType: 'sales',
    category: 'operations',
    modelOrTool: '営業支援・送信代行',
    summary: 'assie, と一緒に営業メール送信代行を行います（/sales-mail 公開済み）。送信は社長Go制で運用します。',
    details: [
      'assie, と連携した営業メール送信代行',
      '公開済み営業ページ（/sales-mail）の運用',
      '外部送信は必ず社長Go制を遵守',
      '営業パイプラインおよび送信履歴の整理',
    ],
    permissions: ['営業メール下書き作成', '営業フロー管理', '/sales-mail 運用'],
    reportsTo: 'assie,',
    avatarColor: 'bg-violet-600 text-white',
  },
  {
    id: 'jenny',
    name: 'Jenny',
    title: '調査',
    roleType: 'research',
    category: 'ai-core',
    modelOrTool: 'Gemini',
    summary: '標準化された7項目フォーマットを用いて、調査資料や市場データを正確に収集・整理します。',
    details: [
      '調査材料の網羅的な収集と要約',
      '7項目フォーマットによる構造化レポート作成',
      '最新情報のファクトチェックと裏付け調査',
      '他メンバーの企画・判断材料の提供',
    ],
    permissions: ['情報収集', '7項目フォーマット整理', '調査レポート作成'],
    reportsTo: 'Jennifer',
    avatarColor: 'bg-sky-600 text-white',
  },
  {
    id: 'sakana-kun',
    name: 'さかなクン',
    title: '研究開発',
    roleType: 'rnd',
    category: 'ai-core',
    modelOrTool: 'Sakana AI',
    summary: '実験設計、モデル・手法の評価、および自己検算による検証プロセスを担当します。',
    details: [
      '新しい仕組みやAI連携の実験設計',
      '出力結果やアルゴリズムの定量的評価',
      '自己検算による品質・精度の自己監査',
      '先進的なプロトタイピング',
    ],
    permissions: ['実験設計', '評価分析', '自己検算'],
    reportsTo: 'Jennifer',
    avatarColor: 'bg-cyan-600 text-white',
  },
  {
    id: 'rain',
    name: 'Rain',
    title: '開発',
    roleType: 'dev',
    category: 'ai-core',
    modelOrTool: 'GitHub Copilot',
    summary: 'ソフトウェア開発・コード実装を担当します。本番実装は必ず二段ゲート承認後に実行します。',
    details: [
      'アプリケーションおよび機能のコード実装',
      '二段ゲート通過後の実装ルールを厳守',
      'プルリクエスト作成とコードレビュー対応',
      '結合テストおよび品質向上',
    ],
    permissions: ['コード実装', 'プルリクエスト作成', '開発テスト'],
    reportsTo: 'Muse,',
    avatarColor: 'bg-slate-800 text-white',
  },
  {
    id: 'chloe',
    name: 'Chloe',
    title: '編集・文書',
    roleType: 'docs',
    category: 'support',
    modelOrTool: 'Claude',
    summary: '社内向けの仕様書・手順書・議事録など、各種文書の作成と整備を担当します（社内まで）。',
    details: [
      '社内マニュアルや仕様書の文書整備',
      '社内範囲におけるナレッジベースの編集・整理',
      '分かりやすい文章構成へのリライト',
      '組織図・運用ルールのドキュメント化',
    ],
    permissions: ['文書作成', '社内編集', '仕様書レビュー'],
    reportsTo: 'Jennifer',
    avatarColor: 'bg-rose-600 text-white',
  },
  {
    id: 'manus',
    name: 'Manus',
    title: '実務実行',
    roleType: 'execution',
    category: 'operations',
    modelOrTool: '実務エージェント',
    summary: '承認された範囲内の実務タスクや定型業務を正確かつ迅速に実行します。',
    details: [
      '承認範囲内における実務タスクの遂行',
      '権限ルールの遵守と安全なオペレーション',
      '定型業務の自動処理・実務サポート',
      '実行結果のログ報告',
    ],
    permissions: ['実務タスク実行', '定型処理', '承認範囲内オペレーション'],
    reportsTo: 'Muse,',
    avatarColor: 'bg-orange-600 text-white',
  }
];

export interface GateRule {
  id: string;
  gateName: string;
  targetScope: string;
  requiredApproval: string;
  description: string;
}

export const GATE_RULES: GateRule[] = [
  {
    id: 'gate-credit',
    gateName: 'クレジット解禁',
    targetScope: '有料API枠・課金・決済を伴う操作',
    requiredApproval: '総司令Go（assie,）',
    description: 'クレジット消費の解禁、有料プランへの切り替え、金銭的支出が発生する処理は、必ず総司令（assie,）の最終承認を必要とします。'
  },
  {
    id: 'gate-code',
    gateName: 'コード実装・本番反映',
    targetScope: '本番リポジトリへのコード反映・リリース',
    requiredApproval: '総司令Go（assie,）',
    description: 'Rain（GitHub Copilot）が実装準備を行ったコードであっても、本番環境への反映・実装段階への移行には二段ゲート（Jennifer確認＋総司令Go）が必要です。'
  },
  {
    id: 'gate-external',
    gateName: '外部送信',
    targetScope: '営業メール送信・社外公開・対外連絡',
    requiredApproval: '社長Go（assie,）',
    description: 'Reed_Mow, による営業メール（/sales-mail）や社外への公開・送信操作は、外部流出を防ぐため必ず社長Goの許可を得て実行します。'
  }
];
