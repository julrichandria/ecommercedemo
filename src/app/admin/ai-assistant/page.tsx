'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Send,
  Bot,
  User,
  Package,
  TrendingUp,
  Database,
  Zap,
  ArrowLeft,
  Activity,
  Plus,
  Tag,
  CheckCircle
} from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'text' | 'stats' | 'product' | 'order' | 'action';
  actionData?: any;
}

interface ProductForm {
  name: string;
  price: number;
  description: string;
  category: string;
  stock: number;
}

interface CategoryForm {
  name: string;
  description: string;
}

export default function AdminAIAssistantPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Bonjour ! Je suis DropBot, votre assistant intelligent pour le dropshipping et la gestion du catalogue. Je peux aussi ajouter des produits et des catégories automatiquement ! 🚀",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isPerformingAction, setIsPerformingAction] = useState(false);
  const [productForm, setProductForm] = useState<ProductForm>({
    name: '',
    price: 0,
    description: '',
    category: 'Vêtements',
    stock: 50
  });
  const [categoryForm, setCategoryForm] = useState<CategoryForm>({
    name: '',
    description: ''
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, isPerformingAction]);

  const aiResponses = {
    stats: "Voici les dernières statistiques du catalogue :\n\n📦 **Produits actifs** : 247\n📈 **Ventes ce mois** : +18%\n🔥 **Produits tendance** : T-shirts, Casquettes, Baskets\n⚠️ **Faible stock** : 3 produits\n\nSouhaitez-vous plus de détails ?",
    products: "J'ai analysé le catalogue ! Les produits les plus performants sont les articles de sport avec un taux de conversion de 8.2%. Recommandations :\n1. Ajouter plus de couleurs sur le t-shirt premium\n2. Créer un bundle \"T-shirt + Casquette\"\n3. Mettre en évidence les best-sellers en homepage",
    orders: "Analyse des commandes des dernières 24h :\n\n✅ **Commandes traitées** : 34\n📦 **Expédiées** : 28\n💬 **À traiter** : 6\n\nTemps de traitement moyen : 1h20\nPerformance : Bonne !",
    sync: "Synchronisation avec les fournisseurs DropShip en cours...\n\n✅ Connexion à Supplier A établie\n✅ Connexion à Supplier B établie\n🔄 Mise à jour des stocks (189 produits)\n⏱️ Temps restant estimé : 45s\n\nTerminé ! ✨ Le catalogue est synchronisé !",
    pricing: "Analyse de tarification dynamique :\n\nProduit ID #123 :\n- Prix actuel : 29.99€\n- Prix recommandé : 34.99€ (demande +25%)\n\nProduit ID #45 :\n- Prix actuel : 59.99€\n- Prix recommandé : 49.99€ (concurrence forte)\n\nSouhaitez-vous appliquer ces changements ?",
    default: "Je suis DropBot ! Voici ce que je peux faire pour vous :\n\n📊 **Statistiques** - \"Montre-moi les stats\"\n🏷️ **Produits** - \"Analyse du catalogue\"\n📦 **Commandes** - \"Suivi des commandes\"\n🔄 **Synchronisation** - \"Synchroniser fournisseurs\"\n💰 **Tarification** - \"Optimiser les prix\"\n➕ **Ajouter produit** - Utilisez le formulaire ci-dessous\n🏷️ **Ajouter catégorie** - Utilisez le formulaire ci-dessous\n\nComment puis-je vous aider ?"
  };

  const getAIResponse = (text: string) => {
    const lowerText = text.toLowerCase();
    if (lowerText.includes('stat') || lowerText.includes('analyse') || lowerText.includes('chiffre')) return aiResponses.stats;
    if (lowerText.includes('produit') || lowerText.includes('catalogue')) return aiResponses.products;
    if (lowerText.includes('commande') || lowerText.includes('suivi')) return aiResponses.orders;
    if (lowerText.includes('sync') || lowerText.includes('fournisseur')) return aiResponses.sync;
    if (lowerText.includes('tarif') || lowerText.includes('prix') || lowerText.includes('pricing')) return aiResponses.pricing;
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
    }, 1200);
  };

  const handleAddProduct = async () => {
    setIsPerformingAction(true);

    // Simulate product creation
    const productData = {
      id: Date.now(),
      name: productForm.name,
      slug: productForm.name.toLowerCase().split(' ').join('-'),
      price: productForm.price,
      description: productForm.description,
      category: productForm.category,
      stock: productForm.stock,
      is_active: true,
      created_at: new Date().toISOString()
    };

    // Add action message
    const statusMessage: Message = {
      id: messages.length + 1,
      text: `⏳ Ajout du produit "${productForm.name}" en cours...`,
      sender: 'ai',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, statusMessage]);

    // Simulate API call
    setTimeout(() => {
      const successMessage: Message = {
        id: messages.length + 2,
        text: `✅ Produit "${productForm.name}" ajouté avec succès !\n\n📦 Catégorie: ${productForm.category}\n💰 Prix: ${productForm.price}€\n📦 Stock: ${productForm.stock}`,
        sender: 'ai',
        timestamp: new Date(),
        type: 'action',
        actionData: productData
      };
      setMessages(prev => [...prev.slice(0, -1), successMessage]);
      setProductForm({
        name: '',
        price: 0,
        description: '',
        category: 'Vêtements',
        stock: 50
      });
      setIsPerformingAction(false);
    }, 2000);
  };

  const handleAddCategory = async () => {
    setIsPerformingAction(true);

    // Simulate category creation
    const categoryData = {
      id: Date.now(),
      name: categoryForm.name,
      slug: categoryForm.name.toLowerCase().split(' ').join('-'),
      description: categoryForm.description,
      is_active: true,
      created_at: new Date().toISOString()
    };

    // Add action message
    const statusMessage: Message = {
      id: messages.length + 1,
      text: `⏳ Ajout de la catégorie "${categoryForm.name}" en cours...`,
      sender: 'ai',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, statusMessage]);

    // Simulate API call
    setTimeout(() => {
      const successMessage: Message = {
        id: messages.length + 2,
        text: `✅ Catégorie "${categoryForm.name}" ajoutée avec succès !\n\n📝 Description: ${categoryForm.description}`,
        sender: 'ai',
        timestamp: new Date(),
        type: 'action',
        actionData: categoryData
      };
      setMessages(prev => [...prev.slice(0, -1), successMessage]);
      setCategoryForm({
        name: '',
        description: ''
      });
      setIsPerformingAction(false);
    }, 1500);
  };

  const quickQuestions = [
    "Montre-moi les stats",
    "Analyse du catalogue",
    "Suivi des commandes",
    "Synchroniser fournisseurs",
    "Optimiser les prix"
  ];

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/admin" className="p-2 hover:bg-white rounded-lg transition">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
              <Zap className="w-8 h-8 text-yellow-500" />
              DropBot - Assistant IA
            </h1>
            <p className="text-gray-600">
              Intelligence artificielle pour la gestion du dropshipping et du catalogue
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          <button
            onClick={() => {
              setInputText("Montre-moi les stats");
              handleSendMessage();
            }}
            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-200"
          >
            <TrendingUp className="w-10 h-10 text-blue-600 mb-3" />
            <h3 className="font-semibold text-gray-900">Statistiques</h3>
            <p className="text-gray-500 text-sm">Analyse temps réel</p>
          </button>
          <button
            onClick={() => {
              setInputText("Analyse du catalogue");
              handleSendMessage();
            }}
            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-200"
          >
            <Package className="w-10 h-10 text-purple-600 mb-3" />
            <h3 className="font-semibold text-gray-900">Catalogue</h3>
            <p className="text-gray-500 text-sm">Optimisation produits</p>
          </button>
          <button
            onClick={() => {
              setInputText("Suivi des commandes");
              handleSendMessage();
            }}
            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-200"
          >
            <Activity className="w-10 h-10 text-green-600 mb-3" />
            <h3 className="font-semibold text-gray-900">Commandes</h3>
            <p className="text-gray-500 text-sm">Suivi expéditions</p>
          </button>
          <button
            onClick={() => {
              setInputText("Synchroniser fournisseurs");
              handleSendMessage();
            }}
            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition border border-gray-200"
          >
            <Database className="w-10 h-10 text-orange-600 mb-3" />
            <h3 className="font-semibold text-gray-900">Sync</h3>
            <p className="text-gray-500 text-sm">Mise à jour fournisseurs</p>
          </button>
        </div>

        {/* AI Action Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Add Product Form */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
              <div className="flex items-center gap-3">
                <Plus className="w-8 h-8" />
                <div>
                  <h2 className="text-xl font-bold">Ajouter un produit</h2>
                  <p className="text-blue-100 text-sm">Ajout automatique avec IA</p>
                </div>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom du produit</label>
                <input
                  type="text"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  placeholder="Ex: Sweat à capuche Premium"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prix (€)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: parseFloat(e.target.value) })}
                    placeholder="29.99"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Stock</label>
                  <input
                    type="number"
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: parseInt(e.target.value) })}
                    placeholder="50"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                <select
                  value={productForm.category}
                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Vêtements">Vêtements</option>
                  <option value="Accessoires">Accessoires</option>
                  <option value="Chaussures">Chaussures</option>
                  <option value="Équipements">Équipements</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Description du produit..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={handleAddProduct}
                disabled={!productForm.name || isPerformingAction}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
              >
                <Plus className="w-5 h-5" />
                {isPerformingAction ? 'Ajout en cours...' : 'Ajouter le produit'}
              </button>
            </div>
          </div>

          {/* Add Category Form */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6">
              <div className="flex items-center gap-3">
                <Tag className="w-8 h-8" />
                <div>
                  <h2 className="text-xl font-bold">Ajouter une catégorie</h2>
                  <p className="text-purple-100 text-sm">Organisez votre catalogue</p>
                </div>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la catégorie</label>
                <input
                  type="text"
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  placeholder="Ex: Nouveautés"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  placeholder="Description de la catégorie..."
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
              </div>
              <button
                onClick={handleAddCategory}
                disabled={!categoryForm.name || isPerformingAction}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
              >
                <Tag className="w-5 h-5" />
                {isPerformingAction ? 'Ajout en cours...' : 'Ajouter la catégorie'}
              </button>
            </div>
          </div>
        </div>

        {/* Quick Questions */}
        <div className="flex flex-wrap gap-2 mb-6">
          {quickQuestions.map((question, index) => (
            <button
              key={index}
              onClick={() => {
                setInputText(question);
                handleSendMessage();
              }}
              className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-gray-700 hover:bg-gray-50 hover:border-purple-300 transition"
            >
              {question}
            </button>
          ))}
        </div>

        {/* Chat Container */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-xl font-bold">DropBot v2.1</h2>
                <p className="text-purple-100 text-sm">
                  <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                  Connecté aux APIs fournisseurs
                </p>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="p-6 h-[550px] overflow-y-auto bg-gray-50">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.sender === 'ai' && (
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-purple-600" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] p-4 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-purple-600 text-white rounded-tr-none'
                        : 'bg-white text-gray-900 border border-gray-200 rounded-tl-none'
                    }`}
                  >
                    <p className="whitespace-pre-line">{message.text}</p>
                    <p className={`text-xs mt-2 ${message.sender === 'user' ? 'text-purple-100' : 'text-gray-400'}`}>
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
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5 text-purple-600" />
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
                placeholder="Posez une question à DropBot (ex: 'Analyse le catalogue', 'Optimise les prix', ...)"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isTyping}
                className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition flex items-center gap-2"
              >
                <Send className="w-5 h-5" />
                Envoyer
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
