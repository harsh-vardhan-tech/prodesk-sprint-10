# Cine-Stream Redux Toolkit Upgrade

this is my sprint 10 track a frontend project for prodesk it internship where i upgraded my sprint 9 cine-stream nextjs app using redux toolkit for global state sidebar filtering render optimization and dark light theme mode

## live demo

live url: https://prodesk-sprint-10-six.vercel.app
github repo: https://github.com/harsh-vardhan-tech/prodesk-sprint-10

## what this project does

all global data like favorite movies sidebar filters search query and dark or light theme now live inside a single redux toolkit store instead of context api when you change any filter in the sidebar like genre rating or year the movie grid updates right away using memo hooks to skip extra re renders favorites and theme also save in localstorage so they stay saved on reload

## what i used

nextjs 15 with app router
react 19
redux toolkit and react redux
tailwind css
lucide react icons
vitest and react testing library

## features

redux toolkit store with favorites slice filters slice and theme slice
redux devtools enabled so every dispatched action can be checked live
favorites moved from context api into favoritesSlice with localstorage sync
multifaceted sidebar filter for genre category minimum rating slider release era and sorting
render optimization using useMemo useCallback and React memo on cards and grid
global dark and light theme toggle in navbar controlled by themeSlice

## project files

store store js creates the global redux toolkit store
store favoritesSlice js manages favorite movies list actions
store filtersSlice js manages search query genre rating year and sort filters
store themeSlice js manages dark and light mode state
components StoreProvider js wraps app with redux provider and syncs localstorage
components FilterSidebar js has sidebar filters connected to redux
components MovieExplorer js filters and sorts movies with useMemo and useCallback
components MovieCard js wrapped with React memo and connected to redux favorites
components Navbar js has search theme toggle mood button and favorites link
app layout js wraps the app in StoreProvider
__tests__ cineStream test jsx tests redux slices filtering theme and favorites

## how to run

1. install packages

```bash
npm install
```

2. optional env file create `.env.local` if you want api keys

```env
NEXT_PUBLIC_TMDB_API_KEY=your_tmdb_key
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_key
```

if you do not add keys the built in movie list still works

3. run dev server

```bash
npm run dev
```

open `http://localhost:3000` in your browser

4. run tests lint and build

```bash
npm test
npm run lint
npm run build
```
