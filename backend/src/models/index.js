import mongoose from 'mongoose';

const base = {
  userId: { type: String, index: true },
  createdAt: { type: Date, default: Date.now },
  data: { type: mongoose.Schema.Types.Mixed, default: {} }
};
const make = (name, extra = {}) => mongoose.models[name] || mongoose.model(name, new mongoose.Schema({ ...base, ...extra }, { strict: false }));

export const User = make('User', {
  name: String, email: { type: String, unique: true, index: true }, passwordHash: String,
  branch: String, graduationYear: Number, skills: [String], goal: String
});
export const MockInterview = make('MockInterview');
export const InterviewAnswer = make('InterviewAnswer');
export const AptitudeAttempt = make('AptitudeAttempt');
export const ResumeAnalysis = make('ResumeAnalysis');
export const StudyPlan = make('StudyPlan');
export const CodingProgress = make('CodingProgress');
export const UserActivity = make('UserActivity');
export const models = { users: User, interviews: MockInterview, interviewAnswers: InterviewAnswer, aptitudeAttempts: AptitudeAttempt, resumeAnalyses: ResumeAnalysis, studyPlans: StudyPlan, codingProgress: CodingProgress, activities: UserActivity };
