# Product Explorer

A React application for searching and filtering products — built for a 2nd Year college assignment.

---

## ▶ How to Run in VS Code

### Step 1 — Open the folder in VS Code
```
File → Open Folder → select "product-explorer"
```

### Step 2 — Open the Terminal in VS Code
```
Terminal → New Terminal   (or press Ctrl + `)
```

### Step 3 — Install dependencies
```bash
npm install
```
> This will create a `node_modules` folder. It may take 1–2 minutes.

### Step 4 — Start the app
```bash
npm start
```
> The app will open automatically at **http://localhost:3000**

---

## Project Structure

```
product-explorer/
│
├── public/
│   └── index.html              ← HTML template
│
├── src/
│   ├── data/
│   │   ├── products.js         ← Product dataset (5 items)
│   │   └── categories.js       ← Category list with icons
│   │
│   ├── components/
│   │   ├── SearchBar.js        ← Search input component
│   │   ├── SearchBar.css
│   │   ├── CategoryFilter.js   ← Filter buttons component
│   │   ├── CategoryFilter.css
│   │   ├── ProductCard.js      ← Single product card
│   │   ├── ProductCard.css
│   │   ├── ProductList.js      ← List renderer + empty state
│   │   └── ProductList.css
│   │
│   ├── App.js                  ← Root component + filter logic
│   ├── App.css
│   ├── index.js                ← React entry point
│   └── index.css               ← Global styles
│
├── package.json                ← Project config & dependencies
└── README.md
```

---

## React Concepts Used
- Functional Components
- `useState` hook
- `Array.filter()` for search + category logic
- Props passed between components
- Controlled input fields
- Separate CSS files per component
