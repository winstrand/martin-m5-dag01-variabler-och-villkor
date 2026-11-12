import './kalibrering'

// Dag 1: Variabler, typer och villkor. Följ README.md steg för steg.
// Resultatet syns i Console (F12). Spara, så laddas sidan om av sig själv.
// Röda understrykningar i VS Code är TypeScript som varnar. Håll musen över dem och läs.

// STEG 1 ------------------------------------------------------------
// TODO: skriv ut texten "Hej från Kafé Kardemumma" med console.log
console.log('Hej från Kafé Kardemumma')

// STEG 2 ------------------------------------------------------------
// TODO: skapa konstanten kafeNamn (string) med värdet "Kafé Kardemumma"
// TODO: skapa konstanterna prisBulle (number, 35) och prisKaffe (number, 32)
// TODO: skapa variablerna antalBullar (2) och antalKaffe (1) med let, båda number
// TODO: skriv ut kafeNamn
//       Skriv typen själv, till exempel:  const kafeNamn: string = "..."
const kafeNamn: string = 'Kafé Kardemumma'
const prisBulle: number = 35
const prisKaffe: number = 32
let antalBullar = 2,
  antalKaffe = 1
console.log(kafeNamn)

// STEG 3 ------------------------------------------------------------
// TODO: skapa en string, ett number, en boolean, en undefined och en null
//       Typerna heter string, number, boolean, undefined och null
// TODO: skriv ut typeof för alla fem på en rad (tips: separera med komma)
// TODO: prova att ge number-variabeln en text. Vad säger TypeScript?
const myString: string = 'Liftarens Guide till ...'
const myNumber: number = 42
const myBoolean: boolean = true
const myUndefined: undefined = undefined
const myNull: null = null

console.log(typeof myString)
console.log(typeof myNumber)
console.log(typeof myBoolean)
console.log(typeof myUndefined)
console.log(typeof myNull)
//myNumber = 'Tomteboda'  // Ger felmedelande ts2588
//const mySecondNumber: number = 'Tomteboda 2 ...' // Ger felmedelande ts2322 och ts6133

// STEG 4 ------------------------------------------------------------
// TODO: räkna ut summa = antalBullar * prisBulle + antalKaffe * prisKaffe
// TODO: räkna ut momsDel (12 % ingår i priset): summa * 0.12 / 1.12
// TODO: skriv ut "Summa: ... kr" och "Varav moms (12 %): ... kr"
//       Moms ska ha två decimaler (toFixed(2))
//       Håll musen över momsDel.toFixed(2). Vilken typ ger toFixed?
//          toFixed returnerar typen 'string'
let summa = antalBullar * prisBulle + antalKaffe * prisKaffe
let momsDel = (summa * 0.12) / 1.12
console.log(`Summa: ${summa} kr`)
console.log(`Varav moms (12%): ${momsDel.toFixed(2)} kr`)

// STEG 5 ------------------------------------------------------------
// TODO: skapa ärStudent (boolean, true). Om ärStudent är true: rabatt 10 %.
// TODO: räkna ut attBetala (number) och skriv ut "Att betala: ... kr"
const isStudent: boolean = true
if (isStudent) {
  let rabatt: number = summa * 0.1
  let attBetala: number = summa - rabatt

  console.log(`Studentrabatt: ${rabatt.toFixed(2)} kr`)
  console.log(`Att betala: ${summa - rabatt} kr`)
} else {
  console.log('Sorry, men du är inte student så du får betala fullpris!!')
}

// STEG 6 ------------------------------------------------------------
// TODO: skapa veckodag (string, "lördag") och klockslag (number, 15)
// TODO: avgör om kaféet är öppet (boolean): vardagar 7–18, helger 9–16
// TODO: skriv ut "Öppet just nu: ja" eller "Öppet just nu: nej"
let weekday: string = 'lördag'
let time: number = 15
let coffeHousOpen: boolean = false
let coffeHousStatus: string = 'nej'
if (
  ((weekday == 'lördag' || weekday == 'söndag') && time >= 9 && time <= 16) ||
  (weekday != 'lördag' && weekday != 'söndag' && time >= 7 && time <= 18)
) {
  coffeHousOpen = true
  coffeHousStatus = 'ja'
}

console.log(`Öppet just nu: ${coffeHousStatus}`)

// STEG 7 ------------------------------------------------------------
// TODO: se README. Gissa först, kör sedan.
