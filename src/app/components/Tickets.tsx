import { useState } from 'react';
import { Ticket, CreditCard, Smartphone, QrCode, CheckCircle } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export function Tickets() {
  const { t } = useLanguage();
  const [selectedEvent, setSelectedEvent] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [showQRCode, setShowQRCode] = useState(false);

  const events = [
    { id: 'opening', name: 'Cérémonie d\'ouverture', price: 25000 },
    { id: 'athletics', name: 'Athlétisme - Finales', price: 10000 },
    { id: 'swimming', name: 'Natation - Compétitions', price: 8000 },
    { id: 'basketball', name: 'Basketball - Match', price: 7000 },
    { id: 'football', name: 'Football - Finale', price: 15000 },
    { id: 'closing', name: 'Cérémonie de clôture', price: 20000 },
  ];

  const handlePurchase = () => {
    if (selectedEvent && paymentMethod) {
      setTimeout(() => setShowQRCode(true), 1000);
    }
  };

  const selectedEventData = events.find(e => e.id === selectedEvent);
  const totalPrice = selectedEventData ? selectedEventData.price * quantity : 0;

  return (
    <div className="pt-16 min-h-screen pb-4">
      <div className="bg-gradient-to-r from-[#f97316] to-[#ea580c] text-white py-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl mb-2">{t('tickets')}</h1>
          <p className="opacity-90">Réservez vos places pour les événements</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {!showQRCode ? (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl mb-4">Sélectionnez votre événement</h2>

              <div className="space-y-3 mb-6">
                {events.map((event) => (
                  <button
                    key={event.id}
                    onClick={() => setSelectedEvent(event.id)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                      selectedEvent === event.id
                        ? 'border-[#22c55e] bg-[#22c55e]/10'
                        : 'border-border hover:border-muted-foreground'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="mb-1">{event.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {event.price.toLocaleString()} FCFA
                        </div>
                      </div>
                      {selectedEvent === event.id && (
                        <CheckCircle className="w-6 h-6 text-[#22c55e]" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {selectedEvent && (
                <div className="mb-6">
                  <label className="block mb-2">Nombre de billets</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-full px-4 py-3 rounded-xl bg-muted border-0"
                  />
                </div>
              )}

              {selectedEvent && (
                <div className="bg-gradient-to-r from-[#22c55e]/10 to-[#f97316]/10 rounded-xl p-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg">Total</span>
                    <span className="text-2xl text-[#22c55e]">
                      {totalPrice.toLocaleString()} FCFA
                    </span>
                  </div>
                </div>
              )}
            </div>

            {selectedEvent && (
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="text-xl mb-4">Mode de paiement</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <button
                    onClick={() => setPaymentMethod('mobile')}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      paymentMethod === 'mobile'
                        ? 'border-[#22c55e] bg-[#22c55e]/10'
                        : 'border-border hover:border-muted-foreground'
                    }`}
                  >
                    <Smartphone className="w-10 h-10 mb-3 mx-auto text-[#f97316]" />
                    <div className="text-center">Mobile Money</div>
                    <div className="text-sm text-muted-foreground text-center mt-1">
                      Orange Money, Wave, Free Money
                    </div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-6 rounded-xl border-2 transition-all ${
                      paymentMethod === 'card'
                        ? 'border-[#22c55e] bg-[#22c55e]/10'
                        : 'border-border hover:border-muted-foreground'
                    }`}
                  >
                    <CreditCard className="w-10 h-10 mb-3 mx-auto text-[#22c55e]" />
                    <div className="text-center">Carte bancaire</div>
                    <div className="text-sm text-muted-foreground text-center mt-1">
                      Visa, Mastercard
                    </div>
                  </button>
                </div>

                {paymentMethod && (
                  <button
                    onClick={handlePurchase}
                    className="w-full bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] text-white py-4 rounded-xl transition-all"
                  >
                    Confirmer l'achat
                  </button>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <CheckCircle className="w-16 h-16 text-[#22c55e] mx-auto mb-4" />
            <h2 className="text-2xl mb-2">Achat confirmé !</h2>
            <p className="text-muted-foreground mb-6">
              Votre billet a été généré avec succès
            </p>

            <div className="bg-white p-8 rounded-xl inline-block mb-6">
              <QrCode className="w-48 h-48 text-foreground mx-auto" />
            </div>

            <div className="bg-muted rounded-xl p-4 mb-6">
              <div className="text-sm text-muted-foreground mb-1">Événement</div>
              <div className="mb-3">{selectedEventData?.name}</div>
              <div className="text-sm text-muted-foreground mb-1">Nombre de billets</div>
              <div className="mb-3">{quantity}</div>
              <div className="text-sm text-muted-foreground mb-1">Montant payé</div>
              <div className="text-[#22c55e]">{totalPrice.toLocaleString()} FCFA</div>
            </div>

            <p className="text-sm text-muted-foreground">
              Présentez ce QR code à l'entrée de l'événement
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
