/*
Du behöver inte skriva några typer i kalibreringen.Vanlig JavaScript fungerar i en TypeScript - fil.

1. Skapa en variabel med ditt förnamn och skriv ut den.
2. Skapa två variabler med varsitt tal och skriv ut summan.
3. Skriv en `if`-sats som skriver ut "Stort" om ett tal är större än 10, annars "Litet".
4. Skriv en loop som skriver ut talen 1 till 5. (Vet du inte hur? Skriv "vet inte".)
5. Skriv en funktion som tar emot ett tal och returnerar talet gånger två. (Vet du inte hur? Skriv "vet inte".)

*/
let myName = 'Martin Winstrand'
console.log(myName)

let numberOne = 2
let numberTwo = 7
console.log(numberOne + numberTwo)
if (numberOne > 10) {
  console.log('Stort')
} else {
  console.log('Litet')
}

for (let loopCounter = 1; loopCounter <= 5; loopCounter++) {
  console.log(loopCounter)
}

function Dubblering(inVariabel: number): number {
  return inVariabel * 2
}

console.log(
  'Test av funktion:',
  Dubblering(5),
  'Vi skickade in 5 och borde få 10'
)
