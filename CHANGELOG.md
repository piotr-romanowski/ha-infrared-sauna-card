# Changelog

## 0.1.2

- The file is now called `ha-infrared-sauna-card.js`, like the repository. If you installed the card manually, update the address in the dashboard resources. The card type stays `custom:infrared-sauna-card`.

## 0.1.1

- Fixed: the chosen time, temperature or color could be lost at the start. Commands are now sent one at a time, checked and repeated if the sauna did not accept them.
- The session can be ended while the sauna is still starting.

## 0.1.0

First version: full card and tile, visual editor, English and Polish, °C and °F.
