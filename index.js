const exprss = require('express');
const app = exprss();
const cors = require('cors');
const port = process.env.PORT || 3000;

app.use(cors());

app.get('/', (req, res) => {
  res.send('Users Management API');
});

const users = [
  { id: 1, name: 'Alice', email: "alice@gmail.com" },
  { id: 2, name: 'Bob', email: "bob@gmail.com" },
  { id: 3, name: 'Charlie', email: "charlie@gmail.com" },
  { id: 4, name: 'Diana', email: "diana@gmail.com" },
];

app.get('/users', (req, res) => {
  res.send(users);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});