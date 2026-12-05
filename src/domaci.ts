export {};

console.log("CALLLEXX");

addOrder("Ana Ilic", "Belgrade, Serbia", 11000, "Monitor", 5000, "EUR");

// * funkcija treba da prihvati:
// * ime i prezime, grad i drzava, zip kod, ime proizvoda, kolicina, valuta (eur/rsd)

// * Output: (RETURN, vrati)
// * {firstName: "Ana", lastName: "Ilic", city: "Belgrade", country: "Serbia", zip: 11000, productName: "Ime", amount: 50,  }

// * cas 3. domaci: da svaki order koji vi dodate da se on doda u ooreders

// * OrderInterface[] -> vise oredra
// const orders: OrderInterface[] = [];

// type CurrencyType = "RSD" | "EUR";

// * cas 3. format imena mora biti: string pa string
// type NameFormat = `${string} ${string}`;

type CurrencyType = "RSD" | "EUR";

interface OrderInterface {
	firstName: string;
	lastName: string;
	city: string;
	country: string;
	zip: number;
	productName: string;
	amount: number;
	currency: CurrencyType;
}

addOrder("Ana Ilic", "Belgrade Serbia", 11000, "Monitor", 5000, "EUR");

function addOrder(
	name: string,
	locationStr: string,
	zip: number,
	productName: string,
	amount: number,
	currency: CurrencyType,
): OrderInterface {
	const splitName = name.split(" "); // Ana Ilic -> spliter vraca("Ana", "Ilic")

	const splitLocation = locationStr.split(" ");

	return {
		firstName: splitName[0],
		lastName: splitName[1],
		city: splitLocation[0],
		country: splitLocation[1],
		zip: zip,
		productName: productName,
		amount: amount,
		currency: currency,
	};
}

const singleOrder = addOrder(
	"Ana Ilic",
	"Belgrade, Serbia",
	11000,
	"Monitor",
	5,
	"EUR",
);

console.log(singleOrder);

// interface OrderInterface {
//     firstName: string,
//     lastName: string,
//     city: string,
//     country: string,
//     zip: number,
//     productName: string,
//     amount: number,
//     currency: CurrencyType
// }

// * 3. cas name: NameFormat -> umesto string kao prethodni put
// function addOrder(name: NameFormat, locationStr: string, zip: number, productName: string, amount: number, currency: string): OrderInterface {

//     const splitName = name.split(" ")
//     const splitLocation = locationStr.split(" ")

//     return {
//         firstName: splitName[0],
//         lastName: splitName[1],
//         city: splitLocation[0], // city: splitLocation[0], // u prvi korak [] ide Belgrade
//         country: splitLocation[1], // country: splitLocation[1], // u drugi korak [] ide Serbia
//         zip: zip,
//         productName: productName,
//         amount: amount,
//         currency: currency
//     };
// }

// * 3. cas
// name: string: string - "Ana Ilic"

// const singleOrder = addOrder("Ana Ilic", "Serbia Belgrade", 11000, "Monitor", 5, "EUR");
// const secondOrder = addOrder("Ana Ilic", "Serbia Belgrade", 11000, "Monitor", 5, "EUR");
// console.log(singleOrder)
// orders.push(singleOrder, secondOrder);

// console.log(orders);

//             location "Belgrade, Serbia", zip: 11000, productName: "Monitor",  amount: 5
// addOrder("Ana ilic", "Belgrade, Serbia", 11000, "Monitor", 5, "EUR")

// const singleOrder = addOrder("Ana Ilic", "Belgrade, Serbia", 11000, "Monitor", 5, "EUR")

// console.log(singleOrder)

// sta on vraca

// type CurrentType = "RSD" | "EUR"

// interface OrderInterface {
//     firstName: string,
//     lastName: string,
//     city: string,
//     country: string
//     zip: number,
//     productName: string,
//     amount: number,
//     currency: CurrentType
// }

// function addOrder(name: string, locationStr: string, zip: number, productName: string, amount: number, currency: CurrentType) {

//     const splitName = name.split(" ")  // Ana Ilic -> spliter vraca("Ana", "Ilic")

//     const splitLocation = locationStr.split(" ")

//     return {
//         firstName: splitName[0],
//         lastName: splitName[1],
//         city: splitLocation[0],
//         country: splitLocation[1],
//         zip: zip,
//         productName: productName,
//         amount: amount,
//         currency: currency
//     }
// }

// const singleOrder = addOrder("Ana Ilic", "Belgrade, Serbia", 11000, "Monitor", 5, 'EUR')

// console.log(singleOrder)

// type CurrentType = "RSD" | "EUR"

// interface OrderInterface {
//     firstName: string,
//     lastName: string,
//     city: string,
//     country: string,
//     zip: number,
//     productName: string,
//     amount: number,
//     currency: CurrentType
// }

// function addOrder(name: string, locationStr: string, zip: number, productName: string, amount: number, currency: CurrentType) {

//     const splitName = name.split(" ")

//     const splitLocation = locationStr.split(" ")

//     return {
//         firstName: splitName[0],
//         lastName: splitName[1],
//         city: splitLocation[0],
//         country: splitLocation[1],
//         zip: zip,
//         productName: productName,
//         amount: amount,
//         currency: currency
//     }
// }

// const singleOrder = addOrder("Ana Ilic", "Belgrade, Serbia", 11000, "Monitor", 5, "EUR")

// console.log(singleOrder)
