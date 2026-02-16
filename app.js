require('dotenv').config()
const express = require('express');
const app = express();
const path = require('path');
const userModel = require('./models/task');

const port = 3000;
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', async (req, res) => {
    let tasks = await userModel.find();
    res.render('index', {tasks});
})

app.get('/delete/:id', async (req, res) => {
    let tasks = await userModel.findOneAndDelete({_id: req.params.id});
    res.redirect('/');
})

app.get('/toggle/:id', async (req, res) => {
    const task = await userModel.findById(req.params.id);
    if (!task) return res.redirect('/');
    task.completed = !task.completed;
    await task.save();
    res.redirect('/');
});

app.post('/create', async (req, res) => {
    let{title, priority} =req.body;

    let createdUser = await userModel.create({
        title,
        priority,
        completed: false
    })
    console.log(createdUser);
    res.redirect('/');
})
app.get('/completed', async (req, res) => {
    const tasks = await userModel.find({ completed: true });
    res.render('index', { tasks });
})

app.get('/pending', async (req, res) => {
    const tasks = await userModel.find({ completed: false });
    res.render('index', { tasks });
});

app.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${port}`);
});