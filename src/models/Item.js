// アイテムクラス
export class Item {
  constructor(name, description, type) {
    this.name = name;
    this.description = description;
    this.type = type; // 'consumable', 'weapon', 'armor', 'key'
  }
}

// 消費アイテム
export class ConsumableItem extends Item {
  constructor(name, description, effect, value) {
    super(name, description, 'consumable');
    this.effect = effect; // 'heal', 'damage' など
    this.value = value;
  }

  use(target) {
    if (this.effect === 'heal') {
      target.heal(this.value);
      return { success: true, message: `${this.name}を使用した！HPが${this.value}回復した！` };
    }
    return { success: false, message: '使用できません' };
  }
}

// 武器
export class Weapon extends Item {
  constructor(name, description, attackBonus) {
    super(name, description, 'weapon');
    this.attackBonus = attackBonus;
  }
}

// 防具
export class Armor extends Item {
  constructor(name, description, defenseBonus) {
    super(name, description, 'armor');
    this.defenseBonus = defenseBonus;
  }
}

// 重要アイテム（鍵など）
export class KeyItem extends Item {
  constructor(name, description) {
    super(name, description, 'key');
  }
}
