#!/usr/bin/env node

import { Game } from './Game.js';

// メイン実行
async function main() {
  const game = new Game();
  await game.start();
  process.exit(0);
}

// エラーハンドリング
main().catch((error) => {
  console.error('エラーが発生しました:', error);
  process.exit(1);
});
