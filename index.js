const readline = require("readline");
const questions = require("./questions");

const TIME_LIMIT = 15;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let score = 0;
let results = [];
let gameActive = true;

// Read input without leaving old question callbacks active
function askInput(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, (answer) => {
      resolve(answer.trim());
    });
  });
}

// Ask one question with a timeout
function askQuestion(question, index) {
  return new Promise((resolve) => {
    console.log("\n----------------------------------------");
    console.log(`Question ${index + 1} of ${questions.length}`);
    console.log(question.question);

    question.options.forEach((option, i) => {
      console.log(`${i + 1}. ${option}`);
    });

    console.log(`\nYou have ${TIME_LIMIT} seconds.`);

    let completed = false;
    let timer;

    function finish(answer, timedOut = false) {
      if (completed) return;

      completed = true;
      clearTimeout(timer);

      const correctAnswer = question.answer + 1;
      const selected = Number(answer);

      const validAnswer =
        /^[1-4]$/.test(answer);

      const isCorrect =
        !timedOut &&
        validAnswer &&
        selected === correctAnswer;

      if (timedOut) {
        console.log("\nTime is up!");
      } else if (!validAnswer) {
        console.log("\nInvalid answer! Please select 1-4.");
      } else if (isCorrect) {
        console.log("\nCorrect answer!");
        score++;
      } else {
        console.log("\nIncorrect answer!");
      }

      console.log(
        `Correct answer: ${correctAnswer}. ${question.options[question.answer]}`
      );

      results.push({
        question: question.question,
        correct: isCorrect,
        timedOut: timedOut
      });

      resolve();
    }

    // Register one input listener for the current question
    function handleAnswer(answer) {
      finish(answer.trim());
    }

    rl.once("line", handleAnswer);

    // Automatically end the question after 15 seconds
    timer = setTimeout(() => {
      rl.removeListener("line", handleAnswer);
      finish("", true);
    }, TIME_LIMIT * 1000);

    process.stdout.write("\nEnter your answer (1-4): ");
  });
}

// Display final quiz results
function showResults(duration) {
  console.log("\n========================================");
  console.log("             QUIZ RESULTS");
  console.log("========================================");

  const total = questions.length;

  const correctAnswers = results.filter(
    (result) => result.correct
  ).length;

  const timedOutAnswers = results.filter(
    (result) => result.timedOut
  ).length;

  const incorrectAnswers = total - correctAnswers;

  const percentage = Math.round(
    (correctAnswers / total) * 100
  );

  console.log(`Total Questions: ${total}`);
  console.log(`Correct Answers: ${correctAnswers}`);
  console.log(`Incorrect/Unanswered: ${incorrectAnswers}`);
  console.log(`Timed Out: ${timedOutAnswers}`);
  console.log(`Final Score: ${score}/${total}`);
  console.log(`Percentage: ${percentage}%`);
  console.log(`Total Game Time: ${duration} seconds`);

  if (percentage >= 80) {
    console.log("\nExcellent performance!");
  } else if (percentage >= 50) {
    console.log("\nGood effort! Keep practising.");
  } else {
    console.log("\nKeep learning and try again!");
  }

  console.log("========================================");
}

// Start a new quiz
async function startQuiz() {
  while (gameActive) {
    score = 0;
    results = [];

    console.log("\nWelcome to the JavaScript Trivia Game!");
    console.log("Answer each question before time runs out.");

    await askInput("\nPress ENTER to start the quiz: ");

    console.log("\nQuiz started!");

    const startTime = Date.now();

    // Display questions sequentially
    for (let i = 0; i < questions.length; i++) {
      await askQuestion(questions[i], i);
    }

    const duration = Math.round(
      (Date.now() - startTime) / 1000
    );

    showResults(duration);

    const replay = await askInput(
      "\nWould you like to play again? (y/n): "
    );

    if (replay.toLowerCase() !== "y") {
      gameActive = false;
    }
  }

  console.log("\nThank you for playing!");
  rl.close();
}

// Handle Ctrl+C gracefully
rl.on("SIGINT", () => {
  console.log("\nGame interrupted. Goodbye!");
  gameActive = false;
  rl.close();
  process.exit(0);
});

// Launch game
startQuiz().catch((error) => {
  console.error("Game error:", error.message);
  rl.close();
  process.exitCode = 1;
});
