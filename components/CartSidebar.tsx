import React from 'react';
import { X, Trash2, Send, CreditCard } from 'lucide-react';
import { CartItem } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  removeFromCart: (id: string) => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, cart, removeFromCart }) => {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleCheckout = () => {
    // Format message for WhatsApp
    let message = "Salut Brainyy ! Je suis intéressé par ces documents : \n\n";
    cart.forEach(item => {
      message += `- ${item.title} (${item.price} TND)\n`;
    });
    message += `\nTotal: ${total.toFixed(3)} TND.\nJ'aimerais payer par D17 ou E-Dinar.`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`, '_blank');
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 right-0 w-full sm:w-96 bg-white shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b">
            <h2 className="text-xl font-bold text-gray-800">Mon Panier</h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {cart.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-500 space-y-4">
                <p className="text-lg">Votre panier est vide.</p>
                <button 
                  onClick={onClose}
                  className="text-brainyy-red font-semibold hover:underline"
                >
                  Découvrir les cours
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4 p-3 bg-gray-50 rounded-lg">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 text-sm">{item.title}</h3>
                      <p className="text-brainyy-red font-bold mt-1">{item.price.toFixed(3)} TND</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-500 self-start"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-4 border-t bg-gray-50">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-gray-600">Total</span>
                <span className="text-2xl font-bold text-brainyy-red">{total.toFixed(3)} <span className="text-sm">TND</span></span>
              </div>
              
              <div className="bg-blue-50 p-3 rounded-lg mb-4 text-xs text-blue-800 flex flex-col gap-1">
                 <div className="flex items-center gap-2 font-bold">
                    <CreditCard size={14} />
                    Moyens de paiement acceptés :
                 </div>
                 <ul className="list-disc pl-5">
                    <li>D17</li>
                    <li>Carte E-Dinar</li>
                    <li>Virement Bancaire</li>
                 </ul>
              </div>

              <button 
                onClick={handleCheckout}
                className="w-full py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg shadow-md flex items-center justify-center gap-2 transition-all transform hover:scale-[1.02]"
              >
                <Send size={20} />
                Commander via WhatsApp
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};