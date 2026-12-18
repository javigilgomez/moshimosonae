# もしも備え

日本の家庭向けの防災ガイド（静的サイト）: [moshimosonae.com](https://moshimosonae.com)。

構成: [Astro](https://astro.build) による完全な静的サイト。ビルド時に印刷用PDFとOGP画像を生成します。

## 構成

| セクション | URL | 内容 |
| --- | --- | --- |
| プレイブック | `/playbooks/` | 地震・台風・停電・断水など、災害が起きたときの行動手順。 |
| ガイド | `/guides/` | ポータブル電源、防災ラジオ、簡易トイレ、非常食などの解説。 |
| チェックリスト | `/checklists/` | 印刷して使える防災チェックリスト。 |
| 備蓄シミュレーター | `/calculator/` | 人数と日数に合わせた水・簡易トイレ・非常食・電源の目安。 |

## 開発

```bash
npm install
npm run dev
npm run build
```
