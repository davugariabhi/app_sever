// Simple in-memory model. Data resets whenever the server restarts.
let users = [
  { id: 1, name: 'Aarav', email: 'aarav@example.com' },
  { id: 2, name: 'Diya', email: 'diya@example.com' }
];
let nextId = 3;

function getAll() {
  return [...users];
}

function getById(id) {
  return users.find((user) => user.id === Number(id));
}

function create({ name, email }) {
  const user = { id: nextId++, name: name.trim(), email: email.trim() };
  users.push(user);
  return user;
}

module.exports = { getAll, getById, create };
