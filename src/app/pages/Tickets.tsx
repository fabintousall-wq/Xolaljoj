import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useAppContext } from "../context/AppContext";
import { useAuth } from "../context/AuthContext";
import { translations } from "../utils/i18n";
import { CreditCard, Smartphone, CheckCircle, ChevronRight, Ticket as TicketIcon } from "lucide-react";
import { useNotification } from "../hooks/useNotification";
import { supabase, type SupabaseTicket } from "../lib/supabase";

const ticketOptions = [
  { id: 1, type: "Cérémonie d'Ouverture", price: 10000, date: "31 Oct 2026", location: "Stade A. Wade" },
  { id: 2, type: "Athlétisme - Finale", price: 5000, date: "2 Nov 2026", location: "Stade I. Diop" },
  { id: 3, type: "Basketball - Demi-finales", price: 3000, date: "5 Nov 2026", location: "Dakar Arena" },
];

const paymentMethods = [
  { id: "om", name: "Orange Money", icon: <Smartphone className="w-5 h-5 text-orange-500" />, color: "bg-orange-100 text-orange-600 border-orange-500" },
  { id: "wave", name: "Wave", icon: <Smartphone className="w-5 h-5 text-blue-500" />, color: "bg-blue-100 text-blue-600 border-blue-500" },
  { id: "free", name: "Free Money", icon: <Smartphone className="w-5 h-5 text-red-500" />, color: "bg-red-100 text-red-600 border-red-500" },
  { id: "card", name: "Carte Bancaire", icon: <CreditCard className="w-5 h-5 text-gray-500" />, color: "bg-gray-100 text-gray-600 border-gray-500" },
];

export const Tickets = () => {
  const { theme, language, isPremium } = useAppContext();
  const { user } = useAuth();
  const t = translations[language];
  const { showNotification } = useNotification();

  const [activeTab, setActiveTab] = useState<"buy" | "mine">("buy");
  const [selectedTicket, setSelectedTicket] = useState<number | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<string | null>(null);
  const [paymentStep, setPaymentStep] = useState<"select" | "details" | "success">("select");
  const [myTickets, setMyTickets] = useState<SupabaseTicket[]>([]);
  const [loadingTickets, setLoadingTickets] = useState(false);
  const [lastTicketCode, setLastTicketCode] = useState("");

  useEffect(() => {
    if (activeTab === "mine" && user) fetchMyTickets();
  }, [activeTab, user]);

  const fetchMyTickets = async () => {
    if (!user) return;
    setLoadingTickets(true);
    const { data } = await supabase.from("tickets").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
    if (data) setMyTickets(data as SupabaseTicket[]);
    setLoadingTickets(false);
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ticket = ticketOptions.find(t => t.id === selectedTicket);
    if (!ticket || !user) return;

    const code = `#XJ26-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    setLastTicketCode(code);

    await supabase.from("tickets").insert({
      user_id: user.id,
      event_type: ticket.type,
      event_date: ticket.date,
      location: ticket.location,
      price: ticket.price,
      payment_method: selectedPayment ?? "unknown",
      status: "confirmed",
    });

    setPaymentStep("success");
    showNotification(t.payment_success, { description: t.payment_success_desc, type: "success" });
  };

  const reset = () => {
    setSelectedTicket(null);
    setSelectedPayment(null);
    setPaymentStep("select");
  };

  const dark = theme === "dark";

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className={`text-3xl md:text-4xl font-black uppercase tracking-tight ${dark ? "text-white" : "text-gray-900"}`}>
          {t.tickets}
        </h1>
        {isPremium && (
          <span className="bg-gradient-to-r from-orange-400 to-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            VIP Pass Actif
          </span>
        )}
      </div>

      {/* Tabs */}
      <div className={`flex gap-2 mb-6 p-1 rounded-2xl w-fit ${dark ? "bg-gray-800" : "bg-gray-100"}`}>
        {[{ key: "buy", label: t.buy_ticket }, { key: "mine", label: t.my_tickets }].map(tab => (
          <button
            key={tab.key}
            onClick={() => { setActiveTab(tab.key as "buy" | "mine"); reset(); }}
            className={`px-5 py-2 rounded-xl font-bold text-sm transition-all ${activeTab === tab.key ? "bg-gradient-to-r from-green-500 to-orange-500 text-white shadow" : (dark ? "text-gray-400 hover:text-white" : "text-gray-500 hover:text-gray-900")}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Mes billets */}
      {activeTab === "mine" && (
        <div>
          {loadingTickets ? (
            <div className="flex justify-center py-12">
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                className="w-8 h-8 rounded-full border-2 border-orange-500 border-t-transparent" />
            </div>
          ) : myTickets.length === 0 ? (
            <div className="text-center py-16">
              <TicketIcon className={`w-16 h-16 mx-auto mb-4 ${dark ? "text-gray-700" : "text-gray-300"}`} />
              <p className={`font-bold ${dark ? "text-gray-400" : "text-gray-500"}`}>{t.no_tickets}</p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {myTickets.map(ticket => (
                <motion.div key={ticket.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className={`p-5 rounded-3xl border ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
                  <div className="flex justify-between items-start mb-3">
                    <h3 className={`font-black text-lg ${dark ? "text-white" : "text-gray-900"}`}>{ticket.event_type}</h3>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${ticket.status === "confirmed" ? "bg-green-500/15 text-green-500" : "bg-orange-500/15 text-orange-500"}`}>
                      {ticket.status === "confirmed" ? "Confirmé" : "En attente"}
                    </span>
                  </div>
                  <p className={`text-sm font-medium mb-1 ${dark ? "text-gray-400" : "text-gray-500"}`}>{ticket.event_date} • {ticket.location}</p>
                  <p className="text-orange-500 font-black">{ticket.price.toLocaleString()} FCFA</p>
                  <p className={`text-xs mt-2 font-mono ${dark ? "text-gray-500" : "text-gray-400"}`}>via {ticket.payment_method.toUpperCase()}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Acheter des billets */}
      {activeTab === "buy" && (
        <AnimatePresence mode="wait">
          {!selectedTicket ? (
            <motion.div key="ticket-list" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="grid gap-4 md:grid-cols-2">
              {ticketOptions.map((ticket) => (
                <div key={ticket.id} className={`p-6 rounded-3xl border cursor-pointer hover:shadow-xl transition-all ${dark ? "bg-gray-800 border-gray-700 hover:border-orange-500/50" : "bg-white border-gray-200 hover:border-orange-500/50"}`}
                  onClick={() => setSelectedTicket(ticket.id)}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className={`font-bold text-xl mb-1 ${dark ? "text-white" : "text-gray-900"}`}>{ticket.type}</h3>
                      <p className={`text-sm font-medium ${dark ? "text-gray-400" : "text-gray-500"}`}>{ticket.date} • {ticket.location}</p>
                    </div>
                    <span className="text-xl font-black text-orange-500 bg-orange-500/10 px-3 py-1 rounded-xl">{ticket.price.toLocaleString()} FCFA</span>
                  </div>
                  <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className={`w-full py-3 rounded-full font-bold flex justify-center items-center gap-2 ${dark ? "bg-gray-700 text-white hover:bg-gray-600" : "bg-gray-100 text-gray-900 hover:bg-gray-200"}`}>
                    {t.buy_ticket} <ChevronRight className="w-4 h-4" />
                  </motion.button>
                </div>
              ))}
            </motion.div>
          ) : paymentStep === "select" ? (
            <motion.div key="payment-select" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className={`max-w-md mx-auto p-6 rounded-3xl border shadow-2xl ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
              <h2 className={`text-xl font-black mb-6 ${dark ? "text-white" : "text-gray-900"}`}>{t.payment_method}</h2>
              <div className="grid gap-3 mb-6">
                {paymentMethods.map(method => (
                  <button key={method.id} onClick={() => setSelectedPayment(method.id)}
                    className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all ${selectedPayment === method.id ? method.color : (dark ? "border-gray-700 bg-gray-900/50 text-gray-300" : "border-gray-200 bg-gray-50 text-gray-600")}`}>
                    <div className="flex items-center gap-3">{method.icon}<span className="font-bold">{method.name}</span></div>
                    {selectedPayment === method.id && <CheckCircle className="w-5 h-5" />}
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => setSelectedTicket(null)}
                  className={`flex-1 py-3 rounded-full font-bold border ${dark ? "border-gray-700 text-gray-300 hover:bg-gray-700" : "border-gray-300 text-gray-700 hover:bg-gray-100"}`}>Retour</motion.button>
                <motion.button whileHover={!selectedPayment ? {} : { scale: 1.05 }} whileTap={!selectedPayment ? {} : { scale: 0.95 }}
                  disabled={!selectedPayment} onClick={() => setPaymentStep("details")}
                  className="flex-1 py-3 rounded-full font-bold bg-green-500 text-white hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed">Continuer</motion.button>
              </div>
            </motion.div>
          ) : paymentStep === "details" ? (
            <motion.div key="payment-details" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className={`max-w-md mx-auto p-6 rounded-3xl border shadow-2xl ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
              <h2 className={`text-xl font-black mb-6 ${dark ? "text-white" : "text-gray-900"}`}>
                Détails du paiement — {paymentMethods.find(p => p.id === selectedPayment)?.name}
              </h2>
              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                {selectedPayment === "card" ? (
                  <>
                    <div>
                      <label className={`block text-sm font-bold mb-2 ${dark ? "text-gray-300" : "text-gray-700"}`}>Nom sur la carte</label>
                      <input required type="text" className={`w-full p-3 rounded-xl border outline-none focus:border-green-500 ${dark ? "bg-gray-900 border-gray-700 text-white" : "bg-gray-50 border-gray-300"}`} placeholder="Jean Dupont" />
                    </div>
                    <div>
                      <label className={`block text-sm font-bold mb-2 ${dark ? "text-gray-300" : "text-gray-700"}`}>{t.card_number}</label>
                      <input required type="text" className={`w-full p-3 rounded-xl border outline-none focus:border-green-500 ${dark ? "bg-gray-900 border-gray-700 text-white" : "bg-gray-50 border-gray-300"}`} placeholder="0000 0000 0000 0000" />
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className={`block text-sm font-bold mb-2 ${dark ? "text-gray-300" : "text-gray-700"}`}>{t.expiry}</label>
                        <input required type="text" className={`w-full p-3 rounded-xl border outline-none focus:border-green-500 ${dark ? "bg-gray-900 border-gray-700 text-white" : "bg-gray-50 border-gray-300"}`} placeholder="MM/YY" />
                      </div>
                      <div className="flex-1">
                        <label className={`block text-sm font-bold mb-2 ${dark ? "text-gray-300" : "text-gray-700"}`}>{t.cvv}</label>
                        <input required type="text" className={`w-full p-3 rounded-xl border outline-none focus:border-green-500 ${dark ? "bg-gray-900 border-gray-700 text-white" : "bg-gray-50 border-gray-300"}`} placeholder="123" />
                      </div>
                    </div>
                  </>
                ) : (
                  <div>
                    <label className={`block text-sm font-bold mb-2 ${dark ? "text-gray-300" : "text-gray-700"}`}>{t.phone_number}</label>
                    <input required type="tel" className={`w-full p-3 rounded-xl border outline-none focus:border-green-500 ${dark ? "bg-gray-900 border-gray-700 text-white" : "bg-gray-50 border-gray-300"}`} placeholder="77 XXX XX XX" />
                  </div>
                )}
                <div className="flex gap-3 pt-4">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="button" onClick={() => setPaymentStep("select")}
                    className={`flex-1 py-3 rounded-full font-bold border ${dark ? "border-gray-700 text-gray-300 hover:bg-gray-700" : "border-gray-300 text-gray-700 hover:bg-gray-100"}`}>Retour</motion.button>
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} type="submit"
                    className="flex-1 py-3 rounded-full font-bold bg-green-500 text-white hover:bg-green-600 flex justify-center items-center gap-2">{t.confirm_payment}</motion.button>
                </div>
              </form>
            </motion.div>
          ) : (
            <motion.div key="payment-success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className={`max-w-md mx-auto p-8 rounded-3xl border shadow-2xl text-center ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"}`}>
              <div className="w-20 h-20 rounded-full bg-green-100 text-green-500 flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h2 className={`text-2xl font-black mb-2 ${dark ? "text-white" : "text-gray-900"}`}>{t.payment_success}</h2>
              <p className={`mb-8 ${dark ? "text-gray-400" : "text-gray-500"}`}>{t.payment_success_desc}</p>
              <div className={`p-4 rounded-xl border border-dashed mb-8 ${dark ? "bg-gray-900 border-gray-600 text-gray-300" : "bg-gray-50 border-gray-300 text-gray-700"}`}>
                <div className="font-mono text-xl tracking-widest font-bold text-orange-500 mb-2">{lastTicketCode}</div>
                <div className="text-sm uppercase font-bold">QR CODE GÉNÉRÉ</div>
                <div className="text-xs mt-2 opacity-70">(Disponible hors ligne)</div>
              </div>
              <div className="flex gap-3">
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={reset}
                  className={`flex-1 py-3 rounded-full font-bold border ${dark ? "border-gray-700 text-gray-300 hover:bg-gray-700" : "border-gray-300 text-gray-700 hover:bg-gray-100"}`}>
                  Retour aux billets
                </motion.button>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => { reset(); setActiveTab("mine"); }}
                  className="flex-1 py-3 rounded-full font-bold bg-gradient-to-r from-green-500 to-orange-500 text-white">
                  {t.my_tickets}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
};
