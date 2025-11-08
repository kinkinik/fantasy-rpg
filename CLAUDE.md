# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Text-based fantasy RPG game. A simple turn-based RPG implemented in JavaScript/Node.js.

## Development Commands

```bash
# Run the game
npm start

# Development mode (with file watching)
npm run dev
```

## Architecture

### Design Patterns

**Class Inheritance**
- `Character` base class is inherited by `Player` and `Enemy`
- `Item` base class is extended by `ConsumableItem`, `Weapon`, `Armor`, and `KeyItem`

**System Separation**
- Battle logic isolated in `BattleSystem`
- Map exploration logic isolated in `MapSystem`
- Data separated from logic in `data/` directory

**Async Processing**
- User input handled with `readline` module using Promise-based approach
- Game loop implemented with `async/await`

### Game Flow

1. `Game.start()` - Initialize game
2. Player creation (name input, initial equipment)
3. `MapSystem.explore()` - Map exploration loop
   - Random encounters when moving between areas
   - Item discovery or enemy encounters when investigating
4. `BattleSystem.start()` - Combat initiation
   - Turn-based alternating actions between player and enemy
   - On victory: gain EXP/gold, check for level up
5. Boss battle in final area, then ending

### Key Architecture Notes

**Models Layer** (`src/models/`)
- `Character.js` - Base class managing HP, attack, defense
- `Player.js` - Adds leveling, equipment, inventory management
- `Enemy.js` - Adds reward configuration
- `Item.js` - Item class families (consumables, weapons, armor, key items)
- `Map.js` - Map area with connections, item/enemy placement

**Systems Layer** (`src/systems/`)
- `BattleSystem.js` - Turn-based combat (attack, defend, item usage)
- `MapSystem.js` - Map exploration (movement, investigation, encounter handling)

**Data Layer** (`src/data/`)
- `enemies.js` - Enemy stats and rewards
- `items.js` - Item, weapon, armor definitions
- `maps.js` - Map area configuration and connections

## Extension Guidelines

**Adding new enemies**: Create `Enemy` instance in `src/data/enemies.js`, then place in areas via `src/data/maps.js`

**Adding new items**: Define in `src/data/items.js`, then add to map areas or configure as enemy drops

**Adding new map areas**: Create `MapArea` in `src/data/maps.js`, connect to existing areas via `connections` array

**Adding battle commands**: Extend `BattleSystem.playerTurn()` and `getPlayerAction()` with new action cases in switch statement
