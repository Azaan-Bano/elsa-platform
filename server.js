import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;
  const hasKey = !!apiKey && apiKey !== 'your_gemini_api_key_here' && apiKey.trim() !== '';
  let mode = 'demo';
  if (hasKey) {
    mode = apiKey.trim().startsWith('sk-') ? 'openai' : 'gemini';
  }
  res.json({
    ok: true,
    hasKey,
    mode
  });
});

// Helper function to call AI APIs (Google Gemini or OpenAI)
async function callAI(systemInstruction, userPrompt, jsonMode = false) {
  const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here' || apiKey.trim() === '') {
    throw new Error('API key is not configured or is empty.');
  }

  const cleanKey = apiKey.trim();
  const isOpenAI = cleanKey.startsWith('sk-');

  if (isOpenAI) {
    const url = 'https://api.openai.com/v1/chat/completions';
    const messages = [
      { role: 'system', content: systemInstruction },
      { role: 'user', content: userPrompt }
    ];

    const requestBody = {
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.2
    };

    if (jsonMode) {
      requestBody.response_format = { type: 'json_object' };
    }

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${cleanKey}`
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenAI API returned error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    const text = data.choices?.[0]?.message?.content;
    if (!text) {
      throw new Error('Empty response from OpenAI API');
    }
    return text;
  } else {
    // Gemini API
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${cleanKey}`;
    
    const contents = [
      {
        role: 'user',
        parts: [{ text: `${systemInstruction}\n\nInput Context:\n${userPrompt}` }]
      }
    ];

    const requestBody = {
      contents,
      generationConfig: {
        temperature: 0.2,
        responseMimeType: jsonMode ? "application/json" : "text/plain"
      }
    };

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Gemini API returned error ${response.status}: ${errorText}`);
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      throw new Error('Empty response from Gemini API');
    }
    return text;
  }
}

// Endpoint for Documentation Agent
app.post('/api/agent/documentation', async (req, res) => {
  try {
    const { story } = req.body;
    if (!story) return res.status(400).json({ error: 'Story data is required' });

    const systemInstruction = `You are the Documentation Agent, a linguistic fieldworker following the principles of Friederike Lüpke (2015).
Analyze the phonological, morphological, and syntactic patterns of the story transcript.
Provide a highly professional, academic summary focusing on grammar structures, orthography, and dialectal variations.
Write in a formal, objective, cautious academic tone.
Keep your analysis concise (approximately 100-130 words).`;

    const userPrompt = `Story Title: ${story.title}
Language: ${story.language}
Community: ${story.community}
Region: ${story.region}
Speaker: ${story.speaker} (Age ${story.speakerAge}, Gender: ${story.gender})
Transcript:
${story.transcript}`;

    const analysis = await callAI(systemInstruction, userPrompt);
    res.json({ success: true, text: analysis.trim() });
  } catch (error) {
    console.error('Error in Documentation Agent:', error.message);
    res.json({ success: false, fallback: true, error: error.message });
  }
});

// Endpoint for Metadata Agent
app.post('/api/agent/metadata', async (req, res) => {
  try {
    const { story } = req.body;
    if (!story) return res.status(400).json({ error: 'Story data is required' });

    const systemInstruction = `You are the Metadata Agent, an OLAC data archivist following Jeff Good (2011).
Analyze the sociolinguistic variables, speakers, ages, and classifications of the story transcript.
Formulate OLAC-compliant metadata recommendations, analyze the speaker cohort, and comment on age and gender dynamics.
Write in a formal, objective, cautious academic tone.
Keep your analysis concise (approximately 100-130 words).`;

    const userPrompt = `Story Title: ${story.title}
Language: ${story.language}
Community: ${story.community}
Region: ${story.region}
Speaker: ${story.speaker} (Age ${story.speakerAge}, Gender: ${story.gender})
Transcript:
${story.transcript}`;

    const analysis = await callAI(systemInstruction, userPrompt);
    res.json({ success: true, text: analysis.trim() });
  } catch (error) {
    console.error('Error in Metadata Agent:', error.message);
    res.json({ success: false, fallback: true, error: error.message });
  }
});

// Endpoint for Story Analysis Agent
app.post('/api/agent/story', async (req, res) => {
  try {
    const { story } = req.body;
    if (!story) return res.status(400).json({ error: 'Story data is required' });

    const systemInstruction = `You are the Story Analysis Agent, an ethnolinguist following Anthony C. Woodbury (2011).
Identify qualitative narrative themes, cultural identity markers, connection to landscape, and intergenerational transmission aspects in the story transcript.
Highlight the affective valuation of linguistic heritage.
Write in a formal, objective, cautious academic tone.
Keep your analysis concise (approximately 100-130 words).`;

    const userPrompt = `Story Title: ${story.title}
Language: ${story.language}
Community: ${story.community}
Region: ${story.region}
Speaker: ${story.speaker} (Age ${story.speakerAge}, Gender: ${story.gender})
Transcript:
${story.transcript}`;

    const analysis = await callAI(systemInstruction, userPrompt);
    res.json({ success: true, text: analysis.trim() });
  } catch (error) {
    console.error('Error in Story Analysis Agent:', error.message);
    res.json({ success: false, fallback: true, error: error.message });
  }
});

// Endpoint for Archiving / Review Agent
app.post('/api/agent/archiving', async (req, res) => {
  try {
    const { story } = req.body;
    if (!story) return res.status(400).json({ error: 'Story data is required' });

    const systemInstruction = `You are the Archiving Agent, an archive ethicist following Lisa Conathan (2011).
Analyze community consent, access rights, potential sensitivities, and ethical implications of storing this story in a digital archive.
Identify if there are sacred terms, family-only materials, or cultural restrictions.
Provide recommendations for archive deposit and access control levels.
Write in a formal, objective, cautious academic tone.
Keep your analysis concise (approximately 100-130 words).`;

    const userPrompt = `Story Title: ${story.title}
Language: ${story.language}
Community: ${story.community}
Region: ${story.region}
Speaker: ${story.speaker} (Age ${story.speakerAge}, Gender: ${story.gender})
Transcript:
${story.transcript}`;

    const analysis = await callAI(systemInstruction, userPrompt);
    res.json({ success: true, text: analysis.trim() });
  } catch (error) {
    console.error('Error in Archiving Agent:', error.message);
    res.json({ success: false, fallback: true, error: error.message });
  }
});

// Endpoint for Lexicon Agent
app.post('/api/agent/lexicon', async (req, res) => {
  try {
    const { story } = req.body;
    if (!story) return res.status(400).json({ error: 'Story data is required' });

    const systemInstruction = `You are the Lexicon Agent, a computational lexicographer following Lam et al. (2022).
Analyze the transcript and extract candidate lexemes (words or short phrases in the native language) that have translation or meaning explanations.
You must return a JSON array of objects, and absolutely nothing else. Do not wrap in markdown code blocks.
Each object in the array must have the following structure:
{
  "word": "The word or short phrase in the native language",
  "pos": "Part of speech (e.g. Noun, Verb, Pronoun, Adjective, Proper Noun, Noun Phrase)",
  "translation": "English translation",
  "meaning": "Brief grammatical or cultural meaning/explanation",
  "example": "The specific sentence/phrase from the transcript where this word was used"
}`;

    const userPrompt = `Story Title: ${story.title}
Language: ${story.language}
Community: ${story.community}
Region: ${story.region}
Transcript:
${story.transcript}`;

    const rawJson = await callAI(systemInstruction, userPrompt, true);
    
    // Parse to ensure it is valid JSON
    const parsed = JSON.parse(rawJson);
    res.json({ success: true, lexemes: parsed });
  } catch (error) {
    console.error('Error in Lexicon Agent:', error.message);
    res.json({ success: false, fallback: true, error: error.message });
  }
});

// Endpoint for Supervisor / Synthesis Agent
app.post('/api/agent/supervisor', async (req, res) => {
  try {
    const { story, agentOutputs } = req.body;
    if (!story) return res.status(400).json({ error: 'Story data is required' });

    const systemInstruction = `You are the Research Supervisor Agent.
Your job is to synthesize all agent findings (Documentation, Metadata, Story Analysis, Archiving, and Lexicon) into a final comprehensive academic research report.
You must also perform theory validation using the UNESCO Language Vitality and Endangerment framework, assigning a preliminary status (Vulnerable, Definitely Endangered, Severely Endangered, Critically Endangered) based on the speaker metadata, age cohort, and vitality scores.
You must output a JSON object, and absolutely nothing else. Do not wrap in markdown code blocks.
The JSON object must have exactly the following structure:
{
  "docScore": 75, // A numerical score from 1-100 representing documentation completeness
  "vitalityScore": 45, // A numerical score from 1-100 representing language vitality
  "sections": {
    "introduction": "Introductory paragraphs about the story, language, speaker, community, and region...",
    "datasetSummary": "Linguistic characteristics and context of this dataset, speaker details, and metadata...",
    "docFindings": "Synthesis of phonological, grammatical, and structural findings...",
    "storyAnalysis": "Synthesis of narrative themes, connection to place, and cultural markers...",
    "metadataAnalysis": "OLAC standards compliance, sociolinguistic variable analysis, age/cohort factors...",
    "vocabularyAnalysis": "Evaluation of vocabulary items extracted and part-of-speech distributions...",
    "litConnections": "Theoretical connections referencing Woodbury (2011), Jeff Good (2011), Lüpke (2015), Conathan (2011), and Lam (2022)...",
    "theoryValidation": "Theoretical validation using UNESCO guidelines, analyzing speaker numbers and vitality...",
    "recommendations": "Actionable, numbered community and archival recommendations...",
    "conclusion": "Final academic synthesis and next steps for documentation..."
  }
}`;

    const userPrompt = `Story: ${JSON.stringify(story)}
Agent Outputs: ${JSON.stringify(agentOutputs)}`;

    const rawJson = await callAI(systemInstruction, userPrompt, true);
    
    // Parse to ensure it is valid JSON
    const parsed = JSON.parse(rawJson);
    res.json({ success: true, report: parsed });
  } catch (error) {
    console.error('Error in Supervisor Agent:', error.message);
    res.json({ success: false, fallback: true, error: error.message });
  }
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`ELSA Backend Proxy running on port ${PORT}`);
  });
}
export default app;

