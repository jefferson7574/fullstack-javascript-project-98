import readlineSync from "readline-sync";

const ROUNDS_COUNT = 3;

const isEven = (num) => num % 2 === 0;

const getRandomNumber = (min = 1, max = 100) => Math.floor(Math.random() * (max - min + 1)) + min;

const runEvenGame = () => {
  console.log("¡Bienvenido a Brain Games!");
  const userName = readlineSync.question("¿Cuál es tu nombre? ");
  console.log(`¡Hola, ${userName}!`);
  console.log('Responde "yes" si el número es par, de lo contrario responde "no".');

  for (let i = 0; i < ROUNDS_COUNT; i += 1) {
    const questionNumber = getRandomNumber();
    const correctAnswer = isEven(questionNumber) ? "yes" : "no";

    console.log(`Pregunta: ${questionNumber}`);
    const userAnswer = readlineSync.question("Tu respuesta: ");

    if (userAnswer !== correctAnswer) {
      console.log(
        `'${userAnswer}' es una respuesta incorrecta ;(. La respuesta correcta era '${correctAnswer}'.`,
      );
      console.log(`¡Intentémoslo de nuevo, ${userName}!`);
      return;
    }

    console.log("¡Correcto!");
  }

  console.log(`¡Felicidades, ${userName}!`);
};

export default runEvenGame;
