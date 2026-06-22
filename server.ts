import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory store for booked olfactory consultations
interface Appointment {
  id: string;
  name: string;
  email: string;
  atelier: string;
  date: string;
  time: string;
  pax: number;
  notes?: string;
  createdAt: string;
}

const appointments: Appointment[] = [
  {
    id: "1",
    name: "Eleanora Vance",
    email: "eleanora@vance.com",
    atelier: "Atelier de Grasse, France",
    date: "2026-07-15",
    time: "14:00",
    pax: 2,
    notes: "Prefer warm notes and aged woods; looking to craft a signature autumn perfume.",
    createdAt: new Date().toISOString()
  }
];

// Lazy-loaded Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. API: Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// 2. API: Olfactory Curator (Gemini AI Powered)
app.post("/api/curator", async (req, res) => {
  const { mood, elements, intensity, occasion } = req.body;

  if (!mood || !elements) {
    return res.status(400).json({ error: "Sensory fields (mood and ingredients) are required." });
  }

  const ai = getGeminiClient();

  // Fine-tuned fallback generator for when GEMINI_API_KEY is not configured
  if (!ai) {
    // Generate an incredibly poetic response offline to maintain luxury quality
    const offlineScentProfiles: Record<string, any> = {
      wood: {
        name: "Santal Absolu",
        family: "Luxurious Woody-Amber",
        description: "An evocative fragrance capturing the warmth of rare aged Mysore sandalwood, wrapped in a veil of black cardamom and resinous amber. It settles into a smooth, buttery leather and soft cedarwoods, reminiscent of a crackling fire in a historic French library.",
        top: "Black Pepper, Cardamom, Cypress",
        heart: "Mysore Sandalwood, Cashmere Wood, Orris Butter",
        base: "Aged Cedarwood, Ambergris, Benzoin, White Musk",
        pairing: "Oud Imperial from The Star Collection",
        quote: "A quiet masterpiece of silent confidence and refined warmth."
      },
      floral: {
        name: "Nectar de Grasse",
        family: "Majestic Floral-Chypre",
        description: "A rich, multi-layered tribute to the legendary morning harvests of Grasse. Centered around precious Rose de Mai and grandiflorum jasmine, this scent unfurls with a luminous, sun-kissed honeyed warmth, drying down to an earthy patchouli-oakmoss base of timeless elegance.",
        top: "Neroli, Bergamot, Pink Peppercorn",
        heart: "Rose de Mai, Grandiflorum Jasmine, Violet Leaf",
        base: "Vetiver, Indonesian Patchouli, Oakmoss, Amber",
        pairing: "Rose Sauvage from The Star Collection",
        quote: "An ethereal tapestry of blooming fields under a golden Southern France dawn."
      },
      citrus: {
        name: "Cédrat Éthéré",
        family: "Vibrant Citrus-Aromatic",
        description: "A sparkling, windlit scent capturing the sensory rush of Mediterranean sea breezes moving through coastal citrus orchards. Luminous winter bergamot and bitter orange rind fuse with fresh wild herbage, settling into an incredibly clean, mineral white-amber finish.",
        top: "Winter Bergamot, Amalfi Lemon, Bitter Orange",
        heart: "Juniper Berry, French Lavender, Rosemary",
        base: "Salty Vetiver, Clean White Amber, Cedarwood, Musk",
        pairing: "L'Aube Dorée from Great Arrivals",
        quote: "An uplifting, crystalline burst of sunlit coastal freshness."
      },
      oriental: {
        name: "Ambre Impérial",
        family: "Opulent Oriental-Spice",
        description: "A deeply sensual, hypnotic elixir of raw warmth. Rich golden honey and smoky incense-kissed amber dance with madagascar vanilla pod and mysterious spices, creating a lingering, velvety trail that commands attention and speaks of historic palace luxury.",
        top: "Saffron, Nutmeg, Cinnamon Bark",
        heart: "Golden Labdanum, Myrrh, Frankincense",
        base: "Madagascar Vanilla, Dark Patchouli, Sandalwood, Tonka",
        pairing: "Velours Nocturne from The Star Collection",
        quote: "An immersive, velvety nocturne of amber luxury and warm spice."
      }
    };

    // Select based on first element or fall back to wood
    const selectedFam = elements.toLowerCase().includes("wood") ? "wood" :
                        elements.toLowerCase().includes("flower") || elements.toLowerCase().includes("floral") ? "floral" :
                        elements.toLowerCase().includes("citrus") || elements.toLowerCase().includes("fresh") ? "citrus" : "oriental";

    const baseProfile = offlineScentProfiles[selectedFam] || offlineScentProfiles.wood;

    // Simulate slight delay for ultra-premium feel
    await new Promise(resolve => setTimeout(resolve, 800));

    return res.json({
      name: `Maison ${baseProfile.name}`,
      family: baseProfile.family,
      description: `[Curator Selection] Based on your mood of "${mood}", this tailored creation is formulated around ${elements}. ${baseProfile.description}`,
      notes: {
        top: baseProfile.top,
        heart: baseProfile.heart,
        base: baseProfile.base
      },
      pairing: baseProfile.pairing,
      quote: baseProfile.quote,
      isFallback: true
    });
  }

  try {
    const prompt = `You are the chief Olfactory Curator for "Nemofum Fragrances", a hyper-luxury, heritage perfume house based in Grasse, France.
    Your tone must be incredibly elegant, poetic, sensory, sophisticated, and deeply knowledgeable about haute parfumerie.
    
    The user is seeking to design a bespoke scent profile.
    Here are their sensory parameters:
    - Desired Mood/Scent Memory: "${mood}"
    - Core Ingredients/Olfactory Elements selected: "${elements}"
    - Desired Perfume Intensity: "${intensity || 'Balanced'}"
    - Primary Occasion to wear: "${occasion || 'Signature Daily'}"

    Please curate a bespoke scent profile. Respond in valid JSON format with the following keys:
    - "name": An exquisite French perfume name that sounds historic and incredibly luxurious.
    - "family": The olfactory family (e.g., "Oriental Woody-Chypre", "Luminous Citrus-Wood").
    - "description": A highly poetic and sensory 2-3 sentence description explaining the olfactory narrative of this perfume, how it captures the user's mood, and its sensory character.
    - "notes": An object containing "top" (Top Notes), "heart" (Heart Notes), and "base" (Base Notes). Each should have 3 premium ingredients (e.g., "Saffron, Calabrian Bergamot, Neroli").
    - "pairing": The perfect ready-to-wear scent from Nemofum Fragrances to complement this creation (choose one from: "Oud Imperial", "Rose Sauvage", "Santal de Grasse", "Velours Nocturne", "Nemoir Absolu", "Lumiere Flou").
    - "quote": A one-line philosophical or poetic truth about scent, tailored to their custom creation.

    Only respond with raw JSON. No markdown wrappers (\`\`\`json etc.).`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const textResult = response.text || "";
    const parsedData = JSON.parse(textResult.trim());
    return res.json(parsedData);
  } catch (error: any) {
    console.error("Gemini curator error:", error);
    return res.status(500).json({ error: "Failed to curate bespoke scent profile. Please try again." });
  }
});

// 3. API: Book Olfactory Consultation
app.post("/api/book", (req, res) => {
  const { name, email, atelier, date, time, pax, notes } = req.body;

  if (!name || !email || !atelier || !date || !time) {
    return res.status(400).json({ error: "Incomplete reservation details." });
  }

  const newAppointment: Appointment = {
    id: String(appointments.length + 1),
    name,
    email,
    atelier,
    date,
    time,
    pax: Number(pax) || 1,
    notes,
    createdAt: new Date().toISOString()
  };

  appointments.push(newAppointment);
  res.status(201).json({ success: true, appointment: newAppointment });
});

// 4. API: Get Existing Bookings
app.get("/api/bookings", (req, res) => {
  res.json(appointments);
});

// Vite middleware development / Production Static Server setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Nemofum Fragrances Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
