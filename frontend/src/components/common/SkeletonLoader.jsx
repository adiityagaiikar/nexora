export default function SkeletonLoader({ type = 'card', count = 1 }) {
    const renderSkeleton = () => {
        switch (type) {
            case 'card':
                return (
                    <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300">
                        <div className="skeleton h-52 rounded-t-2xl" />
                        <div className="p-5 space-y-3">
                            <div className="skeleton h-3 w-20 rounded-full" />
                            <div className="skeleton h-5 w-3/4 rounded-lg" />
                            <div className="skeleton h-4 w-full rounded-lg" />
                            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                <div className="skeleton h-6 w-20 rounded-lg" />
                                <div className="skeleton h-9 w-20 rounded-full" />
                            </div>
                        </div>
                    </div>
                );
            
            case 'product-detail':
                return (
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="space-y-4">
                            <div className="skeleton aspect-square rounded-2xl" />
                            <div className="grid grid-cols-4 gap-2">
                                {[...Array(4)].map((_, i) => (
                                    <div key={i} className="skeleton aspect-square rounded-xl" />
                                ))}
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <div className="skeleton h-4 w-24 rounded-full" />
                                <div className="skeleton h-8 w-3/4 rounded-lg" />
                                <div className="skeleton h-6 w-32 rounded-lg" />
                            </div>
                            <div className="space-y-3">
                                <div className="skeleton h-4 w-full rounded-lg" />
                                <div className="skeleton h-4 w-5/6 rounded-lg" />
                                <div className="skeleton h-4 w-4/6 rounded-lg" />
                            </div>
                            <div className="space-y-3">
                                <div className="skeleton h-12 w-full rounded-xl" />
                                <div className="skeleton h-12 w-full rounded-xl" />
                            </div>
                        </div>
                    </div>
                );
            
            case 'cart-item':
                return (
                    <div className="flex gap-5 bg-white border border-gray-200 rounded-2xl p-5 transition-all duration-300">
                        <div className="skeleton w-24 h-24 rounded-xl" />
                        <div className="flex-1 space-y-2">
                            <div className="skeleton h-3 w-20 rounded-full" />
                            <div className="skeleton h-5 w-3/4 rounded-lg" />
                            <div className="skeleton h-4 w-24 rounded-lg" />
                            <div className="flex items-center gap-3 pt-2">
                                <div className="skeleton w-8 h-8 rounded-full" />
                                <div className="skeleton w-8 h-8 rounded-full" />
                                <div className="skeleton w-8 h-8 rounded-full" />
                            </div>
                        </div>
                        <div className="skeleton h-6 w-20 rounded-lg" />
                    </div>
                );
            
            case 'review':
                return (
                    <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3 transition-all duration-300">
                        <div className="flex items-center gap-3">
                            <div className="skeleton w-10 h-10 rounded-full" />
                            <div className="space-y-1">
                                <div className="skeleton h-4 w-24 rounded-lg" />
                                <div className="skeleton h-3 w-16 rounded-full" />
                            </div>
                        </div>
                        <div className="skeleton h-4 w-full rounded-lg" />
                        <div className="skeleton h-4 w-5/6 rounded-lg" />
                    </div>
                );
            
            case 'text':
                return (
                    <div className="space-y-2">
                        <div className="skeleton h-4 w-full rounded-lg" />
                        <div className="skeleton h-4 w-5/6 rounded-lg" />
                        <div className="skeleton h-4 w-4/6 rounded-lg" />
                    </div>
                );
            
            default:
                return <div className="skeleton h-20 w-full rounded-lg" />;
        }
    };

    return (
        <div className={type === 'card' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
            {[...Array(count)].map((_, index) => (
                <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                    {renderSkeleton()}
                </div>
            ))}
        </div>
    );
}
