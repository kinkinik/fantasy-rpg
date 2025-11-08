import { Character } from './Character.js';

export class Enemy extends Character {
  constructor(name, hp, attack, defense, exp, gold) {
    super(name, hp, hp, attack, defense, 1);
    this.expReward = exp;
    this.goldReward = gold;
  }

  // 敵の行動を決定（シンプルに攻撃のみ）
  decideAction() {
    return 'attack';
  }

  // 報酬情報
  getRewards() {
    return {
      exp: this.expReward,
      gold: this.goldReward
    };
  }
}
