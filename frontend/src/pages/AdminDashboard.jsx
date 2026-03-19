// src/pages/AdminDashboard.jsx
// Author: Aditya Gaikar | Project: NEXORA
import { LayoutDashboard, Users, Package, ShoppingCart, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
    return (
        <div className="min-h-screen bg-[#050505] text-white pt-24 px-6 md:px-12 pb-12 flex flex-col md:flex-row gap-8 max-w-[1600px] mx-auto">

            {/* Sidebar Navigation */}
            <aside className="w-full md:w-64 flex-shrink-0">
                <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6 sticky top-28 space-y-2">
                    <h2 className="text-xs font-mono text-gray-500 mb-6 uppercase tracking-widest">Command Center</h2>
                    <button className="w-full flex items-center gap-3 bg-orange-600/10 text-orange-500 px-4 py-3 rounded-xl font-medium transition-colors"><LayoutDashboard size={18} /> Overview</button>
                    <button className="w-full flex items-center gap-3 text-gray-400 hover:bg-white/5 hover:text-white px-4 py-3 rounded-xl font-medium transition-colors"><Package size={18} /> Inventory (ERP)</button>
                    <button className="w-full flex items-center gap-3 text-gray-400 hover:bg-white/5 hover:text-white px-4 py-3 rounded-xl font-medium transition-colors"><Users size={18} /> Customers (CRM)</button>
                    <button className="w-full flex items-center gap-3 text-gray-400 hover:bg-white/5 hover:text-white px-4 py-3 rounded-xl font-medium transition-colors"><ShoppingCart size={18} /> Orders</button>
                </div>
            </aside>

            {/* Main Dashboard Content */}
            <main className="flex-1 space-y-8">

                {/* KPI Header Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6">
                        <div className="flex justify-between items-start mb-4">
                            <p className="text-gray-400 text-sm font-mono">TOTAL REVENUE</p>
                            <TrendingUp className="text-green-500" size={20} />
                        </div>
                        <h3 className="text-3xl font-bold">$24,592.00</h3>
                        <p className="text-xs text-green-500 mt-2">+14.5% from last month</p>
                    </div>
                    <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6">
                        <div className="flex justify-between items-start mb-4">
                            <p className="text-gray-400 text-sm font-mono">ACTIVE ORDERS</p>
                            <ShoppingCart className="text-blue-500" size={20} />
                        </div>
                        <h3 className="text-3xl font-bold">142</h3>
                        <p className="text-xs text-blue-500 mt-2">12 pending fulfillment</p>
                    </div>
                    <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-6">
                        <div className="flex justify-between items-start mb-4">
                            <p className="text-gray-400 text-sm font-mono">NEW CUSTOMERS (CRM)</p>
                            <Users className="text-orange-500" size={20} />
                        </div>
                        <h3 className="text-3xl font-bold">89</h3>
                        <p className="text-xs text-orange-500 mt-2">+5.2% conversion rate</p>
                    </div>
                </div>

                {/* Inventory System (Experiment 4) */}
                <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl overflow-hidden">
                    <div className="p-6 border-b border-white/5 flex justify-between items-center">
                        <h3 className="text-lg font-bold">Live Inventory Status</h3>
                        <button className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg transition-colors">Manage Stock</button>
                    </div>
                    <table className="w-full text-left text-sm">
                        <thead className="bg-black/50 text-gray-400 font-mono text-xs">
                            <tr>
                                <th className="p-4 font-normal">PRODUCT ID</th>
                                <th className="p-4 font-normal">ITEM NAME</th>
                                <th className="p-4 font-normal">STOCK LEVEL</th>
                                <th className="p-4 font-normal">STATUS</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-gray-300">
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-mono">NX-M-001</td>
                                <td className="p-4 font-medium text-white">PRO LYNX V2</td>
                                <td className="p-4">1,204 Units</td>
                                <td className="p-4"><span className="bg-green-500/20 text-green-500 px-2 py-1 rounded text-xs">Healthy</span></td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="p-4 font-mono">NX-K-002</td>
                                <td className="p-4 font-medium text-white">NEXUS TKL Keyboard</td>
                                <td className="p-4">12 Units</td>
                                <td className="p-4"><span className="bg-red-500/20 text-red-500 px-2 py-1 rounded text-xs">Low Stock Alert</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>

            </main>
        </div>
    );
}