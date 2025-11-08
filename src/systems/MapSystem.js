import readline from 'readline';
import { BattleSystem } from './BattleSystem.js';

export class MapSystem {
  constructor(areas, player, startAreaId = 'village') {
    this.areas = areas;
    this.player = player;
    this.currentAreaId = startAreaId;
    this.gameOver = false;
  }

  // 現在のエリアを取得
  getCurrentArea() {
    return this.areas[this.currentAreaId];
  }

  // エリア探索メインループ
  async explore() {
    const currentArea = this.getCurrentArea();
    currentArea.enter();

    console.log(currentArea.getInfo());

    while (!this.gameOver) {
      const action = await this.getExploreAction();

      switch (action) {
        case '1': // 移動
          await this.move();
          return; // 移動後は新しいエリアのexplore()が呼ばれる
        case '2': // 調査
          await this.investigate();
          break;
        case '3': // ステータス
          this.showStatus();
          break;
        case '4': // アイテム
          await this.manageItems();
          break;
        case '5': // 休憩
          this.rest();
          break;
        case '9': // 終了
          this.gameOver = true;
          console.log('\nゲームを終了します...');
          return;
        default:
          console.log('無効なコマンドです。');
      }

      if (this.gameOver) break;
    }
  }

  // 探索行動の選択
  getExploreAction() {
    return new Promise((resolve) => {
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });

      console.log('\n--- 行動選択 ---');
      console.log('[1] 移動  [2] 調査  [3] ステータス');
      console.log('[4] アイテム  [5] 休憩  [9] 終了');

      rl.question('> ', (answer) => {
        rl.close();
        resolve(answer.trim());
      });
    });
  }

  // 移動
  async move() {
    const currentArea = this.getCurrentArea();

    if (currentArea.connections.length === 0) {
      console.log('\nここから先へは進めない...');
      return;
    }

    console.log('\n--- 移動先選択 ---');
    currentArea.connections.forEach((areaId, index) => {
      const area = this.areas[areaId];
      const visitedMark = area.visited ? '✓' : '　';
      console.log(`[${index + 1}] ${area.name} ${visitedMark}`);
    });
    console.log('[0] 戻る');

    const choice = await new Promise((resolve) => {
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });

      rl.question('移動先を選択 > ', (answer) => {
        rl.close();
        resolve(answer.trim());
      });
    });

    const index = parseInt(choice) - 1;

    if (choice === '0') {
      return;
    }

    if (index >= 0 && index < currentArea.connections.length) {
      this.currentAreaId = currentArea.connections[index];
      console.log(`\n${this.areas[this.currentAreaId].name}へ移動した。`);

      // ランダムエンカウントチェック
      const enemy = this.areas[this.currentAreaId].randomEncounter();
      if (enemy) {
        await this.startBattle(enemy);
      }

      // 新しいエリアを探索
      await this.explore();
    } else {
      console.log('無効な選択です。');
    }
  }

  // 調査
  async investigate() {
    const currentArea = this.getCurrentArea();

    console.log('\n周囲を調査している...');

    // アイテム発見
    if (currentArea.items.length > 0) {
      const item = currentArea.items.shift();
      console.log(`\n✨ ${item.name}を見つけた！`);
      console.log(`   ${item.description}`);

      // 装備品の場合は装備するか選択
      if (item.type === 'weapon' || item.type === 'armor') {
        const equip = await this.askYesNo(`${item.name}を装備しますか？`);
        if (equip) {
          const result = this.player.equip(item);
          console.log(result.message);
        } else {
          this.player.addItem(item);
          console.log('バッグに入れた。');
        }
      } else {
        this.player.addItem(item);
        console.log('バッグに入れた。');
      }
    }
    // イベント発生
    else if (currentArea.events.length > 0) {
      const event = currentArea.events.shift();
      console.log(`\n${event.description}`);
      if (event.encounter) {
        await this.startBattle(event.encounter);
      }
    }
    // 敵とエンカウント
    else if (Math.random() < 0.4 && currentArea.enemies.length > 0) {
      const randomIndex = Math.floor(Math.random() * currentArea.enemies.length);
      const enemy = currentArea.enemies[randomIndex];
      await this.startBattle(enemy);
    } else {
      console.log('特に何も見つからなかった。');
    }
  }

  // 戦闘開始
  async startBattle(enemyTemplate) {
    // 敵のコピーを作成（元のテンプレートを変更しないため）
    const Enemy = enemyTemplate.constructor;
    const enemy = new Enemy(
      enemyTemplate.name,
      enemyTemplate.maxHp,
      enemyTemplate.attack,
      enemyTemplate.defense,
      enemyTemplate.expReward,
      enemyTemplate.goldReward
    );

    const battle = new BattleSystem(this.player, enemy);
    const result = await battle.start();

    if (!result.victory) {
      this.gameOver = true;
    }
  }

  // ステータス表示
  showStatus() {
    console.log(this.player.getDetailedStatus());
  }

  // アイテム管理
  async manageItems() {
    if (this.player.inventory.length === 0) {
      console.log('\nアイテムを持っていません。');
      return;
    }

    console.log('\n--- 所持アイテム ---');
    this.player.inventory.forEach((item, index) => {
      const typeLabel = item.type === 'consumable' ? '[消費]' :
                        item.type === 'weapon' ? '[武器]' :
                        item.type === 'armor' ? '[防具]' : '[重要]';
      console.log(`[${index + 1}] ${typeLabel} ${item.name} - ${item.description}`);
    });
    console.log('[0] 戻る');

    const choice = await new Promise((resolve) => {
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });

      rl.question('アイテムを選択（装備/使用） > ', (answer) => {
        rl.close();
        resolve(answer.trim());
      });
    });

    if (choice === '0') return;

    const index = parseInt(choice) - 1;

    if (index >= 0 && index < this.player.inventory.length) {
      const item = this.player.inventory[index];

      if (item.type === 'consumable') {
        const result = this.player.useItem(index);
        console.log(`\n${result.message}`);
      } else if (item.type === 'weapon' || item.type === 'armor') {
        this.player.inventory.splice(index, 1);
        const result = this.player.equip(item);
        console.log(`\n${result.message}`);
      } else {
        console.log(`\n${item.name}: ${item.description}`);
      }
    }
  }

  // 休憩
  rest() {
    const healAmount = Math.floor(this.player.maxHp * 0.3);
    this.player.heal(healAmount);
    console.log(`\n休憩してHPが${healAmount}回復した。`);
    console.log(`現在HP: ${this.player.hp}/${this.player.maxHp}`);
  }

  // Yes/No質問
  askYesNo(question) {
    return new Promise((resolve) => {
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });

      rl.question(`${question} [y/n] > `, (answer) => {
        rl.close();
        resolve(answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes');
      });
    });
  }
}
