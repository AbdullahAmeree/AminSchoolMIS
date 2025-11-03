require('dotenv').config();
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const methodOverride = require('method-override');
const path = require('path');
const mongoose = require('mongoose');

// Connect DB
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/amin_school_mis';
mongoose.connect(mongoUri).then(()=>console.log('MongoDB connected')).catch(err=>console.error(err));

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();

app.use(express.urlencoded({ extended:true }));
app.use(express.json());
app.use(express.static(path.join(__dirname,'public')));
app.set('view engine','ejs');

app.use(methodOverride('_method'));
app.use(session({
  secret: process.env.SESSION_SECRET || 'keyboard cat',
  resave: false,
  saveUninitialized: false
}));
app.use(flash());

// Global template vars
app.use((req,res,next)=>{
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.currentUser = req.session.userId ? { username: req.session.username } : null;
  next();
});

app.use('/', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/students', studentRoutes);

app.get('/', (req,res)=> res.redirect('/dashboard'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log('Server started on port', PORT));
