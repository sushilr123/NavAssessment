import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Calendar,
  Eye,
  MessageSquare,
  Users,
  Activity,
  AlertCircle,
} from "lucide-react";

const AssessmentForm = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    childName: "",
    parentName: "",
    age: "",
    eyeContact: 3,
    speechLevel: 3,
    socialResponse: 3,
    sensoryReactions: 3,
    additionalNotes: "",
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.age || formData.age < 1 || formData.age > 18) {
      newErrors.age = "Age must be between 1 and 18 years";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      const submitData = {
        ...formData,
        age: parseInt(formData.age),
        eyeContact: parseInt(formData.eyeContact),
        speechLevel: parseInt(formData.speechLevel),
        socialResponse: parseInt(formData.socialResponse),
        sensoryReactions: parseInt(formData.sensoryReactions),
      };

      onSubmit(submitData);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const ScaleInput = ({ name, value, label, icon: Icon, description }) => (
    <div className="mb-6">
      <label className="label flex items-center gap-2">
        <Icon size={18} className="text-primary-600" />
        {label}
      </label>
      <p className="text-xs text-gray-500 mb-3">{description}</p>
      <div className="flex items-center gap-4">
        <input
          type="range"
          name={name}
          min="1"
          max="5"
          value={value}
          onChange={handleChange}
          className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
        />
        <span className="text-2xl font-bold text-primary-600 min-w-[3rem] text-center">
          {value}
        </span>
      </div>
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>Poor (1)</span>
        <span>Moderate (3)</span>
        <span>Excellent (5)</span>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="card max-w-3xl mx-auto"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Behavioral Assessment Form
        </h2>
        <p className="text-gray-600">
          Please fill in the child's information and behavioral observations
          below. All fields marked with * are required.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="label flex items-center gap-2">
              <User size={18} className="text-primary-600" />
              Child's Name (Optional)
            </label>
            <input
              type="text"
              name="childName"
              value={formData.childName}
              onChange={handleChange}
              className="input-field"
              placeholder="Enter child's name"
            />
          </div>

          <div>
            <label className="label flex items-center gap-2">
              <User size={18} className="text-primary-600" />
              Parent/Guardian Name (Optional)
            </label>
            <input
              type="text"
              name="parentName"
              value={formData.parentName}
              onChange={handleChange}
              className="input-field"
              placeholder="Enter your name"
            />
          </div>
        </div>

        <div>
          <label className="label flex items-center gap-2">
            <Calendar size={18} className="text-primary-600" />
            Child's Age (years) *
          </label>
          <input
            type="number"
            name="age"
            min="1"
            max="18"
            value={formData.age}
            onChange={handleChange}
            className={`input-field ${errors.age ? "border-red-500" : ""}`}
            placeholder="Enter age (1-18)"
            required
          />
          {errors.age && (
            <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
              <AlertCircle size={14} />
              {errors.age}
            </p>
          )}
        </div>

        {/* Behavioral Scales */}
        <div className="border-t pt-6 mt-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Behavioral Observations
          </h3>
          <p className="text-sm text-gray-600 mb-6">
            Rate each behavior on a scale from 1 to 5, where 1 indicates
            significant challenges and 5 indicates age-appropriate development.
          </p>

          <ScaleInput
            name="eyeContact"
            value={formData.eyeContact}
            label="Eye Contact Level"
            icon={Eye}
            description="How well does the child maintain eye contact during interactions?"
          />

          <ScaleInput
            name="speechLevel"
            value={formData.speechLevel}
            label="Speech Development"
            icon={MessageSquare}
            description="Assess the child's verbal communication abilities and vocabulary."
          />

          <ScaleInput
            name="socialResponse"
            value={formData.socialResponse}
            label="Social Response"
            icon={Users}
            description="How does the child respond to social interactions and cues?"
          />

          <ScaleInput
            name="sensoryReactions"
            value={formData.sensoryReactions}
            label="Sensory Processing"
            icon={Activity}
            description="How does the child react to sensory stimuli (sounds, textures, lights)?"
          />
        </div>

        {/* Additional Notes */}
        <div>
          <label className="label">Additional Notes (Optional)</label>
          <textarea
            name="additionalNotes"
            value={formData.additionalNotes}
            onChange={handleChange}
            className="input-field resize-none"
            rows="4"
            placeholder="Any additional observations or concerns..."
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-end pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary flex items-center gap-2 min-w-[200px] justify-center"
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Activity size={20} />
                Analyze with AI
              </>
            )}
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default AssessmentForm;
