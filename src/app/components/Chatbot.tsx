import { useState, useRef, useEffect } from 'react';
import { X, Send, Bot } from 'lucide-react';
import { useLanguage } from './LanguageContext';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatbotProps {
  onClose: () => void;
}

export function Chatbot({ onClose }: ChatbotProps) {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: t('chatbotGreeting'),
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    const responses: { [key: string]: { fr: string; en: string; wo: string } } = {
      programme: {
        fr: 'Le programme des JOJ Dakar 2026 comprend plus de 30 sports ! Vous pouvez consulter le calendrier complet dans la section Programme. Les événements principaux incluent l\'athlétisme, la natation, le basketball et la lutte sénégalaise.',
        en: 'The YOG Dakar 2026 program includes over 30 sports! You can check the full schedule in the Program section. Main events include athletics, swimming, basketball, and Senegalese wrestling.',
        wo: 'Njàngum JOJ Dakar 2026 am sport 30 ci biir! Mën nga xool calendrier bu mat ci section Programme. Événements yu mag mooy athlétisme, natation, basketball ak lutte sénégalaise.',
      },
      billet: {
        fr: 'Les billets sont disponibles dans la section Billetterie. Vous pouvez payer par Mobile Money (Orange Money, Wave, Free Money) ou par carte bancaire. Les prix varient de 7 000 à 25 000 FCFA selon l\'événement.',
        en: 'Tickets are available in the Tickets section. You can pay via Mobile Money (Orange Money, Wave, Free Money) or credit card. Prices range from 7,000 to 25,000 FCFA depending on the event.',
        wo: 'Bilet yi nekk na ci section Billetterie. Mën nga fay ak Mobile Money (Orange Money, Wave, Free Money) walla carte bancaire. Prix yi dañu jàpp ci 7 000 ba 25 000 FCFA.',
      },
      lieu: {
        fr: 'Les compétitions auront lieu dans plusieurs sites : Stade Léopold Sédar Senghor, Dakar Arena, Stade Abdoulaye Wade à Diamniadio, et la Piscine Olympique de Dakar. Consultez la section Carte pour plus de détails.',
        en: 'Competitions will take place at several venues: Stade Léopold Sédar Senghor, Dakar Arena, Stade Abdoulaye Wade in Diamniadio, and Dakar Olympic Pool. Check the Map section for more details.',
        wo: 'Compétitions yi dina am ci bërëb yu bari: Stade Léopold Sédar Senghor, Dakar Arena, Stade Abdoulaye Wade ci Diamniadio, ak Piscine Olympique Dakar. Xool section Carte ngir gëna yoon.',
      },
      athlete: {
        fr: 'Plus de 4000 jeunes athlètes de différents pays africains participeront aux JOJ Dakar 2026. Découvrez leurs profils dans la section Athlètes !',
        en: 'Over 4000 young athletes from different African countries will participate in YOG Dakar 2026. Discover their profiles in the Athletes section!',
        wo: 'Njëkk 4000 ci réew yu bari ci Afrique dañu war def JOJ Dakar 2026. Xool ñi ci section Athlètes!',
      },
      transport: {
        fr: 'Plusieurs options de transport sont disponibles : TER (Train Express Régional), bus, taxis. Consultez la section Carte pour voir les stations et itinéraires.',
        en: 'Several transport options are available: TER (Regional Express Train), buses, taxis. Check the Map section to see stations and routes.',
        wo: 'Transport yu bari nekk na: TER, bus, taxi. Xool section Carte ngir gis station yi ak itinéraire yi.',
      },
    };

    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key) ||
          lowerMessage.includes(key.replace('è', 'e')) ||
          (key === 'programme' && (lowerMessage.includes('program') || lowerMessage.includes('njàng'))) ||
          (key === 'billet' && (lowerMessage.includes('ticket') || lowerMessage.includes('bilet'))) ||
          (key === 'lieu' && (lowerMessage.includes('location') || lowerMessage.includes('bërëb') || lowerMessage.includes('stade'))) ||
          (key === 'athlete' && (lowerMessage.includes('njëkk') || lowerMessage.includes('joueur'))) ||
          (key === 'transport' && lowerMessage.includes('déplacement'))) {
        return response[language];
      }
    }

    const fallbackResponses = {
      fr: 'Je peux t\'aider sur le programme, les billets, les lieux, les athlètes ou les déplacements des JOJ Dakar 2026. Pose-moi une question sur ces sujets !',
      en: 'I can help you with the program, tickets, venues, athletes, or transport for YOG Dakar 2026. Ask me a question about these topics!',
      wo: 'Mën naa la dimali ci njàngum, bilet yi, bërëb yi, njëkk yi walla transport yi ci JOJ Dakar 2026. Laaj ma làkk ci loolu!',
    };

    return fallbackResponses[language];
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: getBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end md:items-center md:justify-end p-4">
      <div className="bg-background border border-border rounded-t-3xl md:rounded-3xl w-full md:w-96 h-[80vh] md:h-[600px] md:mr-4 md:mb-4 flex flex-col shadow-2xl">
        <div className="bg-gradient-to-r from-[#22c55e] to-[#f97316] text-white p-4 rounded-t-3xl flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div>Ayo</div>
              <div className="text-xs opacity-90">Assistant JOJ 2026</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.sender === 'user'
                    ? 'bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-white'
                    : 'bg-muted text-foreground'
                }`}
              >
                <p className="text-sm">{message.text}</p>
                <div className={`text-xs mt-1 ${
                  message.sender === 'user' ? 'text-white/70' : 'text-muted-foreground'
                }`}>
                  {message.timestamp.toLocaleTimeString('fr-FR', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={t('askQuestion')}
              className="flex-1 px-4 py-3 rounded-xl bg-muted border-0"
            />
            <button
              onClick={handleSend}
              className="bg-gradient-to-r from-[#22c55e] to-[#16a34a] text-white p-3 rounded-xl hover:from-[#16a34a] hover:to-[#15803d] transition-all"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
