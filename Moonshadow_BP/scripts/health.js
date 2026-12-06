import { world, system } from "@minecraft/server";
import { isMoonshadowUser } from "./moonshadow.js";

// 20 hearts = 40 health points (1 heart = 2 points)
const DEFAULT_MAX_HEALTH = 40;
// 15 hearts for Moonshadow users
const MOONSHADOW_MAX_HEALTH = 30;

function applyMaxHealth(player) {
  const health = player.getComponent("minecraft:health");
  if (!health) return;
  const target = isMoonshadowUser(player.id) ? MOONSHADOW_MAX_HEALTH : DEFAULT_MAX_HEALTH;
  try {
    health.maxValue = target;
    if (health.currentValue > target) {
      health.setCurrentValue(target);
    }
  } catch {
    // Component may be unavailable briefly during spawn
  }
}

// Apply on every spawn (world join and respawn)
world.afterEvents.playerSpawn.subscribe(({ player }) => {
  system.run(() => applyMaxHealth(player));
});

// Re-check periodically so toggling the ability updates the cap
system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    applyMaxHealth(player);
  }
}, 80);
