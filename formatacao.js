const userInput = "   Olá, Mundo!   ";
console.log("Entrada original:");
console.log(userInput);

const cleanedInput = userInput.trim();
console.log("Resultado de remover os espaços das duas pontas com trim():");
console.log(cleanedInput);

const trimmedStart = userInput.trimStart();
console.log("Depois de usar o método trimStart(), espaços do início removidos:");
console.log(trimmedStart);

const trimmedEnd = userInput.trimEnd();
console.log("Depois de usar o método trimEnd(), espaços do final removidos:");
console.log(trimmedEnd);

const upperCaseInput = cleanedInput.toUpperCase();
console.log("Resultado de usar o método toUpperCase():");
console.log(upperCaseInput);

const lowerCaseInput = cleanedInput.toLowerCase();
console.log("Resultado de usar o método toLowerCase():");
console.log(lowerCaseInput);

const lowercaseWord = "camelcase";
const camelCasedVersion = lowercaseWord.slice(0, 5) + lowercaseWord[5].toUpperCase();
console.log("Versão em camel case:");
console.log(camelCasedVersion);
