export const landingStats = [
  { value: "52,400+", label: "verified reviews" },
  { value: "8,200+", label: "doctors listed" },
  { value: "120+", label: "cities covered" },
];

export const trustReasons = [
  {
    badge: "Verified",
    title: "Verified reviews",
    description: "Every review is connected to a confirmed patient visit—no anonymous noise or paid placement.",
    icon: "shield",
    tone: "success",
  },
  {
    badge: "AI-powered",
    title: "Thoughtful moderation",
    description: "AI helps screen reviews for suspicious activity before they become part of a doctor's profile.",
    icon: "sparkles",
    tone: "violet",
  },
  {
    badge: "Transparent",
    title: "Clearer ratings",
    description: "Understand the experiences behind the score, without influence from advertising spend.",
    icon: "eye",
    tone: "blue",
  },
  {
    badge: "Credentialed",
    title: "Profiles you can trust",
    description: "Professional qualifications and practice details are reviewed before a profile is published.",
    icon: "badge-check",
    tone: "amber",
  },
] as const;

export const specialties = [
  { name: "Cardiology", count: "640+ doctors", icon: "heart" },
  { name: "Dermatology", count: "420+ doctors", icon: "circle" },
  { name: "Pediatrics", count: "510+ doctors", icon: "baby" },
  { name: "Neurology", count: "310+ doctors", icon: "brain" },
  { name: "Orthopedics", count: "480+ doctors", icon: "bone" },
  { name: "Ophthalmology", count: "260+ doctors", icon: "eye" },
  { name: "Dentistry", count: "590+ doctors", icon: "tooth" },
  { name: "General physician", count: "810+ doctors", icon: "stethoscope" },
] as const;

export const featuredDoctors = [
  {
    initials: "AS",
    name: "Dr. Ananya Sharma",
    specialty: "Cardiologist",
    rating: "4.9",
    reviews: "312",
    quote: "Explained every test result clearly—the first doctor who didn't rush me.",
  },
  {
    initials: "RK",
    name: "Dr. Rohan Kapoor",
    specialty: "Pulmonologist",
    rating: "4.8",
    reviews: "198",
    quote: "Genuinely caring—followed up himself a week after my visit.",
  },
  {
    initials: "PM",
    name: "Dr. Priya Mehta",
    specialty: "Pediatrician",
    rating: "4.6",
    reviews: "146",
    quote: "My daughter actually looks forward to her checkups now.",
  },
  {
    initials: "SV",
    name: "Dr. Sameer Verma",
    specialty: "Orthopedic surgeon",
    rating: "4.9",
    reviews: "267",
    quote: "Diagnosed what two other doctors missed. Extremely thorough.",
  },
] as const;

export const patientStories = [
  {
    initials: "NT",
    name: "Neha T.",
    context: "Visited a cardiologist",
    quote: "I compared three cardiologists on DocRev before choosing one. The reviews were detailed enough that I knew exactly what to expect.",
  },
  {
    initials: "AJ",
    name: "Arjun J.",
    context: "Visited a pediatrician",
    quote: "I found a pediatrician who was patient with my anxious toddler. The reviews mentioned exactly that quality—spot on.",
  },
  {
    initials: "SK",
    name: "Sanya K.",
    context: "Visited a dermatologist",
    quote: "The transparency is what got me. I could see verified visit dates, not just anonymous star ratings from nowhere.",
  },
] as const;
