
import React from 'react'
import { MapPin } from 'lucide-react';
import Image from 'next/image';
const ListCard = ({ school, index, isHovered, setIsHovered, setImageLoaded, imageLoaded }) => {
    return (
        <div
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col sm:flex-row transform hover:-translate-y-1"
            style={{
                animation: `fadeInUp 0.5s ease-out ${index * 0.05}s both`
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="relative sm:w-64 h-48 sm:h-auto overflow-hidden flex-shrink-0">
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
                <div className={`absolute inset-0 bg-gradient-to-t from-black/50 to-transparent transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'
                    }`} />
            </div>
            <div className="p-6 flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-1">
                    {school.name}
                </h3>
                <div className="space-y-2">
                    <div className="flex items-start gap-2 text-gray-600">
                        <MapPin className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm">
                            <p>{school.address}</p>
                            <p className="font-semibold text-indigo-600">{school.city}</p>
                        </div>
                    </div>
                </div>
                <button className="mt-4 w-full sm:w-auto px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-md hover:shadow-xl transform hover:scale-105">
                    View Details
                </button>
            </div>
        </div>
    )
}

export default ListCard
