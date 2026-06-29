'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, ShoppingBag, Package, Truck, HelpCircle } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export default function SupportChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Bonjour ! Je suis ShopBot, votre assistant virtuel. Comment puis-je vous aider aujourd'hui ? 😊",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const aiResponses = {
    order: "Pour suivre votre commande, rendez-vous dans la section \"Mes commandes\" de votre compte. Vous y trouverez le statut de toutes vos commandes ainsi qu'un lien de suivi ! 📦",
    delivery: "Les délais de livraison sont de 3 à 5 jours ouvrés pour la France métropolitaine. Pour les livraisons express, c'est 1 à 2 jours ! 🚚",
    return: "Vous avez 30 jours pour effectuer un retour depuis la réception de votre commande. Retrouvez toutes les informations sur la page \"Retours\" ! 🔄",
    payment: "Nous acceptons les cartes bancaires, PayPal, Apple Pay et Google Pay. Tous les paiements sont sécurisés ! 🔒",
    product: "Nos produits sont de qualité premium ! Pour toute question sur un produit spécifique, consultez sa page produit ou indiquez-moi son nom ! 🛍️",
    default: "Je suis désolé, je n'ai pas bien compris votre demande. Pouvez-vous reformuler ? Voici quelques sujets fréquents :\n- Suivi de commande\n- Livraison\n- Retours\n- Paiement\n- Produits"
  };

  const getAIResponse = (text: string) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('commande') || lowerText.includes('suivi')) return aiResponses.order;
    if (lowerText.includes('livraison') || lowerText.includes('livré')) return aiResponses.delivery;
    if (lowerText.includes('retour') || lowerText.includes('remboursement')) return aiResponses.return;
    if (lowerText.includes('paiement') || lowerText.includes('carte')) return aiResponses.payment;
    if (lowerText.includes('produit') || lowerText.includes('article')) return aiResponses.product;
    return aiResponses.default;
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages([...messages, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response after delay
    setTimeout(() => {
      const aiMessage: Message = {
        id: messages.length + 2,
        text: getAIResponse(inputText),
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const quickQuestions = [
    "Où en est ma commande ?",
    "Quels sont les délais de livraison ?",
    "Comment retourner un produit ?",
    "Quels moyens de paiement acceptés ?"
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              <Bot className="inline-block w-10 h-10 mr-3 text-blue-600" />
              ShopBot - Assistant 24/7
            </h1>
            <p className="text-gray-600">
              Votre assistant virtuel pour toutes vos questions !
            </p>
          </div>

          {/* Quick Questions */}
          <div className="flex flex-wrap gap-2 mb-6 justify-center">
            {quickQuestions.map((question, index) => (
              <button
                key={index}
                onClick={() => {
                  setInputText(question);
                  handleSendMessage();
                }}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:bg-gray-100 hover:border-blue-300 transition"
              >
                {question}
              </button>
            ))}
          </div>

          {/* Chat Container */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">ShopBot</h2>
                  <p className="text-blue-100 text-sm">
                    <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                    En ligne
                  </p>
                </div>
              </div>
            </div>

            {/* Messages Area */}
            <div className="p-6 h-[500px] overflow-y-auto bg-gray-50">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.sender === 'ai' && (
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot className="w-5 h-5 text-blue-600" />
                      </div>
                    )}
                    <div
                      className={`max-w-[70%] p-4 rounded-2xl ${
                        message.sender === 'user'
                          ? 'bg-blue-600 text-white rounded-tr-none'
                          : 'bg-white text-gray-900 border border-gray-200 rounded-tl-none'
                      }`}
                    >
                      <p className="whitespace-pre-line">{message.text}</p>
                      <p className={`text-xs mt-2 ${message.sender === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                        {message.timestamp.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    {message.sender === 'user' && (
                      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-gray-600" />
                      </div>
                    )}
                  </div>
                ))}
                {isTyping && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="bg-white text-gray-900 border border-gray-200 p-4 rounded-2xl rounded-tl-none">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input Area */}
            <div className="p-6 border-t border-gray-200">
              <form onSubmit={handleSendMessage} className="flex gap-3">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Tapez votre message..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim() || isTyping}
                  className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition flex items-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Envoyer
                </button>
              </form>
            </div>
          </div>

          {/* Topics Help */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <ShoppingBag className="w-10 h-10 text-blue-600 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Commandes</h3>
              <p className="text-gray-500 text-sm">Suivi et historique</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <Package className="w-10 h-10 text-purple-600 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Livraison</h3>
              <p className="text-gray-500 text-sm">Délais et tarifs</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <Truck className="w-10 h-10 text-green-600 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">Retours</h3>
              <p className="text-gray-500 text-sm">Processus simple</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <HelpCircle className="w-10 h-10 text-orange-600 mb-3" />
              <h3 className="font-semibold text-gray-900 mb-1">FAQ</h3>
              <p className="text-gray-500 text-sm">Réponses rapides</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
