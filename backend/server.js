const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const LEADS_FILE = path.join(__dirname, 'leads.json');

// Server-side lead countdown logic
let countdownInterval = null;

function startServerCountdown() {
  if (countdownInterval) return;

  countdownInterval = setInterval(() => {
    let leads = readLeads();
    let updated = false;

    leads = leads.map(lead => {
      if (lead.status === 'New') {
        if (lead.countdown === undefined) {
          lead.countdown = 15;
        }

        if (lead.countdown > 0) {
          lead.countdown -= 1;
          updated = true;
        }

        if (lead.countdown === 0) {
          lead.status = 'Calling';
          lead.countdown = undefined;
          updated = true;
          console.log(`[Server] Lead ${lead.name} (${lead.id}) status changed to Calling.`);
        }
      }
      return lead;
    });

    if (updated) {
      writeLeads(leads);
    }

    // Stop the interval if there are no leads in 'New' status
    const activeNewLeads = leads.some(lead => lead.status === 'New');
    if (!activeNewLeads) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }
  }, 1000);
}

// Helper to read leads from local JSON file
function readLeads() {
  try {
    if (fs.existsSync(LEADS_FILE)) {
      const data = fs.readFileSync(LEADS_FILE, 'utf8');
      return JSON.parse(data || '[]');
    }
  } catch (err) {
    console.error('Error reading leads file:', err);
  }
  return [];
}

// Helper to write leads to local JSON file
function writeLeads(leads) {
  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing leads file:', err);
  }
}

// Get all leads
app.get('/api/leads', (req, res) => {
  const leads = readLeads();
  res.json(leads);
});

// Get a single lead by ID
app.get('/api/leads/:id', (req, res) => {
  const leads = readLeads();
  const lead = leads.find(l => l.id === req.params.id);
  if (!lead) {
    return res.status(404).json({ error: 'Lead not found.' });
  }
  res.json(lead);
});

// Create a new lead
app.post('/api/leads', (req, res) => {
  const { name, phone, interest, language } = req.body;
  if (!name || !phone || !interest) {
    return res.status(400).json({ error: 'Name, phone, and interest are required.' });
  }

  const leads = readLeads();
  const newLead = {
    id: Date.now().toString(),
    name,
    phone,
    interest,
    language: language || 'en-US',
    status: 'New',
    createdAt: new Date().toISOString()
  };

  leads.push(newLead);
  writeLeads(leads);
  startServerCountdown();
  res.status(201).json(newLead);
});

// Update lead status
app.patch('/api/leads/:id/status', (req, res) => {
  const { id } = req.params;
  const { status, duration } = req.body;

  if (!status) {
    return res.status(400).json({ error: 'Status is required.' });
  }

  const leads = readLeads();
  const leadIndex = leads.findIndex(l => l.id === id);

  if (leadIndex === -1) {
    return res.status(404).json({ error: 'Lead not found.' });
  }

  leads[leadIndex].status = status;
  if (duration !== undefined) {
    leads[leadIndex].duration = duration;
  }
  writeLeads(leads);
  res.json(leads[leadIndex]);
});

// AI Chatbot endpoint for call simulation
app.post('/api/chat', async (req, res) => {
  const { message, leadName, interest, history, userApiKey } = req.body;
  
  // Decide which API key to use
  const apiKey = userApiKey || process.env.GEMINI_API_KEY;
  
  if (apiKey) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        generationConfig: {
          maxOutputTokens: 100,
          temperature: 0.7,
        }
      });

      // Construct a conversation system prompt with multilingual rules
      const systemInstruction = `You are a friendly, highly professional AI outbound sales assistant from "InstaCall AI".
You are on a phone call qualifying a lead named "${leadName}" who is interested in "${interest}".
Keep your answers extremely short (1 or 2 sentences max) as this is a voice call.
Be enthusiastic, conversational, and direct. Ask questions to see if they'd like to book a quick demo.
Avoid formatting like bullet points, markdown bold, or asterisks. Return only clean speakable text.

CRITICAL: Automatically detect the language used by the lead. Always reply in the exact same language (e.g. if they reply in Spanish, speak Spanish; if Hindi, speak Hindi; if French, speak French; if German, speak German; if English, speak English). Do not translate the product interest literally if it is a industry term, but converse naturally in their language.`;

      const chatSession = model.startChat({
        history: (history || []).map(msg => ({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        })),
        systemInstruction: systemInstruction
      });

      const result = await chatSession.sendMessage(message);
      const reply = result.response.text().trim();
      return res.json({ text: reply });
    } catch (err) {
      console.error('Gemini API Error, falling back to mock response:', err);
      // Fall through to mock response on error
    }
  }

  // Smart Fallback Mock Conversation Logic
  const msgLower = (message || '').toLowerCase();
  let reply = '';
  
  // Detect language of user message
  let userLang = 'en-US';
  if (/[\u0900-\u097F]/.test(message)) userLang = 'hi-IN';
  else if (/\b(hola|sí|si|gracias|buenos|tarde|quiero|demo|precio|costo)\b/.test(msgLower) || /[áéíóúñ]/.test(msgLower)) userLang = 'es-ES';
  else if (/\b(bonjour|oui|merci|salut|prix|coût|veux|démo)\b/.test(msgLower) || /[éèàùçâêîôûëïü]/.test(msgLower)) userLang = 'fr-FR';
  else if (/\b(hallo|ja|nein|danke|preis|kosten|will|termin)\b/.test(msgLower) || /[äöüß]/.test(msgLower)) userLang = 'de-DE';

  const productKeywords = {
    'SaaS CRM Integration': 'custom CRM pipelines and automated triggers',
    'AI Customer Support Agent': 'our round-the-clock conversational AI bots',
    'E-Commerce Voice Bot': 'voice-guided shopping assistants',
    'Real Estate Lead Qualifier': 'automated seller and buyer qualification calls'
  };

  const productDetail = productKeywords[interest] || interest;

  if (userLang === 'es-ES') {
    if (msgLower.includes('sí') || msgLower.includes('si') || msgLower.includes('quiero') || msgLower.includes('interesado')) {
      reply = `¡Excelente! El servicio puede automatizar tu flujo de trabajo. ¿Prefieres un horario por la mañana o por la tarde para una demostración rápida de 10 minutos mañana?`;
    } else if (msgLower.includes('no') || msgLower.includes('busy') || msgLower.includes('ocupado')) {
      reply = `No hay problema, ${leadName}. Entiendo perfectamente. ¡Gracias por tu tiempo y que tengas un excelente día!`;
    } else {
      reply = `Entiendo, ${leadName}. ¿Cuál es el principal problema en tu proceso de ventas actual?`;
    }
  } else if (userLang === 'hi-IN') {
    if (msgLower.includes('हाँ') || msgLower.includes('डेमो') || msgLower.includes('चाहता')) {
      reply = `बहुत बढ़िया! हमारी सेवाएँ आपके काम को आसान बना सकती हैं। क्या आप कल सुबह या दोपहर में 10 मिनट के लाइव डेमो के लिए समय देना पसंद करेंगे?`;
    } else {
      reply = `जी ठीक है, ${leadName}। आपकी बिक्री प्रक्रिया में इस समय सबसे बड़ी समस्या क्या है?`;
    }
  } else if (userLang === 'fr-FR') {
    if (msgLower.includes('oui') || msgLower.includes('merci') || msgLower.includes('veux') || msgLower.includes('intéressé')) {
      reply = `Super ! Nos services peuvent automatiser votre flux de travail. Préférez-vous un créneau le matin ou l'après-midi pour une courte démo de 10 minutes demain ?`;
    } else {
      reply = `Je comprends, ${leadName}. Quel est le principal obstacle dans votre processus de vente actuel ?`;
    }
  } else if (userLang === 'de-DE') {
    if (msgLower.includes('ja') || msgLower.includes('danke') || msgLower.includes('will') || msgLower.includes('interessiert')) {
      reply = `Super! Unsere Dienstleistungen können Ihre Arbeitsabläufe automatisieren. Bevorzugen Sie morgen einen Termin am Vormittag oder am Nachmittag für eine kurze 10-minütige Demo?`;
    } else {
      reply = `Ich verstehe, ${leadName}. Was ist das größte Problem in Ihrem aktuellen Vertriebsprozess?`;
    }
  } else {
    // English default fallback
    if (msgLower.includes('yes') || msgLower.includes('sure') || msgLower.includes('want') || msgLower.includes('know more') || msgLower.includes('interested')) {
      reply = `Awesome! ${productDetail} can help automate your workflow and boost conversion by forty percent. Would you prefer a morning or afternoon slot for a quick 10-minute demo tomorrow?`;
    } else if (msgLower.includes('no') || msgLower.includes('not interested') || msgLower.includes('stop') || msgLower.includes('busy')) {
      reply = `No worries at all, ${leadName}. I completely understand. Thanks for your time, and have a wonderful day!`;
    } else if (msgLower.includes('price') || msgLower.includes('cost') || msgLower.includes('much')) {
      reply = `Our pricing starts at just ninety-nine dollars a month, which includes full setup. I can send you a brochure. Do you have a preferred email address?`;
    } else {
      reply = `I hear you, ${leadName}. Since you showed interest in ${interest}, what is the biggest bottleneck in your sales process?`;
    }
  }

  res.json({ text: reply });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  // Start countdown on boot if there are existing New leads
  const existingLeads = readLeads();
  if (existingLeads.some(l => l.status === 'New')) {
    startServerCountdown();
  }
});
