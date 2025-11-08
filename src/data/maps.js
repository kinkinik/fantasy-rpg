import { MapArea } from '../models/Map.js';
import { enemies } from './enemies.js';
import { consumables, weapons, armors } from './items.js';

// マップエリアの作成
export const areas = {
  village: new MapArea(
    '平和な村',
    '静かな村。冒険の始まりの地だ。\n村人たちが平和に暮らしている。',
    ['forest']
  ),

  forest: new MapArea(
    '森',
    '鬱蒼とした森。木々の間から薄暗い光が差し込んでいる。\n時々、獣の鳴き声が聞こえる。',
    ['village', 'cave']
  ),

  cave: new MapArea(
    '洞窟',
    '薄暗い洞窟。奥から冷たい風が吹いてくる。\n何か不穏な気配を感じる...',
    ['forest', 'darkForest']
  ),

  darkForest: new MapArea(
    '闇の森',
    '光の届かない深い森。邪悪な魔力が漂っている。\n魔王の城へと続く道があるようだ。',
    ['cave', 'castle']
  ),

  castle: new MapArea(
    '魔王の城',
    '巨大な城が目の前に聳え立っている。\n禍々しいオーラが城全体を覆っている。',
    ['darkForest', 'throneRoom']
  ),

  throneRoom: new MapArea(
    '玉座の間',
    '広大な玉座の間。奥には魔王が座っている。\nこれが最後の戦いだ！',
    []
  )
};

// 各エリアに敵を配置
areas.forest.addEnemy(enemies.slime);
areas.forest.addEnemy(enemies.goblin);

areas.cave.addEnemy(enemies.goblin);
areas.cave.addEnemy(enemies.wolf);

areas.darkForest.addEnemy(enemies.wolf);
areas.darkForest.addEnemy(enemies.orc);

areas.castle.addEnemy(enemies.orc);
areas.castle.addEnemy(enemies.darkKnight);

// 各エリアにアイテムを配置
areas.forest.addItem(consumables.smallPotion);
areas.forest.addItem(weapons.ironSword);

areas.cave.addItem(consumables.potion);
areas.cave.addItem(armors.leatherArmor);

areas.darkForest.addItem(consumables.largePotion);
areas.darkForest.addItem(armors.ironArmor);

areas.castle.addItem(weapons.steelSword);
areas.castle.addItem(armors.steelArmor);

// ボス戦イベント
areas.throneRoom.addEvent({
  description: '玉座に座る魔王が立ち上がった！\n「よくぞここまで来たな、勇者よ...」',
  encounter: enemies.demonLord
});
