# JavaScript Trivia CLI Game

An interactive command-line trivia game built using JavaScript and Node.js.

## Project Overview

This project was developed as part of a JavaScript practical lab to demonstrate foundational programming concepts, including user input, arrays, objects, functions, loops, asynchronous timers and program flow.

## Features

- 10 multiple-choice trivia questions
- Four answer options per question
- Questions displayed sequentially
- 15-second time limit per question
- Immediate correct or incorrect feedback
- Automatic progression after timeout
- Answer validation
- Final score and percentage calculation
- Total game duration tracking
- Performance feedback
- Option to replay the quiz
- Graceful exit using Ctrl+C

## Technologies

- JavaScript
- Node.js
- Node.js readline module
- npm

## Requirements

- Node.js 18 or later
- npm

Tested using:

- Node.js v18.20.8
- npm 10.8.2

## Project Structure

```text
trivia-cli-game/
├── index.js
├── questions.js
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project:

```bash
cd trivia-cli-game
```

No external npm dependencies are required.

## Running the Game

Start the game using:

```bash
npm start
```

Alternatively:

```bash
node index.js
```

## How to Play

1. Launch the application.
2. Press Enter to start.
3. Read each question.
4. Select an answer between 1 and 4.
5. Submit the answer within 15 seconds.
6. Receive immediate feedback.
7. Continue until all 10 questions are completed.
8. Review your final score and performance.
9. Enter `y` to play again or `n` to exit.

## JavaScript Concepts Demonstrated

### Arrays and Objects

Trivia questions are stored in an array of objects.

### Functions

Functions organise question handling, scoring, user input and game execution.

### Loops

A `for` loop displays questions sequentially.

A `while` loop manages replay functionality.

### Array Iteration Methods

- `forEach()` displays answer options.
- `filter()` calculates correct answers and timed-out questions.

### Asynchronous JavaScript

The game uses:

- Promises
- async/await
- setTimeout()
- clearTimeout()

These features manage asynchronous user input and question time limits.

## Testing

The following functionality was manually tested:

- Starting the quiz
- Selecting correct answers
- Selecting incorrect answers
- Displaying questions sequentially
- Handling question timeouts
- Calculating final scores
- Tracking total game duration
- Restarting the game
- Exiting using Ctrl+C

A complete quiz was successfully executed with a score of 10/10.

## Future Improvements

- Randomise question order
- Introduce difficulty levels
- Add question categories
- Save high scores
- Add automated tests
- Support custom question sets

## Author

Richmond Wachira

JavaScript Trivia CLI Lab
