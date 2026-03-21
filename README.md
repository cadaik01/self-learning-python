# 🔐 Cipher Web Puzzle Game

### FPT Aptech

**Tech Stack**: Django 5.2, Python 3, MongoDB, JavaScript, CSS3

## 👥 Team Members

* TĂNG HUỲNH TUẤN TÚ – Student[ID] - Team Member
* [YOUR FULL NAME] – Student[ID] - Team Member

## 📖 Project Overview

**Cipher Web Puzzle Game** is a browser-based puzzle game inspired by *Journal 29*, where players take on the role of a codebreaker following a mysterious journal to unlock hidden information. Every correct answer reveals a new fragment in the journey.

The game features real-time multiplayer rooms, a leaderboard, countdown timers, and a dedicated admin panel for puzzle management — all built with Django and MongoDB.

## 📂 Documentation

* Demo version `0.2` — Level 1 available with a 3-tier hint system
* Admin panel: CRUD puzzle management
* Multiplayer: room creation and real-time solving

## ✨ Key Features

#### For Players

* Browse and enter puzzle levels with a narrative storyline
* Solve logic puzzles by analyzing symbols, numbers, letters, and patterns
* Use a tiered hint system (3 levels) when stuck
* Create or join multiplayer rooms to solve puzzles collaboratively
* Compete with a countdown timer for each puzzle session
* View rankings on the global leaderboard

#### For Admin

* Full puzzle management: create, update, delete puzzle entries (CRUD)
* Manage levels, answers, and hint content
* Monitor player progress and room activity

## 🏗 Project Components

* **Backend**: Django 5.2 (MVT pattern, URL routing, views)
* **Frontend**: HTML5, CSS3, vanilla JavaScript
* **Database**: MongoDB (via PyMongo) — collections: `puzzle_game`, `players`, `progress`
* **Multiplayer**: Room-based real-time puzzle sessions with countdown timer
* **Leaderboard**: Score tracking across players and sessions

## 🚀 Installation & Usage Guide

### 1. Requirements

* Python 3.10 or higher
* MongoDB 6.0 or higher (running locally on port `27017`)
* pip for managing Python dependencies

### 2. Setup

```bash
# 1. Clone the repository
git clone https://github.com/cadaik01/cipher-web-puzzle-game.git
cd cipher-web-puzzle-game

# 2. Create and activate a virtual environment
python -m venv venv
source venv/bin/activate        # macOS / Linux
venv\Scripts\activate           # Windows

# 3. Install dependencies
pip install django pymongo

# 4. Make sure MongoDB is running locally
# Default connection: mongodb://localhost:27017/
# Database name: puzzle_game

# 5. Run migrations (for Django's built-in auth/session tables)
python manage.py migrate

# 6. Start the development server
python manage.py runserver
```

### 3. Access the App

| Page | URL |
|------|-----|
| Home | `http://127.0.0.1:8000/` |
| Level 1 | `http://127.0.0.1:8000/level-1/` |
| Admin | `http://127.0.0.1:8000/admin/` |

## 📂 Folder Structure

```
cipher-web-puzzle-game/
├── site1/
│   ├── manage.py
│   ├── site1/                  # Django project config
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   └── home/                   # Main app
│       ├── Database/
│       │   ├── __init__.py
│       │   └── mongo.py        # MongoDB connection (PyMongo)
│       ├── Templates/
│       │   ├── home.html
│       │   └── level_one.html
│       ├── static/home/
│       │   ├── css/
│       │   └── js/
│       └── views.py
└── README.md
```

## 🎯 Core Functionality

### Puzzle Flow

1. Player lands on the Home page and reads the game introduction
2. Player enters a level and reads the puzzle fragment
3. Player analyzes the clues (numbers, symbols, patterns)
4. Player types an answer — the system validates it instantly (case-insensitive)
5. If stuck, the player can reveal tiered hints (Hint 1 → 2 → 3)
6. A correct answer unlocks the next level

### Multiplayer & Rooms

* Players can create a room and share the room code
* Multiple players join and solve the same puzzle simultaneously
* A countdown timer adds pressure to each session
* The first player to submit the correct answer scores the round

### Leaderboard

* Tracks scores across all players and sessions
* Ranks players by speed and accuracy
* Updates in real time after each completed level

## 🛠 Technologies Used

### Backend

* **Django 5.2** — routing, views, templating engine
* **PyMongo** — direct MongoDB driver (no ORM layer)
* **MongoDB** — NoSQL database for players, progress, and puzzle data

### Frontend

* **HTML5 / CSS3** — dark monochrome UI with monospace typography
* **Vanilla JavaScript** — answer validation, hint reveal, countdown timer, room logic

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| `Failed to connect to MongoDB` | Make sure MongoDB is running: `mongod` or start the service |
| Static files not loading | Run `python manage.py collectstatic` or check `STATIC_URL` in `settings.py` |
| `ModuleNotFoundError: pymongo` | Run `pip install pymongo` inside your virtual environment |
| Templates not found | Ensure `APP_DIRS: True` in `settings.py` and templates are inside `home/Templates/` |

## 🤝 Contributing

Contributions are welcome.
If you would like to add new levels, ciphers, or features:

1. Create a new feature branch
2. Make and test your changes
3. Submit a pull request to the repository

## 📝 License

This project is open-source software released under the **MIT License**.

## 📧 Contact

For questions or feedback:

* Open an **issue** on the GitHub repository
* Or reach out via the author's GitHub profile: `cadaik01`

---

**Built with ❤️ using Django + MongoDB for Cipher Web Puzzle Game**
