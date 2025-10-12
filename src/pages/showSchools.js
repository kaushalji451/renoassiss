"use client";
import React, { useEffect, useState } from 'react';
import { Building2, Grid3x3, List } from 'lucide-react';
import SchoolCard from '@/components/SchoolCard';
import Loading from '@/components/Loading';
import Error from '@/components/Error'
import ModeToggle from '@/components/ModeToggle';

const SchoolListing = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [selectedCity, setSelectedCity] = useState("all");
  const [schools, setSchools] = useState([]);
  const [loading, setLoading] = useState(true); // ✅ Loading state
  const [error, setError] = useState(null);

  const fetchSchools = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/school");
      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Something went wrong");
      }
      setSchools(result);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchools();
  }, []);

  // Filter schools by city
  const filteredSchools = schools.filter(
    (school) => selectedCity === "all" || school.city === selectedCity
  );

  // Render loading state
  if (loading) {
    return (
      <Loading />
    );
  }

  // Render error state
  if (error) {
    return (
      <Error error={error}/>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 pb-15">
      <ModeToggle filteredSchools={filteredSchools} viewMode={viewMode} setViewMode={setViewMode}/>

      {/* School Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredSchools.length === 0 ? (
          <div className="text-center py-20">
            <div className="bg-white rounded-2xl shadow-xl p-12 max-w-md mx-auto">
              <Building2 className="w-20 h-20 text-gray-300 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                No schools found
              </h3>
              <p className="text-gray-600">Try adjusting your filters</p>
            </div>
          </div>
        ) : (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                : "flex flex-col gap-4"
            }
          >
            {filteredSchools.map((school, index) => (
              <SchoolCard
                key={school.id}
                school={school}
                index={index}
                viewMode={viewMode}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SchoolListing;
