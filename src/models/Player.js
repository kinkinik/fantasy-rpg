import { Character } from './Character.js';

export class Player extends Character {
  constructor(name) {
    super(name, 50, 50, 10, 5, 1);
    this.exp = 0;
    this.nextLevelExp = 10;
    this.gold = 50;
    this.inventory = [];
    this.weapon = null;
    this.armor = null;
  }

  // 経験値取得
  gainExp(amount) {
    this.exp += amount;
    const leveledUp = this.checkLevelUp();
    return leveledUp;
  }

  // レベルアップチェック
  checkLevelUp() {
    if (this.exp >= this.nextLevelExp) {
      this.levelUp();
      return true;
    }
    return false;
  }

  // レベルアップ
  levelUp() {
    this.level++;
    this.exp -= this.nextLevelExp;
    this.nextLevelExp = Math.floor(this.nextLevelExp * 1.5);

    // ステータス上昇
    this.maxHp += 10;
    this.hp = this.maxHp;
    this.attack += 3;
    this.defense += 2;
  }

  // アイテム追加
  addItem(item) {
    this.inventory.push(item);
  }

  // アイテム使用
  useItem(itemIndex) {
    if (itemIndex < 0 || itemIndex >= this.inventory.length) {
      return { success: false, message: 'アイテムが見つかりません' };
    }

    const item = this.inventory[itemIndex];
    if (item.type === 'consumable') {
      const result = item.use(this);
      if (result.success) {
        this.inventory.splice(itemIndex, 1);
      }
      return result;
    }

    return { success: false, message: 'このアイテムは使用できません' };
  }

  // 装備
  equip(item) {
    if (item.type === 'weapon') {
      if (this.weapon) {
        this.attack -= this.weapon.attackBonus;
      }
      this.weapon = item;
      this.attack += item.attackBonus;
      return { success: true, message: `${item.name}を装備した！` };
    } else if (item.type === 'armor') {
      if (this.armor) {
        this.defense -= this.armor.defenseBonus;
      }
      this.armor = item;
      this.defense += item.defenseBonus;
      return { success: true, message: `${item.name}を装備した！` };
    }
    return { success: false, message: '装備できません' };
  }

  // 総合攻撃力
  getTotalAttack() {
    return this.attack;
  }

  // ゴールド追加
  addGold(amount) {
    this.gold += amount;
  }

  // プレイヤー情報表示
  getDetailedStatus() {
    const weaponName = this.weapon ? this.weapon.name : 'なし';
    const armorName = this.armor ? this.armor.name : 'なし';

    return `
========== プレイヤー情報 ==========
${this.getStatus()}
経験値: ${this.exp}/${this.nextLevelExp}
所持金: ${this.gold}G
武器: ${weaponName}
防具: ${armorName}
アイテム数: ${this.inventory.length}
===================================`;
  }
}
