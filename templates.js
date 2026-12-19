console.log("Olá!");

const botName = "BotProfessor";

const greeting = `Meu nome é ${botName}.`;
console.log(greeting);

const subject = "JavaScript";
const topic = "strings";

const sentence = `Hoje, você vai aprender sobre ${topic} em ${subject}.`;
console.log(sentence);

const strLengthIntro = `Aqui está um exemplo de uso da propriedade length na palavra ${subject}.`;
console.log(strLengthIntro);

console.log(subject.length);

console.log(`Aqui está um exemplo de uso da propriedade length na palavra ${topic}.`);
console.log(topic.length);

console.log(`Aqui está um exemplo de acesso à primeira letra da palavra ${subject}.`);

console.log(subject[0]);

console.log(`Aqui está um exemplo de acesso à segunda letra da palavra ${subject}.`);
console.log(subject[1]);

console.log(`Aqui está um exemplo de acesso à última letra da palavra ${subject}.`);

const lastCharacter = subject[subject.length - 1];
console.log(lastCharacter);

const learningIsFunSentence = "Aprender é divertido.";

console.log("Aqui estão exemplos de como encontrar a posição de substrings na frase.");

console.log(learningIsFunSentence.indexOf("Aprender"));

console.log(learningIsFunSentence.indexOf("divertido"));
console.log(learningIsFunSentence.indexOf("aprender"));
