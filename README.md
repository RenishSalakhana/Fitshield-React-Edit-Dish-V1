# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Fitshield Edit Dish - React.js

A simple and scalable React implementation of the Fitshield Edit Dish task.

## Project structure

```text
src/
├── components/      # Reusable UI parts
├── constants/       # Routes, messages and validation rules
├── controllers/     # Form and ingredient actions
├── data/            # Mock dish data and unit data
├── models/          # Dish data and payload helpers
├── pages/           # Route pages
├── services/        # Simulated save/API layer
├── utils/           # Validation logic
├── views/            # Screen UI
├── App.jsx
└── main.jsx
```

## Important flow

- Home is available at `/`.
- Dish Manager is available at `/dishes`.
- Edit Dish is available at `/dishes/dish-001/edit`.
- The sidebar uses React Router navigation.
- Mock dish data is kept only in `src/data/mockDishData.js`.
- Units are kept only in `src/data/units.js`.
- Messages are kept only in `src/constants/messages.js`.
- Validation rules are kept only in `src/constants/validationRules.js`.
- `handleIngredientAction` handles add, edit and delete in one place.
- Add and edit use the same Ant Design form.
- Delete opens a confirmation modal before changing state.
- Save validates all ingredients and then asks for save confirmation.
- The exact assessment payload is logged during the simulated save.

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
