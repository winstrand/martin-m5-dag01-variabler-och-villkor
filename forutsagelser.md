# Förutsägelser (steg 8)

Skriv din gissning FÖRST. Skriv sedan raden i STEG 7 i `src/main.ts`, kör den och fyll i vad som hände. Skriv också vad TypeScript sa (ofta understryker den raden).

| Uttryck             | Min gissning                                        | Det som hände               | Vad sa TypeScript?                                    | Hade jag rätt? |
| ------------------- | --------------------------------------------------- | --------------------------- | ----------------------------------------------------- | -------------- |
| `"5" + 3`           | skriver ut sträng, 53                               | sriver ut 53                | ingen kommentar                                       |                |
| `"5" - 3`           | Gör en beräkning (5-3 = 2)                          | skriver ut 2                | Typeskript borde klaga på att första värdet är sträng |                |
| `true + 1`          | 1 +1 = 2 så två som utskrift                        | 2                           | bör inte vara något                                   |                |
| `0.1 + 0.2`         | kommer att summera de två värdena                   | utskrift 0.3000000000000001 | ingen kommentar                                       |                |
| `"" === 0`          | tomsträng är inte ekvivalent med noll alltså falskt | utskrift 0                  |                                                       |                |
| `null == undefined` | null är inte lika med undefined så falskt (0)       | 0                           | ingen kommentar                                       |                |

## Min regel för det jag missade

Skriv en mening med egna ord för varje uttryck du hade fel på.

## Tänk efter

Tre av raderna ger ett typfel i TypeScript, men JavaScript kör dem ändå. Vilka tre, och vad säger det om vad TypeScript kan och inte kan göra?
