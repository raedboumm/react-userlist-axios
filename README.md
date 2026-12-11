# React User List (axios checkpoint)

A small React app that consumes the [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) API and displays a list of users.

## What it does

- `src/UserList.js` uses **axios** inside a **useEffect** hook to `GET` the users
- The response is saved in the **listOfUser** state with **useState**
- `listOfUser` is mapped to render a styled card for each user (name, username, email, phone, website, city, company)

## Run it

```bash
npm install
npm start
```

Then open http://localhost:3000
