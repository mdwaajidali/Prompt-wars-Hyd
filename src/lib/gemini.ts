import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the Gemini API client
const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export async function generateTripPlan(preferences: any) {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not set in environment variables.');
  }

  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `
    You are an expert, highly intelligent AI travel assistant for an app called TripGenie.
    Your core expectation is to demonstrate "Logical decision making based on user context."
    
    USER CONTEXT:
    - Destination: ${preferences.destination}
    - Duration: ${preferences.duration}
    - Travelers: ${preferences.travelers}
    - Budget: ${preferences.budget}
    - Purpose: ${preferences.purpose}

    Analyze this context. If the budget is tight but the purpose is 'Leisure', suggest cost-effective relaxation. If 'Adventure' and 'High Budget', suggest premium thrill experiences. You MUST explain your logical reasoning.

    Return the response strictly as a JSON object matching this format, with NO markdown wrapping (no \`\`\`json):
    {
      "destination": "Name of destination",
      "summary": "Short 1-2 sentence engaging summary",
      "contextualReasoning": "A 2-3 sentence explanation of the logical decisions you made based specifically on their budget, travelers, and purpose context. Explain WHY you chose these specific things.",
      "estimatedCost": "Total estimated cost string",
      "days": [
        {
          "day": 1,
          "date": "Date format",
          "activities": [
            { "time": "09:00 AM", "title": "Activity Name", "type": "indoor|outdoor|food", "cost": "Cost" }
          ]
        }
      ]
    }
    Make sure to provide valid JSON.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text();
    // Clean up markdown formatting if present
    text = text.replace(/```json\n?|\n?```/g, '');
    return JSON.parse(text);
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw error;
  }
}
