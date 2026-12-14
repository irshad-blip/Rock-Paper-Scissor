# 🪨📄✂️ Rock Paper Scissors Game

A classic, interactive Rock Paper Scissors web application built using **HTML5**, **CSS3**, and **Vanilla JavaScript**. Play against a randomized computer opponent with instant visual feedback and live score tracking.

## ✨ Features

* **Interactive Gameplay:** Click on Rock, Paper, or Scissors to instantly trigger a round against the computer.
* **Randomized Computer AI:** Generates unpredictable computer moves using JavaScript's `Math.random()` method.
* **Real-Time Scoreboard:** Automatically tracks and updates both User and Computer scores after every round.
* **Dynamic Visual Feedback:**
  * **Green banner** when you win (`You Win! Your [move] beats [comp move]`).
  * **Red banner** when you lose (`You Lost. [comp move] beats Your [move]`).
  * **Blue banner** on a draw (`Game Draw, Play again`).
* **Hover Effects:** Interactive cursor and opacity transitions on game choices for better user experience.

---

## 🛠️ Technologies Used

* **HTML5:** Semantic structure for the game header, choice containers, scoreboard, and status message display.
* **CSS3:** Flexbox layouts for alignment, custom typography sizing, hover transitions, and color-coded status styling.
* **JavaScript (ES6+):** DOM manipulation (`querySelector`, `querySelectorAll`), event listeners (`forEach`), arrow functions, and conditional game logic.

---

## 📂 Project Structure

```text
rock-paper-scissors/
│
├── index.html        # Main HTML layout and game elements
├── style.css         # Styling, Flexbox layout, and hover effects
├── app.js            # Core game logic, score tracking, and DOM updates
├── images.png        # Rock choice graphic
├── paper.png         # Paper choice graphic
├── scissors.png      # Scissors choice graphic
└── README.md         # Project documentation
```

## 🧠 How It Works (Code Overview)

1. **Event Handling:** `app.js` attaches click event listeners to all `.choice` elements and reads the clicked element's `id` (`rock`, `paper`, or `scissors`).
2. **Computer Move Generation:** `genCompChoice()` picks a random index from `0` to `2` to select the computer's move.
3. **Win/Loss Evaluation:** `playGame()` compares the user's choice against the computer's choice using conditional logic.
4. **UI & Score Updates:** `showWinner()` and `drawGame()` dynamically update the scoreboard counters and change the message banner text and background color.

---

## 🔮 Future Improvements

* Add a **Reset Score** button to restart the match at any time.
* Add a **Best of 5 / Best of 10** tournament mode.
* Make the image sizes responsive for smaller mobile screens using CSS media queries.
* Add sound effects for wins, losses, and button clicks.
