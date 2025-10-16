import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Heart, AlertCircle, CheckCircle2 } from "lucide-react";
import AssessmentForm from "./components/AssessmentForm";
import ResultsDisplay from "./components/ResultsDisplay";
import { generatePDF } from "./components/PDFGenerator";
import { analyzeAssessment, checkHealth } from "./services/api";
import { saveAssessmentLocally } from "./services/storage";

function App() {
  const [currentView, setCurrentView] = useState("form"); // 'form' or 'results'
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);
  const [apiStatus, setApiStatus] = useState("checking");
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Check API health on mount
    checkAPIHealth();
  }, []);

  const checkAPIHealth = async () => {
    try {
      const health = await checkHealth();
      setApiStatus(health.status === "healthy" ? "online" : "offline");
    } catch (error) {
      setApiStatus("offline");
    }
  };

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await analyzeAssessment(formData);
      setResults(result);
      setCurrentView("results");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(
        err.message || "An error occurred while analyzing the assessment."
      );
      console.error("Submission error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    if (results) {
      generatePDF(results);
    }
  };

  const handleSaveLocally = async () => {
    if (!results) return;

    setIsSaving(true);
    try {
      const saved = await saveAssessmentLocally(results);
      if (saved) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        setError("Failed to save assessment locally.");
      }
    } catch (err) {
      setError("Failed to save assessment locally.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleStartNew = () => {
    setResults(null);
    setCurrentView("form");
    setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-3 rounded-xl shadow-lg">
                <Brain className="text-white" size={32} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">
                  AI Autism Screening Tool
                </h1>
                <p className="text-sm text-gray-600">
                  Early Intervention & Therapy Recommendations
                </p>
              </div>
            </div>

            {/* API Status Indicator */}
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  apiStatus === "online"
                    ? "bg-green-500"
                    : apiStatus === "offline"
                    ? "bg-red-500"
                    : "bg-yellow-500 animate-pulse"
                }`}
              ></div>
              <span className="text-sm text-gray-600">
                {apiStatus === "online"
                  ? "API Online"
                  : apiStatus === "offline"
                  ? "API Offline"
                  : "Checking..."}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Success Message */}
        <AnimatePresence>
          {showSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="fixed top-20 right-4 z-50 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg flex items-center gap-3"
            >
              <CheckCircle2 size={24} />
              <span className="font-semibold">Assessment saved locally!</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto mb-6"
          >
            <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="text-red-500 flex-shrink-0" size={24} />
              <div>
                <h3 className="font-semibold text-red-800 mb-1">Error</h3>
                <p className="text-red-700">{error}</p>
              </div>
              <button
                onClick={() => setError(null)}
                className="ml-auto text-red-500 hover:text-red-700"
              >
                ×
              </button>
            </div>
          </motion.div>
        )}

        {/* Info Banner */}
        {currentView === "form" && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto mb-8"
          >
            <div className="bg-gradient-to-r from-blue-100 to-purple-100 border-2 border-blue-200 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <Heart className="text-blue-600 flex-shrink-0" size={32} />
                <div>
                  <h2 className="text-lg font-bold text-gray-800 mb-2">
                    Welcome to the AI-Assisted Autism Screening Tool
                  </h2>
                  <p className="text-gray-700 mb-2">
                    This tool helps therapists and parents assess children's
                    behavioral patterns and receive AI-generated therapy
                    recommendations for early intervention.
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Please note:</strong> This is a screening tool for
                    educational purposes. It does not replace professional
                    medical diagnosis or consultation with qualified healthcare
                    professionals.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Main Content Area */}
        <AnimatePresence mode="wait">
          {currentView === "form" ? (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AssessmentForm onSubmit={handleSubmit} isLoading={isLoading} />
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ResultsDisplay
                results={results}
                onDownloadPDF={handleDownloadPDF}
                onSaveLocally={handleSaveLocally}
                onStartNew={handleStartNew}
                isSaving={isSaving}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-gray-600 mb-2">
              AI-Assisted Autism Screening & Therapy Recommendation Tool
            </p>
            <p className="text-sm text-gray-500">
              Built with ❤️ for early intervention and better healthcare
              outcomes
            </p>
            <p className="text-xs text-gray-400 mt-4">
              © 2025 Arvit HealthTech Project | For Educational Purposes
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
