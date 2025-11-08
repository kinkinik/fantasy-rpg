import { ConsumableItem, Weapon, Armor, KeyItem } from '../models/Item.js';

// 消費アイテム
export const consumables = {
  smallPotion: new ConsumableItem('小さな薬草', 'HPを20回復する', 'heal', 20),
  potion: new ConsumableItem('薬草', 'HPを50回復する', 'heal', 50),
  largePotion: new ConsumableItem('上質な薬草', 'HPを100回復する', 'heal', 100)
};

// 武器
export const weapons = {
  woodenSword: new Weapon('木の剣', '初心者用の剣', 5),
  ironSword: new Weapon('鉄の剣', '鋼鉄製の頑丈な剣', 12),
  steelSword: new Weapon('鋼鉄の剣', '良質な鋼で作られた剣', 18),
  holyBlade: new Weapon('聖剣', '聖なる力が宿る伝説の剣', 30)
};

// 防具
export const armors = {
  leatherArmor: new Armor('革の鎧', '軽くて丈夫な革製の鎧', 3),
  ironArmor: new Armor('鉄の鎧', '重厚な鉄製の鎧', 8),
  steelArmor: new Armor('鋼鉄の鎧', '最高品質の鋼鉄製鎧', 15)
};

// 重要アイテム
export const keyItems = {
  magicKey: new KeyItem('魔法の鍵', '古びた魔法の鍵。何かの扉を開けられそうだ')
};
