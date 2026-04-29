import Faq from '../models/Faq.js';

export const getFaqs = async (req, res) => {
  try {
    const faqs = await Faq.find();
    
    // If database is empty, seed it with initial data
    if (faqs.length === 0) {
      const initialFaqs = [
        {
          question_en: "What is the minimum age to vote in India?",
          answer_en: "The minimum age to vote in India is 18 years.",
          question_hi: "भारत में मतदान करने की न्यूनतम आयु क्या है?",
          answer_hi: "भारत में मतदान करने की न्यूनतम आयु 18 वर्ष है।",
          category: "eligibility"
        },
        {
          question_en: "What is an EVM?",
          answer_en: "EVM stands for Electronic Voting Machine, used to cast votes electronically instead of using paper ballots.",
          question_hi: "EVM क्या है?",
          answer_hi: "EVM का मतलब इलेक्ट्रॉनिक वोटिंग मशीन है, जिसका उपयोग पेपर बैलट के बजाय इलेक्ट्रॉनिक रूप से वोट डालने के लिए किया जाता है।",
          category: "general"
        },
        {
          question_en: "How can I check if my name is on the voter list?",
          answer_en: "You can check your name on the Electoral Roll online at the NVSP website or the Voter Helpline App.",
          question_hi: "मैं कैसे जांच सकता हूं कि मेरा नाम मतदाता सूची में है या नहीं?",
          answer_hi: "आप NVSP वेबसाइट या वोटर हेल्पलाइन ऐप पर ऑनलाइन मतदाता सूची में अपना नाम देख सकते हैं।",
          category: "registration"
        }
      ];
      await Faq.insertMany(initialFaqs);
      return res.status(200).json(initialFaqs);
    }

    res.status(200).json(faqs);
  } catch (error) {
    console.error("Error fetching FAQs:", error);
    res.status(500).json({ error: "Failed to fetch FAQs" });
  }
};
