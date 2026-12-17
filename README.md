# software-project

🚀 **Live Application:** [https://pomodoro-notetaker.netlify.app/](https://pomodoro-notetaker.netlify.app/)

## `Product Vision`

Creating a website where people can access the features of three separate softwares (Pomodoro Timer, Note Taking and Scheduling) at once. Here people will be able to use pomodoro timer along with Note taking and can also schedule their important events in the same website. Currently there is seperate apps to do this three tasks but here I am taking it into one webapp so that people can access it from anywhere.

## `Features`

- Integrated All-in-One website: Combines a Pomodoro timer, note-taking workspace, and event schedule into a single website.

- Customizable Pomodoro Timer: Keep track of work sessions and break intervals to maintain deep focus throughout the day.

- In-App Note Taking: Easily write, update, and manage notes alongside your active timer to capture ideas without losing context.

- Web-Based Accessibility: Fully accessible online through any modern web browser.

---

## `Project Structure`

```text
cbnu-soft-eng-software-engineering/
├── analysis/
├── Backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── node_modules/
│   ├── Routes/
│   ├── .env
│   ├── .gitignore
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
├── Frontend/
├── Reports/
├── resources/
├── .classroom50.yaml
├── .gitignore
├── AI_LOG.md
├── lh-after.json
├── lh-before.report-1.html
├── lh-before.report-1.json
├── lh-before.report-2.html
├── lh-before.report-2.json
├── package-lock.json
├── package.json
├── personas.md
├── README.md
├── repostats.py
└── sprint.md
```

---

## `Project Documentation`

- [AI_LOG.md](./AI_LOG.md)
- [personas.md](./personas.md)
- [sprint.md](./sprint.md)

---

## `How to Run the Project`

Each part of the project has its own `package.json` and dependencies, so backend and frontend packages are installed and run separately.

### 1. Clone the Repository

```bash
git clone [https://github.com/aaronkr-2026-2/cbnu-soft-eng-software-engineering-project-group-13.git](https://github.com/aaronkr-2026-2/cbnu-soft-eng-software-engineering-project-group-13.git)
cd cbnu-soft-eng-software-engineering-project-group-13
```

### 2. Install Dependencies

Install the dependencies in the `Frontend` and `Backend` folders separately:

**Frontend:**

```bash
cd Frontend
npm install
```

**Backend:**

```bash
cd Backend
npm install
```

### 3. Add Environment Variables

Copy or check the `.env.example` files in the project/folders, create your `.env` files, and add your environment variable values before starting the app.

### 4. Run the Project

Open two terminals (one for the frontend and one for the backend) and run each separately using `npm run dev`:

**Frontend:**

```bash
cd Frontend
npm run dev
```

**Backend:**

```bash
cd Backend
npm run dev
```
