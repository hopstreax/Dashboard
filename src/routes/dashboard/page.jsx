import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useTheme } from "@/hooks/use-theme";
import { overviewData, recentSalesData, topProducts } from "@/constants";
import { Footer } from "@/layouts/footer";
import { CreditCard, DollarSign, Package, PencilLine, Star, Trash, TrendingUp, Users } from "lucide-react";

const DashboardPage = () => {
    const { theme } = useTheme();

    return (
        <div className="flex flex-col gap-y-6 p-4 sm:p-6">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Dashboard Overview</h1>
            
            {/* Stats Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    { icon: <Package size={22} />, title: "Total Products", value: "25,154", change: "25%" },
                    { icon: <DollarSign size={22} />, title: "Total Paid Orders", value: "$16,000", change: "12%" },
                    { icon: <Users size={22} />, title: "Total Customers", value: "15,400k", change: "15%" },
                    { icon: <CreditCard size={22} />, title: "Sales", value: "12,340", change: "19%" },
                ].map((stat, index) => (
                    <div 
                        key={index}
                        className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                    >
                        <div className="flex items-center justify-between">
                            <div className="rounded-lg bg-blue-100/50 p-3 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                                {stat.icon}
                            </div>
                            <span className="flex items-center gap-x-1 rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300">
                                <TrendingUp size={14} />
                                {stat.change}
                            </span>
                        </div>
                        <div className="mt-4">
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{stat.title}</p>
                            <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts and Recent Sales */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-7">
                {/* Overview Chart */}
                <div className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
                    <div className="border-b border-slate-200 p-5 dark:border-slate-800">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Revenue Overview</h2>
                    </div>
                    <div className="p-5 pt-0">
                        <ResponsiveContainer width="100%" height={300}>
                            <AreaChart
                                data={overviewData}
                                margin={{ top: 20, right: 0, left: 0, bottom: 0 }}
                            >
                                <defs>
                                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: theme === 'dark' ? '#1E293B' : '#FFFFFF',
                                        borderColor: theme === 'dark' ? '#334155' : '#E2E8F0',
                                        borderRadius: '0.5rem',
                                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                                    }}
                                    formatter={(value) => [`$${value}`, 'Revenue']}
                                    labelFormatter={(label) => `Month: ${label}`}
                                />
                                <XAxis
                                    dataKey="name"
                                    tick={{ fill: theme === 'dark' ? '#94A3B8' : '#64748B' }}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <YAxis
                                    tick={{ fill: theme === 'dark' ? '#94A3B8' : '#64748B' }}
                                    tickFormatter={(value) => `$${value}`}
                                    tickLine={false}
                                    axisLine={false}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="total"
                                    stroke="#3B82F6"
                                    strokeWidth={2}
                                    fillOpacity={1}
                                    fill="url(#colorTotal)"
                                    activeDot={{ r: 6, strokeWidth: 0 }}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Sales */}
                <div className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-3">
                    <div className="border-b border-slate-200 p-5 dark:border-slate-800">
                        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Transactions</h2>
                    </div>
                    <div className="divide-y divide-slate-200 dark:divide-slate-800">
                        {recentSalesData.map((sale) => (
                            <div
                                key={sale.id}
                                className="flex items-center justify-between p-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                            >
                                <div className="flex items-center gap-3">
                                    <img
                                        src={sale.image}
                                        alt={sale.name}
                                        className="h-10 w-10 rounded-full object-cover"
                                    />
                                    <div>
                                        <p className="font-medium text-slate-900 dark:text-white">{sale.name}</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{sale.email}</p>
                                    </div>
                                </div>
                                <span className="font-medium text-blue-600 dark:text-blue-400">${sale.total}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Top Products Table */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="border-b border-slate-200 p-5 dark:border-slate-800">
                    <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Top Selling Products</h2>
                </div>
                <div className="overflow-x-auto p-1">
                    <table className="w-full">
                        <thead className="text-left text-sm font-medium text-slate-500 dark:text-slate-400">
                            <tr className="border-b border-slate-200 dark:border-slate-800">
                                <th className="whitespace-nowrap p-4">#</th>
                                <th className="whitespace-nowrap p-4">Product</th>
                                <th className="whitespace-nowrap p-4">Price</th>
                                <th className="whitespace-nowrap p-4">Status</th>
                                <th className="whitespace-nowrap p-4">Rating</th>
                                <th className="whitespace-nowrap p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {topProducts.map((product) => (
                                <tr 
                                    key={product.number} 
                                    className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                                >
                                    <td className="whitespace-nowrap p-4 font-medium text-slate-900 dark:text-white">
                                        {product.number}
                                    </td>
                                    <td className="p-4">
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="h-12 w-12 rounded-lg object-cover"
                                            />
                                            <div>
                                                <p className="font-medium text-slate-900 dark:text-white">{product.name}</p>
                                                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">
                                                    {product.description}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap p-4 font-medium text-slate-900 dark:text-white">
                                        ${product.price}
                                    </td>
                                    <td className="whitespace-nowrap p-4">
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                            product.status === 'In Stock' 
                                                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300'
                                                : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300'
                                        }`}>
                                            {product.status}
                                        </span>
                                    </td>
                                    <td className="whitespace-nowrap p-4">
                                        <div className="flex items-center gap-1">
                                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                            <span className="font-medium">{product.rating}</span>
                                        </div>
                                    </td>
                                    <td className="whitespace-nowrap p-4">
                                        <div className="flex gap-3">
                                            <button className="rounded-lg p-1.5 text-blue-600 transition-colors hover:bg-blue-50 dark:hover:bg-blue-900/30">
                                                <PencilLine className="h-5 w-5" />
                                            </button>
                                            <button className="rounded-lg p-1.5 text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-900/30">
                                                <Trash className="h-5 w-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default DashboardPage;