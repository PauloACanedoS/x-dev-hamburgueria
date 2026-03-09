
import React from 'react';
import { motion } from 'motion/react';
import { Package, ShoppingCart, CheckCircle, TrendingUp, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const AdminDashboard: React.FC = () => {
  const { orders, stock, payOrder } = useApp();

  const totalOrders = orders.length;
  const paidOrders = orders.filter(o => o.status === 'paid').length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const totalRevenue = orders.reduce((acc, o) => o.status === 'paid' ? acc + o.total : acc, 0);

  return (
    <section id="admin-status" className="py-24 bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-amber-500 text-xs font-bold uppercase tracking-[0.4em] mb-2">Painel de Controle</h2>
          <h3 className="text-4xl font-bold">Status da Operação</h3>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-stone-800 p-6 rounded-2xl border border-stone-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-500/10 text-blue-500 rounded-xl">
                <ShoppingCart size={24} />
              </div>
              <span className="text-xs font-bold text-stone-500 uppercase tracking-widest">Pedidos</span>
            </div>
            <p className="text-3xl font-bold">{totalOrders}</p>
            <p className="text-sm text-stone-500 mt-1">{pendingOrders} pendentes</p>
          </div>

          <div className="bg-stone-800 p-6 rounded-2xl border border-stone-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-xl">
                <CheckCircle size={24} />
              </div>
              <span className="text-xs font-bold text-stone-500 uppercase tracking-widest">Pagos</span>
            </div>
            <p className="text-3xl font-bold">{paidOrders}</p>
            <p className="text-sm text-stone-500 mt-1">Prontos para preparo</p>
          </div>

          <div className="bg-stone-800 p-6 rounded-2xl border border-stone-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-amber-500/10 text-amber-500 rounded-xl">
                <TrendingUp size={24} />
              </div>
              <span className="text-xs font-bold text-stone-500 uppercase tracking-widest">Receita</span>
            </div>
            <p className="text-3xl font-bold">R$ {totalRevenue.toFixed(2)}</p>
            <p className="text-sm text-stone-500 mt-1">Vendas confirmadas</p>
          </div>

          <div className="bg-stone-800 p-6 rounded-2xl border border-stone-700">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-500/10 text-purple-500 rounded-xl">
                <Package size={24} />
              </div>
              <span className="text-xs font-bold text-stone-500 uppercase tracking-widest">Estoque</span>
            </div>
            <p className="text-3xl font-bold">{stock.length}</p>
            <p className="text-sm text-stone-500 mt-1">Itens monitorados</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Orders List */}
          <div className="bg-stone-800 rounded-2xl border border-stone-700 overflow-hidden">
            <div className="p-6 border-b border-stone-700 flex justify-between items-center">
              <h4 className="font-bold text-lg">Pedidos Recentes</h4>
              <button className="text-xs font-bold text-amber-500 uppercase tracking-widest hover:text-amber-400 transition-colors">Ver Todos</button>
            </div>
            <div className="divide-y divide-stone-700">
              {orders.length === 0 ? (
                <div className="p-12 text-center text-stone-500">Nenhum pedido realizado ainda.</div>
              ) : (
                orders.map((order) => (
                  <div key={order.id} className="p-6 flex items-center justify-between hover:bg-stone-700/50 transition-colors">
                    <div>
                      <p className="font-bold text-sm mb-1">{order.id}</p>
                      <p className="text-xs text-stone-500">{new Date(order.createdAt).toLocaleTimeString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm mb-2">R$ {order.total.toFixed(2)}</p>
                      {order.status === 'pending' ? (
                        <button
                          onClick={() => payOrder(order.id)}
                          className="px-3 py-1 bg-amber-600 text-white text-[10px] font-bold uppercase tracking-widest rounded hover:bg-amber-700 transition-all"
                        >
                          Confirmar Pagamento
                        </button>
                      ) : (
                        <span className="px-3 py-1 bg-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-widest rounded border border-emerald-500/30">
                          Pago
                        </span>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Stock Status */}
          <div className="bg-stone-800 rounded-2xl border border-stone-700 overflow-hidden">
            <div className="p-6 border-b border-stone-700 flex justify-between items-center">
              <h4 className="font-bold text-lg">Matéria Prima em Estoque</h4>
              <button className="text-xs font-bold text-amber-500 uppercase tracking-widest hover:text-amber-400 transition-colors">Relatório</button>
            </div>
            <div className="p-6 space-y-6">
              {stock.map((item) => (
                <div key={item.id}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{item.name}</span>
                      {item.quantity < 20 && (
                        <AlertTriangle size={14} className="text-amber-500" />
                      )}
                    </div>
                    <span className="text-sm font-bold">{item.quantity} {item.unit}</span>
                  </div>
                  <div className="w-full h-2 bg-stone-700 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(item.quantity / 200) * 100}%` }}
                      className={`h-full rounded-full ${
                        item.quantity < 20 ? 'bg-red-500' : item.quantity < 50 ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminDashboard;
