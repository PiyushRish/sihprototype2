'use client';

import { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/DashboardLayout';
import { MessageCircle, Send, Globe, Volume2, Mic } from 'lucide-react';

interface Message {
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function LanguageChatPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'farmer';
  const [messages, setMessages] = useState<Message[]>([
    {
      text: role === 'farmer' 
        ? '🌾 Namaste! How can I help you with hedging today?'
        : role === 'fpo'
        ? '👥 Hello! Ready to manage your FPO?'
        : '🤝 Welcome to the trading desk!',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('hi');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const languages = [
    { code: 'hi', name: 'हिन्दी (Hindi)', flag: '🇮🇳' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'te', name: 'తెలుగు (Telugu)', flag: '🇮🇳' },
    { code: 'ta', name: 'தமிழ் (Tamil)', flag: '🇮🇳' },
    { code: 'kn', name: 'ಕನ್ನಡ (Kannada)', flag: '🇮🇳' },
    { code: 'mr', name: 'मराठी (Marathi)', flag: '🇮🇳' },
    { code: 'gu', name: 'ગુજરાતી (Gujarati)', flag: '🇮🇳' },
    { code: 'bn', name: 'বাংলা (Bengali)', flag: '🇮🇳' },
  ];

  const botResponses: { [key: string]: string[] } = {
    greeting: [
      'Hello! How can I help you today?',
      'नमस्ते! आज मैं आपकी कैसे सहायता कर सकता हूँ?',
      'வணக்கம்! இன்று நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?',
      'హలో! నేడు నేను మీకు ఎలా సహాయం చేయగలను?',
    ],
    contract: [
      'To create a forward contract, go to Contracts section and click "Create Contract"',
      'फॉरवर्ड कॉन्ट्रैक्ट बनाने के लिए, कॉन्ट्रैक्ट सेक्शन पर जाएं और "Create Contract" पर क्लिक करें',
      'முன்னோக்கு ஒப்பந்தத்தை உருவாக்க, ஒப்பந்தப் பிரிவிற்குச் சென்று "Create Contract" என்பதைக் கிளிக் செய்யவும்',
      'ఫార్వర్డ్ కాంట్రాక్ట్ సృష్టించడానికి, కాంట్రాక్ట్ విభాగానికి వెళ్లి "Create Contract" క్లిక్ చేయండి',
    ],
    price: [
      'Current Soybean price: ₹5,420/Quintal. AI predicts +2.5% in 30 days.',
      'वर्तमान सोयाबीन की कीमत: ₹5,420/क्विंटल। AI 30 दिनों में +2.5% की भविष्यवाणी करता है।',
      'தற்போதைய சோயாபீன் விலை: ₹5,420/Quintal. AI 30 நாட்களில் +2.5% ஏற்படும் என்று கணிக்கிறது.',
      'ప్రస్తుత సోయాబీన్ ధర: ₹5,420/Quintal. AI 30 రోజులలో +2.5% అని అంచనా వేస్తుంది.',
    ],
    warehouse: [
      'Warehouse receipts are tokenized on blockchain for security. Upload via Warehouse section.',
      'गोदाम रसीदें सुरक्षा के लिए ब्लॉकचेन पर टोकनाइज्ड हैं। Warehouse सेक्शन से अपलोड करें।',
      'கிடங்கு ரசீது பாதுகாப்புக்காக பிளாக்செயினில் டோக்கனைஸ் செய்யப்பட்டுள்ளது. Warehouse பிரிவிலிருந்து அனுப்பவும்.',
      'గిడ్డంగి రసీదులు భద్రత కోసం బ్లాక్‌చైన్‌లో టోకెనైజ్డ్ చేయబడినవి. Warehouse విభాగం ద్వారా అప్‌లోడ్ చేయండి.',
    ],
    default: [
      'I can help with contracts, pricing, warehouse, hedging, and more!',
      'मैं कॉन्ट्रैक्ट, प्राइसिंग, गोदाम, हेजिंग और बहुत कुछ में मदद कर सकता हूं!',
      'நான் ஒப்பந்தங்கள், விலை நிர்ணயம், கிடங்கு, ஹெஜிங் மற்றும் பலவற்றில் உதவலாம்!',
      'నేను కాంట్రాక్ట్, ధర, గిడ్డంగి, హెడ్జింగ్ మరియు మరిన్నివాటితో సహాయపడగలను!',
    ],
  };

  const getResponse = (input: string): string => {
    const lower = input.toLowerCase();
    
    if (lower.includes('contract') || lower.includes('कॉन्ट्रैक्ट') || lower.includes('ஒப்பந்த')) {
      return botResponses.contract[0];
    } else if (lower.includes('price') || lower.includes('cost') || lower.includes('rate') || lower.includes('कीमत')) {
      return botResponses.price[0];
    } else if (lower.includes('warehouse') || lower.includes('गोदाम') || lower.includes('கிடங்கு')) {
      return botResponses.warehouse[0];
    } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('नमस्ते')) {
      return botResponses.greeting[0];
    }
    
    return botResponses.default[0];
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInput('');

    // Simulate bot response after a delay
    setTimeout(() => {
      const botMessage: Message = {
        text: getResponse(input),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 500);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-8 text-white shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Globe className="text-white" size={40} />
                Multilingual AI Assistant
              </h1>
              <p className="text-lg opacity-90">Chat in 8+ languages with voice support</p>
            </div>
            <div className="text-8xl opacity-20">🤖</div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-3 bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                <MessageCircle className="text-purple-500" />
                Chat Assistant
              </h2>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Volume2 size={18} />
                Voice Enabled
              </div>
            </div>

            {/* Messages */}
            <div className="h-96 overflow-y-auto space-y-4 mb-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                      msg.sender === 'user'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    <p className="text-sm">{msg.text}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {msg.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="flex items-center gap-2">
              <button className="p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                <Mic size={20} className="text-gray-600" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:outline-none text-gray-900"
              />
              <button
                onClick={handleSend}
                className="p-3 bg-gradient-to-r from-green-500 to-yellow-500 text-white rounded-xl hover:shadow-lg transition-all"
              >
                <Send size={20} />
              </button>
            </div>
          </div>

          {/* Language Selector & Quick Actions */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Globe className="text-blue-500" size={20} />
                Select Language
              </h3>
              <div className="space-y-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setSelectedLanguage(lang.code)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-left ${
                      selectedLanguage === lang.code
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                    }`}
                  >
                    <span className="text-2xl">{lang.flag}</span>
                    <span className="text-sm font-medium">{lang.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <h3 className="font-bold text-gray-800 mb-4">Quick Questions</h3>
              <div className="space-y-2">
                {[
                  'Create forward contract',
                  'Check price forecast',
                  'Warehouse receipt',
                  'How hedging works?',
                ].map((q, i) => (
                  <button
                    key={i}
                    onClick={() => setInput(q)}
                    className="w-full text-left px-3 py-2 bg-gray-50 hover:bg-green-50 rounded-lg text-sm text-gray-700 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl p-6 text-white"
            >
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Volume2 /> AI Features
              </h3>
              <div className="space-y-2 text-sm opacity-90">
                <div>✓ Voice Input/Output</div>
                <div>✓ 8+ Languages</div>
                <div>✓ Context Awareness</div>
                <div>✓ Smart Contracts</div>
                <div>✓ Offline Mode</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
