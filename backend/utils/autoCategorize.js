export const autoCategorize = (description) => {
  if (!description) return 'Miscellaneous';

  const desc = description.toLowerCase();
  
  // Rule-based classification mapping
  const rules = [
    { category: 'Food & Dining', keywords: ['zomato', 'swiggy', 'mcdonalds', 'kfc', 'restaurant', 'cafe', 'starbucks', 'grocery', 'food'] },
    { category: 'Travel & Transport', keywords: ['uber', 'lyft', 'taxi', 'flight', 'train', 'metro', 'gas', 'shell', 'fuel', 'transit'] },
    { category: 'Housing', keywords: ['rent', 'mortgage', 'maintenance', 'electricity', 'water', 'internet'] },
    { category: 'Entertainment', keywords: ['netflix', 'spotify', 'movie', 'cinema', 'game', 'concert', 'steam'] },
    { category: 'Shopping', keywords: ['amazon', 'flipkart', 'walmart', 'store', 'clothes', 'shoes'] },
    { category: 'Healthcare', keywords: ['pharmacy', 'doctor', 'hospital', 'clinic', 'medicine', 'gym'] }
  ];

  for (const rule of rules) {
    if (rule.keywords.some(keyword => desc.includes(keyword))) {
      return rule.category;
    }
  }

  // Fallback to Miscellaneous if no match found
  return 'Miscellaneous';
};
