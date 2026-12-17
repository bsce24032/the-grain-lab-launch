# The Grain Lab launch site

A mobile-first React/Vite front-end for the project presentation. It uses the deck’s charcoal, cream, oat, caramel and sage visual system and treats all proposed products and nutrition values as launch-preview content.

## Run locally

```bash
npm install
npm run dev
```

Open the local address Vite prints in the terminal. To make a production build:

```bash
npm run build
npm run preview
```

## Structure

```text
the-grain-lab-launch/
├── index.html
├── package.json
└── src/
    ├── App.jsx       # page sections and interactions
    ├── main.jsx      # React entry point
    └── styles.css    # responsive visual system
```

## Included interactions

- Responsive menu on small screens
- Smooth in-page navigation
- Early-access form with front-end validation and confirmation state
- Mailto contact link

No data is stored or sent: a real waitlist needs a backend or form provider later.
