import { world, system, EquipmentSlot } from "@minecraft/server";

// --- Moonshadow state -------------------------------------------------------
// abilityOn: Set of player ids with the Moonshadow ability enabled
// hiddenArmor: Map of player id -> { slot: ItemStack } stored while armor is hidden
const abilityOn = new Set();
const hiddenArmor = new Set(); // players whose armor is currently hidden
const armorStore = new Map();  // player id -> array of ItemStacks (helmet..chest..legs..feet)

export function isMoonshadowUser(playerId) {
  return abilityOn.has(playerId);
}

export function toggleAbility(playerId) {
  if (abilityOn.has(playerId)) {
    abilityOn.delete(playerId);
    return false;
  }
  abilityOn.add(playerId);
  return true;
}

export function cleanupPlayer(playerId) {
  abilityOn.delete(playerId);
  hiddenArmor.delete(playerId);
  armorStore.delete(playerId);
}

const ARMOR_SLOTS = [
  EquipmentSlot.Head,
  EquipmentSlot.Chest,
  EquipmentSlot.Legs,
  EquipmentSlot.Feet
];

function isNight(timeOfDay) {
  // Vanilla night range: dusk to dawn
  return timeOfDay >= 13000 && timeOfDay <= 23000;
}

function storeAndHideArmor(player) {
  const equippable = player.getComponent("minecraft:equippable");
  if (!equippable) return;
  const stored = [];
  for (const slot of ARMOR_SLOTS) {
    const item = equippable.getEquipment(slot);
    stored.push(item);
    if (item) {
      equippable.setEquipment(slot, undefined);
    }
  }
  armorStore.set(player.id, stored);
  hiddenArmor.add(player.id);
}

function restoreArmor(player) {
  const stored = armorStore.get(player.id);
  const equippable = player.getComponent("minecraft:equippable");
  if (stored && equippable) {
    ARMOR_SLOTS.forEach((slot, i) => {
      const item = stored[i];
      if (item) equippable.setEquipment(slot, item);
    });
  }
  armorStore.delete(player.id);
  hiddenArmor.delete(player.id);
}

function applyInvisibility(player) {
  try {
    player.addEffect("invisibility", 90, { amplifier: 0, showParticles: false });
  } catch {
    // Player may have left mid-tick
  }
}

export function tickMoonshadow() {
  const time = world.getTimeOfDay();
  const night = isNight(time);

  for (const player of world.getAllPlayers()) {
    if (!abilityOn.has(player.id)) continue;

    if (night) {
      applyInvisibility(player);
      if (!hiddenArmor.has(player.id)) {
        storeAndHideArmor(player);
      }
    } else if (hiddenArmor.has(player.id)) {
      restoreArmor(player);
    }
  }
}

// Restore armor when a player with hidden armor leaves the list mid-session
export function restoreIfHidden(player) {
  if (hiddenArmor.has(player.id)) {
    restoreArmor(player);
  }
}

system.runInterval(tickMoonshadow, 40);
