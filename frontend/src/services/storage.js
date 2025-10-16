import localforage from "localforage";

// Configure localforage
const assessmentStore = localforage.createInstance({
  name: "autism-screening",
  storeName: "assessments",
  description: "Local storage for autism screening assessments",
});

export const saveAssessmentLocally = async (assessment) => {
  try {
    const key = `assessment_${assessment.id}`;
    await assessmentStore.setItem(key, {
      ...assessment,
      savedAt: new Date().toISOString(),
    });

    // Also maintain a list of all assessment IDs
    const assessmentList = await getAssessmentList();
    if (!assessmentList.includes(assessment.id)) {
      assessmentList.unshift(assessment.id);
      await localforage.setItem("assessment_list", assessmentList);
    }

    return true;
  } catch (error) {
    console.error("Error saving assessment locally:", error);
    return false;
  }
};

export const getLocalAssessment = async (assessmentId) => {
  try {
    const key = `assessment_${assessmentId}`;
    return await assessmentStore.getItem(key);
  } catch (error) {
    console.error("Error retrieving assessment:", error);
    return null;
  }
};

export const getAllLocalAssessments = async () => {
  try {
    const assessmentList = await getAssessmentList();
    const assessments = [];

    for (const id of assessmentList) {
      const assessment = await getLocalAssessment(id);
      if (assessment) {
        assessments.push(assessment);
      }
    }

    return assessments;
  } catch (error) {
    console.error("Error retrieving all assessments:", error);
    return [];
  }
};

export const deleteLocalAssessment = async (assessmentId) => {
  try {
    const key = `assessment_${assessmentId}`;
    await assessmentStore.removeItem(key);

    // Update the assessment list
    const assessmentList = await getAssessmentList();
    const updatedList = assessmentList.filter((id) => id !== assessmentId);
    await localforage.setItem("assessment_list", updatedList);

    return true;
  } catch (error) {
    console.error("Error deleting assessment:", error);
    return false;
  }
};

export const clearAllLocalAssessments = async () => {
  try {
    await assessmentStore.clear();
    await localforage.setItem("assessment_list", []);
    return true;
  } catch (error) {
    console.error("Error clearing assessments:", error);
    return false;
  }
};

const getAssessmentList = async () => {
  try {
    const list = await localforage.getItem("assessment_list");
    return list || [];
  } catch (error) {
    return [];
  }
};

export default {
  saveAssessmentLocally,
  getLocalAssessment,
  getAllLocalAssessments,
  deleteLocalAssessment,
  clearAllLocalAssessments,
};
