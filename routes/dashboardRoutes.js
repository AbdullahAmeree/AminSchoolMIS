const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

const requireLogin = (req,res,next) => {
  if(!req.session.userId) return res.redirect('/login');
  next();
};

router.get('/', requireLogin, async (req,res)=>{
  const totalStudents = await Student.countDocuments();
  const totalFees = await Student.aggregate([{ $group: { _id: null, total: { $sum: '$fee' }}}]);
  res.render('dashboard', { totalStudents, totalFees: (totalFees[0] && totalFees[0].total) || 0 });
});

module.exports = router;
