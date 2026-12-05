/**
 * * PRIMITIVE TYPES
 * * - Number
 * * - String
 * * - Boolean
 * * - Biginit
 * * - Symbol
 * * - null & undefined
 *
 * * Object types:
 *   - Object
 *   - Arrays
 *   - Tupels  [string, number]
 *   - Enums
 *
 *   Special types:
 *  - Any (iskljucuje proveru koda ne vraa nista - tacnije nema return)
 *  - Unknown
 *
 *  * Function:
 *  - Void (neka funkcija ne vraca nista - tacnije nema return)
 *  - Nrever (kod koji se nece izvrsiti)
 *
 *  =====================
 *   Advanced types:
 *    - Union types: string|number
 *    - Intersection types -> kada hocemo da spojimo vise tipova ujedan
 *    - Literal types: "Hello" ->
 *    - Interface
 *
 */

export {};

// * Void - ova funkcija ne vraca nikakav odgovor
//  (message:string) -> mora biti string *
//  Void -> se smatra ako funkcija nema return ili ako je return prazan
// * union type -> string | number
// moramo proslediti tip podatka koji prosledjuemo

function sayHello(message: string | number): void {
	console.log(message)
	return
}

sayHello("Hello")
sayHello(3)

// vezba:
/**
 * add(5, 10) -> 15
 * * -> moramo da deklarisemo sve tipove i sta je to sto funkcija vraca
 * * : number -> ova funkcija vraca broj(number)
 */

// * sta funkcija vraca (   ): number -> funkcija vraca broj(number)
// (number1: number, number2: number): number -> posle zagrade = ta funkcija vraca number

function add(number1: number, number2: number): number {
	return number1 + number2
}

console.log(add(3, 77))

// add(100, 17)
// console.log(add)
// console.log(add(10, 120))

// ova funkcije vraca broj add(number1: number, number2: number): number

// * addRide(location: string, length: number): string = vraca text(string)

function addRide(location: string, length: number): string {
	return `Started a ride from ${location} it took me ${length}`
}

console.log(addRide("rim", 33))

// console.log(addRide("rim", 5))

// * uloga Tupels je isto sto i array -> pravimo jedan niz -> razlika je ta sto mi definisemo koliko ce stavki imati u tom nizu i kako oce one izgledati -> u prevodu - [string, number, boolean] = [] -> definisemo clana []

// userInfo: [] = [] -> u [definisemo clana]

// [string, number, boolean] = definisali tri stavke = ne mozemo dodati vise
// moramo da pratimo sablon [string, number, boolean]

let userInfo:  [string, number, boolean] = ["Ana", 32, true]

console.log(userInfo)

// * domaci: Tupels: x, y, ime = 40.718, -74.060, "New York City"

const location: [number, number, string] = [ 40.718, -74.060, "New York City"]

console.log(location)


// * Tupels -> niz u kome imate predefinisano svako mesto

// niz gradova da ima ovakvu strukturu: [40.718, -74.060, "New York City"]
// * let location2: locationType === (isto kao) [number, number, string]

// * locationType[] -> niz locationType -> bice vise takvih tipova

type locationType = [number, number, string]

const location2: locationType[] = [
	[ 40.718, -74.060, "New York City"],
	[ 40.718, -74.060, "New York City"]
]

console.log(location2)


//  [[number, number, string]] =  [[number, number, string], [number, number, string], [number, number, string]]

// type locationType = [number, number, string]

// const location2 ===(isto) locationType = [number, number, string]

// Tupels
// [string, number, boolean] = definisali tri stavke = ne mozemo dodati vise
// moramo da pratimo sablon [string, number, boolean]

// x, y, ime =  40.718, -74.060, "New York City"
// [[40.718, -74.060, "New York City"]] = [[number, number, string], [number, number, string], [number, number, string]]

// niz  locationType[] -> bice vise takvih tipova

// const location2 = locationType = [number, number, string]
// locationType[] = vise takvih tipva
