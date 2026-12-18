# Daiga Nishizaki's Portfolio

サーバーサイドエンジニア Daiga Nishizaki のポートフォリオサイトです。経歴・実績を伝えることと、個人開発をまとめていくことを目的にしています。

## 技術スタック

- React
- TypeScript
- Vite
- CSS（ライト／ダークテーマ、星空Canvas、レスポンシブ対応）

## ローカル開発

```bash
npm install
npm run dev
```

型チェックと本番ビルド：

```bash
npm run build
```

ビルド結果の確認：

```bash
npm run preview
```

## コンテンツの編集

実績・スキル・個人開発は、型付きデータとして以下にまとめています。

```text
src/data/portfolio.ts
```

新しい実績や個人開発を追加する場合は、このファイルの配列に項目を追加してください。表示側のコンポーネントは `src/App.tsx`、テーマ切替は `src/hooks/useTheme.ts`、スクロール時の表示アニメーションは `src/hooks/useReveal.ts`、星空表示は `src/components/Starfield.tsx` に分けています。

## GitHub Pagesへの公開

このリポジトリを `pd-1.github.io` という名前の公開リポジトリとしてGitHubへpushし、Settings → Pages → Build and deployment → Source で **GitHub Actions** を選択してください。

`main` ブランチへpushすると、`.github/workflows/deploy.yml` が依存関係のインストールと `npm run build` を実行し、`dist` をGitHub Pagesへデプロイします。公開URLは以下になります。

```text
https://pd-1.github.io/
```

## 掲載方針

- 実名・会社名・サービス名・連絡先は掲載しません。
- 「畜産向け」は現在の実績の題名でのみ使用します。
- LLM APIは個人開発の範囲として記載し、業務経験としては数えません。
