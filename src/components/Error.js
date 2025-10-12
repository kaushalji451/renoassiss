"use client";
import React from 'react'

const Error = ({error}) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <p className="text-red-600 text-lg">Error: {error}</p>
      </div>
  )
}

export default Error
