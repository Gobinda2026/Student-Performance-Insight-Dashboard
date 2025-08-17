import React from 'react';

const Index: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Student Performance Insight Dashboard
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          The Student Performance Dashboard uses attendance, homework, and subject marks with machine learning to spot at‑risk students. 
          Color codes (red/orange/green) show risk levels, with Social Studies, Science, and attendance as key predictors. 
          It's interactive, filterable, and supports early intervention.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <div className="w-12 h-12 bg-green-500 rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-green-800 mb-2">Low Risk</h3>
            <p className="text-green-600">Students performing well across all metrics</p>
          </div>
          
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <div className="w-12 h-12 bg-orange-500 rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-orange-800 mb-2">Medium Risk</h3>
            <p className="text-orange-600">Students showing some concerning patterns</p>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="w-12 h-12 bg-red-500 rounded-full mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-red-800 mb-2">High Risk</h3>
            <p className="text-red-600">Students requiring immediate intervention</p>
          </div>
        </div>
        
        <div className="mt-12">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            View Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;