const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const main=$('#main-content');

const categoryTemplates=[
  {name:'Programming',icon:'⌨️',video:'rfscVS0vtbw',titles:['Python Programming','C Programming','C++ Fundamentals','Java Programming','JavaScript Essentials','Go Programming','Rust Fundamentals','Kotlin for Android','Swift Programming','PHP Development']},
  {name:'Web Development',icon:'🌐',video:'UB1O30fR-EE',titles:['HTML Fundamentals','CSS Mastery','React Development','Angular Development','Vue Development','Node.js Backend','Express.js APIs','Next.js Applications','TypeScript Essentials','Web Accessibility']},
  {name:'AI & Machine Learning',icon:'🤖',video:'JMUxmLyrhSk',titles:['AI Foundations','Machine Learning','Deep Learning','Natural Language Processing','Computer Vision','Reinforcement Learning','Data Preparation','Model Deployment','Responsible AI','Generative AI']},
  {name:'Data Science',icon:'📊',video:'ua-CiDNNj30',titles:['Data Analytics','SQL for Data','Excel Analytics','Power BI','Tableau Dashboards','Statistics Essentials','R Programming','Python for Data','Big Data Concepts','Data Visualization']},
  {name:'Cybersecurity',icon:'🔐',video:'inWWhr5tnEA',titles:['Cybersecurity Basics','Network Security','Ethical Hacking','Linux Security','Web Application Security','Cloud Security','Incident Response','Digital Forensics','Security+ Preparation','Threat Intelligence']},
  {name:'Communication',icon:'💬',video:'HAnw168huqA',titles:['Business Communication','Public Speaking','Professional Writing','Active Listening','Presentation Skills','Negotiation Skills','Email Etiquette','Team Communication','Interview Communication','Cross-cultural Communication']},
  {name:'Digital Marketing',icon:'📣',video:'nU-IIXBWlS4',titles:['SEO Fundamentals','Social Media Marketing','Content Marketing','Email Marketing','PPC Advertising','Marketing Analytics','Affiliate Marketing','E-commerce Marketing','Brand Building','Marketing Strategy']},
  {name:'Soft Skills',icon:'🚀',video:'R-4VxRDb5pQ',titles:['Leadership Foundations','Time Management','Teamwork Essentials','Problem Solving','Critical Thinking','Emotional Intelligence','Adaptability','Conflict Resolution','Work Ethic','Creative Thinking']},
  {name:'Interview Preparation',icon:'🎯',video:'R7yM4R3B0Xo',titles:['Resume Writing','Aptitude Preparation','Data Structures Practice','System Design Basics','Behavioral Interviews','HR Interview Skills','Technical Interviews','Mock Interviews','Salary Negotiation','Career Planning']},
  {name:'Entrepreneurship',icon:'💡',video:'0QXQmNf8u7Q',titles:['Startup Fundamentals','Idea Validation','Business Model Design','Pitching Ideas','Startup Finance','Growth Marketing','Sales Fundamentals','Operations Basics','Startup Legal Basics','Business Growth']},
  {name:'Cloud & DevOps',icon:'☁️',video:'X6tWbUET58Y',titles:['AWS Fundamentals','Microsoft Azure','Google Cloud','Docker Essentials','Kubernetes','CI/CD Pipelines','Terraform Basics','Linux Administration','Git & GitHub','Cloud Monitoring']},
  {name:'Career Skills',icon:'⭐',video:'ZlH9nW4k5A4',titles:['Portfolio Development','LinkedIn Optimization','Freelancing Basics','Remote Work Skills','Personal Branding','Project Management','Agile Fundamentals','Scrum Essentials','Workplace Etiquette','Career Switching']}
];

const courseCatalog=categoryTemplates.flatMap((cat,c)=>cat.titles.map((title,i)=>({
  id:`${cat.name.toLowerCase().replace(/[^a-z]+/g,'-')}-${i+1}`,
  title,category:cat.name,icon:cat.icon,video:cat.video,
  level:['Beginner','Intermediate','Advanced'][i%3],
  duration:`${4+(i%8)} weeks`,
  description:`Build practical ${title.toLowerCase()} skills through guided lessons, hands-on exercises and a portfolio-ready project.`,
  image:`linear-gradient(135deg,hsl(${(c*31+i*8)%360} 75% 88%),hsl(${(c*31+i*8+45)%360} 75% 95%))`
})));

const sampleInternships=[
  {id:1,company:'CodeCraft India',logo:'CI',title:'Python Development Intern',skills:['Python','Django','SQL'],location:'Bengaluru / Remote',state:'Karnataka',qualification:'B.Tech / BCA',duration:'3 months',paid:true,stipend:'₹15,000/month',deadline:'2026-12-28',type:'Remote',description:'Build backend APIs and contribute to production Python services.',link:'https://internshala.com/',updated:'2026-12-10'},
  {id:2,company:'GreenGrid Foundation',logo:'GG',title:'Data Analytics Intern',skills:['Excel','SQL','Power BI'],location:'Pune',state:'Maharashtra',qualification:'B.Sc / B.Com / B.Tech',duration:'2 months',paid:true,stipend:'₹10,000/month',deadline:'2027-01-15',type:'Office',description:'Analyze program data and prepare actionable dashboards.',link:'https://www.linkedin.com/jobs/',updated:'2026-12-11'},
  {id:3,company:'SkillFirst Labs',logo:'SL',title:'Web Development Intern',skills:['HTML','CSS','JavaScript','React'],location:'Remote',state:'All India',qualification:'Any graduate / fresher',duration:'4 months',paid:false,stipend:'Unpaid certificate',deadline:'2027-01-20',type:'Remote',description:'Create responsive educational interfaces and accessibility improvements.',link:'https://internshala.com/',updated:'2026-12-12'},
  {id:4,company:'Astra Robotics',logo:'AR',title:'AI & ML Research Intern',skills:['Python','Machine Learning','NumPy'],location:'Hyderabad',state:'Telangana',qualification:'B.Tech / M.Tech',duration:'6 months',paid:true,stipend:'₹20,000/month',deadline:'2027-01-30',type:'Office',description:'Assist with computer vision experiments and model evaluation.',link:'https://www.linkedin.com/jobs/',updated:'2026-12-09'},
  {id:5,company:'Digital Bharat',logo:'DB',title:'Digital Marketing Intern',skills:['SEO','Social Media','Content'],location:'Delhi / Remote',state:'Delhi',qualification:'Any degree / diploma',duration:'3 months',paid:true,stipend:'₹8,000/month',deadline:'2027-02-05',type:'Hybrid',description:'Plan content campaigns and analyze channel performance.',link:'https://internshala.com/',updated:'2026-12-13'}
];

const quizBank={
  'Programming':[['What is Python primarily known for?',['Complex hardware syntax','Readable general-purpose syntax','Only mobile apps','Only database queries'],1,'Python emphasizes readable, general-purpose syntax.'],['Which command displays output?',['print()','show()','write()','display()'],0,'print() writes to standard output.'],['Which is a Python list?',['{1,2}','(1,2)','[1,2]','<1,2>'],2,'Square brackets create a list.'],['What does a function help with?',['Reuse logic','Delete files','Change colors','Run hardware'],0,'Functions organize reusable logic.']],
  'Web Development':[['Which language defines page structure?',['CSS','HTML','SQL','Python'],1,'HTML provides semantic structure.'],['What does CSS control?',['Server storage','Visual presentation','Database queries','Network packets'],1,'CSS controls visual presentation.'],['Which language adds interaction?',['HTML','CSS','JavaScript','SQL'],2,'JavaScript adds dynamic behavior.'],['What is React?',['A database','A JavaScript UI library','A browser','A CSS framework'],1,'React builds user interfaces with components.']],
  'AI & Machine Learning':[['What is machine learning?',['Manual rules only','Systems learning patterns from data','A database type','A browser extension'],1,'Machine learning learns patterns from examples.'],['What should happen before training?',['Delete all data','Prepare and examine data','Buy a GPU','Publish the model'],1,'Data preparation is essential.'],['What is training data?',['Data used to learn patterns','An API key','A CSS file','A test report'],0,'Training data fits a model.'],['Why evaluate a model?',['Check performance','Make it colorful','Reduce HTML','Install Python'],0,'Evaluation checks performance on unseen data.']],
  'Data Science':[['Which tool is commonly used for tabular analysis?',['Excel','FTP','DNS','SVG'],0,'Excel is widely used for tabular analysis.'],['What does SQL retrieve?',['Images','Database records','Fonts','Videos'],1,'SQL queries records in relational databases.'],['What is a dashboard?',['A visual summary','A database server','A programming language','A file format'],0,'A dashboard presents key metrics visually.'],['Why clean data?',['Remove errors and inconsistencies','Change the color','Delete all rows','Make a PDF'],0,'Cleaning improves reliability.']],
  'Cybersecurity':[['What is phishing?',['A deceptive attempt to steal information','A network cable','A backup method','A browser theme'],0,'Phishing uses deceptive messages to steal information.'],['What is MFA?',['Multiple authentication factors','A file format','A firewall rule','A database'],0,'MFA requires multiple proof factors.'],['Why update software?',['Patch known vulnerabilities','Change the logo','Increase screen size','Remove passwords'],0,'Updates patch security vulnerabilities.'],['What is a firewall?',['Traffic filtering control','An antivirus file','A router password','A cloud provider'],0,'A firewall filters network traffic.']],
  'Communication':[['What improves active listening?',['Interrupting','Summarizing and asking questions','Looking away','Planning your reply'],1,'Summarizing confirms understanding.'],['What makes a message clear?',['Ambiguous jargon','Specific purpose and structure','Long paragraphs','No audience awareness'],1,'Clear messages have purpose and structure.'],['What is non-verbal communication?',['Body language and tone','Only email','Only written reports','Database queries'],0,'Gestures, posture and tone communicate meaning.'],['What should you do after a presentation?',['Ignore feedback','Invite and use feedback','Delete slides','Leave immediately'],1,'Feedback helps improve future presentations.']],
  'Digital Marketing':[['What does SEO improve?',['Search visibility','Server cooling','Email encryption','File compression'],0,'SEO improves organic search visibility.'],['What is a conversion?',['A desired user action','A server request','A CSS rule','A domain name'],0,'A conversion is a desired action such as signup.'],['Why measure analytics?',['Understand performance','Change fonts','Remove links','Create passwords'],0,'Analytics reveal campaign performance.'],['What is content marketing?',['Useful content that attracts audiences','Only paid ads','A database backup','Hardware sales'],0,'Content marketing provides useful audience content.']],
  'Soft Skills':[['What is emotional intelligence?',['Understanding emotions and responses','A software language','A test score','A data model'],0,'It includes recognizing and managing emotions.'],['What helps teamwork?',['Clear roles and respect','Hidden goals','Avoiding feedback','Working alone'],1,'Clear roles and respectful communication support teams.'],['What is conflict resolution?',['Addressing disagreement constructively','Avoiding all discussion','Blaming others','Ignoring deadlines'],0,'It addresses disagreement constructively.'],['Why manage time?',['Prioritize work and meet commitments','Increase screen brightness','Delete tasks','Avoid planning'],0,'Time management supports priorities and commitments.']],
  'Interview Preparation':[['What is STAR?',['Situation, Task, Action, Result','Skill, Test, Answer, Result','Study, Try, Ask, Reply','None'],0,'STAR structures behavioral answers.'],['Why research a company?',['Understand role and culture','Memorize a logo','Avoid questions','Create a fake resume'],0,'Research helps tailor answers and questions.'],['What should a resume emphasize?',['Relevant measurable outcomes','Every activity ever done','Unverified claims','Only hobbies'],0,'Relevant outcomes demonstrate impact.'],['What helps interview preparation?',['Mock interviews and review','No practice','Guessing answers','Ignoring the role'],0,'Mock interviews build confidence and feedback.']],
  'Entrepreneurship':[['What is idea validation?',['Testing assumptions with users','Buying a domain','Writing a slogan','Hiring a team'],0,'Validation tests assumptions with real users.'],['What is a business model?',['How value is created and captured','A logo','A bank account','A marketing post'],0,'A business model explains value creation and capture.'],['What is a minimum viable product?',['A basic testable solution','A finished enterprise system','A marketing flyer','A legal contract'],0,'An MVP tests the core solution with minimum scope.'],['Why pitch?',['Communicate value and gain support','Hide the idea','Avoid feedback','Increase code size'],0,'A pitch communicates value and asks for support.']],
  'Cloud & DevOps':[['What does Docker package?',['Application and dependencies','A database query','A CSS file','A phone app'],0,'Docker packages an application with dependencies.'],['What is CI/CD?',['Automated build, test and delivery','A cloud region','A network protocol','A database engine'],0,'CI/CD automates integration and delivery.'],['What is Kubernetes for?',['Orchestrating containers','Creating spreadsheets','Editing videos','Managing email'],0,'Kubernetes orchestrates containerized workloads.'],['Why use infrastructure as code?',['Repeatable infrastructure setup','Make files colorful','Avoid all automation','Delete servers'],0,'Infrastructure as code makes setup repeatable.']],
  'Career Skills':[['What should a portfolio show?',['Relevant projects and outcomes','Only a profile photo','Every course certificate','No explanations'],0,'A portfolio demonstrates relevant projects and outcomes.'],['Why optimize LinkedIn?',['Improve professional discoverability','Hide experience','Avoid connections','Use random titles'],0,'A complete profile improves discoverability.'],['What is personal branding?',['A consistent professional reputation','A logo only','A fake title','A private email'],0,'Personal branding communicates a consistent professional reputation.'],['What helps a career switch?',['Transferable skills and a project plan','Unrelated applications','No learning','Hiding past experience'],0,'Transferable skills and a plan make a switch credible.']]
};

const state={
  route:'home',user:JSON.parse(localStorage.getItem('skillbridge_user')||'null'),
  token:localStorage.getItem('skillbridge_token')||'',
  saved:JSON.parse(localStorage.getItem('skillbridge_saved')||'[]'),
  applications:JSON.parse(localStorage.getItem('skillbridge_apps')||'[]'),
  enrolled:JSON.parse(localStorage.getItem('skillbridge_enrolled')||'[]'),
  quizResults:JSON.parse(localStorage.getItem('skillbridge_quiz_results')||'{}'),
  chat:JSON.parse(localStorage.getItem('skillbridge_chat')||'[]'),
  selectedCourse:localStorage.getItem('skillbridge_selected_course')||'programming-1',
  assessment:{step:0,answers:{}}
};

function escapeHtml(v=''){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2600)}
function route(name){location.hash=name;render(name)}
function setRoute(){render(location.hash.slice(1)||'home')}
function render(name){
  state.route=name;
  const adminLogin=name==='admin'&&(!state.user||state.user.role!=='admin');
  document.body.classList.toggle('admin-login-page',adminLogin);
  $('meta[name="theme-color"]')?.setAttribute('content',adminLogin?'#071525':'#3157d5');
  window.scrollTo({top:0,behavior:'smooth'});
  const views={home,courses,assessment,'video-learning':videoLearning,quiz:videoLearning,internships,assistant,about,contact,login,dashboard,admin,privacy,terms,skills:courses};
  (views[name]||home)();bindPage();
}

function heroIllustration(){
  return `<div class="hero-visual reveal"><div class="hero-illustration" aria-label="Students learning together illustration">
  <svg viewBox="0 0 560 430" role="img" aria-label="Professional student learning illustration">
    <defs><linearGradient id="g1" x1="0" x2="1"><stop stop-color="#3157d5"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>
    <circle cx="420" cy="96" r="56" fill="#e9e7ff"/><circle cx="118" cy="86" r="34" fill="#dbeafe"/>
    <rect x="82" y="142" width="396" height="226" rx="24" fill="#fff"/><rect x="102" y="166" width="356" height="178" rx="15" fill="#f2f5ff"/>
    <circle cx="280" cy="255" r="90" fill="url(#g1)" opacity=".12"/>
    <rect x="144" y="207" width="172" height="106" rx="14" fill="#fff"/><rect x="164" y="228" width="56" height="8" rx="4" fill="#3157d5"/><rect x="164" y="248" width="116" height="7" rx="4" fill="#ccd6ea"/><rect x="164" y="268" width="94" height="7" rx="4" fill="#ccd6ea"/>
    <circle cx="385" cy="235" r="31" fill="#f4b8a5"/><path d="M355 240c2-36 56-42 64-9l-10 4c-8-16-35-18-45 1z" fill="#172033"/><path d="M340 342c5-64 88-72 102-6v24H340z" fill="url(#g1)"/>
    <circle cx="169" cy="245" r="26" fill="#f2ad94"/><path d="M145 242c3-31 48-35 54-7l-8 4c-8-14-29-15-38 1z" fill="#172033"/><path d="M128 342c3-52 72-59 83-6v20H128z" fill="#14b8a6"/>
    <rect x="324" y="202" width="97" height="72" rx="12" fill="#fff"/><circle cx="344" cy="222" r="8" fill="#7c3aed"/><rect x="359" y="216" width="46" height="6" rx="3" fill="#ccd6ea"/><rect x="359" y="230" width="36" height="6" rx="3" fill="#ccd6ea"/><path d="M344 260l9-12 9 7 12-18 12 23z" fill="#14b8a6"/>
    <rect x="202" y="337" width="185" height="24" rx="12" fill="#172033" opacity=".08"/>
  </svg></div>
  <div class="floating-chip one"><span class="dot"></span>120+ courses</div><div class="floating-chip two"><span class="dot"></span>AI career guidance</div></div>`;
}

function home(){
  main.innerHTML=`<section class="hero"><div class="hero-copy"><span class="eyebrow">✦ India's youth learning platform</span><h1>SkillBridge – <span>Build Skills, Shape Your Future.</span></h1><p>Learn practical skills, assess your career readiness, receive personalized AI guidance and discover internships designed for your next step.</p><div class="hero-actions"><button class="btn btn-primary" data-route="courses">Explore Courses →</button><button class="btn btn-secondary" data-route="assistant">Get AI Guidance</button></div><div class="hero-proof"><div><strong>25K+ learners</strong>Growing community</div><div><strong>120+ courses</strong>Practical learning paths</div></div></div>${heroIllustration()}</section>
  <section class="stats"><div class="stat"><strong>25K+</strong><span>Students registered</span></div><div class="stat"><strong>120+</strong><span>Skill courses</span></div><div class="stat"><strong>500+</strong><span>Internship opportunities</span></div><div class="stat"><strong>80+</strong><span>Training programs</span></div></section>
  <section class="section"><div class="section-head"><div><span class="eyebrow">Learn by doing</span><h2>Popular skill paths</h2><p>Career-focused courses with guided levels, practical projects and certificates.</p></div><a class="text-link" href="#courses" data-route="courses">Explore all courses →</a></div><div class="grid">${courseCatalog.slice(0,6).map(courseCard).join('')}</div></section>
  <section class="ad-section"><div class="section-head"><div><span class="eyebrow">Sponsored opportunities</span><h2>Career workshops & certifications</h2><p>Small, clearly labeled advertisements selected to support your career growth.</p></div></div><div class="ad-grid">
    <article class="ad-card"><span class="ad-label">Sponsored advertisement</span><h3>Free Career Workshop</h3><p>Resume writing, interview practice and workplace communication.</p><button class="btn btn-primary" data-route="contact">Register Now</button></article>
    <article class="ad-card"><span class="ad-label">Sponsored advertisement</span><h3>Free Digital Certification</h3><p>Complete a guided online course and earn a shareable certificate.</p><button class="btn btn-secondary" data-route="courses">View Courses</button></article>
    <article class="ad-card"><span class="ad-label">Sponsored advertisement</span><h3>Internship Readiness Program</h3><p>Build a portfolio, prepare for interviews and apply confidently.</p><button class="btn btn-secondary" data-route="internships">Explore Internships</button></article>
  </div></section>
  <section class="promo"><div><h2>Ready to turn learning into opportunity?</h2><p>Take a 2-minute skill assessment and receive a personalized roadmap.</p></div><button class="btn" data-route="assessment">Start Skill Assessment</button></section>
  <section class="section alt"><div class="section-head"><div><span class="eyebrow">Latest opportunities</span><h2>Internships to kickstart your career</h2><p>Sample listings are clearly marked. Verify every organization and application page before applying.</p></div><a class="text-link" href="#internships" data-route="internships">Explore all →</a></div><div class="grid">${sampleInternships.slice(0,3).map(internshipCard).join('')}</div></section>
  <section class="section"><div class="section-head"><div><span class="eyebrow">Learner stories</span><h2>Students building brighter futures</h2></div></div><div class="grid"><div class="card testimonial"><p>“The Python roadmap and practical project helped me land my first data internship.”</p><div class="meta"><span class="avatar">AK</span><span><strong>Ananya K.</strong><br>Data Intern, Pune</span></div></div><div class="card testimonial"><p>“SkillBot made my career path clear after 12th and gave me a step-by-step plan.”</p><div class="meta"><span class="avatar">RS</span><span><strong>Rohan S.</strong><br>BCA Student, Jaipur</span></div></div><div class="card testimonial"><p>“The filters saved me hours and helped me find a relevant remote opportunity.”</p><div class="meta"><span class="avatar">PM</span><span><strong>Priya M.</strong><br>Diploma Student, Kochi</span></div></div></div></section>`;
}

function courseCard(c){
  return `<article class="card course-card reveal"><div class="course-image" style="background:${c.image}">${c.icon}</div><div class="course-body"><span class="pill primary">${c.category}</span><h3>${c.title}</h3><p>${c.description}</p><div class="course-meta"><span class="pill">${c.level}</span><span class="pill">${c.duration}</span></div><button class="btn btn-primary" data-start-course="${c.id}">Start Learning</button></div></article>`;
}

function courses(){
  main.innerHTML=`<section class="page-hero"><span class="eyebrow">120+ practical courses</span><h1>Courses built for your career</h1><p>Choose a beginner, intermediate or advanced path and learn with video lessons, practical projects and quizzes.</p></section><section class="section"><div class="course-toolbar"><div class="filter-tabs"><button class="active" data-level="All">All courses</button><button data-level="Beginner">Beginner</button><button data-level="Intermediate">Intermediate</button><button data-level="Advanced">Advanced</button></div><input class="course-search" id="course-search" placeholder="Search courses..." aria-label="Search courses"></div><p class="course-count" id="course-count">${courseCatalog.length} courses available</p><div id="course-results" class="grid">${courseCatalog.map(courseCard).join('')}</div></section>`;
  filterCourses();
}

function filterCourses(){
  const results=$('#course-results');if(!results)return;
  const level=$('.filter-tabs button.active')?.dataset.level||'All';
  const query=$('#course-search')?.value.toLowerCase()||'';
  const list=courseCatalog.filter(c=>(level==='All'||c.level===level)&&(!query||`${c.title} ${c.category} ${c.description}`.toLowerCase().includes(query)));
  results.innerHTML=list.length?list.map(courseCard).join(''):`<div class="empty">No courses match your search.</div>`;
  const count=$('#course-count');if(count)count.textContent=`${list.length} course${list.length===1?'':'s'} found`;
  bindCourseButtons();
}

function assessment(){
  main.innerHTML=`<section class="page-hero"><span class="eyebrow">2-minute career assessment</span><h1>Discover your best skill path</h1><p>Answer three quick questions to receive a personalized learning roadmap.</p></section><section class="assessment-wrap"><article class="card assessment-card"><div class="assessment-progress"><span id="assessment-bar" style="width:33%"></span></div><div class="assessment-step active" data-step="0"><h2>What is your current education level?</h2><p>We will adapt the roadmap to your background.</p><div class="assessment-options"><button data-answer="After 12th">After 12th</button><button data-answer="Diploma / ITI">Diploma / ITI</button><button data-answer="Undergraduate">Undergraduate</button><button data-answer="Graduate / Postgraduate">Graduate / Postgraduate</button></div></div><div class="assessment-step" data-step="1"><h2>Which area interests you most?</h2><p>Choose the direction you want to explore.</p><div class="assessment-options"><button data-answer="Programming">Programming</button><button data-answer="Web Development">Web Development</button><button data-answer="AI & Data">AI & Data</button><button data-answer="Communication & Career">Communication & Career</button></div></div><div class="assessment-step" data-step="2"><h2>What is your primary goal?</h2><p>We will prioritize the right skills and projects.</p><div class="assessment-options"><button data-answer="Get an internship">Get an internship</button><button data-answer="Become job-ready">Become job-ready</button><button data-answer="Start a business">Start a business</button><button data-answer="Improve my current skills">Improve my current skills</button></div></div><div id="assessment-result"></div><div class="card-actions"><button class="btn btn-secondary" id="assessment-back" hidden>Back</button><button class="btn btn-primary" id="assessment-next" disabled>Continue</button></div></article></section>`;
  bindAssessment();
}

function bindAssessment(){
  $$('.assessment-options button').forEach(b=>b.onclick=()=>{const step=b.closest('.assessment-step').dataset.step;$$('.assessment-step[data-step="'+step+'"] button').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');state.assessment.answers[step]=b.dataset.answer;$('#assessment-next').disabled=false});
  $('#assessment-next').onclick=nextAssessment;$('#assessment-back').onclick=prevAssessment;
}
function nextAssessment(){
  const step=state.assessment.step;
  if(step<2){state.assessment.step++;showAssessmentStep()}
  else finishAssessment();
}
function prevAssessment(){if(state.assessment.step>0){state.assessment.step--;showAssessmentStep()}}
function showAssessmentStep(){
  const step=state.assessment.step;
  $$('.assessment-step').forEach(x=>x.classList.toggle('active',Number(x.dataset.step)===step));
  $('#assessment-bar').style.width=`${(step+1)*33.33}%`;$('#assessment-back').hidden=step===0;$('#assessment-next').textContent=step===2?'Get My Roadmap':'Continue';$('#assessment-next').disabled=!state.assessment.answers[step];
}
function finishAssessment(){
  const a=state.assessment.answers;
  const interest=a[1],goal=a[2];
  let roadmap='Start with Python fundamentals, then learn SQL and a practical data project.';
  if(interest==='Web Development')roadmap='Learn HTML → CSS → JavaScript → React. Build a responsive landing page, dashboard and portfolio.';
  if(interest==='AI & Data')roadmap='Learn Python → Statistics → NumPy/Pandas → Machine Learning. Build a classifier and deploy a simple model.';
  if(interest==='Communication & Career')roadmap='Practice public speaking, professional writing and interview stories. Build a resume and complete mock interviews.';
  $$('.assessment-step').forEach(x=>x.hidden=true);$('#assessment-back').hidden=true;$('#assessment-next').hidden=true;
  $('#assessment-bar').style.width='100%';
  $('#assessment-result').innerHTML=`<div class="notice"><h2>Your personalized roadmap</h2><p><strong>Education:</strong> ${escapeHtml(a[0])}<br><strong>Interest:</strong> ${escapeHtml(interest)}<br><strong>Goal:</strong> ${escapeHtml(goal)}</p><p>${roadmap}</p><button class="btn btn-primary" data-route="courses">Explore Recommended Courses</button></div>`;
  bindPage();
}

function videoLearning(){
  const course=courseCatalog.find(c=>c.id===state.selectedCourse)||courseCatalog[0];
  main.innerHTML=`<section class="page-hero"><span class="eyebrow">Video learning & quiz</span><h1>Learn, practice and test your skills</h1><p>Choose a topic, watch the educational video and complete its topic-specific quiz.</p></section><section class="learning-layout"><aside class="sidebar"><h3>Video categories</h3>${categoryTemplates.map(cat=>`<button class="${course.category===cat.name?'active':''}" data-category="${cat.name}">${cat.icon} ${cat.name}</button>`).join('')}<h3>Learning progress</h3><div class="progress"><span style="width:${getProgress(course.id)}%"></span></div><p>${getProgress(course.id)}% complete</p></aside><div><div class="video-shell"><iframe id="video-frame" src="https://www.youtube.com/embed/${course.video}" title="${course.title} learning video" allowfullscreen></iframe></div><article class="card" style="margin-top:20px"><h2 id="video-title">${course.title}</h2><p id="video-description">${course.description}</p><div class="notice">This quiz is based on the selected video's learning topic, not random questions.</div><h3>Knowledge check</h3><div id="quiz-content"></div></article></div></section>`;
  renderQuiz(course.category);
}

function getProgress(id){const course=courseCatalog.find(c=>c.id===id);const result=course&&state.quizResults[course.category];return result?Math.round(result.score/result.total*100):state.enrolled.includes(id)?35:0}
function renderQuiz(category){
  const questions=quizBank[category]||quizBank['Programming'];
  const box=$('#quiz-content');if(!box)return;
  box.innerHTML=questions.map((q,i)=>`<div class="quiz-question"><strong>${i+1}. ${q[0]}</strong><div class="quiz-options">${q[1].map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}">${o}</label>`).join('')}</div></div>`).join('')+`<button class="btn btn-primary" id="submit-quiz">Submit Quiz</button><button class="btn btn-secondary" id="retake-quiz">Retake</button><div id="quiz-result"></div>`;
  $('#submit-quiz').onclick=()=>submitQuiz(category,questions);$('#retake-quiz').onclick=()=>renderQuiz(category);
}
function submitQuiz(category,questions){
  let score=0;
  questions.forEach((q,i)=>{const selected=$(`input[name="q${i}"]:checked`);const answer=selected?Number(selected.value):-1;if(answer===q[2])score++;const labels=$$(`input[name="q${i}"]`).map(x=>x.closest('label'));labels.forEach((l,j)=>{if(j===q[2])l.classList.add('correct');else if(j===answer)l.classList.add('incorrect')})});
  const result=$('#quiz-result');result.innerHTML=`<div class="notice" style="margin-top:16px"><strong>Score: ${score}/${questions.length} (${Math.round(score/questions.length*100)}%)</strong>${questions.map((q,i)=>`<p><strong>${i+1}.</strong> ${q[3]}</p>`).join('')}</div>`;
  state.quizResults[category]={score,total:questions.length,date:new Date().toISOString()};
  localStorage.setItem('skillbridge_quiz_results',JSON.stringify(state.quizResults));toast('Quiz result saved');
}

function internships(){
  main.innerHTML=`<section class="page-hero"><span class="eyebrow">Verified-link directory</span><h1>Find your next internship</h1><p>Search sample opportunities by skill, location, eligibility and work type. Original application links and update dates are shown.</p></section><div class="filters"><input id="internship-search" placeholder="Search skill, company or role"><select id="internship-state"><option value="">All states</option>${[...new Set(sampleInternships.map(i=>i.state))].map(x=>`<option>${x}</option>`).join('')}</select><select id="internship-type"><option value="">Any work type</option><option>Remote</option><option>Office</option><option>Hybrid</option></select><select id="internship-pay"><option value="">Paid or unpaid</option><option value="paid">Paid</option><option value="unpaid">Unpaid</option></select></div><section class="section" style="padding-top:10px"><div id="internship-results" class="grid"></div></section>`;
  filterInternships();
}
function filterInternships(){
  const box=$('#internship-results');if(!box)return;
  const q=$('#internship-search')?.value.toLowerCase()||'',stateFilter=$('#internship-state')?.value||'',type=$('#internship-type')?.value||'',pay=$('#internship-pay')?.value||'';
  const list=sampleInternships.filter(i=>(!q||[i.title,i.company,i.description,...i.skills].join(' ').toLowerCase().includes(q))&&(!stateFilter||i.state===stateFilter)&&(!type||i.type===type)&&(!pay||(pay==='paid'?i.paid:!i.paid)));
  box.innerHTML=list.length?list.map(internshipCard).join(''):`<div class="empty">No matching sample opportunities. Try another filter.</div>`;
  bindInternshipButtons();
}
function internshipCard(i){
  return `<article class="card internship-card"><div class="top"><div><span class="company-logo">${i.logo}</span><h3>${i.title}</h3><p>${i.company}</p></div><span class="pill warning">Sample listing</span></div><div class="meta"><span>📍 ${i.location}</span><span>⏱ ${i.duration}</span><span>💰 ${i.stipend}</span></div><p>${i.description}</p><p><strong>Eligibility:</strong> ${i.qualification}</p><div class="meta">${i.skills.map(x=>`<span class="pill">${x}</span>`).join('')}</div><p style="font-size:.78rem;margin:14px 0 0">Deadline: ${i.deadline} · Updated: ${i.updated}</p><div class="card-actions"><button class="btn btn-primary" data-apply="${i.id}">Apply Now</button><button class="btn btn-secondary save-btn ${state.saved.includes(i.id)?'active':''}" data-save="${i.id}">${state.saved.includes(i.id)?'Saved':'Save'}</button></div></article>`;
}

function assistant(){
  main.innerHTML=`<section class="page-hero" style="padding-bottom:25px"><span class="eyebrow">AI career guidance</span><h1>Meet SkillBot</h1><p>Ask about skills, career paths, courses, projects and internships.</p></section><div class="chat-layout"><aside class="chat-sidebar"><h3>Suggested questions</h3>${['Which skill should I learn after 12th?','How can I become a Java developer?','How do I start learning Python?','Which skills are required for an AI engineer?','How can I improve communication?','How do I prepare for an interview?','How can I find an internship?','What should I learn as a beginner?'].map(q=>`<button class="suggestion" data-question="${escapeHtml(q)}">${q}</button>`).join('')}</aside><section class="chat-panel"><div id="chat-messages" class="chat-messages"></div><div class="chat-input"><input id="chat-input" placeholder="Ask SkillBot about your career..." aria-label="Message SkillBot"><button class="btn btn-primary" id="send-chat">Send</button></div></section></div>`;
  renderChat();
}
function renderChat(){const box=$('#chat-messages');if(!box)return;box.innerHTML=`<div class="message bot">Hi! I'm SkillBot. Tell me your education level, interests and career goal, and I'll create a personalized learning roadmap.</div>`+state.chat.map(m=>`<div class="message ${m.role}">${escapeHtml(m.content)}</div>`).join('');box.scrollTop=box.scrollHeight}
async function sendChat(text){
  if(!text.trim())return;state.chat.push({role:'user',content:text});renderChat();$('#chat-input').value='';
  const box=$('#chat-messages');box.insertAdjacentHTML('beforeend','<div class="message bot" id="typing">SkillBot is thinking…</div>');
  try{
    const res=await fetch('/api/assistant',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:text,history:state.chat.slice(-8)})});const data=await res.json();if(!res.ok)throw new Error(data.error||'Unable to answer');
    state.chat.push({role:'bot',content:data.reply});localStorage.setItem('skillbridge_chat',JSON.stringify(state.chat));renderChat();
  }catch(e){$('#typing')?.remove();state.chat.push({role:'bot',content:localCareerAnswer(text)});renderChat()}
}
function localCareerAnswer(q){
  const t=q.toLowerCase();
  if(t.includes('web'))return 'Web developer roadmap: 1) HTML, 2) CSS, 3) JavaScript, 4) React, 5) build three projects, 6) create a portfolio, 7) apply for internships.';
  if(t.includes('python'))return 'Start Python with variables, conditions, loops and functions. Then learn OOP, files, APIs and a framework. Build a calculator, scraper and CRUD app.';
  if(t.includes('java'))return 'Java roadmap: core syntax → OOP → collections → exception handling → JDBC → Spring Boot. Build a console app, REST API and database project.';
  if(t.includes('ai')||t.includes('machine'))return 'AI engineer path: Python, math basics, statistics, NumPy/Pandas, machine learning, deep learning, data pipelines and deployment. Build a classifier and deployed ML app.';
  if(t.includes('communication'))return 'Improve communication by reading daily, recording short speeches, practicing active listening, joining a speaking club and asking for feedback.';
  if(t.includes('interview'))return 'Prepare a clear resume, STAR stories, subject revision, aptitude practice, mock interviews and 2–3 projects you can explain.';
  if(t.includes('12th')||t.includes('beginner'))return 'After 12th, choose one direction: Python, web development, data analytics, digital marketing or communication. Start a beginner course, build a project and seek a beginner internship.';
  return 'Tell me your education level, current skills, interests and career goal. I can create a step-by-step roadmap, project plan and internship strategy.';
}

function about(){main.innerHTML=`<section class="page-hero"><span class="eyebrow">About SkillBridge</span><h1>Skills and opportunities for every Indian student</h1><p>We make career development accessible with practical learning, personalized guidance and transparent opportunity discovery.</p></section><section class="section"><div class="grid two"><article class="card"><span class="icon">🎯</span><h2>Our Mission</h2><p>Empower Indian youth with accessible skill development, career guidance, internships, apprenticeships and training opportunities.</p></article><article class="card"><span class="icon">🌟</span><h2>Our Vision</h2><p>Connect every student with the skills and opportunities needed to build a successful career.</p></article></div></section>`}
function contact(){main.innerHTML=`<section class="page-hero"><span class="eyebrow">Contact & feedback</span><h1>We are here to help</h1><p>Ask a question, suggest an improvement or share your SkillBridge experience.</p></section><div class="contact-layout"><div><h2>Get in touch</h2><p>Our support team responds within two working days.</p><p><strong>Email:</strong> hello@skillbridge.in</p><p><strong>Phone:</strong> +91 1800-SKILLBRIDGE</p><div class="faq"><details><summary>Are internship listings real?</summary><p>The demo uses clearly labeled sample listings. Production administrators must verify organizations and remove expired links.</p></details><details><summary>How does SkillBot work?</summary><p>SkillBot sends requests to a secure backend AI endpoint. API keys never appear in frontend code.</p></details></div></div><form class="card" id="contact-form"><div class="form-group"><label>Name</label><input class="form-control" name="name" required></div><div class="form-group"><label>Email</label><input class="form-control" name="email" type="email" required></div><div class="form-group"><label>Subject</label><input class="form-control" name="subject" required></div><div class="form-group"><label>Message</label><textarea class="form-control" name="message" rows="5" required></textarea></div><button class="btn btn-primary" type="submit">Submit Feedback</button></form></div>`}
function privacy(){main.innerHTML=`<section class="page-hero"><h1>Privacy Policy</h1><p>SkillBridge uses secure authentication and stores only information required to provide learning and career services.</p></section><section class="section"><div class="card"><h2>Data practices</h2><p>Passwords are bcrypt-hashed. API keys remain server-side. We do not sell personal data. Production deployments should publish a complete legal policy and data-retention schedule.</p></div></section>`}
function terms(){main.innerHTML=`<section class="page-hero"><h1>Terms & Conditions</h1><p>Use SkillBridge responsibly and verify external opportunities before applying.</p></section><section class="section"><div class="card"><h2>Platform terms</h2><p>Sample internship listings are for demonstration. SkillBridge does not guarantee employment or certification. External application pages are governed by their own terms.</p></div></section>`}

function login(){
  main.innerHTML=`<div class="auth-wrap"><section class="auth-card"><span class="eyebrow">Student portal</span><h1>Welcome to SkillBridge</h1><div class="auth-tabs"><button class="active" data-auth="login">Login</button><button data-auth="register">Register</button></div><form id="auth-form" novalidate><div id="register-fields" hidden><div class="form-group"><label>Full name</label><input class="form-control" name="name" minlength="2"></div></div><div class="form-group"><label>Email</label><input class="form-control" name="email" type="email" required></div><div class="form-group"><label>Password</label><input class="form-control" name="password" type="password" minlength="6" required></div><div id="auth-error" class="field-error"></div><button class="btn btn-primary" style="width:100%" type="submit">Login</button></form><p style="text-align:center"><a href="#forgot" id="forgot-link">Forgot password?</a> · <a href="#admin" data-route="admin">Admin login</a></p></section></div>`;
}

function dashboard(){
  if(!state.user){route('login');return}
  const enrolled=courseCatalog.filter(c=>state.enrolled.includes(c.id));
  const quizEntries=Object.entries(state.quizResults);
  main.innerHTML=`<section class="dashboard"><div class="dashboard-head"><div><span class="eyebrow">Student dashboard</span><h1>Welcome back, ${escapeHtml(state.user.name||'Student')}!</h1><p>Your courses, completed lessons, quiz scores, progress and certificates.</p></div><button class="btn btn-secondary" id="logout">Logout</button></div><div class="dashboard-grid"><div class="card"><strong>${enrolled.length}</strong><p>Enrolled courses</p></div><div class="card"><strong>${quizEntries.length*4}</strong><p>Completed lessons</p></div><div class="card"><strong>${quizEntries.length}</strong><p>Quiz scores recorded</p></div><div class="card"><strong>${state.saved.length}</strong><p>Saved internships</p></div><div class="card"><strong>${state.applications.length}</strong><p>Applications</p></div></div><div class="grid two"><article class="card"><h2>Continue learning</h2>${enrolled.length?enrolled.slice(0,2).map(c=>`<div style="margin:16px 0"><strong>${c.title}</strong><div class="progress" style="margin-top:8px"><span style="width:${getProgress(c.id)}%"></span></div><p>${getProgress(c.id)}% complete</p></div>`).join(''):'<p>No courses enrolled yet. Explore the course catalog to begin.</p>'}<button class="btn btn-primary" data-route="courses">Explore Courses</button></article><article class="card"><h2>Certificates & achievements</h2>${quizEntries.length?quizEntries.map(([c,r])=>`<p>✓ ${c} quiz — ${Math.round(r.score/r.total*100)}%</p>`).join(''):'<p>Complete a quiz to earn your first achievement.</p>'}<button class="btn btn-secondary" data-route="video-learning">Continue Learning</button></article></div></section>`;
}

function admin(){
  if(!state.user||state.user.role!=='admin'){
    main.innerHTML=`<div class="auth-wrap admin-login-wrap"><section class="auth-card admin-login-card"><span class="eyebrow">Restricted area</span><h1>Administrator login</h1><p>Only authorized administrators can access this dashboard.</p><form id="admin-auth-form"><div class="form-group"><label>Admin email</label><input class="form-control" name="email" type="email" required></div><div class="form-group"><label>Password</label><input class="form-control" name="password" type="password" required></div><div id="admin-error" class="field-error"></div><button class="btn btn-primary" style="width:100%" type="submit">Secure Login</button></form></section></div>`;return;
  }
  main.innerHTML=`<div class="admin-layout"><aside class="admin-nav"><h2>SkillBridge Admin</h2><a class="active" href="#admin">Overview</a><a href="#courses" data-route="courses">Courses</a><a href="#internships" data-route="internships">Internships</a><a href="#home" data-route="home">Exit dashboard</a></aside><section class="admin-main"><div class="dashboard-head"><div><span class="eyebrow">Secure administrator area</span><h1>Dashboard overview</h1></div></div><div class="dashboard-grid"><div class="card"><strong>25,340</strong><p>Registered students</p></div><div class="card"><strong>120+</strong><p>Courses</p></div><div class="card"><strong>500+</strong><p>Internships</p></div><div class="card"><strong>12</strong><p>Pending approvals</p></div></div><div class="grid two"><div class="card"><h3>Courses & videos</h3><p>Add, edit or delete courses and educational YouTube video links.</p><button class="btn btn-primary" data-admin-action="course">Add Course</button><button class="btn btn-secondary" data-admin-action="edit-course">Edit Course</button><button class="btn btn-ghost" data-admin-action="delete-course">Delete Course</button></div><div class="card"><h3>Advertisements</h3><p>Create, update or remove sponsored career advertisements.</p><button class="btn btn-primary" data-admin-action="ad">Add Advertisement</button><button class="btn btn-secondary" data-admin-action="edit-ad">Edit Advertisement</button><button class="btn btn-ghost" data-admin-action="delete-ad">Delete Advertisement</button></div><div class="card"><h3>Internships</h3><p>Add, edit, delete and approve submitted opportunities.</p><button class="btn btn-primary" data-admin-action="internship">Add Listing</button><button class="btn btn-secondary" data-admin-action="edit-internship">Edit Listing</button><button class="btn btn-ghost" data-admin-action="delete-internship">Delete Listing</button><button class="btn btn-secondary" data-admin-action="approve">Approve / Reject</button></div><div class="card"><h3>Quizzes</h3><p>Add, edit or remove topic-specific video quizzes.</p><button class="btn btn-primary" data-admin-action="quiz">Add Quiz</button><button class="btn btn-secondary" data-admin-action="edit-quiz">Edit Quiz</button><button class="btn btn-ghost" data-admin-action="delete-quiz">Delete Quiz</button></div><div class="card"><h3>Students & reports</h3><p>View accounts, manage roles and review website analytics.</p><button class="btn btn-primary" data-admin-action="view">View Students</button><button class="btn btn-secondary" data-admin-action="manage-student">Manage Role</button><button class="btn btn-secondary" data-admin-action="analytics">Analytics</button></div></div></section></div>`;
}

function bindPage(){
  $$('[data-route]').forEach(el=>el.onclick=e=>{e.preventDefault();route(el.dataset.route)});
  bindCourseButtons();
  $$('[data-level]').forEach(el=>el.onclick=()=>{$$('[data-level]').forEach(x=>x.classList.remove('active'));el.classList.add('active');filterCourses()});
  bindInternshipButtons();
  $$('[data-category]').forEach(el=>el.onclick=()=>changeCategory(el.dataset.category));
  $$('[data-question]').forEach(el=>el.onclick=()=>sendChat(el.dataset.question));
  $$('[data-auth]').forEach(el=>el.onclick=()=>authTab(el.dataset.auth));
  $$('[data-admin-action]').forEach(el=>el.onclick=()=>adminAction(el.dataset.adminAction));
  $('#menu-toggle')?.addEventListener('click',()=>{$('#main-nav').classList.toggle('open');document.body.classList.toggle('menu-open')});
  $('#theme-toggle')?.addEventListener('click',toggleTheme);
  $('#course-search')?.addEventListener('input',filterCourses);
  ['internship-search','internship-state','internship-type','internship-pay'].forEach(id=>$('#'+id)?.addEventListener(id==='internship-search'?'input':'change',filterInternships));
  $('#chat-input')?.addEventListener('keydown',e=>{if(e.key==='Enter')sendChat(e.target.value)});
  $('#send-chat')?.addEventListener('click',()=>sendChat($('#chat-input').value));
  $('#chat-fab')?.addEventListener('click',()=>route('assistant'));
  $('#auth-form')?.addEventListener('submit',submitAuth);
  $('#admin-auth-form')?.addEventListener('submit',submitAdminAuth);
  $('#forgot-link')?.addEventListener('click',e=>{e.preventDefault();toast('Password reset instructions are sent when the account exists')});
  $('#contact-form')?.addEventListener('submit',submitContact);
  $('#logout')?.addEventListener('click',()=>{state.user=null;state.token='';localStorage.removeItem('skillbridge_user');localStorage.removeItem('skillbridge_token');route('home');toast('Logged out')});
}

function bindCourseButtons(){
  $$('[data-start-course]').forEach(el=>el.onclick=()=>startCourse(el.dataset.startCourse));
}
function bindInternshipButtons(){
  $$('[data-save]').forEach(el=>el.onclick=()=>saveInternship(Number(el.dataset.save)));
  $$('[data-apply]').forEach(el=>el.onclick=()=>applyInternship(Number(el.dataset.apply)));
}

function startCourse(id){
  const course=courseCatalog.find(c=>c.id===id);if(!course)return;
  if(!state.enrolled.includes(id)){state.enrolled.push(id);localStorage.setItem('skillbridge_enrolled',JSON.stringify(state.enrolled))}
  state.selectedCourse=id;localStorage.setItem('skillbridge_selected_course',id);route('video-learning');toast(`${course.title} added to your learning dashboard`);
}
function changeCategory(category){
  const course=courseCatalog.find(c=>c.category===category)||courseCatalog[0];
  state.selectedCourse=course.id;localStorage.setItem('skillbridge_selected_course',course.id);
  $('#video-frame').src=`https://www.youtube.com/embed/${course.video}`;$('#video-title').textContent=course.title;$('#video-description').textContent=course.description;
  $$('[data-category]').forEach(b=>b.classList.toggle('active',b.dataset.category===category));renderQuiz(category);
}
function saveInternship(id){
  state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];localStorage.setItem('skillbridge_saved',JSON.stringify(state.saved));toast(state.saved.includes(id)?'Internship saved':'Removed from saved internships');render(state.route);
}
function applyInternship(id){
  const i=sampleInternships.find(x=>x.id===id);if(!i)return;
  if(!state.user){toast('Please login before applying');route('login');return}
  state.applications.push({id:i.id,title:i.title,company:i.company,date:new Date().toISOString()});localStorage.setItem('skillbridge_apps',JSON.stringify(state.applications));window.open(i.link,'_blank','noopener');toast('Application saved. Original application page opened.');
}
function authTab(tab){
  $$('.auth-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.auth===tab));$('#register-fields').hidden=tab==='login';$('#auth-form button[type="submit"]').textContent=tab==='login'?'Login':'Create Account';
}
async function submitAuth(e){
  e.preventDefault();const data=new FormData(e.target),tab=$('.auth-tabs button.active').dataset.auth,payload={email:data.get('email'),password:data.get('password'),name:data.get('name')||''};
  const error=$('#auth-error');error.textContent='';
  if(!payload.email||!payload.password||payload.password.length<6){error.textContent='Enter a valid email and a password of at least 6 characters.';return}
  if(tab==='register'&&!payload.name){error.textContent='Enter your full name.';return}
  try{
    const res=await fetch(`/api/auth/${tab}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const json=await res.json();if(!res.ok)throw new Error(json.error||'Authentication failed');
    state.user=json.user;state.token=json.token||'';localStorage.setItem('skillbridge_user',JSON.stringify(state.user));if(state.token)localStorage.setItem('skillbridge_token',state.token);toast(tab==='login'?'Welcome back!':'Account created');route(state.user.role==='admin'?'admin':'dashboard');
  }catch(err){
    if(location.protocol==='file:'||err.message.includes('Failed to fetch')){state.user={name:payload.name||payload.email.split('@')[0],email:payload.email};localStorage.setItem('skillbridge_user',JSON.stringify(state.user));route('dashboard');toast('Demo login active — connect backend for secure authentication')}
    else error.textContent=err.message;
  }
}
async function submitAdminAuth(e){
  e.preventDefault();const data=new FormData(e.target),error=$('#admin-error');error.textContent='';
  try{
    const res=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:data.get('email'),password:data.get('password')})});const json=await res.json();if(!res.ok)throw new Error(json.error||'Login failed');
    if(json.user.role!=='admin')throw new Error('This account does not have administrator access');
    state.user=json.user;state.token=json.token||'';localStorage.setItem('skillbridge_user',JSON.stringify(state.user));localStorage.setItem('skillbridge_token',state.token);toast('Administrator authenticated');route('admin');
  }catch(err){error.textContent=err.message}
}
async function submitContact(e){
  e.preventDefault();const data=Object.fromEntries(new FormData(e.target));
  if(!data.name||!data.email||!data.subject||!data.message){toast('Please complete every field');return}
  try{const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const json=await res.json();if(!res.ok)throw new Error(json.error||'Could not submit');toast('Thank you! Your feedback was submitted')}
  catch(err){toast(location.protocol==='file:'||err.message.includes('Failed to fetch')?'Demo feedback saved locally':err.message)}e.target.reset();
}

async function adminAction(action){
  if(!state.token){toast('Administrator backend session required');return}
  const headers={'Content-Type':'application/json','Authorization':`Bearer ${state.token}`};
  try{
    let res,body;
    if(action==='course'||action==='edit-course'){
      const id=action==='edit-course'?prompt('Course ID to edit'):null;if(action==='edit-course'&&!id)return;const title=prompt('Course title');if(!title)return;
      body={title,category:prompt('Category','Programming'),duration:prompt('Duration','8 weeks'),description:prompt('Description',''),level:prompt('Level','Beginner'),video_url:prompt('YouTube URL or video ID',''),certificate_supported:true};
      res=await fetch(action==='edit-course'?`/api/courses/${id}`:'/api/courses',{method:action==='edit-course'?'PUT':'POST',headers,body:JSON.stringify(body)});
    }else if(action==='delete-course'){
      const id=prompt('Course ID to delete');if(!id)return;res=await fetch(`/api/courses/${id}`,{method:'DELETE',headers});
    }else if(action==='ad'||action==='edit-ad'){
      const id=action==='edit-ad'?prompt('Advertisement ID to edit'):null;if(action==='edit-ad'&&!id)return;
      const title=prompt('Advertisement title');if(!title)return;body={title,description:prompt('Description',''),link:prompt('Destination URL',''),sponsored:true};
      res=await fetch(action==='edit-ad'?`/api/advertisements/${id}`:'/api/advertisements',{method:action==='edit-ad'?'PUT':'POST',headers,body:JSON.stringify(body)});
    }else if(action==='delete-ad'){
      const id=prompt('Advertisement ID to delete');if(!id)return;res=await fetch(`/api/advertisements/${id}`,{method:'DELETE',headers});
    }else if(action==='internship'||action==='edit-internship'){
      const id=action==='edit-internship'?prompt('Internship ID to edit'):null;if(action==='edit-internship'&&!id)return;
      const title=prompt('Internship title');if(!title)return;body={title,company_name:prompt('Company name',''),application_url:prompt('Original application URL',''),description:prompt('Description',''),skills:(prompt('Skills, comma separated','')||'').split(',').map(x=>x.trim()).filter(Boolean),qualification:prompt('Eligibility',''),state:prompt('State',''),city:prompt('City',''),location:prompt('Location',''),duration:prompt('Duration','3 months'),stipend:prompt('Stipend',''),paid:confirm('Is it paid?'),work_type:prompt('Work type','Remote'),deadline:prompt('Deadline (YYYY-MM-DD)','')};
      res=await fetch(action==='edit-internship'?`/api/internships/${id}`:'/api/internships',{method:action==='edit-internship'?'PUT':'POST',headers,body:JSON.stringify(body)});
    }else if(action==='delete-internship'){
      const id=prompt('Internship ID to delete');if(!id)return;res=await fetch(`/api/internships/${id}`,{method:'DELETE',headers});
    }else if(action==='approve'){
      const id=prompt('Internship ID');if(!id)return;const status=prompt('Status: approved or rejected','approved');res=await fetch(`/api/internships/${id}/approval`,{method:'PATCH',headers,body:JSON.stringify({status})});
    }else if(action==='quiz'||action==='edit-quiz'){
      const id=action==='edit-quiz'?prompt('Quiz ID to edit'):null;if(action==='edit-quiz'&&!id)return;
      const title=prompt('Quiz title');if(!title)return;const video_id=prompt('YouTube video ID','rfscVS0vtbw');const questions=prompt('Questions JSON','[]');if(!questions)return;
      body={title,video_id,questions:JSON.parse(questions)};res=await fetch(action==='edit-quiz'?`/api/quizzes/${id}`:'/api/quizzes',{method:action==='edit-quiz'?'PUT':'POST',headers,body:JSON.stringify(body)});
    }else if(action==='delete-quiz'){
      const id=prompt('Quiz ID to delete');if(!id)return;res=await fetch(`/api/quizzes/${id}`,{method:'DELETE',headers});
    }else if(action==='manage-student'){
      const id=prompt('Student ID');if(!id)return;const role=prompt('Role: student or admin','student');res=await fetch(`/api/admin/students/${id}`,{method:'PATCH',headers,body:JSON.stringify({role})});
    }else if(action==='view'){res=await fetch('/api/admin/students',{headers})}
    else{res=await fetch('/api/admin/analytics',{headers})}
    const json=await res.json();if(!res.ok)throw new Error(json.error||'Admin action failed');toast(action==='view'?`Loaded ${json.length} student accounts`:'Admin action completed');
  }catch(err){toast(err.message)}
}
function toggleTheme(){const dark=document.documentElement.dataset.theme==='dark';document.documentElement.dataset.theme=dark?'':'dark';localStorage.setItem('skillbridge_theme',dark?'light':'dark');$('#theme-toggle').textContent=dark?'☾':'☀'}

document.documentElement.dataset.theme=localStorage.getItem('skillbridge_theme')||'';
window.addEventListener('hashchange',setRoute);
setRoute();
