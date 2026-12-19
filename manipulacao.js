const courseSentence = "CursoDev é um ótimo lugar para aprender desenvolvimento web.";

console.log("Aqui estão alguns exemplos do método includes():");

const hasCourseName = courseSentence.includes("CursoDev");
console.log(`courseSentence.includes("CursoDev") retorna ${hasCourseName} porque a palavra "CursoDev" está na frase.`);

const hasJavaScript = courseSentence.includes("JavaScript");
console.log(`courseSentence.includes("JavaScript") retorna ${hasJavaScript} porque a palavra "JavaScript" não está na frase.`);

const hasLowercaseCourseName = courseSentence.includes("cursodev");
console.log(`courseSentence.includes("cursodev") retorna ${hasLowercaseCourseName} porque o includes diferencia maiúsculas de minúsculas.`);

const message = "Bem-vindo ao CursoDev!";

console.log("Aqui estão alguns exemplos do método slice():");

const platform = message.slice(13, 21);
console.log(`A palavra "${platform}" foi extraída da mensagem.`);

const greetingWord = message.slice(0, 9);
console.log(`A primeira palavra é "${greetingWord}".`);

const endPunctuation = message.slice(-1);
console.log(`O sinal de pontuação final é "${endPunctuation}"`);
