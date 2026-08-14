import Doctor from "../models/Doctor.js";

const SPECIALTY_TAXONOMY = [
  {
    specialty: "Cardiologist",
    keywords: ["heart", "chest pain", "palpitation", "blood pressure", "hypertension", "cholesterol", "cardiac", "arrhythmia", "shortness of breath on exertion"],
    guidance: "Cardiologists evaluate cardiovascular health, blood pressure control, and heart rhythm patterns.",
    questions: ["What diagnostic tests (ECG, echo, lipid panel) do you recommend?", "Are there specific lifestyle or dietary changes to start right away?"],
  },
  {
    specialty: "Pulmonologist",
    keywords: ["cough", "wheezing", "asthma", "lung", "bronchitis", "phlegm", "breathless", "sleep apnea", "snoring", "inhaler"],
    guidance: "Pulmonologists specialize in airways, persistent coughs, allergies affecting breathing, and lung capacity.",
    questions: ["Is pulmonary function testing indicated?", "How should I monitor my peak flow or breathing triggers?"],
  },
  {
    specialty: "Dermatologist",
    keywords: ["skin", "rash", "acne", "mole", "eczema", "psoriasis", "itching", "hair loss", "scalp", "lesion", "hives"],
    guidance: "Dermatologists diagnose and treat skin, hair, and nail conditions ranging from allergic rashes to chronic dermatoses.",
    questions: ["What is the root trigger for this skin reaction?", "Are there topical or systemic treatments with minimal side effects?"],
  },
  {
    specialty: "Orthopedic surgeon",
    keywords: ["joint", "knee", "bone", "back pain", "spine", "fracture", "ligament", "sprain", "shoulder", "arthritis", "hip pain"],
    guidance: "Orthopedists help diagnose musculoskeletal pain, mobility limitations, and sports injuries, prioritizing conservative care.",
    questions: ["Would targeted physical therapy or imaging (X-ray/MRI) clarify the issue?", "What movement modifications protect this joint?"],
  },
  {
    specialty: "Pediatrics",
    keywords: ["child", "baby", "toddler", "infant", "kid", "vaccination", "pediatric", "growth", "teething"],
    guidance: "Pediatricians specialize in childhood physical and developmental health from infancy through adolescence.",
    questions: ["What milestones or symptoms should we monitor at home?", "Is any routine vaccine or screening due?"],
  },
  {
    specialty: "Neurologist",
    keywords: ["headache", "migraine", "dizziness", "vertigo", "tingling", "numbness", "seizure", "tremor", "memory"],
    guidance: "Neurologists evaluate conditions affecting the brain, nervous system, chronic headaches, and sensory changes.",
    questions: ["Could a headache diary help identify dietary or environmental triggers?", "Are preventative medications appropriate?"],
  },
];

async function callGeminiTriage(message) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const prompt = `You are DocRev AI, an empathetic and highly structured medical triage assistant.
A patient describes: "${message}"

Respond strictly in valid JSON with this exact structure:
{
  "summary": "2-3 sentences of empathetic, clear, non-diagnostic guidance explaining what might be happening.",
  "recommendedSpecialty": "One of: Cardiologist, Pulmonologist, Dermatologist, Orthopedic surgeon, Pediatrics, Neurologist, General physician",
  "urgency": "Routine | Moderate | Urgent Attention Recommended",
  "suggestedQuestions": ["Question 1 to ask the doctor", "Question 2 to ask the doctor"],
  "disclaimer": "This is educational guidance and not a medical diagnosis. Please seek immediate emergency care for severe chest pain, shortness of breath, or sudden weakness."
}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json" },
    }),
  });

  if (!response.ok) return null;
  const data = await response.json();
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  return JSON.parse(rawText);
}

export async function chat(req, res, next) {
  try {
    const message = req.body.message?.trim();
    if (!message)
      return res
        .status(400)
        .json({ success: false, message: "A message is required" });

    const terms = message.toLowerCase();
    let specialty = "General physician";
    let guidance = "A General Physician is the best first point of contact to evaluate your symptoms and coordinate specialized testing.";
    let questions = [
      "What could be triggering these symptoms?",
      "Are there specific warning signs that warrant an urgent follow-up?",
    ];
    let urgency = "Routine";

    // Check emergency red flags
    if (/severe chest pain|cannot breathe|sudden numbness|unconscious|coughing blood/.test(terms)) {
      urgency = "Urgent Attention Recommended";
    }

    // Try live LLM if configured
    let llmResult = null;
    try {
      llmResult = await callGeminiTriage(message);
    } catch {
      llmResult = null;
    }

    let responseText = "";

    if (llmResult && llmResult.summary && llmResult.recommendedSpecialty) {
      specialty = llmResult.recommendedSpecialty;
      questions = llmResult.suggestedQuestions || questions;
      urgency = llmResult.urgency || urgency;
      responseText = `${llmResult.summary}\n\nRecommended specialist: **${specialty}** (${urgency}).\n\nSuggested questions for your visit:\n• ${questions.join("\n• ")}\n\n*${llmResult.disclaimer || "General guidance only, not a medical diagnosis."}*`;
    } else {
      // Robust taxonomy fallback
      for (const item of SPECIALTY_TAXONOMY) {
        if (item.keywords.some((kw) => terms.includes(kw))) {
          specialty = item.specialty;
          guidance = item.guidance;
          questions = item.questions;
          break;
        }
      }

      responseText = `Based on your description, scheduling a consultation with a **${specialty}** is a strong starting point.\n\n${guidance}\n\n**Helpful questions to ask during your consultation:**\n• ${questions[0]}\n• ${questions[1]}\n\n*DocRev provides informational navigation, not a medical diagnosis. For emergencies, please visit an urgent care or emergency room.*`;
    }

    // Find top rated doctors in this specialty
    let doctors = await Doctor.find({
      specialty: new RegExp(specialty, "i"),
      verified: true,
    })
      .sort({ rating: -1 })
      .limit(3);

    if (!doctors.length) {
      doctors = await Doctor.find({ verified: true })
        .sort({ rating: -1 })
        .limit(3);
    }

    res.json({
      success: true,
      data: {
        response: responseText,
        specialty,
        urgency,
        questions,
        doctors,
      },
    });
  } catch (e) {
    next(e);
  }
}
