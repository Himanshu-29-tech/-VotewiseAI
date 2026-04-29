export const handleChat = async (req, res) => {
  try {
    const { message, language } = req.body;
    
    // In a real application, this would call OpenAI or another LLM API
    // For this demonstration, we use a smart mock based on keywords
    
    const msgLower = message.toLowerCase();
    let responseText = "";

    if (language === 'hi') {
      if (msgLower.includes('register') || msgLower.includes('पंजीकरण')) {
        responseText = "मतदाता पंजीकरण के लिए, आपको फॉर्म 6 भरना होगा। आप इसे राष्ट्रीय मतदाता सेवा पोर्टल (NVSP) के माध्यम से ऑनलाइन कर सकते हैं या अपने बीएलओ (बूथ लेवल ऑफिसर) से संपर्क कर सकते हैं।";
      } else if (msgLower.includes('evm') || msgLower.includes('ईवीएम')) {
        responseText = "EVM (इलेक्ट्रॉनिक वोटिंग मशीन) का उपयोग चुनाव में इलेक्ट्रॉनिक रूप से वोट डालने के लिए किया जाता है। यह सुरक्षित और पारदर्शी है।";
      } else if (msgLower.includes('nota') || msgLower.includes('नोटा')) {
        responseText = "NOTA (इनमें से कोई नहीं) मतदाताओं को किसी भी उम्मीदवार को नहीं चुनने का विकल्प देता है। यह चुनाव प्रणाली में नकारात्मक मतदान को व्यक्त करने का एक तरीका है।";
      } else if (msgLower.includes('lok sabha') || msgLower.includes('लोक सभा')) {
        responseText = "लोकसभा संसद का निचला सदन है। इसके सदस्य सीधे जनता द्वारा चुने जाते हैं।";
      } else {
        responseText = "मैं वोटवाइज़ एआई हूँ। मैं चुनाव, मतदान प्रक्रिया और ईवीएम के बारे में आपके सवालों के जवाब दे सकता हूँ। कृपया अपना प्रश्न स्पष्ट करें।";
      }
    } else {
      if (msgLower.includes('register') || msgLower.includes('registration')) {
        responseText = "To register as a voter, you need to fill out Form 6. You can do this online via the National Voters' Service Portal (NVSP) or by contacting your Booth Level Officer (BLO).";
      } else if (msgLower.includes('evm')) {
        responseText = "An EVM (Electronic Voting Machine) is used to cast votes electronically in elections. It consists of a Control Unit and a Balloting Unit, ensuring a secure and transparent voting process.";
      } else if (msgLower.includes('nota')) {
        responseText = "NOTA stands for 'None of the Above'. It allows voters to officially register a vote of rejection for all candidates running in an election.";
      } else if (msgLower.includes('lok sabha') || msgLower.includes('vidhan sabha')) {
        responseText = "Lok Sabha is the lower house of India's bicameral Parliament, with Members of Parliament (MPs) elected by the citizens. Vidhan Sabha refers to the State Legislative Assembly, whose members (MLAs) are also elected by citizens but serve at the state level.";
      } else if (msgLower.includes('step') || msgLower.includes('process')) {
        responseText = "The election process generally involves: 1. Notification, 2. Filing Nominations, 3. Campaigning, 4. Polling Day, 5. Counting of Votes, and 6. Declaration of Results.";
      } else {
        responseText = "I am VoteWise AI, your election education assistant. I can help answer questions about voter registration, EVMs, NOTA, the election timeline, and more. How can I help you today?";
      }
    }

    // Simulate API delay
    setTimeout(() => {
      res.status(200).json({ reply: responseText });
    }, 1000);

  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({ error: "Failed to process chat message" });
  }
};
