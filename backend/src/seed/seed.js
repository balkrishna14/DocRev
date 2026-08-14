import "dotenv/config";
import { connectDb } from "../config/db.js";
import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import Review from "../models/Review.js";
import Appointment from "../models/Appointment.js";

// Comprehensive realistic specialties and data templates
const specialtiesData = [
  {
    specialty: "Cardiologist",
    expertisePool: [
      "Preventive cardiology",
      "Hypertension & lipid disorders",
      "Heart rhythm & arrhythmia",
      "Coronary artery disease",
      "Echocardiography & Holter",
      "Heart failure management",
      "Post-angioplasty rehab",
      "Adult congenital heart disease",
    ],
    practices: [
      "Sapphire Heart Clinic",
      "Apex Cardio Care Centre",
      "Pulse Cardiac Diagnostics",
      "Vanguard Heart & Vascular",
      "CarePlus Cardiovascular Hub",
      "Metro Cardiology & Echo Clinic",
    ],
    bioTemplates: [
      "Specializes in preventive cardiology, risk stratification, and non-invasive cardiovascular management with an emphasis on lifestyle modification.",
      "Dedicated senior consultant cardiologist focusing on long-term hypertension control, rhythm disorders, and post-procedural cardiac rehabilitation.",
      "Integrates modern diagnostic echocardiography with individualized patient plans for ischemic heart disease and lipid optimization.",
    ],
  },
  {
    specialty: "Dermatologist",
    expertisePool: [
      "Acne & post-acne scarring",
      "Eczema & atopic dermatitis",
      "Psoriasis biologics therapy",
      "Hair loss & trichology",
      "Skin allergy patch testing",
      "Vitiligo & pigmentary disorders",
      "Pediatric dermatology",
      "Dermatosurgery & skin biopsy",
    ],
    practices: [
      "Radiance Clinical Dermatology",
      "DermaCare Aesthetics & Skin Clinic",
      "SkinArtisans Medical Centre",
      "Aura Dermatology & Hair Hub",
      "ClearSkin Institute",
      "EpiDerm Care Clinic",
    ],
    bioTemplates: [
      "Focuses on clinical, evidence-backed dermatology without unnecessary cosmetic upsells, prioritizing long-term skin barrier health.",
      "Consultant dermatologist specializing in chronic autoimmune dermatoses, complex adult acne protocols, and comprehensive hair restoration.",
      "Passionate about pediatric skin conditions, allergy management, and gentle, minimally invasive dermatological care.",
    ],
  },
  {
    specialty: "Neurologist",
    expertisePool: [
      "Chronic migraine & refractory headache",
      "Diabetic & peripheral neuropathy",
      "Epilepsy & seizure disorders",
      "Parkinson’s & movement disorders",
      "Vertigo & vestibular rehabilitation",
      "Stroke recovery & neuro-rehab",
      "Multiple sclerosis protocols",
      "Sleep disorders & restless legs",
    ],
    practices: [
      "Sen Neurological Care & Headache Clinic",
      "NeuroPath Diagnostic Centre",
      "Synapse Brain & Nerve Clinic",
      "Cortex Neurological Institute",
      "NeuroHealth Comprehensive Care",
      "Mind & Nerve Specialty Clinic",
    ],
    bioTemplates: [
      "Offers compassionate, in-depth neurological consultations with a specialized interest in chronic headache journals and neuropathic pain.",
      "Experienced neurologist emphasizing thorough clinical examination, EEG/EMG correlation, and personalized long-term seizure management.",
      "Focuses on geriatric neurology, neurodegenerative care, and non-invasive vertigo management.",
    ],
  },
  {
    specialty: "Pediatrician",
    expertisePool: [
      "Newborn care & lactation counseling",
      "Developmental milestones assessment",
      "Childhood asthma & allergies",
      "Routine immunization & catch-up vaccines",
      "Pediatric infectious diseases",
      "Adolescent growth & nutrition",
      "Childhood obesity management",
      "Behavioral & sleep guidance",
    ],
    practices: [
      "Blossoms Child & Adolescent Clinic",
      "Little Steps Pediatric Centre",
      "TinyCare Children's Clinic",
      "KinderHealth Pediatric Hub",
      "Sprout Pediatric Care",
      "HappyKids Child Wellness",
    ],
    bioTemplates: [
      "Beloved by kids and parents alike, emphasizing gentle bedside manner, rational antibiotic use, and comprehensive growth tracking.",
      "Senior pediatrician with over a decade of experience guiding families through newborn feeding, childhood illnesses, and pediatric asthma.",
      "Dedicated to preventive child health, emotional well-being, and structured immunization roadmaps.",
    ],
  },
  {
    specialty: "Orthopedic Surgeon",
    expertisePool: [
      "Knee & hip joint preservation",
      "Sports ligament & meniscus tears",
      "Shoulder impingement & rotator cuff",
      "Spinal ergonomics & lower back pain",
      "Fracture care & trauma management",
      "Arthroscopic minimally invasive surgery",
      "Osteoporosis & bone mineral density",
      "Pediatric orthopedic evaluations",
    ],
    practices: [
      "Axis Orthopaedics & Sports Rehab",
      "Motion Orthopedic & Joint Centre",
      "Orthocare Bone & Joint Institute",
      "ActiveLife Orthopedics Hub",
      "Precision Joint Care Clinic",
      "Spine & Mobility Specialists",
    ],
    bioTemplates: [
      "Champions a conservative, physiotherapy-first philosophy before recommending surgical intervention for joint and sports injuries.",
      "Specializes in arthroscopic reconstructive surgery and active lifestyle rehabilitation for desk workers and athletes.",
      "Focused on arthritis prevention, cartilage restoration, and ergonomic posture correction for lasting mobility.",
    ],
  },
  {
    specialty: "Gastroenterologist",
    expertisePool: [
      "GERD & acid reflux management",
      "Irritable bowel syndrome (IBS)",
      "Fatty liver & metabolic health",
      "Inflammatory bowel disease (Crohn’s/Colitis)",
      "Diagnostic & therapeutic endoscopy",
      "Celiac disease & food intolerances",
      "Chronic constipation & motility",
      "Hepatobiliary health",
    ],
    practices: [
      "Swaminathan Digestive Health",
      "GastroCare Endoscopy Centre",
      "GutHealth Medical Hub",
      "Digestive Wellness Institute",
      "Premier Liver & Gastro Clinic",
      "Metro GI Diagnostic Hub",
    ],
    bioTemplates: [
      "Focuses on clinical gastroenterology and gut microbiome health, emphasizing dietary modifications alongside targeted medical therapies.",
      "Senior gastroenterologist and therapeutic endoscopist with expertise in liver function optimization and chronic acid reflux.",
      "Passionate about patient education in chronic bowel disorders, preventive colon screenings, and non-invasive liver assessments.",
    ],
  },
  {
    specialty: "Pulmonologist",
    expertisePool: [
      "Adult & pediatric asthma",
      "Persistent post-viral cough",
      "Sleep apnea (OSA) & CPAP therapy",
      "Chronic bronchitis & COPD",
      "Allergic rhinitis & airway allergies",
      "Interstitial lung disease (ILD)",
      "Smoking cessation support",
      "Pulmonary function tests (PFT)",
    ],
    practices: [
      "BreatheWell Pulmonary Centre",
      "AeroCare Respiratory Clinic",
      "PureAir Chest & Sleep Institute",
      "VitalLungs Pulmonary Hub",
      "Zenith Respiratory Health",
      "RespiCare Sleep & Chest Centre",
    ],
    bioTemplates: [
      "Specializes in chronic airway diseases, precise inhaler technique training, and comprehensive home sleep study evaluations.",
      "Consultant chest physician dedicated to untangling complex persistent coughs and environmental allergy triggers.",
      "Offers holistic pulmonary rehabilitation, nocturnal sleep assessments, and evidence-based asthma action plans.",
    ],
  },
  {
    specialty: "General Physician",
    expertisePool: [
      "Adult primary care & acute illness",
      "Seasonal fevers & infectious workups",
      "Hypertension & diabetes monitoring",
      "Annual preventive health audits",
      "Thyroid & cholesterol management",
      "Fatigue & nutritional deficiencies",
      "Vaccinations for adults",
      "Rational prescription stewardship",
    ],
    practices: [
      "The Family Care Collective",
      "HealthFirst Primary Clinic",
      "Community Wellness Hub",
      "PrimeCare Internal Medicine",
      "AllCare Family Health",
      "Vitality Medical Centre",
    ],
    bioTemplates: [
      "Provides thoughtful, unhurried primary care for adults and families, with a strong focus on diagnostic accuracy and prevention.",
      "Family physician dedicated to evidence-based medicine, lifestyle optimization, and clear communication on lab test results.",
      "Known for thorough clinical histories, empathetic counseling, and avoiding polypharmacy.",
    ],
  },
  {
    specialty: "Endocrinologist",
    expertisePool: [
      "Type 1 & Type 2 diabetes management",
      "Continuous glucose monitoring (CGM)",
      "Hashimoto’s & thyroid nodules",
      "PCOS & hormonal metabolic balance",
      "Osteoporosis & bone health",
      "Adrenal & pituitary disorders",
      "Gestational diabetes care",
      "Lipid & metabolic syndrome",
    ],
    practices: [
      "Apex Diabetes & Endocrine Care",
      "Metabolic Wellness Institute",
      "EndoCare Thyroid & Hormone Centre",
      "Hormone Harmony Clinic",
      "GlucoCare Diabetes Hub",
      "Precision Endocrine Clinic",
    ],
    bioTemplates: [
      "Specializes in modern diabetes technology, individualized glycemic targets, and comprehensive metabolic health planning.",
      "Consultant endocrinologist with deep expertise in thyroid ultrasound evaluation and hormonal balance for PCOS.",
      "Dedicated to empowering patients with structured nutritional frameworks and sustainable hormone health strategies.",
    ],
  },
  {
    specialty: "ENT Specialist",
    expertisePool: [
      "Endoscopic sinus surgery (FESS)",
      "Allergic rhinitis & nasal blockage",
      "Tinnitus & hearing evaluations",
      "Vertigo & balance testing",
      "Tonsil & adenoid infections",
      "Voice & vocal cord disorders",
      "Snoring & sleep apnea surgery",
      "Ear drum perforations & microsurgery",
    ],
    practices: [
      "ClearTone ENT & Sinus Centre",
      "Aura ENT & Hearing Institute",
      "Apex Sinus & Voice Clinic",
      "SoundCare Ear & Nose Hub",
      "Metro ENT Surgical Clinic",
      "OtoCare Hearing & Voice Centre",
    ],
    bioTemplates: [
      "Senior ENT surgeon experienced in minimally invasive sinus interventions, voice preservation, and hearing rehabilitation.",
      "Specializes in gentle nasal examinations, allergy-related sinus inflammation, and pediatric ear care.",
      "Focused on rapid relief for acute ear/throat infections and thorough diagnostic workups for inner ear dizziness.",
    ],
  },
  {
    specialty: "Gynecologist",
    expertisePool: [
      "Comprehensive prenatal & antenatal care",
      "PCOS & menstrual irregularities",
      "Fertility counseling & workup",
      "Menopause & hormone transition",
      "Cervical cancer screening & Pap",
      "Minimally invasive laparoscopic care",
      "Adolescent reproductive wellness",
      "Contraception & family planning",
    ],
    practices: [
      "Oasis Women's & Maternal Health",
      "Matrika Care for Women",
      "Femina Holistic Gynecology",
      "Lotus Women's Wellness Hub",
      "CareMaternal Clinic",
      "Grace Gynecology Centre",
    ],
    bioTemplates: [
      "Provides compassionate, supportive care across every phase of womanhood, from adolescence to menopause.",
      "Specialist in high-risk pregnancy monitoring, reproductive endocrinology, and fertility optimization.",
      "Dedicated to open, judgment-free conversations about pelvic wellness, hormonal balance, and preventative screenings.",
    ],
  },
  {
    specialty: "Psychiatrist",
    expertisePool: [
      "Anxiety disorders & panic attacks",
      "Clinical depression & mood balance",
      "Adult ADHD evaluations",
      "Insomnia & sleep rhythm therapy",
      "Stress & burnout counseling",
      "Obsessive-compulsive disorder (OCD)",
      "Bipolar affective disorder care",
      "Supportive psychotherapy integration",
    ],
    practices: [
      "Mindful Compass Mental Health",
      "Serenity Psychiatric Clinic",
      "Insight Behavioral Health Hub",
      "Harmony Mind Institute",
      "Clarity Neuropsychiatry Centre",
      "Equilibrium Mental Wellness",
    ],
    bioTemplates: [
      "Combines modern pharmacological therapy with supportive counseling for anxiety, depression, and adult neurodivergence.",
      "Consultant psychiatrist emphasizing compassionate, stigma-free consultations, sleep hygiene, and evidence-based care.",
      "Specializes in work-related burnout, panic disorder recovery, and long-term emotional resilience.",
    ],
  },
  {
    specialty: "Ophthalmologist",
    expertisePool: [
      "Cataract & micro-incision surgery",
      "Digital eye strain & dry eye therapy",
      "Glaucoma screening & laser care",
      "Diabetic retinopathy evaluations",
      "Refractive errors & LASIK suitability",
      "Corneal health & contact lens care",
      "Pediatric vision screening",
      "Computer vision syndrome protocols",
    ],
    practices: [
      "Iris Advanced Eye Care",
      "ClearVision Ophthalmology Hub",
      "SightCare Eye Institute",
      "Lumina Laser & Eye Centre",
      "Optima Vision Clinic",
      "Focus Eye Hospital",
    ],
    bioTemplates: [
      "Specializes in precision cataract surgery, comprehensive glaucoma management, and dry eye relief for corporate professionals.",
      "Senior eye specialist with expertise in diabetic eye wellness, corneal mapping, and preventive vision protection.",
      "Dedicated to gentle diagnostic examinations and crystal-clear communication on surgical vs. medical eye care.",
    ],
  },
  {
    specialty: "Oncologist",
    expertisePool: [
      "Medical oncology & chemotherapy",
      "Immunotherapy & targeted agents",
      "Cancer screening & early detection",
      "Breast & thoracic oncology",
      "Gastrointestinal cancer care",
      "Cancer pain & palliative support",
      "Genetic cancer risk evaluation",
      "Post-treatment survivorship care",
    ],
    practices: [
      "HopeCare Oncology Institute",
      "Horizon Cancer Care Centre",
      "Aegis Medical Oncology Hub",
      "Compassion Cancer Clinic",
      "Zenith Oncology Group",
      "Beacon Cancer Care",
    ],
    bioTemplates: [
      "Provides cutting-edge precision oncology with an empathetic, multidisciplinary team approach to cancer treatment.",
      "Senior medical oncologist emphasizing personalized targeted therapy, quality of life, and survivor wellness.",
      "Focused on early cancer screening, evidence-based genetic risk assessments, and transparent treatment discussions.",
    ],
  },
  {
    specialty: "Nephrologist",
    expertisePool: [
      "Chronic kidney disease (CKD) staging",
      "Diabetic kidney protection protocols",
      "Glomerulonephritis & proteinuria",
      "Kidney stone medical management",
      "Electrolyte & acid-base disorders",
      "Resistant hypertension evaluation",
      "Hemodialysis care management",
      "Kidney transplant follow-up",
    ],
    practices: [
      "RenalCare Kidney Institute",
      "NephroPlus Health Hub",
      "KidneyCare Specialty Clinic",
      "Apex Renal Diagnostics",
      "VitalNephro Care Centre",
      "Pristine Kidney Wellness",
    ],
    bioTemplates: [
      "Dedicated to early identification of kidney health decline, blood pressure control, and slowing chronic kidney disease progression.",
      "Consultant nephrologist with expertise in diabetic nephropathy, recurrent kidney stone prevention, and metabolic electrolyte care.",
      "Advocates for preventive kidney wellness, hydration protocols, and supportive long-term renal health management.",
    ],
  },
  {
    specialty: "Rheumatologist",
    expertisePool: [
      "Rheumatoid arthritis biologics",
      "Ankylosing spondylitis care",
      "Lupus (SLE) & connective tissue disease",
      "Gout & hyperuricemia protocols",
      "Fibromyalgia & chronic pain",
      "Psoriatic arthritis management",
      "Osteoarthritis joint therapy",
      "Autoimmune bloodwork analysis",
    ],
    practices: [
      "RheumaCare Autoimmune Clinic",
      "JointHarmony Rheumatology Hub",
      "Apex Arthritis & Immunology Centre",
      "ImmunoCare Specialty Clinic",
      "VitalJoints Rheumatology Group",
      "Stiffness & Pain Relief Institute",
    ],
    bioTemplates: [
      "Specializes in autoimmune arthritis and immune-mediated inflammatory conditions with personalized biologic medication strategies.",
      "Consultant rheumatologist dedicated to early diagnosis of joint pain, minimizing joint damage, and restoring quality of life.",
      "Focused on holistic chronic pain management, anti-inflammatory lifestyle guidance, and regular biomarker monitoring.",
    ],
  },
];

const locations = [
  "Indiranagar, Bengaluru",
  "Koramangala, Bengaluru",
  "HSR Layout, Bengaluru",
  "Whitefield, Bengaluru",
  "Jayanagar, Bengaluru",
  "Sadashivanagar, Bengaluru",
  "Malleshwaram, Bengaluru",
  "BTM Layout, Bengaluru",
  "Electronic City, Bengaluru",
  "Frazer Town, Bengaluru",
  "Richmond Town, Bengaluru",
  "Banashankari, Bengaluru",
  "Bellandur, Bengaluru",
  "Marathahalli, Bengaluru",
  "Rajajinagar, Bengaluru",
  "Kalyan Nagar, Bengaluru",
  "Basavanagudi, Bengaluru",
  "Yelahanka, Bengaluru",
  "Hebbal, Bengaluru",
  "JP Nagar, Bengaluru",
];

const doctorNames = [
  { name: "Dr. Ananya Sharma", initials: "AS", gender: "F" },
  { name: "Dr. Rohan Kapoor", initials: "RK", gender: "M" },
  { name: "Dr. Priya Mehta", initials: "PM", gender: "F" },
  { name: "Dr. Sameer Verma", initials: "SV", gender: "M" },
  { name: "Dr. Shalini Mukerji", initials: "SM", gender: "F" },
  { name: "Dr. Vikramaditya Sen", initials: "VS", gender: "M" },
  { name: "Dr. Kavita Nair", initials: "KN", gender: "F" },
  { name: "Dr. Arvind Swaminathan", initials: "AS", gender: "M" },
  { name: "Dr. Nandita Deshmukh", initials: "ND", gender: "F" },
  { name: "Dr. Tariq Siddiqui", initials: "TS", gender: "M" },
  { name: "Dr. Rajeshwari Iyer", initials: "RI", gender: "F" },
  { name: "Dr. Abhinav Kulkarni", initials: "AK", gender: "M" },
  { name: "Dr. Sunita Banerjee", initials: "SB", gender: "F" },
  { name: "Dr. Chirag Patel", initials: "CP", gender: "M" },
  { name: "Dr. Farah Qureshi", initials: "FQ", gender: "F" },
  { name: "Dr. Siddharth Mukherjee", initials: "SM", gender: "M" },
  { name: "Dr. Meenakshi Sundaram", initials: "MS", gender: "F" },
  { name: "Dr. Gautam Singhania", initials: "GS", gender: "M" },
  { name: "Dr. Pooja Hegde", initials: "PH", gender: "F" },
  { name: "Dr. Aditya Nambiar", initials: "AN", gender: "M" },
  { name: "Dr. Deepa Natarajan", initials: "DN", gender: "F" },
  { name: "Dr. Manoj Prabhakar", initials: "MP", gender: "M" },
  { name: "Dr. Ritu Chawla", initials: "RC", gender: "F" },
  { name: "Dr. Harish Venkatesh", initials: "HV", gender: "M" },
  { name: "Dr. Lavanya Murthy", initials: "LM", gender: "F" },
  { name: "Dr. Prateek Bansal", initials: "PB", gender: "M" },
  { name: "Dr. Anupama Bhattacharya", initials: "AB", gender: "F" },
  { name: "Dr. Suresh Chandran", initials: "SC", gender: "M" },
  { name: "Dr. Gayatri Ranganathan", initials: "GR", gender: "F" },
  { name: "Dr. Vivek Wadhwa", initials: "VW", gender: "M" },
  { name: "Dr. Archana Kadam", initials: "AK", gender: "F" },
  { name: "Dr. Nitin Saxena", initials: "NS", gender: "M" },
  { name: "Dr. Shweta Rastogi", initials: "SR", gender: "F" },
  { name: "Dr. Rahul Bhatt", initials: "RB", gender: "M" },
  { name: "Dr. Sneha Alva", initials: "SA", gender: "F" },
  { name: "Dr. Tanmay Joshi", initials: "TJ", gender: "M" },
  { name: "Dr. Pallavi Godbole", initials: "PG", gender: "F" },
  { name: "Dr. Ashish Merchant", initials: "AM", gender: "M" },
  { name: "Dr. Divya Balasubramanian", initials: "DB", gender: "F" },
  { name: "Dr. Kunal Somani", initials: "KS", gender: "M" },
  { name: "Dr. Radhika Srinivasan", initials: "RS", gender: "F" },
  { name: "Dr. Varun Pai", initials: "VP", gender: "M" },
  { name: "Dr. Preeti Deshpande", initials: "PD", gender: "F" },
  { name: "Dr. Alok Agrawal", initials: "AA", gender: "M" },
  { name: "Dr. Vandana Sethi", initials: "VS", gender: "F" },
  { name: "Dr. Sandeep Rao", initials: "SR", gender: "M" },
  { name: "Dr. Malini Ganguly", initials: "MG", gender: "F" },
  { name: "Dr. Hemant Bhargava", initials: "HB", gender: "M" },
  { name: "Dr. Shilpa Shetty", initials: "SS", gender: "F" },
  { name: "Dr. Raghavendra Bhat", initials: "RB", gender: "M" },
  { name: "Dr. Neha Mittal", initials: "NM", gender: "F" },
  { name: "Dr. Chetan Mahajan", initials: "CM", gender: "M" },
  { name: "Dr. Uma Maheshwari", initials: "UM", gender: "F" },
  { name: "Dr. Karthik Rajagopal", initials: "KR", gender: "M" },
  { name: "Dr. Rashmi Nayak", initials: "RN", gender: "F" },
  { name: "Dr. Tarun Grover", initials: "TG", gender: "M" },
  { name: "Dr. Jyoti Varma", initials: "JV", gender: "F" },
  { name: "Dr. Saurabh Pandey", initials: "SP", gender: "M" },
  { name: "Dr. Ishita Roy", initials: "IR", gender: "F" },
  { name: "Dr. Naveen Krishna", initials: "NK", gender: "M" },
  { name: "Dr. Manisha Kulkarni", initials: "MK", gender: "F" },
  { name: "Dr. Brijesh Mishra", initials: "BM", gender: "M" },
  { name: "Dr. Aparna Dixit", initials: "AD", gender: "F" },
  { name: "Dr. Shashi Shekhar", initials: "SS", gender: "M" },
  { name: "Dr. Smita Prabhu", initials: "SP", gender: "F" },
  { name: "Dr. Deepak Gopinath", initials: "DG", gender: "M" },
  { name: "Dr. Revathi Menon", initials: "RM", gender: "F" },
  { name: "Dr. Jayant Patil", initials: "JP", gender: "M" },
  { name: "Dr. Rohini Sastry", initials: "RS", gender: "F" },
  { name: "Dr. Prashant Varma", initials: "PV", gender: "M" },
  { name: "Dr. Namrata Kaul", initials: "NK", gender: "F" },
  { name: "Dr. Sunil Khurana", initials: "SK", gender: "M" },
  { name: "Dr. Vinita Mathur", initials: "VM", gender: "F" },
  { name: "Dr. Anand Ramaswamy", initials: "AR", gender: "M" },
  { name: "Dr. Anuradha Ganesan", initials: "AG", gender: "F" },
  { name: "Dr. Mohit Narang", initials: "MN", gender: "M" },
  { name: "Dr. Kalpana Reddy", initials: "KR", gender: "F" },
  { name: "Dr. Rajesh Goel", initials: "RG", gender: "M" },
  { name: "Dr. Vasudha Kamath", initials: "VK", gender: "F" },
  { name: "Dr. Vinay Kumar", initials: "VK", gender: "M" },
  { name: "Dr. Shalini Prasad", initials: "SP", gender: "F" },
  { name: "Dr. Amit Talwar", initials: "AT", gender: "M" },
  { name: "Dr. Bina Sukumaran", initials: "BS", gender: "F" },
  { name: "Dr. Rakesh Shenoy", initials: "RS", gender: "M" },
  { name: "Dr. Tara Cherian", initials: "TC", gender: "F" },
  { name: "Dr. Vijay Anand", initials: "VA", gender: "M" },
  { name: "Dr. Soumya Kurup", initials: "SK", gender: "F" },
  { name: "Dr. Piyush Gupta", initials: "PG", gender: "M" },
  { name: "Dr. Madhavi Latha", initials: "ML", gender: "F" },
  { name: "Dr. Sanjay Roy", initials: "SR", gender: "M" },
  { name: "Dr. Sarita Nair", initials: "SN", gender: "F" },
  { name: "Dr. Ashok Sengupta", initials: "AS", gender: "M" },
  { name: "Dr. Nivedita Das", initials: "ND", gender: "F" },
  { name: "Dr. Gurpreet Singh", initials: "GS", gender: "M" },
  { name: "Dr. Harini Raghavan", initials: "HR", gender: "F" },
  { name: "Dr. Manish Choudhary", initials: "MC", gender: "M" },
  { name: "Dr. Jayshree Pillai", initials: "JP", gender: "F" },
  { name: "Dr. Ramanathan Sundar", initials: "RS", gender: "M" },
  { name: "Dr. Sunayana Sen", initials: "SS", gender: "F" },
  { name: "Dr. Yashwant Bhonsle", initials: "YB", gender: "M" },
  { name: "Dr. Meenal Apte", initials: "MA", gender: "F" },
  { name: "Dr. Bharat Subramanian", initials: "BS", gender: "M" },
  { name: "Dr. Leela Krishnan", initials: "LK", gender: "F" },
  { name: "Dr. Jagdish Advani", initials: "JA", gender: "M" },
  { name: "Dr. Anamika Ghosh", initials: "AG", gender: "F" },
  { name: "Dr. Srikant Iyer", initials: "SI", gender: "M" },
  { name: "Dr. Usha Venkataraman", initials: "UV", gender: "F" },
  { name: "Dr. Kalyan Srinivas", initials: "KS", gender: "M" },
  { name: "Dr. Maya Somayaji", initials: "MS", gender: "F" },
  { name: "Dr. Tushar Desai", initials: "TD", gender: "M" },
  { name: "Dr. Payal Agarwal", initials: "PA", gender: "F" },
  { name: "Dr. Devendra Rathore", initials: "DR", gender: "M" },
  { name: "Dr. Shilpa Karkera", initials: "SK", gender: "F" },
  { name: "Dr. Omkar Sathe", initials: "OS", gender: "M" },
  { name: "Dr. Vidya Shankar", initials: "VS", gender: "F" },
  { name: "Dr. Bhaskar Rao", initials: "BR", gender: "M" },
  { name: "Dr. Devika Rao", initials: "DR", gender: "F" },
  { name: "Dr. Arjun Khanna", initials: "AK", gender: "M" },
  { name: "Dr. Siddharth Menon", initials: "SM", gender: "M" },
  { name: "Dr. Ayesha Fatima", initials: "AF", gender: "F" },
];

const medicalSchools = [
  "AIIMS New Delhi",
  "CMC Vellore",
  "PGIMER Chandigarh",
  "NIMHANS Bengaluru",
  "St. John’s Medical College Bengaluru",
  "Bangalore Medical College (BMCRI)",
  "Kasturba Medical College Manipal",
  "JIPMER Puducherry",
  "Madras Medical College",
  "King Edward Memorial (KEM) Hospital Mumbai",
  "Grant Medical College Mumbai",
  "Stanley Medical College Chennai",
  "Sanjay Gandhi PGIMS Lucknow",
];

const reviewTitlesAndTexts = [
  {
    title: "Exceptionally thorough and calming presence",
    text: "Took ample time to review my history, explained every lab parameter patiently, and made sure I understood my care roadmap before leaving the room.",
    rating: 5,
    tags: ["Thorough", "Clear explanations", "Unhurried"],
  },
  {
    title: "Practical guidance and zero unnecessary tests",
    text: "I really appreciated that the doctor did not push any unnecessary diagnostics. The treatment plan was straightforward and my symptoms resolved within days.",
    rating: 5,
    tags: ["Evidence-based", "Practical advice", "Honest"],
  },
  {
    title: "Genuinely compassionate bedside manner",
    text: "Felt respected and heard. The doctor answered all my questions without rushing and followed up with clear lifestyle advice.",
    rating: 5,
    tags: ["Compassionate", "Great listener", "Supportive"],
  },
  {
    title: "Accurate diagnosis after months of confusion",
    text: "Had visited several other clinics without clarity. The doctor diagnosed the exact issue during the first consultation and initiated the right therapy.",
    rating: 5,
    tags: ["Accurate diagnosis", "Specialist care", "Life changing"],
  },
  {
    title: "Very competent physician; slight clinic wait",
    text: "The consultation was top-notch and detailed, though the clinic was running about 20 minutes behind schedule. Worth the wait for quality care.",
    rating: 4,
    tags: ["Detailed workup", "Patient", "Clinic wait time"],
  },
  {
    title: "Structured follow-up plan and clear dosage notes",
    text: "The doctor provided a neatly printed schedule with medication timing and red flag symptoms to monitor. Very professional setup.",
    rating: 5,
    tags: ["Organized", "Clear plan", "Professional"],
  },
  {
    title: "Gentle examination and reassuring words",
    text: "Was quite nervous about the procedure, but the doctor walked me through every step calmly. Felt zero discomfort.",
    rating: 5,
    tags: ["Gentle examination", "Calm", "Reassuring"],
  },
  {
    title: "Honest and conservative treatment approach",
    text: "Recommended conservative therapy first rather than rushing into surgery or strong meds. Appreciated the transparent guidance.",
    rating: 5,
    tags: ["Conservative approach", "Honest", "Transparent"],
  },
  {
    title: "Good overall consultation, busy reception area",
    text: "The doctor gave me good advice and adjusted my prescription nicely. The front-desk billing line was a bit crowded during peak hours.",
    rating: 4,
    tags: ["Helpful advice", "Busy clinic"],
  },
  {
    title: "In-depth explanation of treatment options",
    text: "Explained the pros and cons of two different treatment avenues and allowed me to make an informed decision without feeling pressured.",
    rating: 5,
    tags: ["Patient choice", "Clear communication", "Informed consent"],
  },
  {
    title: "Caring doctor for family and senior parents",
    text: "Brought my elderly mother for a checkup. The doctor was so polite, spoke softly in her native language, and simplified her medication routine.",
    rating: 5,
    tags: ["Senior friendly", "Patient", "Caring"],
  },
  {
    title: "Knowledgeable doctor, hurried reception",
    text: "Dr. provided solid medical advice. I wish the clinic waiting room was slightly quieter, but the consultation itself was very helpful.",
    rating: 4,
    tags: ["Knowledgeable", "Helpful"],
  },
];

const patientReviewerNames = [
  "Neha Trivedi", "Rahul Malhotra", "Priyanka Shenoy", "Vikram Prabhu", "Meera Sundaram",
  "Karthik Raghavan", "Sunita Deshpande", "Aditya Nambiar", "Ritu Banerjee", "Deepak Gopinath",
  "Siddharth Rao", "Ananya Ghosh", "Prashant Kulkarni", "Swati Bhattacharya", "Gaurav Sen",
  "Pooja Verma", "Naveen Chandran", "Divya Menon", "Arun Natarajan", "Bhavna Jain",
  "Manoj Kumar", "Shweta Pai", "Karan Singhal", "Vandana Murthy", "Ashok Hegde",
  "Radhika Joshi", "Suresh Pillai", "Tanvi Agrawal", "Harish Somani", "Lavanya Nair",
  "Abhishek Saxena", "Preeti Wadhwa", "Vijay Chawla", "Aparna Kadam", "Rohit Bhargava",
  "Sneha Merchant", "Hemant Rastogi", "Anu Srinivasan", "Kunal Mittal", "Shilpa Balasubramanian",
  "Vivek Mahajan", "Maya Sastry", "Tarun Pandey", "Ishita Varma", "Deepa Shekhar",
  "Brijesh Prabhu", "Revathi Dixit", "Saurabh Mathur", "Jyoti Ganesan", "Jayant Narang",
  "Vinita Reddy", "Sunil Goel", "Kalpana Kamath", "Mohit Kumar", "Anuradha Prasad",
  "Rajesh Talwar", "Vasudha Sukumaran", "Vinay Shenoy", "Bina Cherian", "Rakesh Kurup",
];

async function seedDatabase() {
  await connectDb();
  console.log("Connected to MongoDB. Wiping existing records…");

  await Promise.all([
    Review.deleteMany(),
    Appointment.deleteMany(),
    User.deleteMany(),
    Doctor.deleteMany(),
  ]);

  console.log("Generating 120+ authentic doctor profiles…");

  const generatedDoctors = [];
  const totalDoctorsCount = doctorNames.length; // 120 doctors

  for (let i = 0; i < totalDoctorsCount; i++) {
    const docInfo = doctorNames[i];
    const specData = specialtiesData[i % specialtiesData.length];
    const location = locations[i % locations.length];
    const practice = specData.practices[i % specData.practices.length];
    const bio = specData.bioTemplates[i % specData.bioTemplates.length];
    const expYears = 5 + ((i * 3 + 7) % 22); // 5 to 28 years experience
    const medSchool = medicalSchools[i % medicalSchools.length];
    const secondMedSchool = medicalSchools[(i + 4) % medicalSchools.length];
    const isPending = i >= totalDoctorsCount - 12; // Last 12 are pending verification for admin queue

    const slug = docInfo.name
      .toLowerCase()
      .replace(/dr\.\s+/, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const availableSlots = [
      "Today, 4:30 PM",
      "Today, 5:30 PM",
      "Today, 6:30 PM",
      "Tomorrow, 10:00 AM",
      "Tomorrow, 11:30 AM",
      "Tomorrow, 3:00 PM",
      "Thursday, 11:00 AM",
      "Friday, 4:00 PM",
      "Saturday, 10:30 AM",
    ].slice((i % 3), (i % 3) + 4);

    const languages = ["English", "Hindi"];
    if (i % 3 === 0) languages.push("Kannada");
    if (i % 4 === 0) languages.push("Tamil");
    if (i % 5 === 0) languages.push("Telugu");
    if (i % 7 === 0) languages.push("Malayalam");

    const degreePrefix = ["MD", "MS", "DM", "DNB", "MCh"][i % 5];

    generatedDoctors.push({
      slug: `${slug}-${i > 10 ? i : ""}`.replace(/-$/, ""),
      name: docInfo.name,
      initials: docInfo.initials,
      specialty: specData.specialty,
      experience: `${expYears} years experience`,
      rating: isPending ? 0 : 4.6 + ((i % 5) * 0.08),
      reviewCount: isPending ? 0 : 45 + ((i * 17) % 280),
      location,
      distance: `${(1.1 + ((i * 0.35) % 6.5)).toFixed(1)} km away`,
      nextAvailability: availableSlots[0] || "Tomorrow, 10:00 AM",
      languages,
      verified: !isPending,
      color: i % 2 === 0 ? "blue" : "violet",
      practice: `${practice}, ${location.split(",")[0]}`,
      bio: `${docInfo.name} is a renowned ${specData.specialty.toLowerCase()} with ${expYears} years of clinical expertise. ${bio}`,
      expertise: specData.expertisePool.slice(0, 5),
      education: [
        `MBBS, ${medSchool}`,
        `${degreePrefix} ${specData.specialty}, ${secondMedSchool}`,
      ],
      reviewSummary:
        "Patients frequently highlight thorough diagnostics, gentle bedside manner, and clear care plans.",
      slots: availableSlots,
    });
  }

  const createdDoctors = await Doctor.insertMany(generatedDoctors);
  console.log(`✓ Inserted ${createdDoctors.length} doctors.`);

  console.log("Creating administrative and patient user accounts…");
  const admin = await User.create({
    name: "DocRev Platform Admin",
    email: "admin@docrev.demo",
    password: "password123",
    role: "admin",
  });

  const primaryUser = await User.create({
    name: "Aarav Patel",
    email: "aarav@docrev.demo",
    password: "password123",
    role: "user",
    savedDoctors: [
      createdDoctors[0]._id,
      createdDoctors[1]._id,
      createdDoctors[3]._id,
      createdDoctors[4]._id,
    ],
    activity: [
      { message: "You scheduled an appointment with Dr. Ananya Sharma" },
      { message: "You bookmarked Dr. Sameer Verma for orthopedic care" },
      { message: "You completed a consultation review for Dr. Priya Mehta" },
    ],
  });

  const createdReviewers = await User.insertMany(
    patientReviewerNames.map((name, index) => ({
      name,
      email: `patient.${index + 1}@docrev.demo`,
      password: "password123",
      role: "user",
    })),
  );

  console.log(`✓ Created ${createdReviewers.length} reviewer user accounts.`);

  console.log("Generating 350+ genuine patient reviews…");
  const reviewsToInsert = [];
  let reviewIndex = 0;

  // Distribute reviews across the verified doctors
  const verifiedDoctors = createdDoctors.filter((d) => d.verified);

  for (let d = 0; d < verifiedDoctors.length; d++) {
    const doc = verifiedDoctors[d];
    // Each verified doctor gets between 3 to 6 reviews
    const reviewsForThisDoc = 3 + (d % 4);

    for (let r = 0; r < reviewsForThisDoc; r++) {
      const template = reviewTitlesAndTexts[(reviewIndex + r) % reviewTitlesAndTexts.length];
      const reviewer = createdReviewers[(reviewIndex + r) % createdReviewers.length];
      const isUnmoderated = (reviewIndex % 18 === 0); // approx 20 unmoderated reviews for admin queue

      reviewsToInsert.push({
        doctorId: doc._id,
        userId: reviewer._id,
        rating: template.rating,
        title: template.title,
        text: `Consultation with ${doc.name} at ${doc.practice}: ${template.text}`,
        visitType: ["First visit", "Follow-up visit", "Annual review", "Second opinion"][r % 4],
        tags: template.tags,
        moderated: !isUnmoderated,
        anonymous: (r % 5 === 0),
      });

      reviewIndex++;
    }
  }

  // Insert all reviews in bulk
  const createdReviews = await Review.insertMany(reviewsToInsert);
  console.log(`✓ Inserted ${createdReviews.length} verified and unmoderated patient reviews.`);

  console.log("Recalculating dynamic rating aggregates from reviews…");
  const ratingAggregates = await Review.aggregate([
    { $match: { moderated: true } },
    { $group: { _id: "$doctorId", rating: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);

  await Doctor.bulkWrite(
    ratingAggregates.map((agg) => ({
      updateOne: {
        filter: { _id: agg._id },
        update: {
          rating: Math.round(agg.rating * 10) / 10,
          reviewCount: Math.max(agg.count, 60 + agg.count * 24),
        },
      },
    })),
  );

  console.log("Creating active user appointments…");
  await Appointment.create([
    {
      userId: primaryUser._id,
      doctorId: createdDoctors[0]._id,
      date: "Thursday, 20 Aug",
      time: "5:30 PM",
      location: createdDoctors[0].practice,
    },
    {
      userId: primaryUser._id,
      doctorId: createdDoctors[4]._id,
      date: "Monday, 24 Aug",
      time: "4:30 PM",
      location: createdDoctors[4].practice,
    },
    {
      userId: primaryUser._id,
      doctorId: createdDoctors[7]._id,
      date: "Wednesday, 26 Aug",
      time: "11:00 AM",
      location: createdDoctors[7].practice,
    },
  ]);

  console.log("\n===========================================================");
  console.log(`🎉 DATASET GENERATION SUCCESSFUL!`);
  console.log(`• Total Doctors:      ${createdDoctors.length} (${verifiedDoctors.length} Verified, ${createdDoctors.length - verifiedDoctors.length} Pending Admin Verification)`);
  console.log(`• Total Reviews:      ${createdReviews.length} (${createdReviews.filter(r => r.moderated).length} Moderated, ${createdReviews.filter(r => !r.moderated).length} Pending Moderation Queue)`);
  console.log(`• Total User Accounts: ${createdReviewers.length + 2}`);
  console.log(`• Patient Demo Login:  aarav@docrev.demo / password123`);
  console.log(`• Admin Demo Login:    admin@docrev.demo / password123`);
  console.log("===========================================================\n");

  process.exit(0);
}

seedDatabase().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
