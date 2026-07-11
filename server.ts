import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

// Fix for ES modules __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Body parsing middlewares
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// In-Memory Database for consultations, leads, messages, and newsletter
const appointments = [
  {
    id: 'appt-1',
    lawyerId: 'ali-ashfaq',
    lawyerName: 'Mian Ali Ashfaq',
    clientName: 'Tariq Mahmood',
    clientPhone: '+92 300 1234567',
    clientEmail: 'tariq.mahmood@example.com',
    dateTime: '2026-07-15T14:30',
    practiceArea: 'Criminal Law',
    description: 'Received a police inquiry notice regarding a business dispute. Need pre-arrest bail strategy.',
    status: 'Confirmed',
    documents: [],
    messages: [
      { sender: 'client', text: 'Salam Alaikum Sir, I have uploaded the notice copy. Please review.', timestamp: '2026-07-11T10:00:00Z' },
      { sender: 'lawyer', text: 'Walaikum Assalam. Do not worry. The notice appears to be civil in nature but framed as criminal. I will prepare the bail petition draft as a safeguard. See you on the 15th.', timestamp: '2026-07-11T11:15:00Z' }
    ]
  },
  {
    id: 'appt-2',
    lawyerId: 'sidra-qureshi',
    lawyerName: 'Sidra Qureshi',
    clientName: 'Fiza Bibi',
    clientPhone: '+92 321 9876543',
    clientEmail: 'fiza.bibi@example.com',
    dateTime: '2026-07-18T11:00',
    practiceArea: 'Family Law',
    description: 'Seeking Khula (divorce) representation and recovery of child maintenance from ex-spouse.',
    status: 'Pending',
    documents: [{ name: 'nikahnama_copy.pdf', size: '1.2 MB', content: '[Mock Scanned Nikahnama Text]' }],
    messages: [
      { sender: 'client', text: 'Sister, I have uploaded the Nikahnama. The dower is still unpaid.', timestamp: '2026-07-11T09:30:00Z' }
    ]
  }
];

const leads = [
  {
    id: 'lead-1',
    name: 'Kashif Ali',
    email: 'kashif.ali@example.pk',
    phone: '0333-5551212',
    practiceArea: 'Tax Law',
    subject: 'FBR Audit Notice 2025',
    message: 'I received an audit notice under Section 177 for tax year 2025. I am a filer and have all bank statements ready. Need representation.',
    status: 'New',
    date: '2026-07-10T14:00:00Z'
  },
  {
    id: 'lead-2',
    name: 'Zainab Shah',
    email: 'z.shah@example.com',
    phone: '0345-4443332',
    practiceArea: 'Cyber Crime Law',
    subject: 'Impersonation on Facebook',
    message: 'Someone created a fake profile with my pictures and is blackmailing my friends. I want to register an FIA cyber crime complaint immediately.',
    status: 'Contacted',
    date: '2026-07-09T18:22:00Z'
  }
];

const newsletterSubscribers = new Set<string>(['pakistan.lawyer@example.com', 'overseas.paki@example.com']);

// Lazy initialization helper for Gemini API
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.trim() === '') {
      throw new Error('GEMINI_API_KEY is not configured in the Secrets panel.');
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// API Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// GET Appointments
app.get('/api/appointments', (req, res) => {
  res.json(appointments);
});

// POST Appointment
app.post('/api/appointments', (req, res) => {
  const { lawyerId, lawyerName, clientName, clientPhone, clientEmail, dateTime, practiceArea, description, documents } = req.body;
  if (!clientName || !clientPhone || !clientEmail || !dateTime || !lawyerId) {
    return res.status(400).json({ error: 'Missing required appointment fields.' });
  }

  const newAppt = {
    id: `appt-${Date.now()}`,
    lawyerId,
    lawyerName,
    clientName,
    clientPhone,
    clientEmail,
    dateTime,
    practiceArea,
    description: description || '',
    status: 'Pending' as const,
    documents: documents || [],
    messages: [
      { sender: 'client' as const, text: `Appointment booked for ${dateTime}. Query: ${description || 'No description provided.'}`, timestamp: new Date().toISOString() }
    ]
  };

  appointments.unshift(newAppt);
  res.status(201).json(newAppt);
});

// POST send message in appointment
app.post('/api/appointments/:id/messages', (req, res) => {
  const { id } = req.params;
  const { sender, text } = req.body;
  if (!text || !sender) {
    return res.status(400).json({ error: 'Sender and text are required.' });
  }

  const appt = appointments.find(a => a.id === id);
  if (!appt) {
    return res.status(404).json({ error: 'Appointment not found.' });
  }

  const newMsg = {
    sender: sender as 'client' | 'lawyer',
    text,
    timestamp: new Date().toISOString()
  };

  if (!appt.messages) {
    appt.messages = [];
  }
  appt.messages.push(newMsg);

  // Trigger auto lawyer reply simulation in 1.5 seconds for incredible user experience!
  if (sender === 'client') {
    setTimeout(() => {
      const autoResponses = [
        "Assalam Alaikum. I have received your message and will review it carefully shortly. Please make sure all relevant court notices are uploaded here.",
        "Thank you for the update. I am currently in a High Court hearing but my associate has logged your query. We will discuss this in our upcoming consultation.",
        "Walaikum Assalam. Understood. I am compiling the legal references for your case. Rest assured, we will represent your interests strongly.",
        "Understood. Please keep all original documents ready for our video session."
      ];
      const randomReply = autoResponses[Math.floor(Math.random() * autoResponses.length)];
      appt.messages?.push({
        sender: 'lawyer',
        text: randomReply,
        timestamp: new Date().toISOString()
      });
    }, 1500);
  }

  res.status(201).json(appt);
});

// GET Leads
app.get('/api/leads', (req, res) => {
  res.json(leads);
});

// POST Lead (Free Consultation request)
app.post('/api/leads', (req, res) => {
  const { name, email, phone, practiceArea, subject, message } = req.body;
  if (!name || !phone || !message) {
    return res.status(400).json({ error: 'Name, phone, and message are required.' });
  }

  const newLead = {
    id: `lead-${Date.now()}`,
    name,
    email: email || '',
    phone,
    practiceArea: practiceArea || 'General Advice',
    subject: subject || 'General Consultation Inquiry',
    message,
    status: 'New' as const,
    date: new Date().toISOString()
  };

  leads.unshift(newLead);
  res.status(201).json(newLead);
});

// POST Newsletter Signup
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  newsletterSubscribers.add(email);
  res.status(201).json({ success: true, count: newsletterSubscribers.size });
});

// POST Gemini AI Legal Assistant Chatbot
app.post('/api/gemini/chat', async (req, res) => {
  const { message, history } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message field is required.' });
  }

  try {
    const ai = getGeminiClient();
    
    const formattedHistory = (history || []).map((h: { role: string; content: string }) => {
      return {
        role: h.role === 'user' ? 'user' : 'model',
        parts: [{ text: h.content }]
      };
    });

    const systemInstruction = `You are a helpful, professional, and certified AI Legal Assistant specialized in Pakistani Laws. 
You assist individuals, businesses, and overseas Pakistanis with general legal information.
You have solid knowledge of the Pakistan Penal Code (PPC), Code of Criminal Procedure (CrPC), Code of Civil Procedure (CPC), Muslim Family Laws Ordinance, PECA 2016, and FBR Taxation rules.

CRITICAL DISCLOSURE RULES:
1. At the very beginning or end of your message, you MUST ALWAYS provide a highly prominent disclaimer in bold:
"**DISCLAIMER (اہم انتباہ): I am an AI assistant, not a lawyer. This information is for general educational/guidance purposes only and is not a substitute for formal legal advice from a licensed Advocate. (میں ایک اے آئی اسسٹنٹ ہوں، وکیل نہیں۔ یہ معلومات صرف تعلیمی اور عام رہنمائی کے لیے ہیں اور کسی لائسنس یافتہ ایڈوکیٹ کے باضابطہ قانونی مشورے کا متبادل نہیں ہیں)۔**"
2. Keep your tone professional, authoritative, warm, and highly respectful.
3. Organize your answers with clear headings and bullet points.
4. Encourage booking a consultation with one of the qualified human lawyers on our platform (like Barrister Zahid Jamil for Corporate/Tax, Mian Ali Ashfaq for Cybercrime/Criminal, Sidra Qureshi for Family Law) for actual representation.
5. If the user writes in Roman Urdu or Urdu script, respond primarily in clear, simple Urdu or bilingual (English & Urdu) format to optimize local accessibility!`;

    const chatSession = ai.chats.create({
      model: 'gemini-3.5-flash',
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    // Feed prior history if present
    if (formattedHistory.length > 0) {
      // Direct message sending
      // Let's perform a simple generateContent since chats.create history appending is safer manually
    }

    // Call generateContent with historical context combined for safety and simplicity
    const promptParts = [];
    if (history && history.length > 0) {
      promptParts.push("Prior Chat History for Context:\n");
      history.forEach((h: { role: string; content: string }) => {
        promptParts.push(`${h.role === 'user' ? 'Client' : 'AI Legal Assistant'}: ${h.content}\n`);
      });
      promptParts.push(`\nNew Client Query: ${message}`);
    } else {
      promptParts.push(message);
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: promptParts.join('\n'),
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    res.json({ reply: response.text });
  } catch (err: any) {
    console.error('Gemini Chat API Error:', err);
    // Graceful error fallback for missing API key or issues
    res.status(200).json({ 
      reply: `**DISCLAIMER: I am an AI Legal Assistant. This information is for general educational purposes only and does not constitute formal legal advice.**\n\nI was unable to connect to the active AI brain (Gemini API). This is usually because the \`GEMINI_API_KEY\` is not yet configured in the Secrets panel, or the API quota has been exceeded.\n\n**General Guidance on your topic:**\n1. In Pakistan, most civil and property matters are handled under the Code of Civil Procedure 1908 and Transfer of Property Act 1882.\n2. Family matters (Divorce, Khula, Child Custody) are adjudicated in dedicated Family Courts.\n3. Criminal defense requires bail applications under CrPC Section 497/498.\n\n*To get a customized real-time AI legal analysis, please configure your GEMINI_API_KEY in the AI Studio platform Secrets menu.*`,
      error: err.message 
    });
  }
});

// POST Gemini AI Smart Document Categorizer & Recommendation
app.post('/api/gemini/categorize', async (req, res) => {
  const { docText } = req.body;
  if (!docText) {
    return res.status(400).json({ error: 'docText is required.' });
  }

  try {
    const ai = getGeminiClient();

    const prompt = `Analyze this legal narrative, document draft, or case statement and categorize it under one of our 12 major Pakistani practice areas.
Return the output STRICTLY as a valid JSON object matching the schema below. Do not wrap in markdown \`\`\`json blocks, just return raw JSON text.

PRACTICE AREAS to choose from:
- Criminal Law
- Family Law
- Civil Law
- Property Law
- Corporate & Business Law
- Tax Law
- Immigration Law
- Cyber Crime Law
- Banking Law
- Employment & Labor Law
- Consumer Protection
- Intellectual Property

REQUIRED JSON SCHEMA:
{
  "category": "One of the 12 exact practice areas from the list above",
  "summary": "Concise 1-2 sentence summary of the core dispute or transaction",
  "keyEntities": ["list of important entities, names, amounts, dates, or assets mentioned"],
  "recommendedAction": "A specific legal action they should take in Pakistan (e.g. File for pre-arrest bail, register trademark with IPO, send legal notice under Consumer Act, file suit in Family Court)",
  "urgency": "High" | "Medium" | "Low",
  "suggestedLawyer": "Name of one of our listed lawyers (Zahid Jamil, Asma Hamid, Ali Ashfaq, Sidra Qureshi, Bilal Ahmed, Aisha Malik) based on practice area fit",
  "urduTitle": "A translation of the legal issue title in Urdu",
  "urduSummary": "A translation of the summary in Urdu"
}

Legal Document / Statement to analyze:
${docText}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.1
      }
    });

    const parsedJson = JSON.parse(response.text || '{}');
    res.json(parsedJson);
  } catch (err: any) {
    console.error('Gemini Categorize API Error:', err);
    // Graceful fallback categorization logic based on keywords
    const textLower = docText.toLowerCase();
    let category = 'Civil Law';
    let suggestedLawyer = 'Asma Hamid';
    let urgency = 'Medium';
    let recommendedAction = 'File a civil representation in High Court';
    let urduTitle = 'سول تنازعہ (Civil Dispute)';
    let urduSummary = 'فراہم کردہ معلومات کے مطابق یہ ایک سول معاملہ معلوم ہوتا ہے۔';

    if (textLower.includes('divorce') || textLower.includes('khula') || textLower.includes('custody') || textLower.includes('wife') || textLower.includes('marriage') || textLower.includes('mehr') || textLower.includes('طلاق') || textLower.includes('خلع')) {
      category = 'Family Law';
      suggestedLawyer = 'Sidra Qureshi';
      recommendedAction = 'Draft and file a petition in the local Family Court.';
      urgency = 'High';
      urduTitle = 'عائلی تنازعہ (Family Dispute)';
      urduSummary = 'یہ معاملہ طلاق، خلع یا بچوں کی سرپرستی سے متعلق عائلی عدالت کے دائرہ اختیار میں آتا ہے۔';
    } else if (textLower.includes('jail') || textLower.includes('arrest') || textLower.includes('fir') || textLower.includes('bail') || textLower.includes('police') || textLower.includes('crime') || textLower.includes('ضمانت') || textLower.includes('پولیس')) {
      category = 'Criminal Law';
      suggestedLawyer = 'Mian Ali Ashfaq';
      recommendedAction = 'File an urgent Pre-Arrest Bail application under CrPC Section 498.';
      urgency = 'High';
      urduTitle = 'فوجداری مقدمہ (Criminal Matter)';
      urduSummary = 'یہ معاملہ ایف آئی آر، پولیس کارروائی یا گرفتاری کے خطرے سے متعلق ہے۔ فوری قانونی تحفظ کی ضرورت ہے۔';
    } else if (textLower.includes('facebook') || textLower.includes('whatsapp') || textLower.includes('hacked') || textLower.includes('cyber') || textLower.includes('online') || textLower.includes('harassment') || textLower.includes('سائبر')) {
      category = 'Cyber Crime Law';
      suggestedLawyer = 'Mian Ali Ashfaq';
      recommendedAction = 'File a formal cyber harassment petition at the FIA Cyber Crime Reporting Center.';
      urgency = 'High';
      urduTitle = 'سائبر کرائم (Cyber Crime)';
      urduSummary = 'انٹرنیٹ یا سوشل میڈیا پر ہراساں کرنے یا فیک آئی ڈی بنانے کے خلاف ایف آئی اے کا سائبر ونگ مجاز ہے۔';
    } else if (textLower.includes('tax') || textLower.includes('fbr') || textLower.includes('ntn') || textLower.includes('filer') || textLower.includes('income tax') || textLower.includes('ٹیکس')) {
      category = 'Tax Law';
      suggestedLawyer = 'Barrister Zahid Jamil';
      recommendedAction = 'Draft a response to the FBR audit/notice and verify filer credentials on the active taxpayer database.';
      urgency = 'Medium';
      urduTitle = 'ٹیکس کا معاملہ (Taxation Matter)';
      urduSummary = 'یہ ٹیکس فائلنگ، ایف بی آر نوٹس یا نیشنل ٹیکس نمبر (NTN) کے متعلق ہے۔';
    } else if (textLower.includes('company') || textLower.includes('secp') || textLower.includes('partnership') || textLower.includes('shareholder') || textLower.includes('incorporation')) {
      category = 'Corporate & Business Law';
      suggestedLawyer = 'Barrister Zahid Jamil';
      recommendedAction = 'Submit company incorporation application on the SECP portal.';
      urgency = 'Medium';
      urduTitle = 'کارپوریٹ رجسٹریشن (Corporate Registration)';
      urduSummary = 'یہ معاملہ ایس ای سی پی کے تحت کمپنی رجسٹریشن یا کاروباری شراکت داری سے متعلق ہے۔';
    }

    res.json({
      category,
      summary: `[Local Fallback Analysis] Issue concerning legal terms in input text.`,
      keyEntities: ['Determined via local parsing engine'],
      recommendedAction,
      urgency,
      suggestedLawyer,
      urduTitle,
      urduSummary,
      isFallback: true,
      errorMsg: err.message
    });
  }
});

// Configure Vite middleware in development or static hosting in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files from dist/ folder
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[PakLegal Server] Full-Stack server booted on http://0.0.0.0:${PORT}`);
  });
}

startServer();
