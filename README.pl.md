# Infrared Sauna Card

Karta sauny na podczerwień do Home Assistanta. Wybierasz sesję, przytrzymujesz przycisk i od razu widzisz temperaturę oraz pozostały czas.

[English version](README.md)

- Gotowe sesje z własnymi nazwami, czasem i temperaturą
- Start przez przytrzymanie, więc przypadkowe dotknięcie głównego przycisku nie włączy grzania
- Osobne włączniki kabiny i grzania
- Światło górne i kolorowe, do wybrania także przed startem
- Kolory z motywu Home Assistanta
- Edytor w interfejsie, język polski i angielski, °C i °F

Wymagany jest tylko termostat. Części karty bez podanej encji są ukryte.

## Instalacja przez HACS

1. W HACS otwórz menu w prawym górnym rogu i wybierz **Niestandardowe repozytoria**.
2. Dodaj `https://github.com/piotr-romanowski/ha-infrared-sauna-card` z typem **Dashboard**.
3. Znajdź **Infrared Sauna Card**, pobierz i odśwież przeglądarkę.

Edytor w interfejsie wymaga Home Assistanta 2025.7 lub nowszego.

## Konfiguracja

```yaml
type: custom:infrared-sauna-card
entity: climate.sauna
power_entity: switch.sauna_power
timer_entity: number.sauna_timer
light_entity: light.sauna_top_light
color_light_entity: light.sauna_color_light
sessions:
  - name: Wieczorna
    minutes: 30
    temperature: 60
```

`timer_entity` to liczba z **pozostałymi minutami**. Kafelek: `layout: tile` i `navigation_path` z adresem widoku. Pełna lista opcji jest w [wersji angielskiej](README.md#configuration).

## Ważne

- Czas odlicza sauna, a nie karta. **Jeśli sauna sama się nie wyłącza, karta tego za nią nie zrobi.**
- Karta zdalnie włącza grzejnik. Przed startem sprawdź, czy nic na nim ani przy nim nie leży, i nie traktuj Home Assistanta jako jedynego zabezpieczenia.
- Sprawdziłem ją tylko na swojej saunie ze sterownikiem Tuya i integracją [Tuya Local](https://github.com/make-all/tuya-local).
