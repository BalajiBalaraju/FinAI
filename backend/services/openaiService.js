import OpenAI from 'openai';

// We do not throw immediately if missing, to prevent crashing the server if the user hasn't added a key yet.
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key',
});

export const generateFinancialInsights = async (transactions) => {
  // We minimize data sent to OpenAI to save tokens and maintain privacy
  const simplifiedData = transactions.map(t => ({
    amount: t.amount,
    type: t.type,
    category: t.category,
    date: t.date
  }));

  const prompt = `
  You are an expert AI financial advisor. Review this transaction data and provide 3 short, punchy, actionable financial insights. 
  Keep them brief (max 2 sentences each). Focus on spending patterns, overspending, or savings opportunities. Use Markdown list format.
  
  Data:
  ${JSON.stringify(simplifiedData)}
  `;

  try {
    // If Dummy Key is present, don't execute
    if (process.env.OPENAI_API_KEY === 'your_openai_api_key_here' || !process.env.OPENAI_API_KEY) {
      return "- Add your real `OPENAI_API_KEY` in `backend/.env` to see real AI predictions.\n- You spent 30% more on Food this month (Demo insight).\n- Your savings decreased compared to last month (Demo insight).";
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "system", content: prompt }],
      temperature: 0.7,
      max_tokens: 300
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("OpenAI Error:", error.message);
    return "AI Insights are currently unavailable. Please ensure your OpenAI API Key is valid.";
  }
};

export const chatWithAdvisor = async (transactions, userMessage) => {
  const simplifiedData = transactions.map(t => ({
    amount: t.amount,
    type: t.type,
    category: t.category,
    date: t.date
  }));

  const systemPrompt = `
  You are a helpful AI financial assistant named FinAI. You have access to the user's recent transactions.
  Answer their questions about their finances quickly, concisely, and professionally.
  Here is their financial data context:
  ${JSON.stringify(simplifiedData)}
  `;

  try {
    if (process.env.OPENAI_API_KEY === 'your_openai_api_key_here' || !process.env.OPENAI_API_KEY) {
      return "This is a demo response. Please provide an active OpenAI API key in `backend/.env` to chat with your real financial data.";
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
      ],
      temperature: 0.7,
      max_tokens: 300
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error("OpenAI Error:", error.message);
    return "I am unable to process your request at the moment. Please check your API configuration.";
  }
};
