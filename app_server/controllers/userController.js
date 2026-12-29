const User = require('../models/user');

exports.list = (req, res) => {
  res.render('users', { title: 'Users', users: User.getAll() });
};

exports.details = (req, res, next) => {
  const user = User.getById(req.params.id);
  if (!user) return next();
  return res.render('user-details', { title: user.name, user });
};

exports.createForm = (req, res) => {
  res.render('new-user', { title: 'Add User', error: null, values: {} });
};

exports.create = (req, res) => {
  const name = String(req.body.name || '').trim();
  const email = String(req.body.email || '').trim();
  if (!name || !email) {
    return res.status(400).render('new-user', {
      title: 'Add User',
      error: 'Please enter both name and email.',
      values: { name, email }
    });
  }
  const user = User.create({ name, email });
  return res.redirect(`/users/${user.id}`);
};
