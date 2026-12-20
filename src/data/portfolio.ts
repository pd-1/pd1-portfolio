export const profile = {
  name: 'Daiga Nishizaki',
  title: "Daiga Nishizaki's Portfolio",
  role: 'サーバーサイドエンジニア6年目',
  tagline: 'まだまだ修行中。作って、学んで、積み上げていく。',
  summary:
    'Python・Ruby on Rails・Go・React／TypeScriptを用いたWebサービス開発に携わり、仕様検討・設計から実装、運用保守まで一貫して担当してきました。AWS環境の構築・移行・運用も含め、本番サービスを支える仕事が得意です。',
  githubUrl: 'https://github.com/pd-1',
  experienceTiles: [
    { value: '4年', label: 'Python' },
    { value: '5年', label: 'AWS' },
    { value: '3年', label: 'Rails' },
    { value: '2年', label: 'React・TS' },
  ],
  details: [
    { label: '得意領域', value: 'サーバーサイド開発・運用' },
    { label: '担当範囲', value: '仕様検討〜設計・実装・運用保守' },
  ],
} as const

export type Strength = {
  id: string
  title: string
  description: string
  tags: string[]
}

export const strengths: Strength[] = [
  {
    id: 'A',
    title: 'サーバーサイド開発',
    description:
      'Python／Django、Ruby on Rails、GoでのAPI・Webサービス開発。外部システム連携や既存サービスの機能追加・改善まで対応します。',
    tags: ['Python', 'Ruby on Rails', 'Go', 'API設計'],
  },
  {
    id: 'B',
    title: '0→1開発とチームリード',
    description:
      '新規サービスの仕様検討・基本設計から実装まで担当。4名チームのリーダーとして、タスク分担・進捗管理・コードレビューも経験しています。',
    tags: ['要件定義', '基本設計', 'コードレビュー'],
  },
  {
    id: 'C',
    title: 'AWS構築・移行・運用',
    description:
      'AWS環境の構築・移行・運用を2社で経験。HerokuからAWSへの移行では、関係者との調整を含めて推進しました。',
    tags: ['AWS', '移行', 'コスト・セキュリティ'],
  },
]

export type Work = {
  id: string
  title: string
  meta: string
  description: string
  highlights: string[]
  tags: string[]
}

export const works: Work[] = [
  {
    id: 'W-01',
    title: '畜産向けIoTサービスのサーバーサイド開発・保守',
    meta: '現職（現チーム）／ ユーザー向け・サーバーサイド中心',
    description:
      '装着型センサーから取得した行動データを分析し、異常検知アラートやグラフ、履歴管理機能として提供するユーザー向けWebサービスのサーバーサイド開発・保守を担当しています。',
    highlights: ['異常検知アラート・グラフ表示の開発', '履歴管理機能の開発・保守', 'UIの改修と継続的な改善'],
    tags: ['Ruby on Rails', 'React', 'TypeScript', 'AWS'],
  },
  {
    id: 'W-02',
    title: '社内向けIoT機器監視サービスの開発・運用',
    meta: '現職（前チーム）／ 社内向け',
    description:
      'Goで、社内向けIoT機器監視サービスの開発・運用を担当。IoT機器の管理・監視に携わりました。',
    highlights: ['機器の管理・監視システムの開発・運用', '社内向けサービスの継続的な改善'],
    tags: ['Go', 'IoT'],
  },
  {
    id: 'W-03',
    title: 'GISデータを活用したWebサービスの0→1新規開発',
    meta: '新規開発／ 4名チームのリーダー',
    description:
      'GISデータを活用したWebサービスの新規開発で、仕様検討・基本設計からバックエンドとフロントエンドの実装まで幅広く担当。途中からは4名チームのリーダーとして、タスク分担・進捗管理・コードレビューを行いました。',
    highlights: [
      '外部システム連携用APIの仕様設計・開発',
      'PostgreSQL／MySQLのデータベース設計',
      '現場の声を集めて開発・改善に反映',
      '現場理解を深めるため、自主的に現場向けの資格を取得',
    ],
    tags: ['Python', 'Django', 'React', 'TypeScript', 'AWS'],
  },
  {
    id: 'W-04',
    title: 'EC・顧客管理システムの開発',
    meta: '外部API連携／ 新機能開発',
    description:
      'ECサイトや社内向け顧客管理システムの開発で、外部API連携を担当。顧客対応を支援する新機能の開発にも携わり、導入後も利用者へのヒアリングを継続して改善を行いました。',
    highlights: ['外部APIと社内システムの連携', '顧客対応を支援する新機能の開発', '利用者ヒアリングを踏まえた継続改善'],
    tags: ['外部API連携', '業務システム', '新機能開発'],
  },
  {
    id: 'W-05',
    title: 'HerokuからAWSへの移行と運用改善',
    meta: 'インフラ移行／ 関係者調整',
    description:
      '外部事業者が運用するサービスのHerokuからAWSへの移行を担当。事前説明やスケジュール調整など関係者との連携を含めて移行を推進し、コスト・セキュリティ面の改善も行いました。',
    highlights: ['HerokuからAWSへの移行推進', '関係者への説明・スケジュール調整', 'コスト・セキュリティの見直し'],
    tags: ['AWS', 'Heroku', '移行', '運用改善'],
  },
]

export type Skill = {
  name: string
  years: number
  note: string
}

export const skills: Skill[] = [
  { name: 'AWS', years: 5, note: '設計・構築、他環境からの移行、コスト・セキュリティを含む運用管理' },
  { name: 'Python / Django', years: 4, note: 'Webサービス開発、外部連携API、データベース設計' },
  { name: 'Ruby on Rails', years: 3, note: 'ユーザー向けWebサービスのサーバーサイド開発・保守' },
  { name: 'React / TypeScript', years: 2, note: 'フロントエンド実装、UI改修' },
  { name: 'Go', years: 1, note: '社内向けIoTクラウドサービスの開発・運用' },
]

export const additionalSkills = [
  'PostgreSQL / MySQL の設計',
  '要件定義・基本設計・詳細設計・実装・テスト・運用保守',
  '基本情報技術者（2025年取得）',
]

export type Project = {
  title: string
  description: string
  tags: string[]
}

export const projects: Project[] = []

