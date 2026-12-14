require('dotenv').config();
const path = require('path');
const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const port = Number(process.env.PORT || 3000);
const frontendDir = path.join(__dirname, '..', 'frontend');
const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'skillbridge',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'skillbridge',
  waitForConnections: true,
  connectionLimit: 10
});

app.use(helmet({contentSecurityPolicy:false}));
app.use(cors({origin:process.env.FRONTEND_ORIGIN || true,credentials:true}));
app.use(express.json({limit:'1mb'}));
app.use('/api/',rateLimit({windowMs:15*60*1000,max:240,standardHeaders:true,legacyHeaders:false}));
app.use(express.static(frontendDir,{extensions:['html']}));

const asyncRoute = fn => (req,res,next) => Promise.resolve(fn(req,res,next)).catch(next);
const authenticate = asyncRoute(async (req,res,next) => {
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i,'');
  if(!token) return res.status(401).json({error:'Authentication required'});
  try {
    req.user = jwt.verify(token,process.env.JWT_SECRET || 'development-only-change-me');
    next();
  } catch {
    res.status(401).json({error:'Invalid or expired session'});
  }
});
const adminOnly = (req,res,next) => req.user.role === 'admin' ? next() : res.status(403).json({error:'Administrator access required'});
const signToken = user => jwt.sign({id:user.id,email:user.email,role:user.role},process.env.JWT_SECRET || 'development-only-change-me',{expiresIn:'7d'});

app.get('/api/health',asyncRoute(async (_req,res) => {
  const conn=await pool.getConnection();await conn.ping();conn.release();res.json({status:'ok',database:'connected'});
}));

app.post('/api/auth/register',asyncRoute(async (req,res) => {
  const {name,email,password}=req.body;
  if(!name || !email || !password || password.length<6) return res.status(400).json({error:'Name, email and a 6+ character password are required'});
  const hash=await bcrypt.hash(password,12);
  const [result]=await pool.execute('INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,\'student\')',[name.trim(),email.trim().toLowerCase(),hash]);
  const user={id:result.insertId,name:name.trim(),email:email.trim().toLowerCase(),role:'student'};
  res.status(201).json({token:signToken(user),user});
}));

app.post('/api/auth/login',asyncRoute(async (req,res) => {
  const {email,password}=req.body;
  if(!email || !password) return res.status(400).json({error:'Email and password are required'});
  const [rows]=await pool.execute('SELECT id,name,email,password_hash,role FROM users WHERE email=?',[email.trim().toLowerCase()]);
  if(!rows.length || !(await bcrypt.compare(password,rows[0].password_hash))) return res.status(401).json({error:'Invalid email or password'});
  const user={id:rows[0].id,name:rows[0].name,email:rows[0].email,role:rows[0].role};
  res.json({token:signToken(user),user});
}));

app.post('/api/auth/forgot',asyncRoute(async (req,res) => {
  const {email}=req.body;
  if(!email) return res.status(400).json({error:'Email is required'});
  const [rows]=await pool.execute('SELECT id FROM users WHERE email=?',[email.trim().toLowerCase()]);
  if(rows.length) {
    const resetToken=jwt.sign({id:rows[0].id,purpose:'password-reset'},process.env.JWT_SECRET || 'development-only-change-me',{expiresIn:'15m'});
    console.log(`[RESET] Password reset token for ${email}: ${resetToken}`);
  }
  res.json({message:'If the account exists, reset instructions have been sent.'});
}));

app.get('/api/profile',authenticate,asyncRoute(async (req,res) => {
  const [rows]=await pool.execute('SELECT id,name,email,role,education_level,college,degree,branch,skills,interests,resume_url FROM users WHERE id=?',[req.user.id]);
  if(!rows.length)return res.status(404).json({error:'Student not found'});
  res.json(rows[0]);
}));

app.put('/api/profile',authenticate,asyncRoute(async (req,res) => {
  const allowed=['education_level','college','degree','branch','skills','interests','resume_url'];
  const fields=allowed.filter(k=>Object.prototype.hasOwnProperty.call(req.body,k));
  if(!fields.length)return res.status(400).json({error:'No supported profile fields supplied'});
  const values=fields.map(k=>typeof req.body[k]==='object'?JSON.stringify(req.body[k]):req.body[k]);
  await pool.execute(`UPDATE users SET ${fields.map(k=>`${k}=?`).join(',')} WHERE id=?`,[...values,req.user.id]);
  res.json({message:'Profile updated'});
}));

app.get('/api/courses',asyncRoute(async (_req,res) => {
  const [rows]=await pool.execute('SELECT * FROM courses WHERE is_published=TRUE ORDER BY created_at DESC');
  res.json(rows);
}));
app.post('/api/courses',authenticate,adminOnly,asyncRoute(async (req,res) => {
  const {title,category,description,level,duration,video_url,certificate_supported}=req.body;
  if(!title||!category)return res.status(400).json({error:'Title and category are required'});
  const [r]=await pool.execute('INSERT INTO courses(title,category,description,level,duration,video_url,certificate_supported) VALUES(?,?,?,?,?,?,?)',[title,category,description||'',level||'Beginner',duration||'',video_url||'',Boolean(certificate_supported)]);
  res.status(201).json({id:r.insertId});
}));
app.put('/api/courses/:id',authenticate,adminOnly,asyncRoute(async (req,res) => {
  const fields=['title','category','description','level','duration','video_url','certificate_supported','is_published'].filter(k=>Object.hasOwn(req.body,k));
  if(!fields.length)return res.status(400).json({error:'No fields supplied'});
  await pool.execute(`UPDATE courses SET ${fields.map(k=>`${k}=?`).join(',')} WHERE id=?`,[...fields.map(k=>req.body[k]),req.params.id]);
  res.json({message:'Course updated'});
}));
app.delete('/api/courses/:id',authenticate,adminOnly,asyncRoute(async (req,res) => {await pool.execute('DELETE FROM courses WHERE id=?',[req.params.id]);res.json({message:'Course deleted'})}));

app.get('/api/admin/students',authenticate,adminOnly,asyncRoute(async (_req,res) => {
  const [rows]=await pool.execute('SELECT id,name,email,role,education_level,college,degree,branch,created_at FROM users ORDER BY created_at DESC');
  res.json(rows);
}));
app.patch('/api/admin/students/:id',authenticate,adminOnly,asyncRoute(async (req,res) => {
  if(!['student','admin'].includes(req.body.role))return res.status(400).json({error:'Role must be student or admin'});
  await pool.execute('UPDATE users SET role=? WHERE id=?',[req.body.role,req.params.id]);res.json({message:'Student account updated'});
}));

app.get('/api/advertisements',asyncRoute(async (_req,res) => {
  const [rows]=await pool.execute('SELECT * FROM advertisements WHERE active=TRUE ORDER BY created_at DESC');
  res.json(rows);
}));
app.post('/api/advertisements',authenticate,adminOnly,asyncRoute(async (req,res) => {
  const {title,description,link,sponsored}=req.body;if(!title)return res.status(400).json({error:'Advertisement title is required'});
  const [r]=await pool.execute('INSERT INTO advertisements(title,description,link,sponsored,active) VALUES(?,?,?,?,TRUE)',[title,description||'',link||'',Boolean(sponsored)]);
  res.status(201).json({id:r.insertId});
}));
app.put('/api/advertisements/:id',authenticate,adminOnly,asyncRoute(async (req,res) => {
  const fields=['title','description','link','sponsored','active'].filter(k=>Object.hasOwn(req.body,k));
  if(!fields.length)return res.status(400).json({error:'No fields supplied'});
  await pool.execute(`UPDATE advertisements SET ${fields.map(k=>`${k}=?`).join(',')} WHERE id=?`,[...fields.map(k=>req.body[k]),req.params.id]);res.json({message:'Advertisement updated'});
}));
app.delete('/api/advertisements/:id',authenticate,adminOnly,asyncRoute(async (req,res) => {await pool.execute('DELETE FROM advertisements WHERE id=?',[req.params.id]);res.json({message:'Advertisement deleted'})}));

app.get('/api/internships',asyncRoute(async (req,res) => {
  const clauses=['approval_status=\'approved\'','deadline >= CURDATE()'];const values=[];
  const map={state:'state',city:'city',qualification:'qualification',duration:'duration',work_type:'work_type'};
  Object.entries(map).forEach(([key,col])=>{if(req.query[key]){clauses.push(`${col}=?`);values.push(req.query[key])}});
  if(req.query.paid==='true'){clauses.push('paid=TRUE')}else if(req.query.paid==='false'){clauses.push('paid=FALSE')}
  if(req.query.q){clauses.push('(title LIKE ? OR company_name LIKE ? OR description LIKE ?)');values.push(`%${req.query.q}%`,`%${req.query.q}%`,`%${req.query.q}%`)}
  const [rows]=await pool.execute(`SELECT * FROM internships WHERE ${clauses.join(' AND ')} ORDER BY last_updated DESC LIMIT 100`,values);
  res.json(rows);
}));
app.post('/api/internships',authenticate,adminOnly,asyncRoute(async (req,res) => {
  const r=req.body;if(!r.title||!r.company_name||!r.application_url)return res.status(400).json({error:'Title, company and original application URL are required'});
  const [result]=await pool.execute('INSERT INTO internships(company_name,title,description,skills,qualification,state,city,location,duration,stipend,paid,work_type,application_url,deadline,last_updated,verified,approval_status) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,TRUE,\'pending\')',[r.company_name,r.title,r.description||'',JSON.stringify(r.skills||[]),r.qualification||'',r.state||'',r.city||'',r.location||'',r.duration||'',r.stipend||'',Boolean(r.paid),r.work_type||'Office',r.application_url,r.deadline||null,new Date()]);
  res.status(201).json({id:result.insertId,status:'pending'});
}));
app.patch('/api/internships/:id/approval',authenticate,adminOnly,asyncRoute(async (req,res) => {
  if(!['approved','rejected'].includes(req.body.status))return res.status(400).json({error:'Status must be approved or rejected'});
  await pool.execute('UPDATE internships SET approval_status=? WHERE id=?',[req.body.status,req.params.id]);res.json({message:'Approval status updated'});
}));
app.put('/api/internships/:id',authenticate,adminOnly,asyncRoute(async (req,res) => {
  const fields=['company_name','title','description','skills','qualification','state','city','location','duration','stipend','paid','work_type','application_url','deadline','verified'].filter(k=>Object.hasOwn(req.body,k));
  if(!fields.length)return res.status(400).json({error:'No supported internship fields supplied'});
  const values=fields.map(k=>k==='skills'?JSON.stringify(req.body[k]):req.body[k]);
  await pool.execute(`UPDATE internships SET ${fields.map(k=>`${k}=?`).join(',')} WHERE id=?`,[...values,req.params.id]);res.json({message:'Internship updated'});
}));
app.delete('/api/internships/:id',authenticate,adminOnly,asyncRoute(async (req,res) => {
  await pool.execute('DELETE FROM internships WHERE id=?',[req.params.id]);res.json({message:'Internship deleted'});
}));

app.post('/api/applications',authenticate,asyncRoute(async (req,res) => {
  const {internship_id}=req.body;if(!internship_id)return res.status(400).json({error:'Internship ID is required'});
  await pool.execute('INSERT IGNORE INTO applications(student_id,internship_id) VALUES(?,?)',[req.user.id,internship_id]);res.status(201).json({message:'Application recorded'});
}));
app.get('/api/applications',authenticate,asyncRoute(async (req,res) => {
  const [rows]=await pool.execute('SELECT a.*,i.title,i.company_name,i.application_url FROM applications a JOIN internships i ON i.id=a.internship_id WHERE a.student_id=? ORDER BY a.created_at DESC',[req.user.id]);res.json(rows);
}));
app.post('/api/saved',authenticate,asyncRoute(async (req,res) => {
  const {internship_id}=req.body;await pool.execute('INSERT IGNORE INTO saved_internships(student_id,internship_id) VALUES(?,?)',[req.user.id,internship_id]);res.json({message:'Saved'});
}));
app.delete('/api/saved/:id',authenticate,asyncRoute(async (req,res) => {await pool.execute('DELETE FROM saved_internships WHERE student_id=? AND internship_id=?',[req.user.id,req.params.id]);res.json({message:'Removed'})}));

app.get('/api/quizzes/:id',asyncRoute(async (req,res) => {
  const [rows]=await pool.execute('SELECT id,title,video_id,questions FROM quizzes WHERE id=?',[req.params.id]);if(!rows.length)return res.status(404).json({error:'Quiz not found'});res.json(rows[0]);
}));
app.post('/api/quizzes',authenticate,adminOnly,asyncRoute(async (req,res) => {
  const {title,video_id,questions,course_id}=req.body;
  if(!title||!Array.isArray(questions)||!questions.length)return res.status(400).json({error:'Title and a non-empty questions array are required'});
  const [r]=await pool.execute('INSERT INTO quizzes(course_id,title,video_id,questions) VALUES(?,?,?,?)',[course_id||null,title,video_id||'',JSON.stringify(questions)]);
  res.status(201).json({id:r.insertId});
}));
app.post('/api/quizzes/:id/attempt',authenticate,asyncRoute(async (req,res) => {
  const [rows]=await pool.execute('SELECT questions FROM quizzes WHERE id=?',[req.params.id]);if(!rows.length)return res.status(404).json({error:'Quiz not found'});
  const questions=rows[0].questions;const answers=req.body.answers||[];let score=0;questions.forEach((q,i)=>{if(Number(answers[i])===Number(q.answer))score++});
  await pool.execute('INSERT INTO quiz_attempts(student_id,quiz_id,score,total,answers) VALUES(?,?,?,?,?)',[req.user.id,req.params.id,score,questions.length,JSON.stringify(answers)]);
  res.json({score,total:questions.length,answers:questions.map(q=>({correct:q.answer,explanation:q.explanation}))});
}));
app.put('/api/quizzes/:id',authenticate,adminOnly,asyncRoute(async (req,res) => {
  const fields=['course_id','title','video_id','questions'].filter(k=>Object.hasOwn(req.body,k));
  if(!fields.length)return res.status(400).json({error:'No supported quiz fields supplied'});
  const values=fields.map(k=>k==='questions'?JSON.stringify(req.body[k]):req.body[k]);
  await pool.execute(`UPDATE quizzes SET ${fields.map(k=>`${k}=?`).join(',')} WHERE id=?`,[...values,req.params.id]);res.json({message:'Quiz updated'});
}));
app.delete('/api/quizzes/:id',authenticate,adminOnly,asyncRoute(async (req,res) => {
  await pool.execute('DELETE FROM quizzes WHERE id=?',[req.params.id]);res.json({message:'Quiz deleted'});
}));

app.post('/api/contact',asyncRoute(async (req,res) => {
  const {name,email,subject,message}=req.body;if(!name||!email||!subject||!message)return res.status(400).json({error:'All contact fields are required'});
  await pool.execute('INSERT INTO contact_messages(name,email,subject,message) VALUES(?,?,?,?)',[name,email,subject,message]);res.status(201).json({message:'Feedback received'});
}));

app.post('/api/assistant',asyncRoute(async (req,res) => {
  const message=String(req.body.message||'').trim();if(!message)return res.status(400).json({error:'A message is required'});
  if(!process.env.AI_API_KEY) return res.status(503).json({error:'AI_API_KEY is not configured'});
  const response=await fetch(process.env.AI_API_URL || 'https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Authorization':`Bearer ${process.env.AI_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({model:process.env.AI_MODEL||'gpt-4o-mini',temperature:.4,max_tokens:600,messages:[{role:'system',content:'You are SkillBot, a supportive Indian youth career mentor. Ask for education level, interests and goals when needed. Give clear step-by-step skill roadmaps, projects and internship advice. Never claim an opportunity is real unless the user supplies a verified link.'},...(req.body.history||[]).slice(-8),{role:'user',content:message}]})});
  if(!response.ok){const detail=await response.text();console.error('AI provider error:',detail);return res.status(502).json({error:'AI provider request failed'})}
  const data=await response.json();const reply=data.choices?.[0]?.message?.content;if(!reply)return res.status(502).json({error:'AI provider returned no answer'});res.json({reply});
}));

app.get('/api/admin/analytics',authenticate,adminOnly,asyncRoute(async (_req,res) => {
  const [students]=await pool.execute('SELECT COUNT(*) AS count FROM users WHERE role=\'student\'');
  const [courses]=await pool.execute('SELECT COUNT(*) AS count FROM courses');
  const [internships]=await pool.execute('SELECT COUNT(*) AS count FROM internships');
  const [applications]=await pool.execute('SELECT COUNT(*) AS count FROM applications');
  res.json({students:students[0].count,courses:courses[0].count,internships:internships[0].count,applications:applications[0].count});
}));

app.get('*',(req,res)=>{if(req.path.startsWith('/api/'))return res.status(404).json({error:'API route not found'});res.sendFile(path.join(frontendDir,'index.html'))});
app.use((err,_req,res,_next)=>{console.error(err);res.status(err.status||500).json({error:err.code==='ER_DUP_ENTRY'?'This record already exists':'Server error'})});

app.listen(port,()=>console.log(`SkillBridge running at http://localhost:${port}`));
