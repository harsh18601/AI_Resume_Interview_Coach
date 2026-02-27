import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY;

if (!apiKey && process.env.NODE_ENV === 'production') {
  console.warn('Warning: OPENAI_API_KEY is missing. AI features will not work.');
}

export const openai = new OpenAI({
  apiKey: apiKey || 'dummy_key_for_build',
});
