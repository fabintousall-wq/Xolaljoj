import React, { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAppContext } from "../context/AppContext";
import { translations } from "../utils/i18n";
import { useNavigate } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import ayoMascot from "../../imports/IMG-20260109-WA0016.jpg.jpeg";

export const AyoChatbot = () => {
  const { theme, language, isPremium } = useAppContext();
  const t = translations[language];
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ id: number; text: string; sender: "bot" | "user"; action?: { label: string; route: string } }>([
    { id: 1, text: "Salut ! Je suis Ayo. Comment puis-je t'aider avec les JOJ Dakar 2026 ?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const newMsg = { id: Date.now(), text: input, sender: "user" as const };
    setMessages(prev => [...prev, newMsg]);
    setInput("");

    // Simulate Ayo response
    setTimeout(() => {
      let botResponse = t.ayo_fallback;
      let action = undefined;
      
      const lowerInput = newMsg.text.toLowerCase();
      
      if (lowerInput.includes("recommande") || lowerInput.includes("quoi faire") || lowerInput.includes("préféré")) {
        if (isPremium) {
           botResponse = "J'ai analysé tes préférences ! Comme tu aimes la Natation, je te recommande la Finale 100m Nage Libre demain à 09:00. Il y a aussi un excellent restaurant de fruits de mer près de la Piscine Olympique.";
           action = { label: "Voir le Programme", route: "/schedule" };
        } else {
           botResponse = "Je peux te suggérer des événements basés sur tes goûts si tu passes à la version Premium !";
           action = { label: "Découvrir Premium", route: "/profile" };
        }
      } else if (lowerInput.includes("billet") || lowerInput.includes("ticket")) {
        botResponse = "Tu peux acheter des billets dans la section 'Billetterie' avec Orange Money ou Carte Bancaire.";
        action = { label: "Voir Billetterie", route: "/tickets" };
      } else if (lowerInput.includes("sport") || lowerInput.includes("programme")) {
        botResponse = "Le programme complet est disponible dans l'onglet 'Programme'. Il y a 35 sports !";
        action = { label: "Voir Programme", route: "/schedule" };
      } else if (lowerInput.includes("hotel") || lowerInput.includes("logement") || lowerInput.includes("restaurant")) {
        botResponse = "Découvre les meilleurs hôtels, Airbnb et restaurants dans la section 'Logements & Activités'.";
        action = { label: "Voir Logements", route: "/accommodations" };
      } else if (lowerInput.includes("carte") || lowerInput.includes("itinéraire") || lowerInput.includes("où")) {
        botResponse = "Tu peux consulter la carte interactive pour trouver l'itinéraire vers les stades et les points d'intérêt.";
        action = { label: "Ouvrir la Carte", route: "/map" };
      }

      setMessages(prev => [...prev, { id: Date.now(), text: botResponse, sender: "bot", action }]);
    }, 1000);
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-20 right-4 z-50 md:bottom-8 md:right-8 bg-gradient-to-r from-green-500 to-orange-500 text-white p-1 rounded-full shadow-xl hover:shadow-2xl transition-shadow flex items-center justify-center"
          >
            <ImageWithFallback src={ayoMascot} className="w-14 h-14 rounded-full object-cover border-2 border-white/50" alt="Ayo Assistant" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className={`fixed bottom-20 right-4 md:bottom-24 md:right-8 w-80 max-w-[calc(100vw-2rem)] h-96 ${
              theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"
            } border rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50`}
          >
            <div className="bg-gradient-to-r from-green-500 to-orange-500 p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <ImageWithFallback src={ayoMascot} className="w-8 h-8 rounded-full object-cover border border-white/50" alt="Ayo Assistant" />
                <span className="font-bold">Ayo Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-black/20 p-1 rounded-full">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className={`flex-1 p-4 overflow-y-auto flex flex-col gap-3 ${theme === "dark" ? "bg-gray-800" : "bg-gray-50"}`}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`max-w-[85%] flex gap-2 ${
                    msg.sender === "bot"
                      ? "self-start"
                      : "self-end flex-row-reverse"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <ImageWithFallback src={ayoMascot} className="w-8 h-8 rounded-full object-cover flex-shrink-0" alt="Ayo Mascot" />
                  )}
                  <div className="flex flex-col gap-1">
                    <div className={`p-3 rounded-2xl text-sm ${
                      msg.sender === "bot"
                        ? "bg-gray-200 text-gray-800 rounded-tl-none"
                        : "bg-green-500 text-white rounded-tr-none"
                    }`}>
                      {msg.text}
                    </div>
                    {msg.action && (
                      <button
                        onClick={() => {
                          navigate(msg.action!.route);
                          setIsOpen(false);
                        }}
                        className="bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full self-start shadow-sm hover:bg-orange-600 transition-colors mt-1"
                      >
                        {msg.action.label}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className={`p-3 border-t ${theme === "dark" ? "border-gray-700 bg-gray-900" : "border-gray-200 bg-white"}`}>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder={t.chat_placeholder}
                  className={`flex-1 px-3 py-2 rounded-full text-sm outline-none border focus:border-green-500 ${
                    theme === "dark" ? "bg-gray-800 border-gray-700 text-white" : "bg-gray-100 border-gray-200 text-gray-900"
                  }`}
                />
                <button
                  onClick={handleSend}
                  className="bg-orange-500 text-white p-2 rounded-full hover:bg-orange-600 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
