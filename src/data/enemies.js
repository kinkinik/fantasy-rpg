import { Enemy } from '../models/Enemy.js';

// 敵データ
export const enemies = {
  slime: new Enemy('スライム', 15, 5, 2, 5, 10),
  goblin: new Enemy('ゴブリン', 25, 8, 3, 8, 15),
  wolf: new Enemy('野生の狼', 30, 10, 4, 10, 20),
  orc: new Enemy('オーク', 45, 15, 6, 15, 30),
  darkKnight: new Enemy('闇の騎士', 60, 18, 8, 20, 50),
  demonLord: new Enemy('魔王', 100, 25, 10, 100, 500)
};
