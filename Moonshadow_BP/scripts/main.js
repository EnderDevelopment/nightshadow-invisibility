import { world } from "@minecraft/server";
import { toggleAbility, restoreIfHidden, tickMoonshadow, cleanupPlayer } from "./moonshadow.js";

const COMMAND = "!moonshadow";

// One-line ability toggle via chat command. No join messages are sent.
world.beforeEvents.chatSend.subscribe((event) => {
  const message = event.message.trim().toLowerCase();
  if (message !== COMMAND) return;
  event.cancel = true;
  const player = event.sender;
  const enabled = toggleAbility(player.id);
  system.run(() => {
    player.sendMessage(
      enabled
        ? "Moonshadow ability enabled: you are invisible at night."
        : "Moonshadow ability disabled."
    );
    if (!enabled) restoreIfHidden(player);
  });
});

// Clean up state when players leave
world.afterEvents.playerLeave.subscribe(({ playerId }) => {
  cleanupPlayer(playerId);
});

system.runInterval(tickMoonshadow, 40);
