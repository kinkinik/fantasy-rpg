import readline from 'readline';
import { Player } from './models/Player.js';
import { MapSystem } from './systems/MapSystem.js';
import { areas } from './data/maps.js';
import { consumables, weapons } from './data/items.js';

export class Game {
  constructor() {
    this.player = null;
    this.mapSystem = null;
  }

  // ゲーム開始
  async start() {
    this.showTitle();
    await this.createPlayer();
    this.showIntro();
    await this.gameLoop();
    this.showEnding();
  }

  // タイトル表示
  showTitle() {
    console.clear();
    console.log(`
╔═══════════════════════════════════════╗
║                                       ║
║      ファンタジーRPG：魔王討伐      ║
║                                       ║
╚═══════════════════════════════════════╝
`);
  }

  // プレイヤー作成
  async createPlayer() {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    const name = await new Promise((resolve) => {
      rl.question('あなたの名前を入力してください > ', (answer) => {
        resolve(answer.trim() || '勇者');
      });
    });

    rl.close();

    this.player = new Player(name);

    // 初期装備
    this.player.addItem(consumables.smallPotion);
    this.player.addItem(consumables.smallPotion);
    this.player.equip(weapons.woodenSword);

    console.log(`\nようこそ、${name}！`);
  }

  // イントロ
  showIntro() {
    console.log(`
────────────────────────────────────
かつて平和だったこの世界に、
突如として魔王が現れた。

魔王の邪悪な力により、
世界は闇に包まれつつある。

あなたは勇者として、
魔王を倒す使命を背負うことになった。

さあ、冒険の始まりだ！
────────────────────────────────────
`);

    console.log('\n[Enterキーを押して続ける]');
    return new Promise((resolve) => {
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });

      rl.question('', () => {
        rl.close();
        resolve();
      });
    });
  }

  // ゲームループ
  async gameLoop() {
    this.mapSystem = new MapSystem(areas, this.player, 'village');

    console.clear();
    console.log('\n=== 冒険開始 ===\n');

    await this.mapSystem.explore();
  }

  // エンディング
  showEnding() {
    console.log(`
╔═══════════════════════════════════════╗
║                                       ║
║           ゲーム終了                 ║
║                                       ║
║       プレイありがとう！             ║
║                                       ║
╚═══════════════════════════════════════╝
`);

    // 最終ステータス表示
    if (this.player) {
      console.log('\n--- 最終ステータス ---');
      console.log(this.player.getDetailedStatus());
    }
  }
}
