USE skillbridge;

INSERT INTO courses(title,category,description,level,duration,video_url,certificate_supported,is_published) VALUES
('Python Programming','Programming','Learn Python syntax, automation, APIs and practical programming projects.','Beginner','8 weeks','https://www.youtube.com/watch?v=rfscVS0vtbw',TRUE,TRUE),
('Web Development','Web Development','Build responsive websites using HTML, CSS, JavaScript and React.','Beginner','10 weeks','https://www.youtube.com/watch?v=UB1O30fR-EE',TRUE,TRUE),
('AI & Machine Learning','Artificial Intelligence','Understand machine learning, Python libraries, models and responsible AI.','Intermediate','12 weeks','https://www.youtube.com/watch?v=JMUxmLyrhSk',TRUE,TRUE),
('Data Analytics','Data Science','Analyze data with spreadsheets, SQL, Python and visual dashboards.','Beginner','9 weeks','https://www.youtube.com/watch?v=ua-CiDNNj30',TRUE,TRUE);

INSERT INTO internships(company_name,title,description,skills,qualification,state,city,location,duration,stipend,paid,work_type,application_url,deadline,last_updated,verified,approval_status) VALUES
('CodeCraft India','Python Development Intern','Build backend APIs and contribute to production Python services.',JSON_ARRAY('Python','Django','SQL'),'B.Tech / BCA','Karnataka','Bengaluru','Bengaluru / Remote','3 months','₹15,000/month',TRUE,'Remote','https://internshala.com/',DATE_ADD(CURDATE(),INTERVAL 30 DAY),CURDATE(),TRUE,'approved'),
('GreenGrid Foundation','Data Analytics Intern','Analyze community program data and prepare actionable dashboards.',JSON_ARRAY('Excel','SQL','Power BI'),'B.Sc / B.Com / B.Tech','Maharashtra','Pune','Pune','2 months','₹10,000/month',TRUE,'Office','https://www.linkedin.com/jobs/',DATE_ADD(CURDATE(),INTERVAL 45 DAY),CURDATE(),TRUE,'approved'),
('SkillFirst Labs','Web Development Intern','Create responsive educational interfaces and accessibility improvements.',JSON_ARRAY('HTML','CSS','JavaScript','React'),'Any graduate / fresher','All India','Remote','Remote','4 months','Unpaid certificate',FALSE,'Remote','https://internshala.com/',DATE_ADD(CURDATE(),INTERVAL 60 DAY),CURDATE(),TRUE,'approved');

INSERT INTO quizzes(course_id,title,video_id,questions) VALUES
(1,'Python video knowledge check','rfscVS0vtbw',JSON_ARRAY(
  JSON_OBJECT('q','What is Python primarily known for?','options',JSON_ARRAY('Complex hardware syntax','Readable general-purpose syntax','Only mobile apps','Only database queries'),'answer',1,'explanation','Python emphasizes readable, general-purpose syntax and has a large ecosystem.'),
  JSON_OBJECT('q','Which command displays output?','options',JSON_ARRAY('print()','show()','write()','display()'),'answer',0,'explanation','print() writes a value to standard output.'),
  JSON_OBJECT('q','Which is a Python list?','options',JSON_ARRAY('{1,2}','(1,2)','[1,2]','<1,2>'),'answer',2,'explanation','Square brackets create a list.')
));
