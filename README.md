# Infrared Sauna Card

A Home Assistant dashboard card for an infrared sauna with a **Tuya** controller (Tuya Smart or Smart Life app). Pick a session, hold the button to start, and see the temperature and the time left at a glance.

[Polska wersja](README.pl.md)

<img src="images/heating.png" width="400" alt="The card while the sauna is heating"> <img src="images/off-light.png" width="400" alt="The card in a light theme with the sauna off">

<img src="images/tile.png" width="400" alt="The tile layout">

- Ready-made sessions with your own names, times and temperatures
- Hold to start, so a stray tap on the main button does not turn on the heating
- Separate switches for the cabin and the heating
- Ceiling light and color light, also chosen before the start
- Colors follow your Home Assistant theme
- Visual editor, English and Polish, °C and °F
- No dependencies

Only the thermostat is required. Parts of the card without an entity are hidden.

## Installation

### Marketplace or HACS

1. Home Assistant 2026.11 or newer: go to **Settings > Marketplace** and select **Add from link**. Older versions: in HACS open the menu in the top right corner and choose **Custom repositories**.
2. Add `https://github.com/piotr-romanowski/ha-infrared-sauna-card`. If you are asked for the type, choose **Dashboard**.
3. Find **Infrared Sauna Card**, install it and reload the browser.

### Manual

1. Copy `dist/ha-infrared-sauna-card.js` to `config/www/`.
2. In **Settings > Dashboards > Resources** add `/local/ha-infrared-sauna-card.js` as a **JavaScript module**.

Home Assistant 2025.7 or newer is needed for the visual editor.

## Configuration

Add the card from the card picker. If your climate entity has "sauna" in its name, the card finds it and suggests the other entities of the same device.

```yaml
type: custom:infrared-sauna-card
entity: climate.sauna
power_entity: switch.sauna_power
timer_entity: number.sauna_timer
light_entity: light.sauna_top_light
color_light_entity: light.sauna_color_light
```

| Option | Required | Description |
|---|---|---|
| `entity` | yes | Climate entity that controls the heating |
| `power_entity` | | Switch that powers the cabin, if it is separate from the heating |
| `timer_entity` | | `number` or `input_number` with the **remaining minutes** |
| `light_entity` | | Ceiling light (`light` or `switch`) |
| `color_light_entity` | | Color light |
| `sessions` | | List of sessions with `name`, `minutes` and `temperature` |
| `layout` | | `full` (default) or `tile` |
| `navigation_path` | | Dashboard path that the tile opens. Without it, the tile opens the entity details |
| `name` | | Name on the tile |
| `rainbow_effect` | | Light effect that cycles through colors. Found automatically if its name contains "scroll", "rainbow", "color loop" or "color cycle" |

Own sessions, and a tile that opens the full card:

```yaml
type: custom:infrared-sauna-card
entity: climate.sauna
timer_entity: number.sauna_timer
sessions:
  - name: Warm-up
    minutes: 15
    temperature: 50
  - name: Evening
    minutes: 30
    temperature: 60
```

```yaml
type: custom:infrared-sauna-card
layout: tile
entity: climate.sauna
timer_entity: number.sauna_timer
navigation_path: /lovelace/sauna
```

## How it works

- While the sauna is off, your choices stay in the card. They are sent after the sauna has started, because some controllers ignore the time and temperature while the cabin is off and reset the lights when it turns on.
- The timer is run by the sauna, not by the card. The card shows and sets the entity you choose. **Without a sauna that stops by itself, nothing here turns the heating off.**

## Which saunas

I made it for a sauna with a generic Tuya controller, connected with [Tuya Local](https://github.com/make-all/tuya-local), and that is the only one I have tested it on. Tuya Local does not include a configuration for this sauna yet. Until it does, you can use [mine](https://github.com/piotr-romanowski/tuya-local/blob/add-infrared-sauna/custom_components/tuya_local/devices/infrared_sauna.yaml).

The card uses only standard Home Assistant entities, so it may work with other saunas too. If it does not work with yours, please open an issue with your entities and their attributes.

## Safety

The card can turn on a heater remotely. Check that nothing is lying on or near the heaters before you start a session, follow the manual of your sauna, and do not rely on Home Assistant as the only protection.

## Development

There is no build step. Open `test/test.html#heat` in a browser to see the card with a simulated sauna (`#off` and `#ready` work too; add `&theme=light` or `&lang=pl`). Run the checks with `node test/run.mjs`; they need Node.js and Chrome.

To add a language, copy the `en` block in `dist/ha-infrared-sauna-card.js` and translate it.

## License

[MIT](LICENSE)
