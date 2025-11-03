const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

const requireLogin = (req,res,next) => {
  if(!req.session.userId) return res.redirect('/login');
  next();
};

// list students with search
router.get('/', requireLogin, async (req, res) => {
  try {
    const { search, class: classFilter } = req.query;
    
    // Build search query
    let query = {};
    
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { studentId: { $regex: search, $options: 'i' } },
        { nicNumber: { $regex: search, $options: 'i' } },
        { fatherName: { $regex: search, $options: 'i' } }
      ];
    }
    
    if (classFilter) {
      query.class = { $regex: classFilter, $options: 'i' };
    }
    
    const students = await Student.find(query).sort({ createdAt: -1 });
    
    res.render('students/list', { 
      students,
      searchQuery: search || '',
      classFilter: classFilter || ''
    });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.render('students/list', { 
      students: [],
      searchQuery: '',
      classFilter: '',
      error: 'Failed to fetch students'
    });
  }
});

// add
router.get('/add', requireLogin, (req,res)=> res.render('students/add'));
router.post('/add', requireLogin, async (req,res)=>{
  // ensure unique studentId if not provided
  if(!req.body.studentId){
    req.body.studentId = 'S' + Date.now().toString().slice(-6);
  }
  await Student.create(req.body);
  req.flash('success','Student added successfully');
  res.redirect('/students');
});

// edit
router.get('/edit/:id', requireLogin, async (req,res)=>{
  const student = await Student.findById(req.params.id);
  res.render('students/edit', { student });
});
router.put('/edit/:id', requireLogin, async (req,res)=>{
  await Student.findByIdAndUpdate(req.params.id, req.body);
  req.flash('success','Student updated');
  res.redirect('/students');
});

// delete
router.delete('/delete/:id', requireLogin, async (req,res)=>{
  await Student.findByIdAndDelete(req.params.id);
  req.flash('success','Student deleted');
  res.redirect('/students');
});

module.exports = router;
