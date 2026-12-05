

export {};

// * logEntry -> log u kome drzimo podatke
// * Greska: poruka (string)
// * Datum i vreme kada se desila greska (dataTime)
// * LogLevel: Info, Warning, Error

// * primer jednog entry: "Pristupamo nepostojecem podastku", datum: "2025-01-01 00:00:05", "Info"

// * log level = Info, Warring, Error
// * -> type je slican interfacu -> deklarisemo kako jedan upis treba da izgleda *
// * Hint: type

type logLevel = "INFO" | "WARNING" | "ERROR";

type logEntry = [string, Date, logLevel]

const serverLogs: logEntry[] = [
    ["Doslo je do greske 333", new Date("2026-3-3 22:33:33"), "INFO"]
]

console.log(serverLogs)


// * ne zelim string("2025-01-01 00:00:05") nego dateTime -> "2025-01-01 00:00:05" /
// const logEntry = [
//     ["Pristupamo nepostojecem podastku",  "2025-01-01 00:00:05", "Info"],
//     ["Pristupamo nepostojecem podastku", "2025-01-01 00:00:05", "Info"]
// ];

//  domaci: logLevel: moze biti samo Info, Warning, Error
// Hint: type



// * domaci: 3. podatak logLevel string = moze biti samo info, warning, error

// type je slican interfacu -> deklarisemo kako jedan upis treba da izgleda 
// Hint: type

// type logLevel = "INFO" | "WARNING" | "ERROR"; // "" da bude string a ne niz // moze biti sam ojedna od ovoh stvari: "INFO" | "WARNING" | "ERROR"


// type logEntry = [string, Date, logLevel] //  [string, Date, umesto stringa logLevel]

// Interface = 99% Object
// * Type = primitivne tipove podataka + string | number, "INFO" | "WARNING"

//  serverLogs: je skup ili ti niz logEntry[] -> ovakvih definicija
// const serverLogs: logEntry[] = [
    //     1 mesto               2. mesto                      3. mesto
//     ["Desila se greska 333", new Date("2025-01-01 00:02:07"), "INFO"]
// ]

// console.log(serverLogs)


// type = deklarisemo kako jedan upis treba izgledati
// type logEntry = [string, Date, string];

// 


// logEntry[]  -> niz logEntrya -> ovakvih dfeficija [string, Date, string];


