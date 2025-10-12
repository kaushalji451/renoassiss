
import React from 'react'
import {Grid3x3, List } from 'lucide-react';

const ModeToggle = ({ filteredSchools, viewMode, setViewMode }) => {
    return (
        <div className="flex items-center justify-between gap-3 mb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
            {/* School Count */}
            <p className="text-gray-600 text-sm sm:text-base whitespace-nowrap">
                {filteredSchools.length} schools found
            </p>

            {/* View Mode Toggle */}
            <div className="flex items-center gap-2 bg-white border-2 border-gray-200 rounded-lg p-1 shadow-sm">
                <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 rounded transition-all ${viewMode === "grid"
                        ? "bg-indigo-600 text-white"
                        : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    <Grid3x3 className="w-5 h-5" />
                </button>
                <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 rounded transition-all ${viewMode === "list"
                        ? "bg-indigo-600 text-white"
                        : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    <List className="w-5 h-5" />
                </button>
            </div>
        </div>
    )
}

export default ModeToggle
