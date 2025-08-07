import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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",
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export const generateBookSummary = async (bookTitle, subscriptionPlan) => {
  try {
    const prompt = `Create a comprehensive book summary for "${bookTitle}" in the following JSON format:
    {
      "title": "Book Title",
      "author": "Author Name",
      "mindMap": {
        "central": "Main theme",
        "branches": [
          {
            "title": "Key concept 1",
            "leaves": ["detail 1", "detail 2", "detail 3"]
          },
          {
            "title": "Key concept 2", 
            "leaves": ["detail 1", "detail 2", "detail 3"]
          }
        ]
      },
      "highlights": [
        "Key insight 1",
        "Key insight 2", 
        "Key insight 3",
        "Key insight 4"
      ],
      "flashcards": [
        {
          "id": 1,
          "front": "Question about key concept",
          "back": "Answer explaining the concept"
        }
      ]
    }

    Focus on actionable insights and key frameworks. Include 4-6 mind map branches with 3-4 leaves each, 4-6 key highlights, and ${subscriptionPlan === 'premium' ? '8-10' : '4-5'} flashcards.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.7,
    });

    const content = completion.choices[0].message.content;
    
    // Extract JSON from the response
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    throw new Error('Failed to parse AI response');
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw error;
  }
};