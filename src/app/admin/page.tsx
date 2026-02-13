import Link from 'next/link'
import { Plus, TrendingUp } from 'lucide-react'

export default function AdminDashboard() {
    return (
        <>
            {/* Header */}
            <header className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-jstar-text">Dashboard</h1>
                    <p className="text-jstar-muted text-sm">Welcome back, creative architect.</p>
                </div>
                <Link
                    href="/admin/posts/new"
                    className="bg-jstar-brass text-jstar-bg px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-jstar-brass-light transition-colors"
                >
                    <Plus className="w-4 h-4" />
                    New Post
                </Link>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Total Posts"
                    value="42"
                    trend="+3 this week"
                    trendUp={true}
                    accentColor="brass"
                />
                <StatCard
                    title="Total Views"
                    value="12.5k"
                    trend="+12% vs last month"
                    trendUp={true}
                    accentColor="cyan"
                />
                <StatCard
                    title="Words Written"
                    value="85.2k"
                    trend="Wait... that's a novel!"
                    trendUp={false}
                    accentColor="purple"
                />
                <StatCard
                    title="Avg. Read Time"
                    value="5m 32s"
                    trend="Sticky content!"
                    trendUp={true}
                    accentColor="film"
                />
            </div>

            {/* Recent Posts Table */}
            <div className="glass rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-jstar-border flex items-center justify-between">
                    <h3 className="font-bold text-jstar-text">Recent Posts</h3>
                    <Link href="/admin/posts" className="text-xs text-jstar-brass hover:text-jstar-text">
                        View All
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-jstar-muted">
                        <thead className="bg-white/5 text-xs uppercase font-medium">
                            <tr>
                                <th className="px-6 py-3">Title</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3">Date</th>
                                <th className="px-6 py-3">Views</th>
                                <th className="px-6 py-3 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-jstar-border">
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 font-medium text-jstar-text">
                                    Algorithmic Jazz: Chaos Theory
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                                        Published
                                    </span>
                                </td>
                                <td className="px-6 py-4">Feb 12, 2026</td>
                                <td className="px-6 py-4">4,231</td>
                                <td className="px-6 py-4 text-right">
                                    <Link href="/admin/posts/1/edit" className="text-jstar-muted hover:text-jstar-text mx-2">
                                        Edit
                                    </Link>
                                    <button className="text-red-400 hover:text-red-300 mx-2">Delete</button>
                                </td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 font-medium text-jstar-text">
                                    The Perfect Terminal Setup
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                                        Published
                                    </span>
                                </td>
                                <td className="px-6 py-4">Feb 10, 2026</td>
                                <td className="px-6 py-4">2,105</td>
                                <td className="px-6 py-4 text-right">
                                    <Link href="/admin/posts/2/edit" className="text-jstar-muted hover:text-jstar-text mx-2">
                                        Edit
                                    </Link>
                                    <button className="text-red-400 hover:text-red-300 mx-2">Delete</button>
                                </td>
                            </tr>
                            <tr className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 font-medium text-jstar-text">
                                    Why I Switched Back to Vim
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                                        Draft
                                    </span>
                                </td>
                                <td className="px-6 py-4">Feb 08, 2026</td>
                                <td className="px-6 py-4">-</td>
                                <td className="px-6 py-4 text-right">
                                    <Link href="/admin/posts/3/edit" className="text-jstar-muted hover:text-jstar-text mx-2">
                                        Edit
                                    </Link>
                                    <button className="text-red-400 hover:text-red-300 mx-2">Delete</button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

function StatCard({
    title,
    value,
    trend,
    trendUp,
    accentColor,
}: {
    title: string
    value: string
    trend: string
    trendUp: boolean
    accentColor: 'brass' | 'cyan' | 'purple' | 'film'
}) {
    const colorMap = {
        brass: 'bg-jstar-brass/10',
        cyan: 'bg-jstar-cyan/10',
        purple: 'bg-jstar-purple/10',
        film: 'bg-jstar-film/10',
    }

    return (
        <div className="glass p-6 rounded-xl relative overflow-hidden group">
            <div className={`absolute right-0 top-0 w-24 h-24 ${colorMap[accentColor]} rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110`}></div>
            <p className="text-jstar-muted text-sm font-medium mb-1">{title}</p>
            <p className="text-3xl font-heading font-bold text-jstar-text">{value}</p>
            <div className={`mt-4 flex items-center text-xs ${trendUp ? 'text-green-400' : 'text-jstar-muted'}`}>
                {trendUp && <TrendingUp className="w-3 h-3 mr-1" />}
                {trend}
            </div>
        </div>
    )
}
