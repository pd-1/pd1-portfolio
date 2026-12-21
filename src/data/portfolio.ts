export const profile = {
  githubUrl: 'https://github.com/pd-1',
} as const

export type Work = {
  title: string
  description: string
  tags: string[]
}

export const works: Work[] = [
  {
    title: '畜産向けIoTサービスのサーバーサイド開発・保守',
    description:
      '装着型センサーから取得した行動データを分析し、異常検知アラートやグラフ、履歴管理機能として提供するユーザー向けWebサービスのサーバーサイド開発・保守を担当しています。',
    tags: ['Ruby on Rails','Go','Python', 'React', 'TypeScript', 'AWS'],
  },
  {
    title: 'HerokuからAWSへの移行と運用改善',
    description:
      '外部事業者が運用するサービスのHerokuからAWSへの移行を担当。事前説明やスケジュール調整など関係者との連携を含めて移行を推進し、コスト・セキュリティ面の改善も行いました。',
    tags: ['AWS', 'Heroku', '移行', '運用改善'],
  },
  {
    title: 'GISデータを活用したWebサービスの0→1新規開発',
    description:
      'GISデータを活用したWebサービスの新規開発で、仕様検討・基本設計からバックエンドとフロントエンドの実装まで幅広く担当。途中からは4名チームのリーダーとして、タスク分担・進捗管理・コードレビューを行いました。',
    tags: ['Django', 'React', 'TypeScript', 'AWS'],
  },
  {
    title: 'EC・顧客管理システムの開発',
    description:
      'ECサイトや社内向け顧客管理システムの開発で、デザイン・フロント実装、バックエンド開発を担当。社内運用していたFileMakerとのシステム連携を実現するなど、業務効率化に貢献。',
    tags: ['PHP', 'FileMaker', '業務システム改善'],
  }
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

export type Project = {
  title: string
  description: string
  tags: string[]
}

export const projects: Project[] = []
