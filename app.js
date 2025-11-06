const express = require('express');

const app = express();

const employeeRouter = require('./routes/employeeRoutes');
const { PORT } = require('./constants')


app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use('/employees', employeeRouter);

app.use(function(req, res) {
  res.status(404).send('not found');
});

app.listen(PORT, ()=>{
  console.log('Server Started on PORT:', PORT);
})

