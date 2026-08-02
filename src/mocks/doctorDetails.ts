export const doctorDetailContent = {
  "ananya-sharma": {
    practice: "Sapphire Heart Clinic",
    bio: "Dr. Sharma is a consultant cardiologist with a patient-first approach to preventive heart care and long-term cardiovascular health. She is known for taking time to explain results in language patients can understand.",
    expertise: ["Preventive cardiology", "Hypertension", "Heart rhythm concerns", "Cardiac risk assessment"],
    education: ["MBBS, Bangalore Medical College", "MD Internal Medicine, AIIMS Delhi", "DM Cardiology, PGIMER Chandigarh"],
    reviewSummary: "Patients frequently mention clear explanations, compassionate care, and unhurried appointments.",
    reviews: [
      { author: "Neha T.", initials: "NT", date: "2 weeks ago", rating: 5, text: "Dr. Sharma explained every test result clearly and helped me understand the next steps without making me anxious." },
      { author: "Rahul M.", initials: "RM", date: "1 month ago", rating: 5, text: "A genuinely thoughtful doctor. I never felt rushed and left with a clear plan." },
    ],
  },
  "rohan-kapoor": {
    practice: "BreatheWell Pulmonary Centre",
    bio: "Dr. Kapoor focuses on respiratory conditions with particular interest in asthma, persistent cough, and sleep-related breathing concerns.",
    expertise: ["Asthma care", "Persistent cough", "Sleep apnea", "Respiratory infections"],
    education: ["MBBS, Kasturba Medical College", "MD Pulmonary Medicine, Manipal Academy"],
    reviewSummary: "Patients value his thorough follow-up and easy-to-understand care plans.",
    reviews: [{ author: "Vikram P.", initials: "VP", date: "3 weeks ago", rating: 5, text: "Kind, patient, and very thorough with follow-up. I felt listened to." }],
  },
  "priya-mehta": {
    practice: "The Family Care Collective",
    bio: "Dr. Mehta offers thoughtful primary care for adults and families, with a practical approach to prevention and day-to-day health concerns.",
    expertise: ["Primary care", "Preventive health", "Women’s wellness", "Minor illnesses"],
    education: ["MBBS, St. John’s Medical College", "DNB Family Medicine, National Board of Examinations"],
    reviewSummary: "Patients appreciate her warmth and practical advice for the whole family.",
    reviews: [{ author: "Meera S.", initials: "MS", date: "1 week ago", rating: 5, text: "Warm, clear, and practical. I felt comfortable asking every question I had." }],
  },
  "sameer-verma": {
    practice: "Axis Orthopaedics",
    bio: "Dr. Verma is an orthopedic surgeon with a focus on helping patients return to comfortable movement through thorough evaluation and conservative-first treatment plans.",
    expertise: ["Sports injuries", "Joint pain", "Fracture care", "Knee and shoulder conditions"],
    education: ["MBBS, JIPMER", "MS Orthopaedics, Christian Medical College Vellore"],
    reviewSummary: "Patients note his detailed evaluations and reassuring, no-pressure approach.",
    reviews: [{ author: "Karthik R.", initials: "KR", date: "2 months ago", rating: 5, text: "He found the cause of my knee pain after two inconclusive visits elsewhere. Extremely thorough." }],
  },
} as const;

export const availableSlots = ["Today, 5:30 PM", "Today, 6:15 PM", "Tomorrow, 10:00 AM", "Tomorrow, 11:30 AM"];
