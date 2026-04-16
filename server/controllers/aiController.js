// import { GoogleGenerativeAI } from "@google/generative-ai";


// const ai = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// export const parseInvoiceFromText = async (req, res) => {
//     const { text } = req.body;
//     if (!text) {
//         return res.status(400).json({ success: false, message: 'Text is required' });
//     }

//     try {
//         const prompt = `You are an expert invoice data extraction. Analyze the following text and extract the relevant Information to create an invoice. The output MUST be a valid JSON object .
//         The JSON object should have the following structure:
//         {
//             "clientName": "string",
//             "email": "string",
//             "address": "string",
//             "items": [
//                 {
//                     "name": "string",
//                     "quantity": number,
//                     "unitPrice": number,
//                     "taxPercent": number
//                 }
//             ],
//         }

//         Here is the text to parse:
//         -------Text Start---------
//         ${text}
//         -------Text End-----------

//         Extract the data and provide only the JSON object
//         `
//         const response = await ai.models.generateContent({
//             model: 'gemini-1.5-flash-latest',
//             contents: prompt
//         })

//         const responseText = response.text;

//         if (typeof responseText !== 'string') {
//             if (typeof response.text === "function") {
//                 responseText = response.text();
//             }
//             else {
//                 throw new Error('Cloud not extract text from AI respose')
//             }
//         }

//         const cleanedJson = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
//         const parsedData = JSON.parse(cleanedJson)

//         return res.status(201).json(parsedData)

//     } catch (error) {
//         console.log('Error parsing invoice with AI:', error)
//         return res.status(500).json({ success: false, message: "Failed to parse ivoice data from text", details: error.message });
//     }
// }



import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyB88DSuEkmg5wXAoCqACNchdE1tlnPzskI    ";

console.log('🔧 Initializing Gemini AI with your API key...');

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ 
    model: 'gemini-1.5-flash-latest',
    generationConfig: {
        temperature: 0.1, // Lower temperature for more consistent JSON output
        maxOutputTokens: 1000,
    }
});

console.log('✅ Gemini AI initialized successfully');

export const parseInvoiceFromText = async (req, res) => {
    const { text } = req.body;
    
    console.log('📥 Received request with text length:', text?.length);
    
    if (!text) {
        return res.status(400).json({ success: false, message: 'Text is required' });
    }

    try {
        const prompt = `You are an expert at extracting invoice data. Analyze the following text and extract invoice information into this exact JSON format:

{
    "clientName": "string",
    "email": "string",
    "address": "string",
    "items": [
        {
            "name": "string",
            "quantity": number,
            "unitPrice": number,
            "taxPercent": number
        }
    ]
}

Text to analyze:
"${text}"

Return ONLY the JSON object. Do not include any other text, explanations, or markdown formatting.`;

        console.log('🚀 Sending request to Gemini...');
        
        const result = await model.generateContent(prompt);
        console.log('✅ Received response from Gemini');
        
        const responseText = result.response.text();
        console.log('📄 Raw response:', responseText);

        // Clean the response - remove any code blocks
        const cleanedJson = responseText
            .replace(/```json/g, '')
            .replace(/```/g, '')
            .trim();

        console.log('🧹 Cleaned JSON:', cleanedJson);
        
        const parsedData = JSON.parse(cleanedJson);
        console.log('✅ Successfully parsed invoice data');

        return res.status(200).json(parsedData);

    } catch (error) {
        console.error('❌ Error parsing invoice:', error.message);
        
        // Specific error handling
        if (error.message.includes('API_KEY_INVALID') || error.message.includes('expired')) {
            return res.status(500).json({ 
                success: false, 
                message: "API key issue",
                details: "Your API key may be invalid or expired. Please check your Google AI Studio account."
            });
        }
        
        if (error.message.includes('quota')) {
            return res.status(500).json({ 
                success: false, 
                message: "API quota exceeded",
                details: "You may have exceeded your free quota. Check your Google Cloud Console."
            });
        }
        
        if (error.name === 'SyntaxError') {
            return res.status(500).json({ 
                success: false, 
                message: "Invalid JSON response from AI",
                details: "The AI returned malformed JSON. Please try again with different text.",
                rawResponse: error.message
            });
        }

        return res.status(500).json({ 
            success: false, 
            message: "Failed to parse invoice data", 
            details: error.message 
        });
    }
};