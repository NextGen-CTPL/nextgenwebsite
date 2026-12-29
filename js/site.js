(function(){
"use strict";
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------------- DATA ---------------- */
var CAMPUS=[
 {id:"SOU",img:"sou",name:"Silver Oak University",city:"Ahmedabad",state:"Gujarat",c1:"#2962D3",c2:"#00B7F5",
  badges:["Google collaboration","Gujarat"],
  about:"Home of NextGen’s degrees in collaboration with Google. Eight programmes across engineering, computer applications and management are built with Google, and AWS and Red Hat certifications are integrated into every computing programme.",
  progs:[["B.Tech CSE (AI & ML)","4 yrs","g"],["B.Tech CSE (Cloud Tech & Cyber Security)","4 yrs","g"],["B.Tech (AI & Data Science)","4 yrs","g"],["BCA (AI & ML)","3 yrs","g"],["BCA (Cloud Tech & Cyber Security)","3 yrs","g"],["MCA (AI & ML)","2 yrs","g"],["MCA (Cloud Tech & Cyber Security)","2 yrs","g"],["MBA (Business Analytics & Agentic AI)","2 yrs","g"],["B.Sc. (Clinical Embryology)","3 yrs"],["M.Sc. (Clinical Embryology)","2 yrs"]],
  certs:["Google Cloud","AWS","Red Hat","EXIN","BCS","Neo4j"],
  high:["Degrees in collaboration with Google","AWS and Red Hat integrated in all computing programmes","Google Cloud Skills Boost labs and skill badges","Up to 40% of learning led by industry experts","Physical and virtual labs with 24/7 LMS"]},
 {id:"SMRU",img:"smru",name:"St. Mary’s Rehabilitation University",city:"Hyderabad",state:"Telangana",c1:"#6850BC",c2:"#C90D63",
  badges:["120-acre campus","30+ years"],
  about:"A 120-acre campus near Ramoji Film City, Hyderabad, offering NextGen engineering, computer applications, management and allied health programmes.",
  progs:[["B.Tech · AI & ML","4 yrs"],["B.Tech · Cloud Tech & Information Security","4 yrs"],["B.Tech · Full Stack Development","4 yrs"],["BCA · AI & ML / Full Stack / Computer Applications","3 yrs"],["BCA · Cloud Tech & Cyber Security","3 yrs · AWS"],["BBA / MBA · Digital Marketing","3 / 2 yrs"],["B.Sc / M.Sc Clinical Embryology","3 / 2 yrs"]],
  certs:["EXIN","BCS","AWS Academy","Red Hat Academy","Google Cloud","Neo4j"],
  high:["EXIN training and examination partner for AI, Cloud, InfoSec and Blockchain","BCA Cloud & Cyber Security powered by AWS","Mentorship and placement support","Industry projects, case studies and research"]},
 {id:"VGU",img:"vgu",name:"Vivekananda Global University",city:"Jaipur",state:"Rajasthan",c1:"#C90D63",c2:"#F72585",
  badges:["NAAC A+","Est. 2012"],
  about:"A NAAC A+ university in Jaipur with a 31-acre campus. VGU NextGen runs an Industry 4.0 curriculum across technology, computing, business and media.",
  progs:[["B.Tech","4 yrs"],["M.Tech","2 yrs"],["BCA","3 yrs"],["MCA","2 yrs"],["BBA","3 yrs"],["BJMC / MJMC","3 / 2 yrs"]],
  certs:["EXIN","Google","AWS","Red Hat"],
  high:["NAAC A+ accredited","Industry 4.0 curriculum","31-acre campus in Jaipur","Embedded industry certifications"]},
 {id:"RBU",img:"rbu",name:"Rayat Bahra University",city:"Mohali",state:"Punjab",c1:"#147D83",c2:"#2962D3",
  badges:["Tricity region","Est. 2014"],
  about:"Located on the Chandigarh–Mohali–Ropar highway, RBU NextGen offers industry-focused programmes in AI, cloud computing and information security.",
  progs:[["B.Tech CSE · AI & ML","4 yrs"],["B.Tech CSE · Cloud & Information Security","4 yrs"],["BCA · Artificial Intelligence","3 yrs"],["MBA","2 yrs"]],
  certs:["EXIN","AWS","Red Hat","Google Cloud"],
  high:["Close to Chandigarh","AI, cloud and security specialisations","Hostels, central library and sports facilities","Skill development centre"]},
 {id:"APGSU",name:"AP Goyal Shimla University",city:"Shimla",state:"Himachal Pradesh",c1:"#102D67",c2:"#00B7F5",img:"campus",
  badges:["Himalayan campus","Est. 2012"],
  about:"A hillside campus in Shimla. APGSU NextGen offers engineering and computer applications built on emerging technologies, with training and internships from the first semester.",
  progs:[["B.Tech (NextGen specialisations)","4 yrs"],["BCA (NextGen specialisations)","3 yrs"]],
  certs:["EXIN","AWS","Red Hat","Google Cloud"],
  high:["Training and internships from semester one","Live projects with industry","Separate hostels for boys and girls","Learning in the Himalayas"]},
 {id:"SGC",img:"sgc",name:"Saraswati Group of Colleges",city:"Gharuan, near Chandigarh",state:"Punjab",c1:"#F72585",c2:"#6850BC",
  badges:["Google collaboration","AWS & Red Hat"],
  about:"SGC NextGen offers degrees across engineering, computer applications, management, commerce and hospitality. Computing and analytics programmes run in collaboration with Google or are powered by AWS & Red Hat.",
  progs:[["B.Tech Computer Science & Engineering (CSE)","4 yrs","a"],["B.Tech Artificial Intelligence & Machine Learning","4 yrs","a"],["B.Tech Computer Science & Engineering (CSE)","4 yrs","g"],["B.Tech Artificial Intelligence & Machine Learning","4 yrs","g"],["B.Tech Artificial Intelligence & Machine Learning (Lateral Entry)","3 yrs"],["Bachelor of Computer Applications (BCA)","3 yrs"],["BCA (Certified in AI & Machine Learning)","3 yrs","g"],["BCA (Certified in Cyber Security)","3 yrs","aw"],["BCA (Certified in Cloud Technology)","3 yrs","g"],["BHM","4 yrs"],["BBA","3 yrs"],["BBA (Certified in Business Analytics)","3 yrs","pg"],["B.Com (Hons)","3 yrs"],["MBA (Business Analytics)","2 yrs","g"],["MCA","2 yrs","a"],["MCA","2 yrs","g"],["DHM","Diploma"]],
  certs:["Google Cloud","AWS","Red Hat","EXIN","Neo4j","BCS"],
  high:["Programmes in collaboration with Google","Programmes powered by AWS & Red Hat","Lateral entry into B.Tech AI & ML","Hospitality (BHM, DHM), BBA and B.Com (Hons) options"]},
 {id:"MMG",img:"mmg",name:"MMG University",city:"Mathura",state:"Uttar Pradesh",addr:"NH-2 (Delhi–Mathura Highway), Akbarpur, Mathura – 282406, Uttar Pradesh",c1:"#00B7F5",c2:"#147D83",
  badges:["27-acre campus","Google collaboration"],
  about:"A 27-acre campus on NH-2, the Delhi–Mathura Highway. MMG NextGen offers programmes across engineering, computer applications, management, pharmacy, hospitality, allied health and life sciences, with industry partners for every school.",
  progs:[["B.Tech. Computer Science & Engineering","4 yrs","g"],["B.Tech. CSE – Artificial Intelligence & Machine Learning","4 yrs","g"],["B.Tech. CSE – Data Science","4 yrs","g"],["B.Tech. CSE – Cyber Security","4 yrs","g"],["B.Tech. Electronics & Communication Engineering","4 yrs"],["B.Tech. Civil Engineering","4 yrs"],["BCA","3 yrs","g"],["BCA – Artificial Intelligence & Data Science","3 yrs","g"],["BCA – Artificial Intelligence & Machine Learning","3 yrs","g"],["BCA – Cyber Security","3 yrs","g"],["BCA – Cloud Computing","3 yrs","g"],["BCA – Data Analytics","3 yrs","g"],["MCA – Artificial Intelligence & Machine Learning","2 yrs","g"],["MCA – Data Science & Analytics","2 yrs","g"],["MCA – Cyber Security and Cloud Computing","2 yrs","g"],["D.Pharm","2 yrs","c"],["B.Pharm","4 yrs","c"],["M.Pharm","2 yrs","c"],["BHMCT","4 yrs","h"],["DHMCT","Diploma","h"],["B.Sc. Optometry","4 yrs","c"],["BPT","4.5 yrs","c"],["BOT","4.5 yrs","c"],["B.Sc. Nutrition & Dietetics","3 yrs","c"],["B.Sc. Clinical Embryology & ART","3 yrs","c"],["M.Sc. Clinical Embryology & ART","2 yrs","c"],["B.Sc. Molecular Biology & Biotechnology","3 yrs"],["M.Sc. Molecular Biology & Genetic Engineering","2 yrs"],["B.Sc. Forensic Science","3 yrs"],["M.Sc. Forensic Science","2 yrs"],["BBA – With Specialisations","3 yrs","g"],["MBA – With Dual Specialisation","2 yrs","g"]],
  certs:["Google","McDonald’s","Moon Beverages","Fortune","Crysta IVF","Moon Care"],
  high:["All computing and management programmes in collaboration with Google","Hotel management with McDonald’s, Moon Beverages and Fortune","Embryology, health care and pharmacy programmes powered by Crysta IVF and Moon Care Private Limited","27-acre campus on the Delhi–Mathura Highway"]}
];
/* ---------------- CAMPUS PAGE DETAILS (researched; MMG from NextGen team) ---------------- */
var CINFO={
 SOU:{slug:"sou",est:"2009 · University since 2019",rec:"NAAC Grade A · UGC",size:"Gota, Ahmedabad",
  story:"Silver Oak started in 2009 as the Silver Oak Group of Institutes and became a state private university in 2019. Its campus in Gota, on the Sarkhej–Gandhinagar Highway side of Ahmedabad, brings engineering, computing, management, health sciences and more onto one site.",
  life:["Wi-Fi enabled campus with modern labs and library","Hostels, cafeteria and city bus transport","Indoor and outdoor sports facilities","Auditorium for events and fests"]},
 SMRU:{slug:"smru",est:"Legacy since 1996",rec:"UGC 2(f) recognised",size:"120-acre campus",
  story:"St. Mary’s Rehabilitation University grew from an educational society with close to 30 years in higher and technical education. It is positioned as India’s first university dedicated to rehabilitation sciences and inclusive healthcare, alongside engineering, computing and management.",
  life:["Swimming pool and multi-sports arena","Open auditorium and sensory park","Secure hostels with air-conditioned rooms","Food courts, wellness centre and campus bike rental"]},
 VGU:{slug:"vgu",est:"2012",rec:"NAAC A+ · QS Asia 681–700",size:"About 32-acre campus",
  story:"Vivekananda Global University was set up in 2012 by the Bagaria Education Trust under a Rajasthan state act. The NAAC A+ campus in Jaipur hosts more than 35 departments, and VGU NextGen runs an Industry 4.0 curriculum across technology, computing, business and media.",
  life:["Tech-enabled green campus in Jaipur","Hostels, gym, sports centre and cafeterias","International collaborations","Mentoring with one mentor for every 10 students"]},
 RBU:{slug:"rbu",est:"2014",rec:"NAAC accredited · UGC",size:"Near Chandigarh",
  story:"Rayat Bahra University was established in 2014 by the Rayat Bahra Group under the Rayat-Bahra University Act. Close to Chandigarh in the Mohali region, RBU NextGen focuses on AI, cloud computing and information security.",
  life:["Academic, residential and sports blocks on campus","Modern laboratories and hostels","Easy access to Chandigarh and Ludhiana","Skill development and placement cell"]},
 APGSU:{slug:"apgsu",est:"2012",rec:"UGC recognised",size:"Hillside campus, Shimla",
  story:"AP Goyal Shimla University was founded in 2012 by the A.P. Goyal Charitable Trust. Its campus sits in the Shimla hills on the Mehli–Shoghi bypass road, and APGSU NextGen brings technology courses with training and internships from the first semester.",
  life:["Separate boys’ and girls’ hostels on campus","Computer, electronics and science labs","Sports complex, gym and medical tie-ups","A quiet Himalayan setting for study"]},
 SGC:{slug:"sgc",est:"2004",rec:"AICTE · PCI · INC · NCTE · IKGPTU",size:"About 30-acre campus",
  story:"Saraswati Group of Colleges was founded in 2004 by the Saraswati Professional & Higher Educational Society. On the Chandigarh–Ludhiana highway at Gharuan, SGC runs engineering, computing, management, pharmacy, health and hospitality programmes, with Google and AWS & Red Hat tracks through NextGen.",
  life:["Hostels, library and Wi-Fi campus","Seminar halls and auditorium","Placement cell with corporate partners","Merit and need-based scholarships"]},
 MMG:{slug:"mmg",est:"NextGen campus",rec:"Google · industry partners",size:"27-acre campus",
  story:"MMG NextGen sits on NH-2, the Delhi–Mathura Highway, at Akbarpur near Mathura. The 27-acre campus offers 32 programmes across engineering, computing, management, pharmacy, hospitality, allied health and life sciences, each backed by industry partners.",
  life:["27-acre campus on the Delhi–Mathura Highway","Google collaboration across computing and management","Hotel management with McDonald’s, Moon Beverages and Fortune","Health and pharmacy with Crysta IVF and Moon Care"]}
};
/* ---------------- PROGRAMME FAMILIES (Programmes page) ----------------
   v: [campus, exact programme name, tag]  tag: g Google · a AWS & Red Hat · aw with AWS & Red Hat · pg powered by Google · h hospitality partners · c Crysta IVF & Moon Care
   Curriculum lists are indicative; the awarding university's syllabus applies. */
var SCHOOLS={eng:"Engineering",ca:"Computer Applications",mgmt:"Management & Media",hosp:"Hospitality",pharm:"Pharmacy",health:"Health & Life Sciences"};
var PFAM=[
 {id:"btech-cse",s:"eng",t:"B.Tech Computer Science & Engineering",lvl:"UG",d:"4 years",i:"code",
  sum:"The core computer science degree, with a Google track or an AWS & Red Hat track built in.",
  usp:["Choose a Google track or an AWS & Red Hat track at SGC","Google Agentic AI in every semester","Live projects and internships from year two"],
  core:["Programming in C, Python and Java","Data structures and algorithms","Operating systems and computer networks","Database management systems","Software engineering","Discrete mathematics"],
  fut:["Agentic AI and prompt engineering","Cloud computing on Google Cloud or AWS","DevOps, Linux and containers (Red Hat)","Full stack web development","Cyber security fundamentals"],
  cert:["Google Cloud","AWS Academy","Red Hat Academy"],car:["Software engineer","Cloud engineer","Full stack developer","DevOps engineer"],
  v:[["SGC","B.Tech Computer Science & Engineering (CSE)","a"],["SGC","B.Tech Computer Science & Engineering (CSE)","g"],["MMG","B.Tech. Computer Science & Engineering","g"]]},
 {id:"btech-aiml",s:"eng",t:"B.Tech AI & Machine Learning",lvl:"UG",d:"4 years",i:"chip",
  sum:"Build, train and deploy AI systems, from classic machine learning to agentic AI.",
  usp:["Degrees in collaboration with Google at SOU, SGC and MMG","AWS and Red Hat integrated at SOU","Lateral entry option at SGC"],
  core:["Programming and data structures","Linear algebra, probability and statistics","Machine learning","Deep learning and neural networks","Database systems","Computer networks"],
  fut:["Generative and agentic AI","Natural language processing","Computer vision","MLOps on cloud platforms","Responsible and ethical AI"],
  cert:["Google Cloud","AWS Academy","Red Hat Academy","EXIN AI"],car:["Machine learning engineer","AI engineer","Data scientist","NLP engineer"],
  v:[["SOU","B.Tech CSE (AI & ML)","g"],["SMRU","B.Tech · AI & ML"],["RBU","B.Tech CSE · AI & ML"],["SGC","B.Tech Artificial Intelligence & Machine Learning","a"],["SGC","B.Tech Artificial Intelligence & Machine Learning","g"],["SGC","B.Tech Artificial Intelligence & Machine Learning (Lateral Entry)"],["MMG","B.Tech. CSE – Artificial Intelligence & Machine Learning","g"]]},
 {id:"btech-cloud-cyber",s:"eng",t:"B.Tech Cloud & Cyber Security",lvl:"UG",d:"4 years",i:"shield",
  sum:"Design secure cloud infrastructure and defend systems against modern threats.",
  usp:["Google-collaborated at SOU and MMG","Hands-on security and cloud labs","EXIN information security pathway"],
  core:["Programming and data structures","Operating systems","Computer networks","Cryptography","Database systems","Software engineering"],
  fut:["Cloud architecture and security","Ethical hacking and penetration testing","Security operations and incident response","Zero trust and identity management","Blockchain fundamentals"],
  cert:["Google Cloud","AWS Academy","Red Hat Academy","EXIN Information Security"],car:["Cloud security engineer","Security analyst","Cloud architect","SOC analyst"],
  v:[["SOU","B.Tech CSE (Cloud Tech & Cyber Security)","g"],["SMRU","B.Tech · Cloud Tech & Information Security"],["RBU","B.Tech CSE · Cloud & Information Security"],["MMG","B.Tech. CSE – Cyber Security","g"]]},
 {id:"btech-data",s:"eng",t:"B.Tech AI & Data Science",lvl:"UG",d:"4 years",i:"chart",
  sum:"Turn data into decisions with statistics, machine learning and data engineering.",
  usp:["Google-collaborated at SOU and MMG","Real datasets from industry projects","AWS and Red Hat integrated at SOU"],
  core:["Programming in Python","Statistics and probability","Database systems and SQL","Machine learning","Data structures and algorithms","Data visualisation"],
  fut:["Big data and data engineering","Generative AI for analytics","Cloud data platforms","Business intelligence dashboards","Agentic AI workflows"],
  cert:["Google Cloud","Google Career Certificate: Data Analytics","Neo4j"],car:["Data scientist","Data engineer","Data analyst","BI developer"],
  v:[["SOU","B.Tech (AI & Data Science)","g"],["MMG","B.Tech. CSE – Data Science","g"]]},
 {id:"btech-fullstack",s:"eng",t:"B.Tech Full Stack Development",lvl:"UG",d:"4 years",i:"code",
  sum:"Build complete web and mobile products, front end to back end to cloud.",
  usp:["Project-based learning every semester","Portfolio of shipped apps by graduation","EXIN and AWS pathways"],
  core:["Programming and data structures","Web technologies","Database systems","Operating systems","Software engineering","Computer networks"],
  fut:["Modern JavaScript frameworks","APIs and microservices","Mobile app development","Cloud deployment and DevOps","AI-assisted development"],
  cert:["AWS Academy","EXIN","BCS"],car:["Full stack developer","Front end developer","Back end developer","Mobile developer"],
  v:[["SMRU","B.Tech · Full Stack Development"]]},
 {id:"btech-ece",s:"eng",t:"B.Tech Electronics & Communication Engineering",lvl:"UG",d:"4 years",i:"chip",
  sum:"Electronics, communication and embedded systems for a connected world.",
  usp:["Google Agentic AI integrated in the course","Electronics and embedded labs","Industry projects with live hardware"],
  core:["Electronic devices and circuits","Signals and systems","Digital electronics","Analog and digital communication","Microprocessors and microcontrollers","Electromagnetic theory"],
  fut:["Internet of Things","Embedded systems and robotics","VLSI design","5G and wireless networks","AI at the edge"],
  cert:["Google (AI tools)"],car:["Embedded engineer","IoT engineer","VLSI engineer","Telecom engineer"],
  v:[["MMG","B.Tech. Electronics & Communication Engineering"]]},
 {id:"btech-civil",s:"eng",t:"B.Tech Civil Engineering",lvl:"UG",d:"4 years",i:"hotel",
  sum:"Plan, design and build infrastructure, with digital tools that modern sites use.",
  usp:["Google Agentic AI integrated in the course","Site visits and field training","Design software used in industry"],
  core:["Engineering mechanics","Strength of materials","Surveying","Structural analysis","Geotechnical engineering","Transportation engineering"],
  fut:["Building information modelling (BIM)","Smart and sustainable cities","GIS and remote sensing","Project management tools","AI in construction planning"],
  cert:["Google (AI tools)"],car:["Site engineer","Structural engineer","Planning engineer","Project engineer"],
  v:[["MMG","B.Tech. Civil Engineering"]]},
 {id:"btech-specialisations",s:"eng",t:"B.Tech & M.Tech NextGen Specialisations",lvl:"UG · PG",d:"4 years · 2 years",i:"chip",
  sum:"Engineering degrees with NextGen specialisations in emerging technologies.",
  usp:["Industry 4.0 curriculum at VGU","Training and internships from semester one at APGSU","Embedded industry certifications"],
  core:["Programming and data structures","Engineering mathematics","Computer organisation","Database systems","Computer networks","Software engineering"],
  fut:["AI and machine learning","Cloud computing","Cyber security","Data analytics","IoT"],
  cert:["EXIN","AWS","Red Hat","Google Cloud"],car:["Software engineer","Cloud engineer","Data analyst","Researcher (M.Tech)"],
  v:[["VGU","B.Tech"],["VGU","M.Tech"],["APGSU","B.Tech (NextGen specialisations)"]]},

 {id:"bca-aiml",s:"ca",t:"BCA AI & Machine Learning",lvl:"UG",d:"3 years",i:"chip",
  sum:"A computer applications degree centred on AI, machine learning and data.",
  usp:["Google-collaborated at SOU, SGC and MMG","AI & Data Science variant at MMG","AWS and Red Hat integrated at SOU"],
  core:["Programming in C and Python","Data structures","Database management systems","Operating systems","Web technologies","Mathematics for computing"],
  fut:["Machine learning","Generative and agentic AI","Data analytics with Python","Cloud fundamentals","AI app development"],
  cert:["Google Cloud","Google Career Certificates","AWS Academy","Red Hat Academy"],car:["AI developer","ML engineer (junior)","Data analyst","Software developer"],
  v:[["SOU","BCA (AI & ML)","g"],["SMRU","BCA · AI & ML"],["RBU","BCA · Artificial Intelligence"],["SGC","BCA (Certified in AI & Machine Learning)","g"],["MMG","BCA – Artificial Intelligence & Machine Learning","g"],["MMG","BCA – Artificial Intelligence & Data Science","g"]]},
 {id:"bca-cloud-cyber",s:"ca",t:"BCA Cloud & Cyber Security",lvl:"UG",d:"3 years",i:"cloud",
  sum:"Cloud computing and cyber security skills for the platforms companies run on.",
  usp:["Powered by AWS at SMRU, with AWS & Red Hat at SGC","Google-collaborated at SOU, SGC and MMG","Separate Cloud and Cyber Security tracks at SGC and MMG"],
  core:["Programming and data structures","Operating systems","Computer networks","Database systems","Web technologies","Linux fundamentals"],
  fut:["Cloud platforms (Google Cloud, AWS)","Network and application security","Ethical hacking","DevOps and containers","Cloud cost and governance"],
  cert:["AWS Academy","Red Hat Academy","Google Cloud","EXIN"],car:["Cloud support associate","Security analyst","System administrator","DevOps associate"],
  v:[["SOU","BCA (Cloud Tech & Cyber Security)","g"],["SMRU","BCA · Cloud Tech & Cyber Security (AWS)"],["SGC","BCA (Certified in Cyber Security)","aw"],["SGC","BCA (Certified in Cloud Technology)","g"],["MMG","BCA – Cyber Security","g"],["MMG","BCA – Cloud Computing","g"]]},
 {id:"bca-analytics",s:"ca",t:"BCA Data Analytics",lvl:"UG",d:"3 years",i:"chart",
  sum:"Collect, clean, analyse and present data that businesses act on.",
  usp:["In collaboration with Google","Google Career Certificate pathway","Dashboard portfolio by graduation"],
  core:["Programming in Python","Statistics","Database systems and SQL","Spreadsheet modelling","Web technologies","Business fundamentals"],
  fut:["Data visualisation and BI","Machine learning basics","Generative AI for analysis","Cloud data tools","Storytelling with data"],
  cert:["Google Career Certificate: Data Analytics","Google Cloud"],car:["Data analyst","Business analyst","BI analyst","MIS executive"],
  v:[["MMG","BCA – Data Analytics","g"]]},
 {id:"bca",s:"ca",t:"BCA Computer Applications & Full Stack",lvl:"UG",d:"3 years",i:"code",
  sum:"The broad computer applications degree, with full stack and NextGen specialisation options.",
  usp:["Offered at five NextGen campuses","Full stack variant at SMRU","Google-collaborated at MMG"],
  core:["Programming in C, C++ and Python","Data structures","Database management systems","Operating systems","Computer networks","Software engineering"],
  fut:["Full stack web development","Cloud fundamentals","AI tools for developers","Mobile app development","Cyber security basics"],
  cert:["EXIN","AWS","Google Cloud","BCS"],car:["Software developer","Web developer","IT support engineer","QA engineer"],
  v:[["SMRU","BCA · Full Stack Development"],["SMRU","BCA · Computer Applications"],["VGU","BCA"],["APGSU","BCA (NextGen specialisations)"],["SGC","Bachelor of Computer Applications (BCA)"],["MMG","BCA","g"]]},
 {id:"mca-ai-data",s:"ca",t:"MCA AI, ML & Data Science",lvl:"PG",d:"2 years",i:"chip",
  sum:"A postgraduate path into AI engineering and data science.",
  usp:["Google-collaborated at SOU and MMG","AWS and Red Hat integrated at SOU","Capstone with an industry mentor"],
  core:["Advanced data structures and algorithms","Advanced database systems","Software architecture","Statistics for data science","Research methodology"],
  fut:["Deep learning","Generative and agentic AI","Big data engineering","MLOps on cloud","AI product development"],
  cert:["Google Cloud","AWS Academy","Red Hat Academy","Neo4j"],car:["AI engineer","Data scientist","ML engineer","Analytics consultant"],
  v:[["SOU","MCA (AI & ML)","g"],["VGU","MCA"],["MMG","MCA – Artificial Intelligence & Machine Learning","g"],["MMG","MCA – Data Science & Analytics","g"]]},
 {id:"mca-cloud-cyber",s:"ca",t:"MCA Cloud & Cyber Security",lvl:"PG",d:"2 years",i:"shield",
  sum:"Advanced cloud and security skills, with Google or AWS & Red Hat tracks.",
  usp:["Google-collaborated at SOU and MMG","AWS & Red Hat-powered MCA at SGC","Security labs and capstone"],
  core:["Advanced operating systems","Advanced computer networks","Distributed systems","Software architecture","Research methodology"],
  fut:["Cloud architecture","Cloud-native security","Threat intelligence","DevSecOps","Identity and access management"],
  cert:["Google Cloud","AWS Academy","Red Hat Academy","EXIN Information Security"],car:["Cloud architect","Security engineer","DevSecOps engineer","Cloud consultant"],
  v:[["SOU","MCA (Cloud Tech & Cyber Security)","g"],["SGC","MCA","a"],["SGC","MCA","g"],["MMG","MCA – Cyber Security and Cloud Computing","g"]]},

 {id:"mba-analytics",s:"mgmt",t:"MBA Business Analytics & Agentic AI",lvl:"PG",d:"2 years",i:"chart",
  sum:"Management with analytics and AI at the core, for data-led business roles.",
  usp:["In collaboration with Google at SOU and SGC","Agentic AI for business at SOU","Live business cases and analytics projects"],
  core:["Managerial economics","Financial and management accounting","Marketing management","Organisational behaviour","Operations management","Business statistics"],
  fut:["Business analytics and BI","Agentic AI for business processes","Predictive analytics","Digital transformation","Data-driven decision making"],
  cert:["Google Career Certificates","Google Cloud"],car:["Business analyst","Analytics manager","Product analyst","Consultant"],
  v:[["SOU","MBA (Business Analytics & Agentic AI)","g"],["SGC","MBA (Business Analytics)","g"]]},
 {id:"mba",s:"mgmt",t:"MBA Dual Specialisation & Digital Marketing",lvl:"PG",d:"2 years",i:"mega",
  sum:"Industry-integrated management degrees with dual and digital marketing options.",
  usp:["Dual specialisation, in collaboration with Google at MMG","Digital marketing focus at SMRU","Industry projects and internships"],
  core:["Managerial economics","Accounting for managers","Marketing management","Human resource management","Financial management","Business strategy"],
  fut:["Digital marketing and analytics","AI tools for managers","E-commerce and platforms","Brand management","Entrepreneurship"],
  cert:["Google Career Certificates","Google (AI tools)"],car:["Marketing manager","HR manager","Finance analyst","Operations manager"],
  v:[["MMG","MBA – With Dual Specialisation","g"],["SMRU","MBA · Digital Marketing"],["RBU","MBA"]]},
 {id:"bba",s:"mgmt",t:"BBA Business Administration",lvl:"UG",d:"3 years",i:"mega",
  sum:"Business foundations with analytics, digital marketing and specialisation options.",
  usp:["BBA Business Analytics powered by Google at SGC","Specialisations in collaboration with Google at MMG","Digital marketing BBA at SMRU"],
  core:["Principles of management","Business economics","Financial accounting","Marketing management","Business communication","Business statistics"],
  fut:["Business analytics","Digital marketing","AI tools for business","E-commerce","Entrepreneurship"],
  cert:["Google Career Certificates"],car:["Business executive","Marketing executive","Business analyst","Entrepreneur"],
  v:[["SGC","BBA"],["SGC","BBA (Certified in Business Analytics)","pg"],["SMRU","BBA · Digital Marketing"],["MMG","BBA – With Specialisations","g"],["VGU","BBA"]]},
 {id:"bcom",s:"mgmt",t:"B.Com (Hons)",lvl:"UG",d:"3 years",i:"chart",
  sum:"Commerce, accounting and finance, with digital tools employers expect.",
  usp:["Google Agentic AI integrated in the course","Accounting software skills","Career Development Centre support"],
  core:["Financial accounting","Corporate accounting","Business law","Income tax","Cost accounting","Economics"],
  fut:["Financial analytics","GST and digital compliance","AI in finance","Fintech basics","Spreadsheet modelling"],
  cert:["Google (AI tools)"],car:["Accountant","Tax associate","Finance executive","Banking associate"],
  v:[["SGC","B.Com (Hons)"]]},
 {id:"media",s:"mgmt",t:"BJMC / MJMC Journalism & Mass Communication",lvl:"UG · PG",d:"3 years · 2 years",i:"mega",
  sum:"Journalism, media and communication for print, broadcast and digital.",
  usp:["Industry 4.0 curriculum at VGU","Studio and newsroom practice","Digital media portfolio"],
  core:["Introduction to mass communication","Reporting and editing","Media law and ethics","Broadcast journalism","Advertising and public relations"],
  fut:["Digital and social media","Content creation and video","Data journalism","AI in media","Podcasting"],
  cert:["Google (AI tools)"],car:["Journalist","Content strategist","PR executive","Video producer"],
  v:[["VGU","BJMC"],["VGU","MJMC"]]},

 {id:"hospitality",s:"hosp",t:"Hotel Management & Catering Technology",lvl:"UG · Diploma",d:"4 years · Diploma",i:"hotel",
  sum:"Hospitality careers with real kitchens, front offices and brand partners.",
  usp:["With McDonald’s, Moon Beverages and Fortune at MMG","Industrial training in hotels and brands","Degree and diploma options"],
  core:["Food production","Food and beverage service","Front office operations","Housekeeping","Hotel accounting","Nutrition and hygiene"],
  fut:["Hospitality technology and revenue management","Quick-service restaurant operations","Beverage management","Guest experience design","Digital marketing for hospitality"],
  cert:["McDonald’s","Moon Beverages","Fortune"],car:["Hotel operations executive","Chef","F&B manager","Front office manager"],
  v:[["MMG","BHMCT","h"],["MMG","DHMCT","h"],["SGC","BHM"],["SGC","DHM"]]},

 {id:"pharmacy",s:"pharm",t:"Pharmacy: D.Pharm, B.Pharm, M.Pharm",lvl:"Diploma · UG · PG",d:"2 · 4 · 2 years",i:"pill",
  sum:"Pharmaceutical science from diploma to master’s, with healthcare partners.",
  usp:["Powered by Crysta IVF and Moon Care Private Limited","Diploma, bachelor’s and master’s pathway","Hospital and industry training"],
  core:["Pharmaceutics","Pharmaceutical chemistry","Pharmacology","Pharmacognosy","Human anatomy and physiology","Hospital and clinical pharmacy"],
  fut:["Clinical research","Pharmacovigilance","Regulatory affairs","Digital health and e-pharmacy","Data in drug development"],
  cert:["Crysta IVF","Moon Care"],car:["Pharmacist","Clinical research associate","Drug safety associate","Medical representative"],
  v:[["MMG","D.Pharm","c"],["MMG","B.Pharm","c"],["MMG","M.Pharm","c"]]},

 {id:"embryology",s:"health",t:"Clinical Embryology",lvl:"UG · PG",d:"3 years · 2 years",i:"dna",
  sum:"Reproductive science and IVF lab practice, at three campuses.",
  usp:["Powered by Crysta IVF and Moon Care at MMG (with ART)","Offered at SOU, SMRU and MMG","IVF lab exposure and clinical training"],
  core:["Human anatomy and physiology","Cell and molecular biology","Reproductive biology","Biochemistry","Genetics","Laboratory techniques"],
  fut:["Assisted reproductive technology (ART)","Cryopreservation","Embryo culture and grading","Andrology lab practice","Quality and lab management"],
  cert:["Crysta IVF","Moon Care"],car:["Clinical embryologist","IVF lab technician","Andrologist","Research associate"],
  v:[["SOU","B.Sc. (Clinical Embryology)"],["SOU","M.Sc. (Clinical Embryology)"],["SMRU","B.Sc / M.Sc Clinical Embryology"],["MMG","B.Sc. Clinical Embryology & ART","c"],["MMG","M.Sc. Clinical Embryology & ART","c"]]},
 {id:"allied-health",s:"health",t:"Allied Health: BPT, BOT, Optometry, Nutrition",lvl:"UG",d:"3 to 4.5 years",i:"heart",
  sum:"Physiotherapy, occupational therapy, optometry and nutrition, with clinical partners.",
  usp:["Powered by Crysta IVF and Moon Care","Clinical postings and internships","Four allied health options at one campus"],
  core:["Human anatomy","Physiology","Biochemistry","Pathology","Clinical practice","Research methods"],
  fut:["Tele-rehabilitation and digital health","Sports and lifestyle medicine","Clinical nutrition","Vision technology","Assistive technology"],
  cert:["Crysta IVF","Moon Care"],car:["Physiotherapist","Occupational therapist","Optometrist","Dietitian"],
  v:[["MMG","BPT","c"],["MMG","BOT","c"],["MMG","B.Sc. Optometry","c"],["MMG","B.Sc. Nutrition & Dietetics","c"]]},
 {id:"life-sciences",s:"health",t:"Life & Forensic Sciences",lvl:"UG · PG",d:"3 years · 2 years",i:"eye",
  sum:"Molecular biology, biotechnology, genetic engineering and forensic science.",
  usp:["Bachelor’s to master’s pathway","Laboratory-intensive learning","Google Agentic AI integrated in the course"],
  core:["Cell biology","Biochemistry","Genetics","Microbiology","Instrumentation","Biostatistics"],
  fut:["Genomics and bioinformatics","Genetic engineering","Digital and cyber forensics","DNA profiling","AI in life sciences"],
  cert:["Google (AI tools)"],car:["Research scientist","Forensic analyst","Biotech associate","Lab analyst"],
  v:[["MMG","B.Sc. Molecular Biology & Biotechnology"],["MMG","M.Sc. Molecular Biology & Genetic Engineering"],["MMG","B.Sc. Forensic Science"],["MMG","M.Sc. Forensic Science"]]}
];

var GCD=['btech-cse','btech-aiml','btech-cloud-cyber','btech-data','btech-fullstack','btech-specialisations','bca-aiml','bca-cloud-cyber','bca-analytics','bca','mca-ai-data','mca-cloud-cyber','mba-analytics','mba','bba','bcom'];
var CSLIDES={SOU:[['sou-gate','Silver Oak University main gate'],['sou-blockd','Students outside Block D at Silver Oak University'],['sou-plaza','Campus plaza with the aircraft display at Silver Oak University'],['sou-foodcourt','Food court at Silver Oak University'],['sou-dronelab','Drone lab at Silver Oak University']],SMRU:[['smru-gate','St. Mary’s Rehabilitation University main gate'],['smru-aerial','Aerial view of the St. Mary’s campus among green hills'],['smru-courts','Sports courts and running track at St. Mary’s'],['smru-tennis','Tennis courts in front of a St. Mary’s campus building']],VGU:[['vgu-gate','Vivekananda Global University main gate'],['vgu-aerial','Aerial view of the VGU campus and the Aravalli hills'],['vgu-lawn','Main building and lawns at VGU'],['vgu-block','Academic block at VGU']],APGSU:[['apgsu-aerial','Aerial view of AP Goyal Shimla University on the hillside'],['apgsu-hillside','AP Goyal Shimla University campus with the Himalayan foothills'],['apgsu-snow','AP Goyal Shimla University campus in winter snow'],['apgsu-glass','Glass-fronted academic block at AP Goyal Shimla University'],['apgsu-gate','Main gate of AP Goyal Shimla University']],SGC:[['sgc-redbrick','Red-brick academic blocks and lawns at Saraswati Group of Colleges'],['sgc-aerial','View over the Saraswati Group of Colleges campus'],['sgc-pharmacy','Saraswati College of Pharmacy building'],['sgc-block','Academic block and lawn at Saraswati Group of Colleges']]};
var TAG={g:'In collaboration with Google',a:'Powered by AWS & Red Hat',aw:'With AWS & Red Hat',pg:'Powered by Google',h:'With McDonald’s, Moon Beverages & Fortune',c:'Powered by Crysta IVF & Moon Care'};
var PROGS=[
 {s:"eng",t:"B.Tech CSE",sp:"AI & Machine Learning",d:"4 years",at:["SOU","SMRU","RBU","MMG"],tg:[["g","Google at SOU & MMG"],["a","AWS + Red Hat integrated at SOU"]],i:"chip"},
 {s:"eng",t:"B.Tech CSE",sp:"Cloud Technology & Cyber Security",d:"4 years",at:["SOU","SMRU","RBU"],tg:[["g","Google at SOU"],["a","AWS + Red Hat integrated at SOU"]],i:"shield"},
 {s:"eng",t:"B.Tech",sp:"AI & Data Science",d:"4 years",at:["SOU"],tg:[["g","Google at SOU"],["a","AWS + Red Hat integrated at SOU"]],i:"chart"},
 {s:"eng",t:"B.Tech",sp:"Computer Science & Engineering (CSE)",d:"4 years",at:["SGC","MMG"],tg:[["g","Google at MMG · Google track at SGC"],["a","AWS & Red Hat track at SGC"]],i:"code"},
 {s:"eng",t:"B.Tech",sp:"Artificial Intelligence & Machine Learning",d:"4 years · lateral entry 3 years",at:["SGC"],tg:[["g","Google track at SGC"],["a","AWS & Red Hat track at SGC"]],i:"chip"},
 {s:"eng",t:"B.Tech CSE",sp:"Data Science",d:"4 years",at:["MMG"],tg:[["g","Google at MMG"]],i:"chart"},
 {s:"eng",t:"B.Tech CSE",sp:"Cyber Security",d:"4 years",at:["MMG"],tg:[["g","Google at MMG"]],i:"shield"},
 {s:"eng",t:"B.Tech",sp:"Electronics & Communication Engineering",d:"4 years",at:["MMG"],i:"chip"},
 {s:"eng",t:"B.Tech",sp:"Civil Engineering",d:"4 years",at:["MMG"],i:"hotel"},
 {s:"eng",t:"B.Tech",sp:"Full Stack Development",d:"4 years",at:["SMRU"],i:"code"},
 {s:"eng",t:"B.Tech",sp:"NextGen specialisations",d:"4 years",at:["VGU","APGSU"],i:"chip"},
 {s:"eng",t:"M.Tech",sp:"Emerging technologies",d:"2 years",at:["VGU"],i:"chip"},
 {s:"ca",t:"BCA",sp:"AI & Machine Learning",d:"3 years",at:["SOU","SMRU","RBU","SGC","MMG"],tg:[["g","Google at SOU, SGC & MMG"],["a","AWS + Red Hat integrated at SOU"]],i:"chip"},
 {s:"ca",t:"BCA",sp:"Cloud Technology & Cyber Security",d:"3 years",at:["SOU","SMRU"],tg:[["g","Google at SOU"],["a","AWS + Red Hat integrated at SOU"]],i:"shield"},
 {s:"ca",t:"BCA",sp:"Cloud Technology",d:"3 years",at:["SGC"],tg:[["g","Google at SGC"]],i:"cloud"},
 {s:"ca",t:"BCA",sp:"Cyber Security",d:"3 years",at:["SGC","MMG"],tg:[["g","Google at MMG"],["a","AWS & Red Hat at SGC"]],i:"shield"},
 {s:"ca",t:"BCA",sp:"Full Stack Development",d:"3 years",at:["SMRU"],i:"code"},
 {s:"ca",t:"BCA",sp:"Computer Applications",d:"3 years",at:["SMRU","VGU","APGSU","SGC","MMG"],tg:[["g","Google at MMG"]],i:"code"},
 {s:"ca",t:"BCA",sp:"AI & Data Science",d:"3 years",at:["MMG"],tg:[["g","Google at MMG"]],i:"chart"},
 {s:"ca",t:"BCA",sp:"Cloud Computing",d:"3 years",at:["MMG"],tg:[["g","Google at MMG"]],i:"cloud"},
 {s:"ca",t:"BCA",sp:"Data Analytics",d:"3 years",at:["MMG"],tg:[["g","Google at MMG"]],i:"chart"},
 {s:"ca",t:"MCA",sp:"AI & Machine Learning",d:"2 years",at:["SOU","VGU","MMG"],tg:[["g","Google at SOU & MMG"],["a","AWS + Red Hat integrated at SOU"]],i:"chip"},
 {s:"ca",t:"MCA",sp:"Cloud Technology & Cyber Security",d:"2 years",at:["SOU"],tg:[["g","Google at SOU"],["a","AWS + Red Hat integrated at SOU"]],i:"shield"},
 {s:"ca",t:"MCA",sp:"Computer Applications",d:"2 years",at:["SGC"],tg:[["g","Google track at SGC"],["a","AWS & Red Hat track at SGC"]],i:"code"},
 {s:"ca",t:"MCA",sp:"Data Science & Analytics",d:"2 years",at:["MMG"],tg:[["g","Google at MMG"]],i:"chart"},
 {s:"ca",t:"MCA",sp:"Cyber Security and Cloud Computing",d:"2 years",at:["MMG"],tg:[["g","Google at MMG"]],i:"shield"},
 {s:"mgmt",t:"MBA",sp:"Dual Specialisation",d:"2 years",at:["MMG"],tg:[["g","Google at MMG"]],i:"chart"},
 {s:"mgmt",t:"BBA",sp:"With Specialisations",d:"3 years",at:["MMG"],tg:[["g","Google at MMG"]],i:"mega"},
 {s:"mgmt",t:"MBA",sp:"Business Analytics & Agentic AI",d:"2 years",at:["SOU"],tg:[["g","Google at SOU"]],i:"chart"},
 {s:"mgmt",t:"MBA",sp:"Business Analytics",d:"2 years",at:["SGC"],tg:[["g","Google at SGC"]],i:"chart"},
 {s:"mgmt",t:"MBA",sp:"Digital Marketing",d:"2 years",at:["SMRU"],i:"mega"},
 {s:"mgmt",t:"MBA",sp:"Industry-integrated",d:"2 years",at:["RBU","VGU"],i:"chart"},
 {s:"mgmt",t:"BBA",sp:"Business Analytics",d:"3 years",at:["SGC"],tg:[["g","Powered by Google at SGC"]],i:"chart"},
 {s:"mgmt",t:"BBA",sp:"Digital Marketing",d:"3 years",at:["SMRU"],i:"mega"},
 {s:"mgmt",t:"BBA",sp:"Business Administration",d:"3 years",at:["VGU","SGC"],i:"mega"},
 {s:"mgmt",t:"B.Com (Hons)",sp:"Commerce",d:"3 years",at:["SGC"],i:"chart"},
 {s:"mgmt",t:"BJMC / MJMC",sp:"Journalism & Mass Communication",d:"3 / 2 years",at:["VGU"],i:"mega"},
 {s:"hosp",t:"BHMCT",sp:"Hotel Management & Catering Technology",d:"4 years",at:["MMG"],tg:[["h","McDonald’s, Moon Beverages & Fortune"]],i:"hotel"},
 {s:"hosp",t:"DHMCT",sp:"Diploma in Hotel Management & Catering Technology",d:"Diploma",at:["MMG"],tg:[["h","McDonald’s, Moon Beverages & Fortune"]],i:"hotel"},
 {s:"hosp",t:"BHM",sp:"Hotel Management",d:"4 years",at:["SGC"],i:"hotel"},
 {s:"hosp",t:"DHM",sp:"Diploma in Hotel Management",d:"Diploma",at:["SGC"],i:"hotel"},
 {s:"pharm",t:"D.Pharm",sp:"Diploma in Pharmacy",d:"2 years",at:["MMG"],tg:[["c","Crysta IVF & Moon Care"]],i:"pill"},
 {s:"pharm",t:"B.Pharm",sp:"Bachelor of Pharmacy",d:"4 years",at:["MMG"],tg:[["c","Crysta IVF & Moon Care"]],i:"pill"},
 {s:"pharm",t:"M.Pharm",sp:"Master of Pharmacy",d:"2 years",at:["MMG"],tg:[["c","Crysta IVF & Moon Care"]],i:"pill"},
 {s:"health",t:"B.Sc / M.Sc",sp:"Clinical Embryology & ART",d:"3 / 2 years",at:["MMG"],tg:[["c","Crysta IVF & Moon Care"]],i:"dna"},
 {s:"health",t:"B.Sc",sp:"Optometry",d:"4 years",at:["MMG"],tg:[["c","Crysta IVF & Moon Care"]],i:"eye"},
 {s:"health",t:"BPT",sp:"Physiotherapy",d:"4.5 years",at:["MMG"],tg:[["c","Crysta IVF & Moon Care"]],i:"heart"},
 {s:"health",t:"BOT",sp:"Occupational Therapy",d:"4.5 years",at:["MMG"],tg:[["c","Crysta IVF & Moon Care"]],i:"heart"},
 {s:"health",t:"B.Sc",sp:"Nutrition & Dietetics",d:"3 years",at:["MMG"],tg:[["c","Crysta IVF & Moon Care"]],i:"heart"},
 {s:"health",t:"B.Sc / M.Sc",sp:"Molecular Biology (Biotechnology / Genetic Engineering)",d:"3 / 2 years",at:["MMG"],i:"dna"},
 {s:"health",t:"B.Sc / M.Sc",sp:"Forensic Science",d:"3 / 2 years",at:["MMG"],i:"eye"},
 {s:"health",t:"B.Sc",sp:"Clinical Embryology",d:"3 years",at:["SOU","SMRU"],i:"dna"},
 {s:"health",t:"M.Sc",sp:"Clinical Embryology",d:"2 years",at:["SOU","SMRU"],i:"dna"}
];
var ICON={
 chip:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>',
 shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Z"/><path d="m9 12 2 2 4-4"/></svg>',
 chart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/></svg>',
 code:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/></svg>',
 cloud:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.6 1.5A3.5 3.5 0 0 1 17.5 18H7Z"/></svg>',
 mega:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 10v4l11 5V5L3 10Z"/><path d="M14 8a4 4 0 0 1 0 8M7 15l1 5h3"/></svg>',
 hotel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 21h18M5 21V4h14v17M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/></svg>',
 pill:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="m8.5 8.5 7 7"/></svg>',
 eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
 heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 8 2.9C20 15.4 12 20 12 20Z"/></svg>',
 dna:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 2c0 6 10 6 10 12s-10 6-10 8M17 2c0 6-10 6-10 12M8 6h8M8 18h8"/></svg>'
};
var EDGE=[
 ["Industry Led","Design","Curriculum co-designed with research houses, accreditation bodies and corporates.",'<path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6"/>'],
 ["Programmes on","Emerging Trends","AI, cloud, cybersecurity, data and digital business, updated as industry moves.",'<path d="m3 17 6-6 4 4 8-8M14 7h7v7"/>'],
 ["Globally Recognised","Certification Training","EXIN, BCS, AWS, Red Hat, Google Cloud and Neo4j built into the timetable.",'<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>'],
 ["Learner Centric","Pedagogy","The learner at the centre: personalised portfolios, mentoring and curated content.",'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'],
 ["Eminent","Faculty","Industry practitioners and professors from eminent institutions teach side by side.",'<path d="M2 9l10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>'],
 ["Real Life","Projects","Live projects, case studies and capstones with industry mentors in every year.",'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3M7 9l3 3-3 3M13 15h4"/>'],
 ["Career Development","Centre","Portfolio building, psychometric assessment, mock interviews and placement drives.",'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>'],
 ["International","Immersion Options","Global exposure through immersion programmes and multi-campus events.",'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>']
];
var YEARS=[
 {y:"Year 1",t:"Foundation",c:"#6850BC",cert:"AWS · Google Cloud · Red Hat",b:["Portfolio building begins","Psychometric analysis and profiling","CDC orientation and mock interviews"]},
 {y:"Year 2",t:"Exposure",c:"#C90D63",cert:"EXIN · Google Cloud badges · AWS",b:["First internship","Industry visits","Inter-campus competitions","Industry mentor pairing"]},
 {y:"Year 3",t:"Specialisation",c:"#2962D3",cert:"Neo4j · BCS London · Red Hat advanced",b:["Real-life projects and case studies","Research project or second internship","International immersion option"]},
 {y:"Year 4",t:"Launch",c:"#147D83",cert:"AWS & Google Cloud professional",b:["Capstone with an industry mentor","Startup incubation and guidance","Placement drives through the CDC","Finished career portfolio"]}
];
var FAQ=[
 ["What is NextGen Academy?","NextGen Academy, powered by CTPL.io, partners with private universities to deliver industry-designed degrees. Each programme embeds global certifications, real-life projects, industry-led teaching and career development into the regular degree."],
 ["Which campuses offer NextGen programmes?","NextGen runs at seven partner universities: Silver Oak University (Ahmedabad), St. Mary’s Rehabilitation University (Hyderabad), Vivekananda Global University (Jaipur), Rayat Bahra University (Mohali), AP Goyal Shimla University (Shimla), Saraswati Group of Colleges (Gharuan, Punjab) and MMG University (Mathura, Uttar Pradesh)."],
 ["Who awards my degree?","Your degree is awarded by the partner university you join. NextGen adds the industry curriculum, certifications, projects and career support on top of it."],
 ["Which certifications will I earn?","Depending on your programme and campus, certifications come from EXIN (Netherlands), BCS (London), AWS Academy, Red Hat Academy, Google Cloud, Oracle Academy and Neo4j. They are planned year by year through the course."],
 ["What are the degrees in collaboration with Google?","At SOU NextGen, eight programmes are delivered in collaboration with Google: B.Tech CSE (AI & ML), B.Tech CSE (Cloud Tech & Cyber Security), B.Tech (AI & Data Science), BCA (AI & ML), BCA (Cloud Tech & Cyber Security), MCA (AI & ML), MCA (Cloud Tech & Cyber Security) and MBA (Business Analytics & Agentic AI), with AWS and Red Hat integrated into all computing programmes. At SGC NextGen, B.Tech CSE, B.Tech AI & ML, BCA (AI & ML and Cloud Technology), BBA Business Analytics, MBA Business Analytics and MCA have Google-collaborated options, alongside tracks powered by AWS & Red Hat."],
 ["How do I apply, and are scholarships available?","Fill in the enquiry form on this page and a counsellor will call you. Eligibility, fees and scholarships vary by campus and programme, and your counsellor will share the exact details."]
];
var MQ1=["Amazon","Deloitte","IBM","Microsoft","TCS","Wipro","Infosys","HDFC Bank","Aditya Birla Group","NTPC"];
var MQ2=["Google Cloud","AWS Academy","Red Hat Academy","EXIN <i>Netherlands</i>","BCS <i>London</i>","Neo4j","Google for Education"];
var IMG={sou:"assets/campus-sou.jpg",rbu:"assets/campus-rbu.jpg",sgc:"assets/campus-sgc.jpg",smru:"assets/campus-smru.jpg",vgu:"assets/campus-vgu.jpg",mmg:"assets/campus-mmg.jpg",campus:"assets/campus-apgsu.jpg",vr:"assets/student-vr.jpg",ai:"assets/student-ai.jpg",headset:"assets/vr-headset.jpg",grad:"assets/graduate.jpg"};
var PAGE=document.body.dataset.page||"home",HOME=PAGE==="home";
$$("[data-img]").forEach(function(e){e.src=IMG[e.dataset.img]});$$("[data-bg]").forEach(function(e){e.style.backgroundImage="url("+IMG[e.dataset.bg]+")"});

/* ---------------- NAVBAR ---------------- */
var nb=$('#nb'),tg=$('#tg'),items=$$('.nav__item'),hero=$('#hero');
var desktop=matchMedia('(min-width:1101px)');
function navTone(){
  var y=nb.offsetHeight/2,dark=false;
  $$('[data-nav="dark"]').forEach(function(s){var r=s.getBoundingClientRect();if(r.top<=y&&r.bottom>=y)dark=true});
  if($('#contact')){var e=$('.enq').getBoundingClientRect();}
  nb.classList.toggle('dark',dark);
  nb.classList.remove('tucked');
}
addEventListener('scroll',navTone,{passive:true});addEventListener('resize',navTone);navTone();

var closeT;
function openItem(it){
  items.forEach(function(o){if(o!==it){o.classList.remove('open');var b=$('.nav__link',o);if(b.hasAttribute('aria-expanded'))b.setAttribute('aria-expanded','false')}});
  if(!it)return;
  it.classList.add('open');var b=$('.nav__link',it);if(b.hasAttribute('aria-expanded'))b.setAttribute('aria-expanded','true');
  var m=$('.mega',it);
  if(m&&desktop.matches){var br=b.getBoundingClientRect(),mr=m.getBoundingClientRect();m.style.setProperty('--cx',Math.max(24,Math.min(mr.width-24,br.left+br.width/2-mr.left))+'px')}
}
items.forEach(function(it){
  var b=$('.nav__link',it),m=$('.mega',it);
  it.addEventListener('mouseenter',function(){if(!desktop.matches)return;clearTimeout(closeT);openItem(m?it:null)});
  it.addEventListener('mouseleave',function(){if(!desktop.matches)return;closeT=setTimeout(function(){openItem(null)},140)});
  if(b.tagName==='BUTTON')b.addEventListener('click',function(){var o=it.classList.contains('open');openItem(o?null:it)});
  else if(m)b.addEventListener('click',function(e){
    /* desktop: the label opens its page; touch/mobile: first tap opens the menu, second tap opens the page */
    if(desktop.matches&&matchMedia('(hover:hover)').matches){openItem(null);closeMenu();return}
    if(!it.classList.contains('open')){e.preventDefault();openItem(it)}else{closeMenu()}
  });
  if(m)it.addEventListener('focusin',function(){if(desktop.matches){clearTimeout(closeT);openItem(it)}});
  if(m)$$('a',m).forEach(function(a){a.addEventListener('click',function(){openItem(null);closeMenu()})});
});
// recompute the caret once the mega is visible (its rect is stable after the transition starts)
items.forEach(function(it){it.addEventListener('transitionend',function(){},{passive:true})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){openItem(null);closeMenu()}});
document.addEventListener('click',function(e){if(!nb.contains(e.target))openItem(null)});
function closeMenu(){nb.classList.remove('open');tg.setAttribute('aria-expanded','false');tg.setAttribute('aria-label','Open menu');document.documentElement.style.overflow='';navTone()}
tg.addEventListener('click',function(){
  if(desktop.matches){nb.classList.remove('tucked');$('.nav__link').focus();return}
  var o=!nb.classList.contains('open');nb.classList.toggle('open',o);tg.setAttribute('aria-expanded',o);tg.setAttribute('aria-label',o?'Close menu':'Open menu');
  if(matchMedia('(max-width:700px)').matches)document.documentElement.style.overflow=o?'hidden':'';
  navTone();
});
$$('.nav>.nav__item>a.nav__link').forEach(function(a){if(!a.hasAttribute('aria-controls'))a.addEventListener('click',closeMenu)});

/* campuses mega list + live preview */
var ml=$('#megaCampusList'),cpv=$('#cpv'),colors=['pink','purple','blue','teal','pink','purple','blue'];
CAMPUS.forEach(function(c,i){
  var a=document.createElement('a');a.href='campuses.html#'+CINFO[c.id].slug;
  a.innerHTML='<b>'+c.id+' NextGen</b><span>'+c.name.replace(/(\S+)$/,'<span class="'+colors[i]+'">$1</span>')+'<small>'+c.city+', '+c.state+'</small></span>';
  a.addEventListener('mouseenter',function(){cpv.style.setProperty('--c1',c.c1);cpv.style.setProperty('--c2',c.c2);cpv.innerHTML='<b>'+c.id+'<span>.</span></b><p>'+c.name+', '+c.city+'<br>'+c.progs.length+' NextGen programmes · '+c.badges[0]+'</p><em>View campus →</em>'});
  ml.appendChild(a);
});

$('#fCampusLinks').innerHTML=CAMPUS.map(function(c,i){return'<a href="campuses.html#'+CINFO[c.id].slug+'">'+c.id+' NextGen · '+c.city.split(',')[0]+'</a>'}).join('');

if(HOME){
/* ---------------- HERO: GOOGLE LEARNING ORBIT ---------------- */
var GP=[
 {k:"Cloud",t:"Cloud skills",h:"Google Cloud Skills Boost",c:"#4285F4",p:"Guided labs in real cloud environments across compute, data, AI/ML and security. Earn skill badges and prepare for Google Cloud certifications.",ic:'<path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.6 1.5A3.5 3.5 0 0 1 17.5 18H7Z"/>'},
 {k:"Certify",t:"Career certificates",h:"Google Career Certificates",c:"#34A853",p:"Job-focused certificates in data analytics, UX design, project management and IT support, built for entry-level roles.",ic:'<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>'},
 {k:"Gemini",t:"Gemini & AI",h:"Gemini and AI tools",c:"#A97CF8",p:"Use generative AI responsibly for research, coding and writing, with workshops on prompt writing and AI-assisted development.",ic:'<path d="M12 2c.6 5.4 4.6 9.4 10 10-5.4.6-9.4 4.6-10 10-.6-5.4-4.6-9.4-10-10 5.4-.6 9.4-4.6 10-10Z"/>'},
 {k:"Workspace",t:"Workspace for Education",h:"Google Workspace for Education",c:"#FBBC05",p:"Gmail, Docs, Sheets, Meet, Classroom and Drive for assignments, team projects and everyday collaboration.",ic:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>'},
 {k:"Build",t:"Developer club",h:"Google Developer Club",c:"#EA4335",p:"A student-led community for hackathons, study jams and speaker sessions. Build projects and grow your network.",ic:'<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>'}
];
var cur=0,timer,paused=false,DUR=6500,htabs=$('#htabs'),nodes=$('#nodes'),ocard=$('#ocard'),hwm=$('#hwm'),beam=$('#beam'),orbit=$('#orbit');
var R=0.415; // node orbit radius as a share of the orbit's width
GP.forEach(function(g,i){
  var a=(-90+i*72)*Math.PI/180;
  var n=document.createElement('button');n.className='node';n.type='button';n.style.setProperty('--nc',g.c);
  n.style.setProperty('--x',(50+Math.cos(a)*R*100)+'%');n.style.setProperty('--y',(50+Math.sin(a)*R*100)+'%');
  n.innerHTML='<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+g.ic+'</svg></i>'+g.t;
  n.addEventListener('click',function(){go(i)});nodes.appendChild(n);
  var t=document.createElement('button');t.className='htab';t.setAttribute('role','tab');t.style.setProperty('--tc',g.c);
  t.innerHTML='<i></i><small>0'+(i+1)+'</small><b>'+g.t+'</b>';t.addEventListener('click',function(){go(i)});htabs.appendChild(t);
});
var ctl=document.createElement('div');ctl.className='hctl';
ctl.innerHTML='<button id="hprev" aria-label="Previous"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 2 4 6l4 4"/></svg></button><button id="pause" aria-label="Pause slideshow"></button><button id="hnext" aria-label="Next"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m4 2 4 4-4 4"/></svg></button>';
htabs.appendChild(ctl);
var ICO_P='<svg viewBox="0 0 12 12" fill="currentColor"><rect x="2.5" y="2" width="2.4" height="8"/><rect x="7.1" y="2" width="2.4" height="8"/></svg>',ICO_PL='<svg viewBox="0 0 12 12" fill="currentColor"><path d="M3 1.8 10 6l-7 4.2z"/></svg>';
$('#pause').innerHTML=ICO_P;
function placeBeam(){var w=orbit.clientWidth;beam.style.setProperty('--len',(w*R-w*.12-28)+'px');beam.style.setProperty('--ang',(-90+cur*72)+'deg');beam.style.marginLeft=0;
  var a=(-90+cur*72)*Math.PI/180;beam.style.left='calc(50% + '+Math.cos(a)*w*.12+'px)';beam.style.top='calc(50% + '+Math.sin(a)*w*.12+'px)'}
function go(n){
  cur=(n+GP.length)%GP.length;var g=GP[cur];
  hero.style.setProperty('--ac',g.c);
  $$('.node').forEach(function(x,i){x.classList.toggle('on',i===cur);x.setAttribute('aria-pressed',i===cur)});
  $$('.htab').forEach(function(t,i){t.classList.remove('on','done');void t.offsetWidth;if(i<cur)t.classList.add('done');if(i===cur)t.classList.add('on');t.setAttribute('aria-selected',i===cur)});
  hwm.textContent=g.k;hwm.classList.remove('swap');void hwm.offsetWidth;hwm.classList.add('swap');
  ocard.innerHTML='<div class="sw"><small>0'+(cur+1)+' · '+g.t+'</small><h3>'+g.h+'</h3><p>'+g.p+'</p></div>';
  placeBeam();
  clearTimeout(timer);if(!paused&&!reduce)timer=setTimeout(function(){go(cur+1)},DUR);
}
addEventListener('resize',placeBeam);
$('#hprev').addEventListener('click',function(){go(cur-1)});$('#hnext').addEventListener('click',function(){go(cur+1)});
$('#pause').addEventListener('click',function(){paused=!paused;hero.classList.toggle('paused',paused);this.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow');this.innerHTML=paused?ICO_PL:ICO_P;if(paused)clearTimeout(timer);else go(cur)});
htabs.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){go(cur+1);$$('.htab')[cur].focus()}if(e.key==='ArrowLeft'){go(cur-1);$$('.htab')[cur].focus()}});
orbit.addEventListener('mouseenter',function(){if(!paused){clearTimeout(timer);hero.classList.add('paused')}});
orbit.addEventListener('mouseleave',function(){if(!paused){hero.classList.remove('paused');go(cur)}});
var sx=null;hero.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
hero.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)go(cur+(d<0?1:-1));sx=null},{passive:true});
$$('[data-hs]').forEach(function(a){a.addEventListener('click',function(){setSchool(a.dataset.hs);setCampusFilter('all')})});
$('#hExplore').addEventListener('click',function(){setSchool('all');setCampusFilter('all')});
document.documentElement.style.setProperty('--dur',DUR+'ms');
go(0);

/* ---------------- OWNERSHIP scroll-lit words ---------------- */
var own=$('#own');own.innerHTML=own.textContent.split(' ').map(function(w){return'<span>'+w+'</span> '}).join('');
var words=$$('span',own);
function lit(){var r=own.getBoundingClientRect(),vh=innerHeight,p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));var k=p*words.length;words.forEach(function(w,i){w.style.setProperty('--o',i<k?1:.3)})}
if(!reduce){addEventListener('scroll',lit,{passive:true});lit()}

/* ---------------- CAMPUS EXPLORER ---------------- */
var cxList=$('#cxList'),cxPanel=$('#cxPanel');
CAMPUS.forEach(function(c,i){
  var b=document.createElement('button');b.className='cx__tab';b.setAttribute('role','tab');b.id='cxt'+i;
  b.innerHTML='<b>'+c.id+' NextGen</b><span>'+c.name+'<small>'+c.city+', '+c.state+'</small></span><i></i>';
  b.addEventListener('click',function(){selectCampus(i)});cxList.appendChild(b);
});
function li(a){return a.map(function(x){return'<li>'+x+'</li>'}).join('')}
function degOf(n){if(/^Bachelor of Computer Applications/.test(n))return['BCA'];var head=n.split(/\s[·–(-]\s?|\s\(/)[0].trim();
  if(head.indexOf('/')>-1)return head.split('/').map(function(x){return x.trim().split(' ')[0].replace(/\.$/,'')});
  var w=head.split(' ')[0].replace(/\.$/,'');var sub=n.replace(/^\S+\s*/,'').replace(/^[·–(-]\s*/,'').replace(/\)$/,'');
  if(/^(B|M)\.Sc$/.test(w)&&sub)return[w+' '+sub.replace(/\s*&\s*ART$/,'')];return[w]}
function cxProgs(c){var G={},order=[];c.progs.forEach(function(p){degOf(p[0]).forEach(function(d){if(!G[d]){G[d]={n:0,g:false};order.push(d)}G[d].n++;if(p[2]==='g'||p[2]==='pg')G[d].g=true})});
  ['B.Sc','M.Sc'].forEach(function(pre){var ks=order.filter(function(d){return d.indexOf(pre+' ')===0});if(ks.length>2){var at=order.indexOf(ks[0]),n=0;ks.forEach(function(k){n+=G[k].n;delete G[k]});order=order.filter(function(d){return ks.indexOf(d)<0});order.splice(at,0,pre);G[pre]={n:n,g:false}}});
  var anyG=order.some(function(d){return G[d].g}),slug=(CINFO[c.id]||{}).slug||'';
  return '<div class="cxp"><div class="cxp__h"><h4>NextGen programmes <b>'+c.progs.length+'</b></h4>'+(anyG?'<span class="cxp__gl"><i class="cxp__g">G</i>Degrees in collaboration with Google</span>':'')+'</div>'+
  '<div class="cxd">'+order.map(function(d){return'<span class="cxd__c'+(G[d].g?' is-g':'')+'">'+(G[d].g?'<i class="cxp__g">G</i>':'')+d+(G[d].n>1?'<em>'+G[d].n+'</em>':'')+'</span>'}).join('')+'</div>'+
  '<a class="cxp__all" href="campuses.html#'+slug+'">See all '+c.progs.length+' programmes at '+c.id+' NextGen <span class="arrow">→</span></a></div>'}
function selectCampus(i){
  var c=CAMPUS[i];
  $$('.cx__tab').forEach(function(t,k){t.setAttribute('aria-selected',k===i)});
  cxPanel.setAttribute('aria-labelledby','cxt'+i);
  cxPanel.innerHTML='<div class="swap"><div class="cx__top" style="--c1:'+c.c1+';--c2:'+c.c2+'">'+(c.img?'<div class="ph" style="background-image:url('+IMG[c.img]+')"></div>':'')+
   '<div><div class="cx__code">'+c.id+'<span>.</span></div><p class="cx__name">'+c.id+' NextGen · '+c.name+'</p><p class="cx__loc"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>'+(c.addr||c.city+', '+c.state)+'</p></div>'+
   '<div class="cx__badges">'+c.badges.map(function(x){return'<span>'+x+'</span>'}).join('')+'</div></div>'+
   '<div class="cx__body"><div><h4>About the campus</h4><p class="cx__about">'+c.about+'</p></div>'+
   '<div><h4>Highlights</h4><ul class="ticks">'+li(c.high)+'</ul><h4>Certifications &amp; partners</h4><div class="chips">'+c.certs.map(function(x){return'<span>'+x+'</span>'}).join('')+'</div></div></div>'+cxProgs(c)+
   '<div class="cx__foot"><p>Programme availability can vary by intake. Confirm with your counsellor.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn--dark" href="#programmes" data-fc="'+c.id+'">'+c.id+' programmes</a><a class="btn btn--dark" style="background:#000;color:#fff;border-color:#000" href="#contact" data-ac="'+c.id+'">Apply to '+c.id+' <span class="arrow">→</span></a></div></div></div>';
  $('[data-fc]',cxPanel).addEventListener('click',function(){setCampusFilter(c.id)});

  $('[data-ac]',cxPanel).addEventListener('click',function(){$('#fCampus').value=c.id});
}
selectCampus(0);
// keyboard arrows on the campus tab list
cxList.addEventListener('keydown',function(e){var t=$$('.cx__tab'),i=t.indexOf(document.activeElement);if(i<0)return;if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();t[(i+1)%t.length].focus();selectCampus((i+1)%t.length)}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();t[(i-1+t.length)%t.length].focus();selectCampus((i-1+t.length)%t.length)}});

/* ---------------- PROGRAMMES ---------------- */
var pgrid=$('#pgrid'),school='eng',campus='SOU';
PROGS.forEach(function(p){
  var a=document.createElement('a');a.className='pcard';a.href='#contact';a.dataset.s=p.s;a.dataset.at=p.at.join(' ');
  a.innerHTML='<div class="pcard__head"><span class="pcard__ico">'+ICON[p.i]+'</span><h3>'+p.t+'<em class="'+(['pink','purple','blue','teal'][p.sp.length%4])+'">'+p.sp+'</em></h3></div>'+
    '<div class="meta"><span><b>Duration</b> '+p.d+'</span>'+(p.tg||[]).map(function(x){return'<span class="g" style="color:'+({a:'#C90D63',h:'#B06A00',c:'#147D83'}[x[0]]||'#2962D3')+'">● '+x[1]+'</span>'}).join('')+'</div>'+
    '<div class="pcard__foot"><div class="at">'+p.at.map(function(x){return'<span>'+x+'</span>'}).join('')+'</div><span class="pcard__more">Enquire about this programme <span class="arrow">→</span></span></div>';
  a.addEventListener('click',function(){$('#fProg').value=p.t+' · '+p.sp;if(campus!=='all')$('#fCampus').value=campus});
  pgrid.appendChild(a);
});
var pf=$('#pfilter');
CAMPUS.map(function(c){return c.id}).concat(['all']).forEach(function(id){var b=document.createElement('button');b.className='pf';b.textContent=id==='all'?'All campuses':id;b.dataset.c=id;b.setAttribute('aria-pressed',id==='SOU');b.addEventListener('click',function(){setCampusFilter(id)});pf.appendChild(b)});
function applyP(){var n=0;$$('.pcard').forEach(function(c){var ok=(school==='all'||c.dataset.s===school)&&(campus==='all'||(' '+c.dataset.at+' ').indexOf(' '+campus+' ')>-1);c.classList.toggle('hide',!ok);if(ok)n++});$('#pempty').style.display=n?'none':'block'}
function setSchool(s){school=s;$$('.ptab').forEach(function(t){t.setAttribute('aria-selected',t.dataset.s===s)});applyP()}
function setCampusFilter(id){campus=id;$$('.pf').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.c===id)});applyP()}
applyP();
$$('.ptab').forEach(function(t){t.addEventListener('click',function(){setSchool(t.dataset.s)})});
$$('[data-school]').forEach(function(a){a.addEventListener('click',function(){setSchool(a.dataset.school)})});

/* ---------------- EDGE / YEARS / MARQUEE / FAQ ---------------- */
$('#egrid').innerHTML=EDGE.map(function(e,i){return'<article class="ecard rv"><span class="n">0'+(i+1)+'</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+e[3]+'</svg><h3>'+e[0]+'<b>'+e[1]+'</b></h3><p>'+e[2]+'</p></article>'}).join('');
$('#years').innerHTML=YEARS.map(function(y){return'<article class="yr rv" style="--c:'+y.c+'"><small>'+y.y+'</small><h3>'+y.t+'</h3><h4>Certifications</h4><p style="font-size:12.5px;font-weight:600">'+y.cert+'</p><h4>Milestones</h4><ul>'+li(y.b)+'</ul></article>'}).join('');
function fill(el,arr){var h=arr.map(function(x){return'<span>'+x+'</span>'}).join('');el.innerHTML=h+h+h+h}
fill($('#mq1'),MQ1);fill($('#mq2'),MQ2);
$('#faqList').innerHTML=FAQ.map(function(f,i){return'<div class="faq'+(i===0?' open':'')+'"><button aria-expanded="'+(i===0)+'" aria-controls="fa'+i+'" id="fq'+i+'">'+f[0]+'<i></i></button><div class="faq__a" id="fa'+i+'" role="region" aria-labelledby="fq'+i+'"><div><p>'+f[1]+'</p></div></div></div>'}).join('');
$$('.faq button').forEach(function(b){b.addEventListener('click',function(){var f=b.parentNode,o=!f.classList.contains('open');$$('.faq').forEach(function(x){x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});if(o){f.classList.add('open');b.setAttribute('aria-expanded','true')}})});

/* ---------------- FORM ---------------- */
var fc=$('#fCampus'),fp=$('#fProg');
CAMPUS.forEach(function(c){var o=document.createElement('option');o.value=c.id;o.textContent=c.id+' · '+c.name;fc.appendChild(o)});
PROGS.forEach(function(p){var o=document.createElement('option');o.textContent=p.t+' · '+p.sp;fp.appendChild(o)});
$('#enqForm').addEventListener('submit',function(e){e.preventDefault();var f=e.target,s=$('#status');
  if(!f.name.value.trim()||!f.phone.value.trim()){s.style.color='#C90D63';s.textContent='Please add your name and mobile number.';return}
  if(!$('.consent input',f).checked){s.style.color='#C90D63';s.textContent='Please tick the consent box.';return}
  s.style.color='';s.textContent='Thank you! A NextGen counsellor will call you shortly.';f.reset()});

/* ---------------- ACADEMY panel dot spotlight ---------------- */
var ngp=$('#ngp');
ngp.addEventListener('pointermove',function(e){var r=ngp.getBoundingClientRect();ngp.style.setProperty('--mx',(e.clientX-r.left)+'px');ngp.style.setProperty('--my',(e.clientY-r.top)+'px')});
ngp.addEventListener('pointerleave',function(){ngp.style.setProperty('--mx','-999px')});

/* ---------------- DEEP LINKS: #campus-N and #school-X ---------------- */
function deep(){var h=location.hash,m;
  if((m=/^#campus-(\d+)$/.exec(h))&&CAMPUS[+m[1]]){selectCampus(+m[1]);$('#campuses').scrollIntoView()}
  else if((m=/^#school-([a-z]+)$/.exec(h))){setSchool(m[1]);setCampusFilter('all');$('#programmes').scrollIntoView()}}
addEventListener('hashchange',deep);setTimeout(deep,60);
} /* end HOME */

/* ---------------- ABOUT PAGE ---------------- */
if(PAGE==='about'){
  var an=$('#aNet');
  if(an)an.innerHTML=CAMPUS.map(function(c,i){return'<a class="ucard rv" href="campuses.html#'+CINFO[c.id].slug+'" style="--c1:'+c.c1+';--c2:'+c.c2+'">'+(c.img?'<span class="ucard__ph" style="background-image:url('+IMG[c.img]+')"></span>':'')+'<span class="ucard__top"><b>'+c.id+'<span>.</span></b><em>'+c.badges[0]+'</em></span><span class="ucard__name">'+c.id+' NextGen · '+c.name+'</span><span class="ucard__loc">'+c.city+', '+c.state+'</span><span class="ucard__foot"><span>'+c.progs.length+' programmes</span><span class="ucard__go">Explore <span class="arrow">→</span></span></span></a>'}).join('')+'<a class="ucard ucard--all rv" href="campuses.html#compare"><b>Compare all seven campuses</b><span>Programmes, highlights and partners side by side.</span><span class="ucard__go">Open campus explorer <span class="arrow">→</span></span></a>';
  var ae=$('#aEdge');
  if(ae)ae.innerHTML=EDGE.map(function(e,i){return'<li class="rv"><span class="n">0'+(i+1)+'</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+e[3]+'</svg><div><h3>'+e[0]+' '+e[1]+'</h3><p>'+e[2]+'</p></div></li>'}).join('');
  // sub-nav scrollspy
  var sn=$$('.subnav a'),secs=sn.map(function(a){return $(a.getAttribute('href'))}).filter(Boolean);
  function spy(){var y=innerHeight*.35,cur=null;secs.forEach(function(s){if(s.getBoundingClientRect().top<=y)cur=s.id});
    sn.forEach(function(a){var on=a.getAttribute('href')==='#'+cur;a.classList.toggle('on',on);if(on&&a.scrollIntoView&&window.innerWidth<900){var p=a.parentNode;p.scrollLeft=a.offsetLeft-p.clientWidth/2+a.clientWidth/2}})}
  addEventListener('scroll',spy,{passive:true});spy();
}


/* ---------------- CAMPUSES PAGE ---------------- */
if(PAGE==='campuses'){
  var liC=function(a){return a.map(function(x){return'<li>'+x+'</li>'}).join('')};
  var PIN='<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z"/></svg>';
  function partners(c){var s=[];c.progs.forEach(function(p){if(p[2])s.push(p[2])});var o=[];
    if(s.some(function(x){return x==='g'||x==='pg'}))o.push('Google');if(s.some(function(x){return x==='a'||x==='aw'}))o.push('AWS & Red Hat');
    if(s.indexOf('h')>-1)o.push('McDonald’s · Moon Beverages · Fortune');if(s.indexOf('c')>-1)o.push('Crysta IVF · Moon Care');
    return o.length?o:c.certs.slice(0,3)}
  $('#cJump').innerHTML=CAMPUS.map(function(c){var x=CINFO[c.id];return'<a href="#'+x.slug+'" style="--c1:'+c.c1+'">'+(c.img?'<i style="background-image:url('+IMG[c.img]+')"></i>':'')+'<b>'+c.id+'</b><span>'+c.city.split(',')[0]+'</span></a>'}).join('');
  $('#cSub').innerHTML+=CAMPUS.map(function(c){return'<a href="#'+CINFO[c.id].slug+'">'+c.id+' NextGen</a>'}).join('');
  var BEST={SOU:{b:['B.Tech AI & ML','Cloud & Cyber Security','Clinical Embryology'],u:['Google Collaborated Degrees with AWS & Red Hat in every computing course','Ahmedabad’s tech and start-up hub']},
    SMRU:{b:['BCA Cloud & Cyber Security','B.Tech AI & ML','Clinical Embryology'],u:['India’s first university for rehabilitation sciences','120-acre campus with EXIN training and exams']},
    VGU:{b:['B.Tech AI & ML','Cyber Security','Media & Journalism'],u:['NAAC A+ and QS Asia ranked','Jaipur’s vibrant campus life and fests']},
    RBU:{b:['B.Tech CSE AI & ML','Cloud & Information Security','MBA'],u:['Close to the Mohali IT corridor','EXIN, AWS and Red Hat certification tracks']},
    APGSU:{b:['Cloud & DevOps','B.Tech & BCA specialisations'],u:['Learn in the Himalayan hills of Shimla','Small, focused cohorts in a calm campus']},
    SGC:{b:['Pharmacy & Nursing','Hotel Management','B.Tech & BCA'],u:['17 NextGen programmes, the widest choice','20+ years in the Chandigarh tricity region']},
    MMG:{b:['Hotel Management','Healthcare, Pharmacy & Embryology','MBA & Computing'],u:['Corporate industry-integrated university','Trains with McDonald’s, Fortune, Crysta IVF & Moon Care']}};
  $('#cRows').innerHTML=CAMPUS.map(function(c){var x=CINFO[c.id],B=BEST[c.id]||{b:[],u:[]};return'<tr><td class="c1"><a href="#'+x.slug+'"><span class="c1__img"><img src="'+(CSLIDES[c.id]?'assets/'+CSLIDES[c.id][0][0]+'.jpg':IMG[c.img])+'" alt="" loading="lazy"></span><span><b>'+c.id+' NextGen</b><small>'+c.name+'</small><em>'+PIN+c.city+', '+c.state+'</em></span></a></td><td data-l="Best for"><div class="cbest">'+B.b.map(function(t){return'<span>'+t+'</span>'}).join('')+'</div></td><td data-l="Why choose"><ul class="cusp">'+B.u.map(function(t){return'<li>'+t+'</li>'}).join('')+'</ul></td><td data-l="Programmes" class="cnum"><b class="num">'+c.progs.length+'</b><small>programmes</small></td><td class="cgo"><a class="go" href="#'+x.slug+'">View <span class="arrow">→</span></a></td></tr>'}).join('');
  $('#cProfiles').innerHTML=CAMPUS.map(function(c,i){var x=CINFO[c.id];
    var sl=CSLIDES[c.id];
    var vis='<div class="cvis'+(c.img||sl?' has-img':'')+(sl?' has-slides':'')+'" style="--c1:'+c.c1+';--c2:'+c.c2+'">'+(sl?'<div class="cvis__sl">'+sl.map(function(x,j){return '<img class="cvis__s'+(j?'':' on')+'" src="assets/'+x[0]+'.jpg" alt="'+x[1]+'"'+(j?' loading="lazy"':'')+'>'}).join('')+'</div><div class="cvis__dots" role="tablist" aria-label="'+c.name+' photos">'+sl.map(function(x,j){return '<button type="button" aria-label="Photo '+(j+1)+': '+x[1]+'"'+(j?'':' aria-current="true"')+'></button>'}).join('')+'</div>':(c.img?'<img src="'+IMG[c.img]+'" alt="'+c.name+' campus">':''))+
      '<svg class="cvis__rings" viewBox="0 0 200 200" fill="none" stroke="currentColor" aria-hidden="true"><circle cx="100" cy="100" r="96" stroke-width="1.2"/><circle cx="100" cy="100" r="68" stroke-width="1" stroke-dasharray="4 5"/><circle cx="100" cy="100" r="40" stroke-width="1"/></svg>'+
      '<div class="cvis__in"><span class="cvis__n">0'+(i+1)+' / 0'+CAMPUS.length+'</span><b>'+c.id+'<span>.</span></b><em>'+c.id+' NextGen</em><p>'+PIN+c.city+', '+c.state+'</p></div>'+
      '<ul class="cvis__facts"><li><small>Established</small>'+x.est+'</li><li><small>Recognition</small>'+x.rec+'</li><li><small>Campus</small>'+x.size+'</li></ul></div>';
    var body='<div class="cbody"><h2 class="cbody__t">'+c.id+' NextGen <span>· '+c.name+'</span></h2><p class="cbody__loc">'+PIN+(c.addr||c.city+', '+c.state)+'</p>'+
      '<p class="cbody__story">'+x.story+'</p>'+
      '<div class="cbody__cols"><div><h4>Campus life</h4><ul class="ticks">'+liC(x.life)+'</ul></div><div><h4>NextGen highlights</h4><ul class="ticks">'+liC(c.high)+'</ul></div></div>'+
      '<details class="cprog"'+(c.progs.length<=10?' open':'')+'><summary><span>NextGen programmes at '+c.id+'</span><b>'+c.progs.length+'</b></summary><ul class="prog-list">'+c.progs.map(function(p){return'<li><div>'+p[0]+(TAG[p[2]]?'<em class="gk t-'+p[2]+'">'+TAG[p[2]]+'</em>':'')+'</div><span>'+p[1]+'</span></li>'}).join('')+'</ul></details>'+
      '<div class="chips">'+c.certs.map(function(z){return'<span>'+z+'</span>'}).join('')+'</div>'+
      '<div class="hctas"><a class="btn btn--fill" href="index.html#contact">Apply to '+c.id+' NextGen <span class="arrow">→</span></a><a class="btn btn--dark" href="index.html#campus-'+i+'">See on home page</a></div></div>';
    return'<section class="asec cprof'+(i%2?' cprof--r asec--tint':'')+'" id="'+x.slug+'" aria-label="'+c.id+' NextGen"><div class="cprof__in">'+vis+body+'</div></section>'}).join('');
  var sn2=$$('#cSub a'),secs2=sn2.map(function(a){return $(a.getAttribute('href'))}).filter(Boolean);
  function spy2(){var y=innerHeight*.35,cur=null;secs2.forEach(function(s){if(s.getBoundingClientRect().top<=y)cur=s.id});sn2.forEach(function(a){var on=a.getAttribute('href')==='#'+cur;a.classList.toggle('on',on);if(on){var p=a.parentNode;if(p.scrollWidth>p.clientWidth)p.scrollLeft=a.offsetLeft-p.clientWidth/2+a.clientWidth/2}})}
  addEventListener('scroll',spy2,{passive:true});spy2();
  if(location.hash){var t=$(location.hash);if(t)setTimeout(function(){t.scrollIntoView()},50)}
}

/* ---------------- PROGRAMMES PAGE ---------------- */
if(PAGE==='programmes'){
  var PART={google:{l:'Google',c:'#2962D3'},aws:{l:'AWS & Red Hat',c:'#C90D63'},hosp:{l:'Hospitality partners',c:'#B06A00'},health:{l:'Crysta IVF & Moon Care',c:'#147D83'}};
  var SLUG={};CAMPUS.forEach(function(c){SLUG[c.id]=CINFO[c.id].slug});
  function parts(f){var p={};f.v.forEach(function(v){var t=v[2]||'';if(t==='g'||t==='pg')p.google=1;if(t==='a'||t==='aw'||/AWS/.test(v[1]))p.aws=1;if(t==='h')p.hosp=1;if(t==='c')p.health=1;
    if(v[0]==='SOU'&&(f.s==='eng'||f.s==='ca'))p.aws=1});return Object.keys(p)}
  PFAM.forEach(function(f){f.p=parts(f);f.camps=f.v.map(function(v){return v[0]}).filter(function(x,i,a){return a.indexOf(x)===i});
    f.q=(f.t+' '+f.sum+' '+f.core.join(' ')+' '+f.fut.join(' ')+' '+f.v.map(function(v){return v[1]}).join(' ')+' '+f.car.join(' ')+' '+SCHOOLS[f.s]).toLowerCase()});
  $('#nFam').textContent=PFAM.length;
  $('#nOpt').textContent=CAMPUS.reduce(function(n,c){return n+c.progs.length},0);
  var st={s:'all',c:'all',p:'all',q:''};
  function chips(el,list,key){el.innerHTML=list.map(function(o){return'<button type="button" class="fc" data-v="'+o[0]+'" aria-pressed="'+(st[key]===o[0])+'">'+o[1]+'</button>'}).join('');
    $$('.fc',el).forEach(function(b){b.addEventListener('click',function(){st[key]=b.dataset.v;$$('.fc',el).forEach(function(x){x.setAttribute('aria-pressed',x===b)});draw()})})}
  chips($('#fSchool'),[['all','All schools']].concat(Object.keys(SCHOOLS).map(function(k){return[k,SCHOOLS[k]]})),'s');
  chips($('#fCamp'),[['all','All campuses']].concat(CAMPUS.map(function(c){return[c.id,c.id+' NextGen']})),'c');
  chips($('#fPart'),[['all','Any partner']].concat(Object.keys(PART).map(function(k){return[k,PART[k].l]})),'p');
  $('#fq').addEventListener('input',function(){st.q=this.value.trim().toLowerCase();draw()});
  function pbadges(f){return f.p.map(function(k){return'<span class="pb" style="--c:'+PART[k].c+'">'+PART[k].l+'</span>'}).join('')}
  function draw(){var out='',n=0;
    Object.keys(SCHOOLS).forEach(function(s){
      var fs=PFAM.filter(function(f){return(st.s==='all'||f.s===st.s)&&f.s===s&&(st.c==='all'||f.camps.indexOf(st.c)>-1)&&(st.p==='all'||f.p.indexOf(st.p)>-1)&&(!st.q||f.q.indexOf(st.q)>-1)});
      if(!fs.length)return;n+=fs.length;
      out+='<div class="fgrp"><h3 class="fgrp__t">'+SCHOOLS[s]+' <span>'+fs.length+'</span></h3><div class="fgrid">'+fs.map(function(f){
        return'<a class="fcard" href="programme-'+f.id+'.html"><span class="fcard__h"><span class="pcard__ico">'+ICON[f.i]+'</span><span><b>'+f.t+'</b><small>'+f.lvl+' · '+f.d+'</small></span></span>'+(GCD.indexOf(f.id)>-1?'<span class="fgcd">Google Collaborated Degree</span>':'')+'<span class="fcard__s">'+f.sum+'</span>'+
          (f.p.length?'<span class="fcard__p">'+pbadges(f)+'</span>':'')+'<span class="fcard__f"><span class="at">'+f.camps.map(function(c){return'<span>'+c+'</span>'}).join('')+'</span><span class="fcard__go">View programme <span class="arrow">→</span></span></span></a>'}).join('')+'</div></div>'});
    $('#fList').innerHTML=out;$('#fEmpty').style.display=n?'none':'block';
    $('#fCount').textContent=n+' programme famil'+(n===1?'y':'ies')+' shown';
  }
  draw();
  function route(){var h=location.hash,m;
    if((m=/^#p-([a-z0-9-]+)$/.exec(h)))location.replace('programme-'+m[1]+'.html');
    else if((m=/^#s-([a-z]+)$/.exec(h))&&SCHOOLS[m[1]]){st.s=m[1];$$('#fSchool .fc').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.v===m[1])});draw();$('#finder').scrollIntoView()}}
  addEventListener('hashchange',route);setTimeout(route,60);
  var sn3=$$('.subnav a'),secs3=sn3.map(function(a){return $(a.getAttribute('href'))}).filter(Boolean);
  function spy3(){var y=innerHeight*.35,cur=null;secs3.forEach(function(s){if(s.getBoundingClientRect().top<=y)cur=s.id});sn3.forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+cur)})}
  addEventListener('scroll',spy3,{passive:true});spy3();
}
/* ---------------- PROGRAMME DETAIL PAGES ---------------- */
if(PAGE==='careers'){
  var jfs=$$('.jf'),jobs=$$('.job');
  jfs.forEach(function(b){b.addEventListener('click',function(){var c=b.dataset.c;jfs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});jobs.forEach(function(j){j.hidden=!(c==='all'||j.dataset.c===c)})})});
  $$('.job__apply').forEach(function(b){b.addEventListener('click',function(){var r=$('#jRole');r.value=b.dataset.role;$('#apply').scrollIntoView({behavior:'smooth'});setTimeout(function(){$('#jobForm input[name=name]').focus({preventScroll:true})},600)})});
  $('#jobForm').addEventListener('submit',function(e){e.preventDefault();var f=e.target,s=$('#jStatus');
    if(!f.name.value.trim()||!f.phone.value.trim()||!f.email.value.trim()){s.style.color='#C90D63';s.textContent='Please add your name, mobile number and email.';return}
    if(!f.role.value){s.style.color='#C90D63';s.textContent='Please select a position.';return}
    if(!$('.consent input',f).checked){s.style.color='#C90D63';s.textContent='Please tick the consent box.';return}
    s.style.color='';s.textContent='Thank you! Our talent team will review your profile and get in touch.';f.reset()});
}
if(PAGE==='life'){
  /* ---- gallery: filters, show more, lightbox ---- */
  var grid=$('#galGrid'),gfs=$$('.galf'),gis=$$('.gi'),more=$('#galMore'),LIMIT=12,filt='all',expanded=false;
  function vis(){return gis.filter(function(g){return filt==='all'||g.dataset.c===filt})}
  function layout(){var v=vis();gis.forEach(function(g){g.hidden=v.indexOf(g)<0;g.classList.remove('gi--more')});
    if(!expanded)v.forEach(function(g,i){if(i>=LIMIT)g.classList.add('gi--more')});
    if(more){more.parentNode.hidden=expanded||v.length<=LIMIT;$('#galN').textContent=v.length}}
  gfs.forEach(function(b){b.addEventListener('click',function(){filt=b.dataset.f;gfs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});expanded=false;layout()})});
  if(more)more.addEventListener('click',function(){expanded=true;layout()});
  $$('[data-gf]').forEach(function(a){a.addEventListener('click',function(){var b=$('.galf[data-f="'+a.dataset.gf+'"]');if(b)b.click()})});
  layout();
  var lb=$('#lb'),lbImg=$('#lbImg'),lbT=$('#lbThumbs'),cur=0,set=[],opener=null;
  function show(i){cur=(i+set.length)%set.length;var g=set[cur];lbImg.classList.remove('in');
    lbImg.onload=function(){lbImg.classList.add('in')};lbImg.src=g.dataset.src;lbImg.alt=g.dataset.cap;
    $('#lbCap').textContent=g.dataset.cap;$('#lbCat').textContent=g.dataset.cat;$('#lbCount').textContent=(cur+1)+' / '+set.length;
    $$('button',lbT).forEach(function(t,j){t.setAttribute('aria-current',j===cur?'true':'false');if(j===cur&&t.scrollIntoView)t.scrollIntoView({block:'nearest',inline:'center',behavior:'smooth'})})}
  function openLb(g){set=vis();opener=g;lbT.innerHTML=set.map(function(x,j){return '<button type="button" aria-label="Photo '+(j+1)+': '+x.dataset.cap.replace(/"/g,'&quot;')+'"><img src="'+x.dataset.src+'" alt="" loading="lazy"></button>'}).join('');
    $$('button',lbT).forEach(function(t,j){t.addEventListener('click',function(){show(j)})});
    lb.hidden=false;document.documentElement.classList.add('lb-open');requestAnimationFrame(function(){lb.classList.add('on')});show(set.indexOf(g));$('#lbX').focus()}
  function closeLb(){lb.classList.remove('on');document.documentElement.classList.remove('lb-open');setTimeout(function(){lb.hidden=true},200);if(opener)opener.focus()}
  gis.forEach(function(g){g.addEventListener('click',function(){openLb(g)})});
  $('#lbX').addEventListener('click',closeLb);$('#lbPrev').addEventListener('click',function(){show(cur-1)});$('#lbNext').addEventListener('click',function(){show(cur+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
  document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')closeLb();else if(e.key==='ArrowRight')show(cur+1);else if(e.key==='ArrowLeft')show(cur-1);
    else if(e.key==='Tab'){var f=$$('button',lb).filter(function(x){return x.offsetParent});var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
  var tx=null;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){if(tx===null)return;var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(cur+(d<0?1:-1));tx=null});
  $$('[data-tabs]').forEach(function(ts){var bs=$$('[role=tab]',ts),ps=$$('[role=tabpanel]',ts);
    function sel(i){bs.forEach(function(b,j){b.setAttribute('aria-selected',j===i);b.tabIndex=j===i?0:-1});ps.forEach(function(p,j){p.hidden=j!==i})}
    bs.forEach(function(b,i){b.addEventListener('click',function(){sel(i)});b.addEventListener('keydown',function(ev){var d=ev.key==='ArrowRight'?1:ev.key==='ArrowLeft'?-1:0;if(d){var k=(i+d+bs.length)%bs.length;sel(k);bs[k].focus()}})});sel(0)});
}
if(PAGE==='programme'||PAGE==='certifications'||PAGE==='life'){
  var ytabs=$$('.ytab'),ypans=$$('.ypan');document.documentElement.classList.add('js-tabs');
  function ysel(i){ytabs.forEach(function(t,j){t.setAttribute('aria-selected',j===i);t.tabIndex=j===i?0:-1});ypans.forEach(function(p,j){p.hidden=j!==i})}
  ytabs.forEach(function(t,i){t.addEventListener('click',function(){ysel(i)});t.addEventListener('keydown',function(ev){var d=ev.key==='ArrowRight'?1:ev.key==='ArrowLeft'?-1:0;if(d){var k=(i+d+ytabs.length)%ytabs.length;ysel(k);ytabs[k].focus()}})});
  if(ytabs.length)ysel(0);
  var sn4=$$('.subnav a'),secs4=sn4.map(function(a){return $(a.getAttribute('href'))}).filter(Boolean);
  function spy4(){var y=innerHeight*.35,cur=null;secs4.forEach(function(s){if(s.getBoundingClientRect().top<=y)cur=s.id});sn4.forEach(function(a){var on=a.getAttribute('href')==='#'+cur;a.classList.toggle('on',on);if(on&&a.scrollIntoView&&a.parentNode.scrollWidth>a.parentNode.clientWidth)a.parentNode.scrollTo({left:a.offsetLeft-20,behavior:'smooth'})})}
  addEventListener('scroll',spy4,{passive:true});spy4();
}
/* ---------------- CAMPUS PHOTO SLIDERS ---------------- */
$$('.cvis.has-slides').forEach(function(v){var im=$$('.cvis__s',v),ds=$$('.cvis__dots button',v),k=0,t=null;
  function go(n){k=(n+im.length)%im.length;im.forEach(function(x,j){x.classList.toggle('on',j===k)});ds.forEach(function(d,j){if(j===k)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')})}
  function play(){clearInterval(t);if(!matchMedia('(prefers-reduced-motion: reduce)').matches)t=setInterval(function(){go(k+1)},2200)}
  ds.forEach(function(d,j){d.addEventListener('click',function(){go(j);play()})});
  v.addEventListener('mouseenter',function(){clearInterval(t)});v.addEventListener('mouseleave',play);play()});
/* ---------------- SAME-PAGE LINKS: keep in-page jumps smooth ---------------- */
var here=HOME?'index.html#':PAGE+'.html#';
$$('a[href^="'+here+'"]').forEach(function(a){a.setAttribute('href',a.getAttribute('href').slice(here.length-1))});
$$('.nav__item').forEach(function(it){var b=$('.nav__link',it);if((PAGE==='about'&&/About/.test(b.textContent))||(PAGE==='campuses'&&/Campuses/.test(b.textContent))||((PAGE==='programmes'||PAGE==='programme')&&/Programmes/.test(b.textContent))||(PAGE==='certifications'&&/Certifications/.test(b.textContent))||(PAGE==='life'&&/Student Life/.test(b.textContent))||(PAGE==='people'&&/Faculty/.test(b.textContent))||(PAGE==='careers'&&/Careers/.test(b.textContent)))b.setAttribute('aria-current','page')});

/* ---------------- REVEAL + COUNTERS + WATERMARK PARALLAX ---------------- */
if('IntersectionObserver' in window&&!reduce){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(!x.isIntersecting)return;x.target.classList.add('in');io.unobserve(x.target);
    $$('[data-count]',x.target).forEach(function(d){var to=+d.dataset.count,suf=d.dataset.suffix||'',t0=performance.now();(function step(t){var k=Math.min(1,(t-t0)/1200);d.textContent=Math.round(to*(1-Math.pow(1-k,3)))+suf;if(k<1)requestAnimationFrame(step)})(t0)})})},{threshold:.15});
  $$('.rv').forEach(function(e){io.observe(e)});
}else{$$('.rv').forEach(function(e){e.classList.add('in')})}
var wms=$$('[data-wm]'),fb=$('#fbrand');
if(!reduce)addEventListener('scroll',function(){wms.forEach(function(w){var r=w.parentNode.getBoundingClientRect();w.style.setProperty('--wx',(r.top*-.12)+'px')});var fr=fb.getBoundingClientRect();fb.style.setProperty('--by',Math.max(-40,Math.min(40,(fr.top-innerHeight)*.08))+'px')},{passive:true});
})();
