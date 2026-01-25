# 🦘 Kangaroo Prep - Interactive Flashcards App

A modern, interactive web application designed for B2-level English learners. This project provides a dynamic way to create, store, and practice vocabulary using digital flashcards.

## 🚀 Key Features

- **Interactive 3D Flip**: Cards feature a smooth 180-degree flip animation using CSS 3D transforms (`perspective`, `rotateY`).
- **Dynamic Content Management**: Users can add new words and examples directly through the UI. Cards are rendered dynamically using JavaScript.
- **Persistent Storage (LocalStorage)**: All flashcards are saved in the browser's local storage. Your data won't disappear even after refreshing the page or closing the browser.
- **Full CRUD Logic**: Users can **Create** (add cards), **Read** (view list), and **Delete** individual cards to manage their study list.
- **Responsive Design**: The application uses CSS Grid and Flexbox to ensure a seamless experience on both desktop and mobile devices.

## 🛠 Tech Stack

- **HTML5**: Semantic structure for accessibility.
- **CSS3**: Advanced 3D animations, custom transitions, and glassmorphism effects.
- **JavaScript (ES6+)**: DOM manipulation, event listeners, and JSON data handling.

## 📖 Project Structure

- `index.html` — The semantic skeleton of the app.
- `style.css` — Visual design, 3D animations, and layout.
- `script.js` — Core logic: data handling, rendering, and storage management.

## 📈 Future Roadmap

1. **Category Filtering**: Organize cards by topics (e.g., Verbs, Idioms).
2. **Shuffle Mode**: Randomize card order for better memorization.
3. **Pronunciation**: Integrate a Text-to-Speech API to hear the words.

## 💻 How to Use

1. Clone or download this repository.
2. Open `index.html` in your favorite web browser.
3. Add a word, translation, and example in the input section.
4. Click a card to see the translation!