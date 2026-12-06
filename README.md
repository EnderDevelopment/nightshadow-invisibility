# Nightshadow Invisibility (Moonshadow)

Nightshadow Invisibility is a Minecraft Bedrock Edition add-on (behavior pack) that adds the "Moonshadow" magic ability. Players can toggle the ability with a chat command and become invisible at night — including their armor, which is temporarily stored and hidden so it cannot reveal them. All players have 20 hearts (40 health points) by default, while players who choose the Moonshadow magic have 15 hearts (30 health points) as a balancing trade-off. No duplicate or repeated messages are shown when opening or joining a world.

## Install

1. Build or obtain the `Moonshadow.mcaddon` file from this repository.
2. Open the `.mcaddon` file on a device running Minecraft Bedrock Edition. Minecraft will import the behavior pack automatically.
3. Create or edit a world and add the "Moonshadow" behavior pack to it. No resource pack is required.
4. Make sure the world allows the Script API (this is enabled automatically for behavior packs with scripts).

## Use

1. Enter the world and open the chat.
2. Type `!moonshadow` and send it to enable the ability. A confirmation message appears; the command itself is not shown publicly.
3. While the ability is enabled:
   - Between in-game time 13,000 and 23,000 (night), the player receives a repeating invisibility effect without particles.
   - The player's armor (helmet, chestplate, leggings, boots) is temporarily stored and removed so it does not reveal them.
4. At dawn the armor is restored automatically and the invisibility effect expires.
5. Type `!moonshadow` again to disable the ability. Hidden armor is restored immediately.
6. Health: every player gets 20 hearts (40 points); Moonshadow users are capped at 15 hearts (30 points). Health is applied on spawn and checked periodically, so toggling the ability updates the cap.

## Notes

- Uses only the `@minecraft/server` Script API; no experimental toggles are required beyond standard script behavior packs.
- Please test the add-on in a fresh world before using it in an existing save.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/a9a235c7-7014-47fe-8795-70eff0ea7130?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=a9a235c7-7014-47fe-8795-70eff0ea7130
