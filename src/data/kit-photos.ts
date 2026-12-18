// 実際にスマホで撮影した基本の防災キット写真（4〜5枚）をここに追加すると、
// 防災グッズの比較ページに「編集部の実物チェック」ブロックが表示されます。
// 空のままなら何も表示されません（空の枠は出ません）。
// 画像は public/images/kit/ に置き、例のように指定してください:
//   { src: '/images/kit/mizu-2l-bichiku.webp', alt: '2Lペットボトルの保存水6本入りケース', caption: '水：1人1日3L×7日分の一部', w: 1200, h: 900 },
// アマゾンやメーカーの画像は使わないこと。実際の商品と一致する写真のみ。
export interface KitPhoto { src: string; alt: string; caption?: string; w: number; h: number }
export const KIT_PHOTOS: KitPhoto[] = [];
