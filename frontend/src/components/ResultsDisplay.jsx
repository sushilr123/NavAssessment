import React from "react";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Target,
  Lightbulb,
  Download,
  Save,
  ArrowLeft,
  Calendar,
  User,
} from "lucide-react";

const ResultsDisplay = ({
  results,
  onDownloadPDF,
  onSaveLocally,
  onStartNew,
  isSaving,
}) => {
  if (!results) return null;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6 max-w-4xl mx-auto"
    >
      {/* Header */}
      <div className="card bg-gradient-to-r from-primary-500 to-primary-700 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-3xl font-bold mb-2">Assessment Results</h2>
            <p className="text-primary-100 flex items-center gap-2">
              <Calendar size={16} />
              {formatDate(results.timestamp)}
            </p>
          </div>
          <CheckCircle size={48} className="text-primary-100" />
        </div>

        {results.inputData?.childName && (
          <div className="bg-white/10 rounded-lg p-3 mt-4">
            <p className="flex items-center gap-2 text-sm">
              <User size={16} />
              Assessment for:{" "}
              <span className="font-semibold">
                {results.inputData.childName}
              </span>
              {results.inputData.age && ` (Age: ${results.inputData.age})`}
            </p>
          </div>
        )}
      </div>

      {/* Focus Areas */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-primary-100 p-3 rounded-lg">
            <Target className="text-primary-600" size={24} />
          </div>
          <h3 className="text-xl font-bold text-gray-800">Key Focus Areas</h3>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {results.focusAreas?.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-gradient-to-br from-primary-50 to-primary-100 border-2 border-primary-200 rounded-lg p-4"
            >
              <p className="font-semibold text-primary-800 text-center">
                {area}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Therapy Goals */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-success-100 p-3 rounded-lg">
            <CheckCircle className="text-success-600" size={24} />
          </div>
          <h3 className="text-xl font-bold text-gray-800">Therapy Goals</h3>
        </div>
        <div className="space-y-3">
          {results.therapyGoals?.map((goal, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-3 p-4 bg-gray-50 rounded-lg border-l-4 border-success-500"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-success-500 text-white rounded-full flex items-center justify-center font-bold">
                {index + 1}
              </div>
              <p className="text-gray-700 flex-1">{goal}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Suggested Activities */}
      <div className="card">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-warning-100 p-3 rounded-lg">
            <Lightbulb className="text-warning-600" size={24} />
          </div>
          <h3 className="text-xl font-bold text-gray-800">
            Suggested Activities
          </h3>
        </div>
        <div className="space-y-3">
          {results.activities?.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-3 p-4 bg-warning-50 rounded-lg border-l-4 border-warning-500"
            >
              <Lightbulb className="flex-shrink-0 text-warning-600" size={24} />
              <p className="text-gray-700">{activity}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Additional Recommendations */}
      {results.additionalRecommendations && (
        <div className="card bg-blue-50 border-2 border-blue-200">
          <h3 className="text-lg font-bold text-blue-900 mb-3">
            Additional Recommendations
          </h3>
          <p className="text-blue-800 leading-relaxed">
            {results.additionalRecommendations}
          </p>
        </div>
      )}

      {/* Input Summary */}
      <div className="card bg-gray-50">
        <h3 className="text-lg font-bold text-gray-800 mb-4">
          Assessment Summary
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center">
            <p className="text-xs text-gray-600 mb-1">Age</p>
            <p className="text-2xl font-bold text-primary-600">
              {results.inputData?.age}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 mb-1">Eye Contact</p>
            <p className="text-2xl font-bold text-primary-600">
              {results.inputData?.eyeContact}/5
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 mb-1">Speech</p>
            <p className="text-2xl font-bold text-primary-600">
              {results.inputData?.speechLevel}/5
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 mb-1">Social</p>
            <p className="text-2xl font-bold text-primary-600">
              {results.inputData?.socialResponse}/5
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-600 mb-1">Sensory</p>
            <p className="text-2xl font-bold text-primary-600">
              {results.inputData?.sensoryReactions}/5
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-4 justify-center pt-4">
        <button
          onClick={onDownloadPDF}
          className="btn-primary flex items-center gap-2"
        >
          <Download size={20} />
          Download PDF Report
        </button>

        <button
          onClick={onSaveLocally}
          disabled={isSaving}
          className="btn-secondary flex items-center gap-2"
        >
          {isSaving ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-600"></div>
              Saving...
            </>
          ) : (
            <>
              <Save size={20} />
              Save Locally
            </>
          )}
        </button>

        <button
          onClick={onStartNew}
          className="btn-secondary flex items-center gap-2"
        >
          <ArrowLeft size={20} />
          New Assessment
        </button>
      </div>

      {/* Disclaimer */}
      <div className="card bg-yellow-50 border-2 border-yellow-200">
        <p className="text-sm text-yellow-800 text-center">
          <strong>Important:</strong> This assessment is for educational and
          screening purposes only. It does not replace professional medical
          diagnosis. Please consult with qualified healthcare professionals for
          comprehensive evaluation and treatment planning.
        </p>
      </div>
    </motion.div>
  );
};

export default ResultsDisplay;
