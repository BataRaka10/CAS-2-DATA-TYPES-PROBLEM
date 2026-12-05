/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.ts"
/*!**********************!*\
  !*** ./src/index.ts ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/**\n * * PRIMITIVE TYPES\n * * - Number\n * * - String\n * * - Boolean\n * * - Biginit\n * * - Symbol\n * * - null & undefined\n *\n * * Object types:\n *   - Object\n *   - Arrays\n *   - Tupels  [string, number]\n *   - Enums\n *\n *   Special types:\n *  - Any (iskljucuje proveru koda ne vraa nista - tacnije nema return)\n *  - Unknown\n *\n *  * Function:\n *  - Void (neka funkcija ne vraca nista - tacnije nema return)\n *  - Nrever (kod koji se nece izvrsiti)\n *\n *  =====================\n *   Advanced types:\n *    - Union types: string|number\n *    - Intersection types -> kada hocemo da spojimo vise tipova ujedan\n *    - Literal types: \"Hello\" ->\n *    - Interface\n *\n */\n\n// * Void - ova funkcija ne vraca nikakav odgovor\n//  (message:string) -> mora biti string *\n//  Void -> se smatra ako funkcija nema return ili ako je return prazan\n// * union type -> string | number\n// moramo proslediti tip podatka koji prosledjuemo\nfunction sayHello(message) {\n    console.log(message);\n    return;\n}\nsayHello(\"Hello\");\nsayHello(3);\n// vezba:\n/**\n * add(5, 10) -> 15\n * * -> moramo da deklarisemo sve tipove i sta je to sto funkcija vraca\n * * : number -> ova funkcija vraca broj(number)\n */\n// * sta funkcija vraca (   ): number -> funkcija vraca broj(number)\n// (number1: number, number2: number): number -> posle zagrade = ta funkcija vraca number\nfunction add(number1, number2) {\n    return number1 + number2;\n}\nconsole.log(add(3, 77));\n// add(100, 17)\n// console.log(add)\n// console.log(add(10, 120))\n// ova funkcije vraca broj add(number1: number, number2: number): number\n// * addRide(location: string, length: number): string = vraca text(string)\nfunction addRide(location, length) {\n    return `Started a ride from ${location} it took me ${length}`;\n}\nconsole.log(addRide(\"rim\", 33));\n// console.log(addRide(\"rim\", 5))\n// * uloga Tupels je isto sto i array -> pravimo jedan niz -> razlika je ta sto mi definisemo koliko ce stavki imati u tom nizu i kako oce one izgledati -> u prevodu - [string, number, boolean] = [] -> definisemo clana []\n// userInfo: [] = [] -> u [definisemo clana]\n// [string, number, boolean] = definisali tri stavke = ne mozemo dodati vise\n// moramo da pratimo sablon [string, number, boolean]\nlet userInfo = [\"Ana\", 32, true];\nconsole.log(userInfo);\n// * domaci: Tupels: x, y, ime = 40.718, -74.060, \"New York City\"\nconst location = [40.718, -74.060, \"New York City\"];\nconsole.log(location);\nconst location2 = [\n    [40.718, -74.060, \"New York City\"],\n    [40.718, -74.060, \"New York City\"]\n];\nconsole.log(location2);\n//  [[number, number, string]] =  [[number, number, string], [number, number, string], [number, number, string]]\n// type locationType = [number, number, string]\n// const location2 ===(isto) locationType = [number, number, string]\n// Tupels\n// [string, number, boolean] = definisali tri stavke = ne mozemo dodati vise\n// moramo da pratimo sablon [string, number, boolean]\n// x, y, ime =  40.718, -74.060, \"New York City\"\n// [[40.718, -74.060, \"New York City\"]] = [[number, number, string], [number, number, string], [number, number, string]]\n// niz  locationType[] -> bice vise takvih tipova\n// const location2 = locationType = [number, number, string]\n// locationType[] = vise takvih tipva\n\n\n//# sourceURL=webpack://cas-9/./src/index.ts?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The require scope
/******/ 	const __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = {};
/******/ 	__webpack_modules__["./src/index.ts"](0,__webpack_exports__,__webpack_require__);
/******/ 	
/******/ })()
;