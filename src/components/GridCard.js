
import React from 'react'
import { MapPin } from 'lucide-react';
import Image from 'next/image';

const GridCard = ({ school, index, isHovered, setIsHovered, setImageLoaded, imageLoaded }) => {
    return (
        <div
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2"
            style={{
                animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both`
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative h-48 overflow-hidden">
                <Image
                    src={school.image}
                    alt={school.name}
                    height={100}
                    width={100}
                    onLoad={() => setImageLoaded(true)}
                    className={`w-full h-full object-cover transition-all duration-700 ${isHovered ? 'scale-110' : 'scale-100'
                        } ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                />
                {!imageLoaded && (
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-200 to-purple-200 animate-pulse" />
                )}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-70'
                    }`} />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className={`transform transition-all duration-300 ${isHovered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                        }`}>
                        <div className="flex items-center gap-1 text-white text-xs mb-1">
                            <MapPin className="w-3 h-3" />
                            <span className="font-semibold">{school.city}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                    {school.name}
                </h3>

                <div className="flex items-start gap-2 text-gray-600 mb-4">
                    <MapPin className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm line-clamp-2">{school.address}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-semibold rounded-full">
                        {school.city}
                    </span>
                    <button className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm hover:underline transition-all">
                        Learn More →
                    </button>
                </div>
            </div>
        </div>
    )
}

export default GridCard
