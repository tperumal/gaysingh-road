# Gaysingh Road

Free family history for South African Indians: ships, villages, towns and the stories in between. Named after the road in Pietermaritzburg where Todd's grandmother lived.

## Stack

Eleventy 3, plain CSS (`src/css/style.css`), hosted on Vercel. No database.

- `src/_includes/base.njk`: layout, header and footer.
- `src/_includes/search.njk`: surname search. It sends people to FamilySearch's free "South Africa, Natal, Passenger Lists, 1860-1911" collection.
- One `.njk` file per page in `src/`.

## Working on it

    npm install
    npm start        # local preview at http://localhost:8080
    npm run build    # builds to _site/

Bump the `?v=` on the stylesheet link in `base.njk` when you change the CSS.

## Records

The UKZN Gandhi-Luthuli Documentation Centre's indenture spreadsheets are "all rights reserved", so this site links to them and doesn't copy them.
