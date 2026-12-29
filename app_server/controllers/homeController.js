exports.index = (req, res) => {
  res.render('index', {
    title: 'App Server',
    heading: 'Welcome to the App Server',
    message: 'Your Express MVC application is running successfully.'
  });
};
