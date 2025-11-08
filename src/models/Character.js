// キャラクターの基底クラス
export class Character {
  constructor(name, hp, maxHp, attack, defense, level = 1) {
    this.name = name;
    this.hp = hp;
    this.maxHp = maxHp;
    this.attack = attack;
    this.defense = defense;
    this.level = level;
  }

  // ダメージを受ける
  takeDamage(damage) {
    const actualDamage = Math.max(1, damage - this.defense);
    this.hp = Math.max(0, this.hp - actualDamage);
    return actualDamage;
  }

  // 生存確認
  isAlive() {
    return this.hp > 0;
  }

  // HP回復
  heal(amount) {
    this.hp = Math.min(this.maxHp, this.hp + amount);
  }

  // ステータス表示
  getStatus() {
    return `${this.name} - HP: ${this.hp}/${this.maxHp} | Lv.${this.level} | 攻撃力: ${this.attack} | 防御力: ${this.defense}`;
  }
}
