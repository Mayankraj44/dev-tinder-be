const express = require('express');
const { isAdminAuthenticated, isUserAuthenticated } = require('../middlewares/auth');
require('dotenv').config();
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/admin', isAdminAuthenticated, (req, res) => {
    console.log('Admin route');
    res.send('Hello Admin');
});


app.post('/user/login', (req, res) => {
    console.log('User login route');
    res.send('User login successful');
});

app.get('/user', isUserAuthenticated, (req, res) => {
    console.log('User route');
    res.send('Hello User');
})

app.get('/test/:id', (req, res) => {
    console.log(req.params)
    res.send('Hello Test 1');
}); 


app.get('/test', (req, res,next) => {
    console.log('Hello Test 1');
    res.send('Hello Tester');
    next();
    console.log('Hello Test 3');
},(req, res)=>{
    console.log('Hello Test 2');
    // res.send('Hello Test');
});
app.use('/', (req, res) => {
    res.send('Hello World');
});


app.use('/admin', (err, req, res, next) => {
    console.error("1 error handler:", err.stack|| err.message);
    // res.status(err.code || 500).send(err.message || 'Something broke!');
    next(err)
})


app.use('/',(err, req, res, next) => {
    console.error("2 error handler:", err.stack|| err.message);
    res.status(err.code || 500).send(err.message || 'Something broke!');
})
// not provind path in error middleware defaults to '/'


app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
})