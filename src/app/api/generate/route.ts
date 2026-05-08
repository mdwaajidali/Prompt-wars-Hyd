import { NextResponse } from 'next/server';
import { generateTripPlan } from '@/lib/gemini';

// Helper function to sanitize input strings to prevent prompt injection or XSS
const sanitizeInput = (str: any) => {
  if (typeof str !== 'string') return '';
  // Basic sanitization: remove potentially dangerous characters, limit length
  return str.replace(/[<>{}()]/g, '').trim().substring(0, 100);
};

export async function POST(req: Request) {
  try {
    // Only allow POST requests (handled by Next.js by default via export async function POST)
    const body = await req.json();
    
    // Strict Input Validation (Security Criteria)
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
    }

    const destination = sanitizeInput(body.destination);
    const duration = sanitizeInput(body.duration);
    const travelers = parseInt(body.travelers, 10);
    const purpose = sanitizeInput(body.purpose);
    const budget = sanitizeInput(body.budget);

    if (!destination || destination.length < 2) {
      return NextResponse.json({ error: 'Valid destination is required' }, { status: 400 });
    }
    
    if (isNaN(travelers) || travelers < 1 || travelers > 20) {
      return NextResponse.json({ error: 'Valid number of travelers is required (1-20)' }, { status: 400 });
    }

    // Check API Key securely
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is missing in server environment variables. Please add it to your .env.local file.' },
        { status: 500 } // Don't expose this as a client error
      );
    }

    const safePreferences = { destination, duration, travelers, purpose, budget };
    const tripPlan = await generateTripPlan(safePreferences);
    
    return NextResponse.json(tripPlan);
  } catch (error: any) {
    // Log securely on server, do not leak stack traces to client
    console.error('API Route Security/Execution Error:', error.message);
    return NextResponse.json(
      { error: 'An unexpected error occurred while processing your request.' },
      { status: 500 }
    );
  }
}
