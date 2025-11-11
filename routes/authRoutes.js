const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Seed route to create admin if none exists (for convenience)
router.get('/seed-admin', async (req,res)=>{
  const existing = await User.findOne({ username: 'admin' });
  if(existing) return res.send('Admin already exists');
  await User.create({ username: 'admin', password: 'admin123' });
  res.send('Admin user created: admin / admin123');
});

router.get('/signup', (req,res)=>{
  res.render('auth/signup');
});

router.post('/signup', async (req,res)=>{
  const { username, password, confirmPassword } = req.body;
  
  if(password !== confirmPassword){
    req.flash('error','Passwords do not match');
    return res.redirect('/signup');
  }
  
  const existingUser = await User.findOne({ username });
  if(existingUser){
    req.flash('error','Username already exists');
    return res.redirect('/signup');
  }
  
  await User.create({ username, password });
  req.flash('success','Account created successfully. Please login.');
  res.redirect('/login');
});

router.get('/login', (req,res)=>{
  res.render('auth/login');
});

router.post('/login', async (req,res)=>{
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if(!user || !(await user.comparePassword(password))){
    req.flash('error','Invalid credentials');
    return res.redirect('/login');
  }
  req.session.userId = user._id;
  req.session.username = user.username;
  res.redirect('/dashboard');
});

router.get('/logout', (req,res)=>{
  req.session.destroy(()=> res.redirect('/login'));
});

module.exports = router;
