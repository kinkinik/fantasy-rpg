// マップエリアクラス
export class MapArea {
  constructor(name, description, connections = []) {
    this.name = name;
    this.description = description;
    this.connections = connections; // 接続されているエリアのID配列
    this.enemies = [];
    this.items = [];
    this.events = [];
    this.visited = false;
  }

  // エリアに入った時の処理
  enter() {
    this.visited = true;
  }

  // 敵を追加
  addEnemy(enemy) {
    this.enemies.push(enemy);
  }

  // アイテムを追加
  addItem(item) {
    this.items.push(item);
  }

  // イベントを追加
  addEvent(event) {
    this.events.push(event);
  }

  // ランダムエンカウント判定
  randomEncounter() {
    if (this.enemies.length === 0) return null;

    // 30%の確率でエンカウント
    if (Math.random() < 0.3) {
      const randomIndex = Math.floor(Math.random() * this.enemies.length);
      return this.enemies[randomIndex];
    }
    return null;
  }

  // エリア情報表示
  getInfo() {
    return `
========== ${this.name} ==========
${this.description}
${this.visited ? '(訪問済み)' : '(未訪問)'}
===================================`;
  }
}
