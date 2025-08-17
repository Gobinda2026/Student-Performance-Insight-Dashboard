import { useState, useEffect } from "react";
import { DemoResponse } from "@shared/api";

export function Index() {
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const fetchDemo = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/demo");
      const data: DemoResponse = await response.json();
      setMessage(data.message);
    } catch (error) {
      console.error("Error fetching demo:", error);
      setMessage("Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDemo();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-6xl font-bold text-gray-900 mb-8">
            Fusion Starter
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A production-ready full-stack React application template
          </p>
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Server Status
            </h2>
            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={fetchDemo}
                disabled={loading}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? "Loading..." : "Test API"}
              </button>
              {message && (
                <div className="px-4 py-2 bg-green-100 text-green-800 rounded-lg">
                  {message}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                React 18
              </h3>
              <p className="text-gray-600">
                Latest React with hooks and modern patterns
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                TypeScript
              </h3>
              <p className="text-gray-600">
                Full type safety across the stack
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Express Server
              </h3>
              <p className="text-gray-600">
                Integrated backend with API endpoints
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}