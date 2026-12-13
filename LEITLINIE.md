# Leitlinie harness-sandbox

Diese Datei schreibt und ändert nur der Gründer. Das Team plant jeden Milestone innerhalb
dieser Leitlinie.

## Was die App ist

harness-sandbox ist ein Rechen-Werkzeug für die Kommandozeile: Es rechnet einfache Ausdrücke
wie `2 + 3 * 4` aus.

## Für wen

Für den Gründer, um das Agent-Harness gefahrlos zu testen.

## Was sie nie wird

- Keine Netzwerkzugriffe, keine Abhängigkeiten von npm-Paketen.
- Keine grafische Oberfläche.

## Woran wir merken, dass sie fertig ist

- `node src/cli.mjs "2 + 3 * 4"` gibt `14` aus.
- Klammern und die vier Grundrechenarten funktionieren, jeweils mit Tests.
