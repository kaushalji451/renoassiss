
import React from 'react'
import { Building2 } from 'lucide-react';

const Loading = () => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
            <div className="text-center">
                <Building2 className="w-20 h-20 text-gray-400 mx-auto animate-spin mb-4" />
                <p className="text-gray-600 text-lg">Loading schools...</p>
            </div>
        </div>
    )
}

export default Loading
