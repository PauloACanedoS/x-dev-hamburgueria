
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, MapPin, CreditCard, CheckCircle2, Copy, ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QRCodeSVG } from 'qrcode.react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const { cart, placeOrder, user } = useApp();
  const [step, setStep] = useState<'address' | 'payment' | 'success'>('address');
  const [address, setAddress] = useState('');
  const [pixCopied, setPixCopied] = useState(false);
  
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const pixKey = '3axdev@gmail.com';

  const handlePlaceOrder = () => {
    placeOrder(address);
    setStep('payment');
  };

  const copyPixKey = () => {
    navigator.clipboard.writeText(pixKey);
    setPixCopied(true);
    setTimeout(() => setPixCopied(false), 2000);
  };

  const handleWhatsAppNotify = () => {
    const message = `Olá! Acabei de realizar um pedido no X dev.\n\nEndereço: ${address}\nTotal: R$ ${total.toFixed(2)}\nChave PIX: ${pixKey}`;
    window.open(`https://wa.me/554142437777?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white w-full max-w-2xl overflow-hidden shadow-2xl rounded-2xl flex flex-col max-h-[90vh]"
          >
            <div className="p-6 border-b border-stone-100 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-stone-900">Finalizar Pedido</h2>
              <button onClick={onClose} className="p-2 text-stone-400 hover:text-stone-900">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8">
              {step === 'address' && (
                <div className="space-y-8">
                  <div className="flex items-center gap-4 text-amber-600">
                    <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-stone-900">Onde entregamos?</h3>
                      <p className="text-stone-500">Insira seu endereço completo em Quatro Barras.</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-stone-700 mb-1">Endereço Completo</label>
                      <textarea
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-amber-500 min-h-[100px] outline-none transition-all"
                        placeholder="Rua, Número, Bairro, Complemento..."
                      />
                    </div>
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3">
                      <div className="text-blue-500 flex-shrink-0 mt-1">
                        <CheckCircle2 size={18} />
                      </div>
                      <p className="text-sm text-blue-700">
                        Entregamos em toda a região central e proximidades da Estrada da Graciosa.
                      </p>
                    </div>
                  </div>

                  <button
                    disabled={!address}
                    onClick={handlePlaceOrder}
                    className="w-full py-4 bg-stone-900 text-white font-bold rounded-xl hover:bg-amber-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Confirmar Endereço e Pagar
                  </button>
                </div>
              )}

              {step === 'payment' && (
                <div className="space-y-8">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CreditCard size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-stone-900">Pagamento via PIX</h3>
                    <p className="text-stone-500">Escaneie o QR Code ou copie a chave abaixo.</p>
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-center gap-8 bg-stone-50 p-8 rounded-2xl border border-stone-100">
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <QRCodeSVG value={`00020126330014BR.GOV.BCB.PIX0117${pixKey}5204000053039865405${total.toFixed(2)}5802BR5913X DEV BURGER6008CURITIBA62070503***6304`} size={180} />
                    </div>
                    <div className="flex-1 space-y-4 w-full">
                      <div>
                        <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Chave PIX (E-mail)</label>
                        <div className="flex gap-2">
                          <div className="flex-1 bg-white border border-stone-200 px-4 py-3 rounded-xl font-mono text-sm flex items-center">
                            {pixKey}
                          </div>
                          <button
                            onClick={copyPixKey}
                            className="p-3 bg-stone-900 text-white rounded-xl hover:bg-amber-600 transition-all"
                            title="Copiar Chave"
                          >
                            {pixCopied ? <CheckCircle2 size={20} /> : <Copy size={20} />}
                          </button>
                        </div>
                      </div>
                      <div className="text-sm text-stone-500">
                        <p>Valor Total: <span className="font-bold text-stone-900">R$ {total.toFixed(2)}</span></p>
                        <p className="mt-2">Após o pagamento, clique no botão abaixo para nos avisar via WhatsApp.</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      onClick={handleWhatsAppNotify}
                      className="py-4 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                    >
                      <ExternalLink size={18} />
                      Avisar no WhatsApp
                    </button>
                    <button
                      onClick={() => setStep('success')}
                      className="py-4 bg-stone-900 text-white font-bold rounded-xl hover:bg-stone-800 transition-all"
                    >
                      Já realizei o pagamento
                    </button>
                  </div>
                </div>
              )}

              {step === 'success' && (
                <div className="text-center py-12 space-y-6">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto"
                  >
                    <CheckCircle2 size={48} />
                  </motion.div>
                  <div>
                    <h3 className="text-3xl font-bold text-stone-900 mb-2">Pedido Recebido!</h3>
                    <p className="text-stone-500 max-w-md mx-auto">
                      Seu pedido já está em nossa cozinha. Você receberá atualizações via WhatsApp em breve.
                    </p>
                  </div>
                  <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 max-w-sm mx-auto">
                    <p className="text-sm text-stone-500 mb-1 uppercase tracking-widest font-bold">Tempo Estimado</p>
                    <p className="text-2xl font-bold text-stone-900">35 - 50 min</p>
                  </div>
                  <button
                    onClick={onClose}
                    className="px-12 py-4 bg-stone-900 text-white font-bold rounded-xl hover:bg-amber-600 transition-all"
                  >
                    Voltar para o Início
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
