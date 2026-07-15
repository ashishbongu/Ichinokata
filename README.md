# Ichinokata - AI Powered Quiz generative Platform

Ichinokata is an AI-powered study assistant that generates quizzes from a topic or study notes. Users can answer quizzes, review explanations, and save important questions as flashcards for later revision.

### Demo Link: https://drive.google.com/file/d/1AcVyvzLz6dJ9t446BfHKCzG39IVa3Hle/view?usp=sharing

## Features

- Generate quizzes using AI
- Choose difficulty level
- Select number of questions
- Generate quizzes from a topic or notes
- Interactive quiz interface
- Navigate between questions
- Quiz results with score and explanations
- Save questions as flashcards
- Review flashcards

## Tech Stack

Frontend
- React
- Vite
- Tailwind CSS

Backend
- Node.js
- Express

AI
- Groq API (Llama Model)

## Setup

### Clone the repository

```bash
git clone <repository-url>
cd Ichinokata
```

### Client

```bash
cd client
npm install
npm run dev
```

### Server

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder.

```env
PORT=5000
GROQ_API_KEY=YOUR_API_KEY
```

Start the server.

```bash
node server.js
```

## Usage

1. Open the application.
2. Go to the Forge page.
3. Enter a topic or paste study notes.
4. Select difficulty and number of questions.
5. Generate the quiz.
6. Complete the quiz.
7. Review the results.
8. Save important questions to flashcards.

## AI Usage

AI was used to:
- Generate Skeleton of the code and then enhanced manually
- Generate explanations for certain implementations.
- Assist during development for UI implementation, debugging, and code suggestions.

## Known Limitations

- Flashcards are stored in localStorage.
- No authentication or user accounts.
- AI output depends on the model response.
- Internet connection is required for quiz generation.

## Time Spent

Approximately 8 hours.