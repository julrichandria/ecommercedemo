'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqItems = [
    {
      category: 'Commandes',
      questions: [
        {
          question: 'Comment passer une commande ?',
          answer: 'Ajoutez les produits souhaités à votre panier, cliquez sur "Passer la commande", remplissez le formulaire de livraison et procédez au paiement.'
        },
        {
          question: 'Puis-je modifier ma commande après validation ?',
          answer: 'Vous pouvez modifier votre commande dans les 15 minutes suivant la validation. Contactez notre service client pour toute modification ultérieure.'
        },
        {
          question: 'Comment annuler ma commande ?',
          answer: 'Vous pouvez annuler votre commande depuis votre compte tant que celle-ci n\'a pas été expédiée. Si elle a déjà été expédiée, vous pouvez la retourner.'
        }
      ]
    },
    {
      category: 'Livraison',
      questions: [
        {
          question: 'Quels sont les délais de livraison ?',
          answer: 'Livraison standard: 3-5 jours ouvrés. Livraison express: 1-2 jours ouvrés. Retrait en magasin: 24-48h.'
        },
        {
          question: 'Où livrez-vous ?',
          answer: 'Nous livrons en France métropolitaine et dans la plupart des pays européens (Belgique, Luxembourg, Suisse, Allemagne, Espagne, Italie, etc.).'
        },
        {
          question: 'Comment suivre ma commande ?',
          answer: 'Une fois votre commande expédiée, vous recevrez un email avec un lien de suivi pour suivre votre colis en temps réel.'
        }
      ]
    },
    {
      category: 'Retours',
      questions: [
        {
          question: 'Comment retourner un produit ?',
          answer: 'Faites une demande de retour depuis votre compte ou contactez notre service client. Vous recevrez un label de retour gratuit par email.'
        },
        {
          question: 'Quel est le délai pour retourner un produit ?',
          answer: 'Vous avez 30 jours à partir de la réception de votre commande pour retourner un produit.'
        },
        {
          question: 'Quand serai-je remboursé ?',
          answer: 'Dès réception et vérification de votre retour, nous effectuons le remboursement dans les 48 heures. Le délai de crédit sur votre compte dépend de votre banque (3-5 jours ouvrés).'
        }
      ]
    },
    {
      category: 'Paiement',
      questions: [
        {
          question: 'Quels moyens de paiement acceptez-vous ?',
          answer: 'Nous acceptons les cartes bancaires (Visa, Mastercard, Amex), PayPal, Apple Pay et Google Pay.'
        },
        {
          question: 'Le paiement est-il sécurisé ?',
          answer: 'Oui, tous les paiements sont sécurisés grâce au protocole SSL. Vos données bancaires ne sont jamais stockées sur nos serveurs.'
        },
        {
          question: 'Puis-je payer en plusieurs fois ?',
          answer: 'Actuellement, le paiement en plusieurs fois n\'est pas disponible. Nous travaillons à l\'ajout de cette fonctionnalité prochainement.'
        }
      ]
    },
    {
      category: 'Compte',
      questions: [
        {
          question: 'Comment créer un compte ?',
          answer: 'Cliquez sur "Connexion" en haut à droite, puis sur "Créer un compte". Remplissez le formulaire et validez votre inscription.'
        },
        {
          question: 'J\'ai oublié mon mot de passe, que faire ?',
          answer: 'Cliquez sur "Connexion", puis sur "Mot de passe oublié ?". Entrez votre email et vous recevrez un lien pour réinitialiser votre mot de passe.'
        },
        {
          question: 'Comment modifier mes informations personnelles ?',
          answer: 'Connectez-vous à votre compte, allez dans la section "Profil" et modifiez vos informations.'
        }
      ]
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-12">
          Foire aux questions
        </h1>

        <div className="max-w-3xl mx-auto space-y-12">
          {faqItems.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {category.category}
              </h2>
              <div className="space-y-4">
                {category.questions.map((item, itemIndex) => {
                  const globalIndex = categoryIndex * 100 + itemIndex;
                  return (
                    <div
                      key={globalIndex}
                      className="bg-white rounded-xl shadow-md overflow-hidden"
                    >
                      <button
                        onClick={() => toggleFAQ(globalIndex)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left"
                      >
                        <span className="font-semibold text-gray-900">
                          {item.question}
                        </span>
                        {openIndex === globalIndex ? (
                          <ChevronUp className="w-5 h-5 text-gray-500" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-500" />
                        )}
                      </button>
                      {openIndex === globalIndex && (
                        <div className="px-6 pb-4">
                          <p className="text-gray-600">{item.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Vous n'avez pas trouvé la réponse à votre question ?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            Contactez-nous
          </a>
        </div>
      </div>
    </div>
  );
}
