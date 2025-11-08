import readline from 'readline';

export class BattleSystem {
  constructor(player, enemy) {
    this.player = player;
    this.enemy = enemy;
    this.turnCount = 0;
  }

  // 戦闘開始
  async start() {
    console.log('\n========================================');
    console.log(`⚔️  ${this.enemy.name}が現れた！`);
    console.log('========================================\n');

    while (this.player.isAlive() && this.enemy.isAlive()) {
      this.turnCount++;
      await this.playerTurn();

      if (!this.enemy.isAlive()) {
        return this.victory();
      }

      this.enemyTurn();

      if (!this.player.isAlive()) {
        return this.defeat();
      }
    }
  }

  // プレイヤーのターン
  async playerTurn() {
    console.log(`\n--- ターン ${this.turnCount} ---`);
    console.log(this.player.getStatus());
    console.log(this.enemy.getStatus());
    console.log('');

    const action = await this.getPlayerAction();

    switch (action) {
      case '1': // 攻撃
        this.playerAttack();
        break;
      case '2': // 防御
        this.playerDefend();
        break;
      case '3': // アイテム
        await this.useItem();
        break;
      default:
        console.log('無効なコマンドです。攻撃します。');
        this.playerAttack();
    }
  }

  // プレイヤーの行動選択
  getPlayerAction() {
    return new Promise((resolve) => {
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });

      rl.question('行動を選択: [1]攻撃 [2]防御 [3]アイテム > ', (answer) => {
        rl.close();
        resolve(answer.trim());
      });
    });
  }

  // プレイヤーの攻撃
  playerAttack() {
    const damage = Math.max(1, this.player.getTotalAttack() + Math.floor(Math.random() * 5) - 2);
    const actualDamage = this.enemy.takeDamage(damage);

    console.log(`\n${this.player.name}の攻撃！`);
    console.log(`${this.enemy.name}に${actualDamage}のダメージ！`);
  }

  // プレイヤーの防御
  playerDefend() {
    const originalDefense = this.player.defense;
    this.player.defense = Math.floor(this.player.defense * 1.5);

    console.log(`\n${this.player.name}は防御態勢をとった！`);
    console.log(`防御力が一時的に上昇！（${originalDefense} → ${this.player.defense}）`);

    // 次のターン開始時に元に戻す（実装を簡略化するため、このターン終了後に戻す）
    setTimeout(() => {
      this.player.defense = originalDefense;
    }, 100);
  }

  // アイテム使用
  async useItem() {
    if (this.player.inventory.length === 0) {
      console.log('\nアイテムを持っていない！');
      return;
    }

    console.log('\n--- 所持アイテム ---');
    this.player.inventory.forEach((item, index) => {
      console.log(`[${index + 1}] ${item.name} - ${item.description}`);
    });
    console.log('[0] 戻る');

    const choice = await new Promise((resolve) => {
      const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
      });

      rl.question('使用するアイテムを選択 > ', (answer) => {
        rl.close();
        resolve(answer.trim());
      });
    });

    const itemIndex = parseInt(choice) - 1;

    if (choice === '0') {
      console.log('戻りました。');
      await this.playerTurn(); // ターンをやり直す
      return;
    }

    if (itemIndex >= 0 && itemIndex < this.player.inventory.length) {
      const result = this.player.useItem(itemIndex);
      console.log(`\n${result.message}`);
    } else {
      console.log('\n無効な選択です。');
    }
  }

  // 敵のターン
  enemyTurn() {
    console.log(`\n${this.enemy.name}のターン！`);

    const action = this.enemy.decideAction();

    if (action === 'attack') {
      const damage = Math.max(1, this.enemy.attack + Math.floor(Math.random() * 3) - 1);
      const actualDamage = this.player.takeDamage(damage);

      console.log(`${this.enemy.name}の攻撃！`);
      console.log(`${this.player.name}は${actualDamage}のダメージを受けた！`);
    }

    // 少し待機
    return new Promise(resolve => setTimeout(resolve, 500));
  }

  // 勝利
  victory() {
    const rewards = this.enemy.getRewards();

    console.log('\n========================================');
    console.log(`✨ ${this.enemy.name}を倒した！`);
    console.log(`経験値 ${rewards.exp} を獲得！`);
    console.log(`${rewards.gold}G を獲得！`);

    this.player.gainExp(rewards.exp);
    this.player.addGold(rewards.gold);

    if (this.player.checkLevelUp()) {
      console.log(`\n🎉 レベルアップ！ Lv.${this.player.level}`);
      console.log(`HP: ${this.player.maxHp} / 攻撃: ${this.player.attack} / 防御: ${this.player.defense}`);
    }

    console.log('========================================\n');

    return { victory: true, rewards };
  }

  // 敗北
  defeat() {
    console.log('\n========================================');
    console.log('💀 あなたは力尽きた...');
    console.log('GAME OVER');
    console.log('========================================\n');

    return { victory: false };
  }
}
