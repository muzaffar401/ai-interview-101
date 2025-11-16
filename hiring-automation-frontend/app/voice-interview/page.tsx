"use client";

import React, { useState, useEffect } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { VoiceInterviewWelcome } from "@/components/voice-interview/VoiceInterviewWelcome";
import { VoiceInterviewRecording } from "@/components/voice-interview/VoiceInterviewRecordingNew";
import { VoiceInterviewReview } from "@/components/voice-interview/VoiceInterviewReview";
import { VoiceInterviewComplete } from "@/components/voice-interview/VoiceInterviewComplete";
import { interviewService, InterviewQuestion } from "@/lib/api/services/interview.service";
import toast from "react-hot-toast";

type InterviewScreen = "setup" | "welcome" | "recording" | "review" | "complete";

interface InterviewResponse {
  questionId: number;
  question: string;
  audioBlob?: Blob;
  transcript: string;
  duration: number;
  timestamp: number;
  score?: number;
  feedback?: string;
}

interface InterviewSetup {
  candidateId: string;
  candidateName: string;
  resumeHighlights: string;
  jobDescription: string;
  maxQuestions: number;
  questions: InterviewQuestion[];
}

export default function VoiceInterviewPage() {
  const { locale } = useLocale();
  const [currentScreen, setCurrentScreen] = useState<InterviewScreen>("setup");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<InterviewResponse[]>([]);
  const [reviewQuestionIndex, setReviewQuestionIndex] = useState(0);
  const [interviewSetup, setInterviewSetup] = useState<InterviewSetup | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Load saved progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem("voiceInterviewProgress");
    if (savedProgress) {
      try {
        const progress = JSON.parse(savedProgress);
        if (progress.responses && progress.responses.length > 0) {
          setResponses(progress.responses);
          const savedIndex = Math.min(progress.currentQuestionIndex || 0, 4); // Max 4 (0-4 for 5 questions)
          setCurrentQuestionIndex(savedIndex);
          // Only restore screen if we have interview setup data
          // Otherwise, start fresh from setup
          if (progress.interviewSetup) {
            setInterviewSetup(progress.interviewSetup);
            if (progress.responses.length < progress.interviewSetup.maxQuestions) {
              setCurrentScreen(progress.currentScreen || "recording");
            } else {
              setCurrentScreen("complete");
            }
          } else {
            // No saved setup, start from beginning
            setCurrentScreen("setup");
            localStorage.removeItem("voiceInterviewProgress");
          }
        }
      } catch (e) {
        console.error("Error loading progress:", e);
        // On error, start fresh
        setCurrentScreen("setup");
        localStorage.removeItem("voiceInterviewProgress");
      }
    } else {
      // No saved progress, ensure we start at setup
      setCurrentScreen("setup");
    }
  }, []);

  // Save progress to localStorage
  const saveProgress = (screen: InterviewScreen, questionIndex: number, newResponses: InterviewResponse[]) => {
    const progress = {
      screen,
      currentQuestionIndex: questionIndex,
      responses: newResponses,
      timestamp: Date.now(),
    };
    localStorage.setItem("voiceInterviewProgress", JSON.stringify(progress));
  };

  // Handle resume upload and setup
  const handleSetupComplete = async (
    resumeFile: File,
    jobDescription: string,
    maxQuestions: number
  ) => {
    setIsProcessing(true);
    try {
      // Clear previous interview data when starting a new interview
      setResponses([]);
      setCurrentQuestionIndex(0);
      localStorage.removeItem("voiceInterviewProgress");
      
      // Validate inputs
      if (!jobDescription || !jobDescription.trim()) {
        toast.error("Please enter a job description to generate personalized questions");
        setIsProcessing(false);
        return;
      }

      // Upload resume
      toast.loading("Processing your resume...", { id: "upload" });
      const uploadResult = await interviewService.uploadResume(resumeFile, jobDescription);
      toast.success(`Welcome ${uploadResult.name}!`, { id: "upload" });

      // Get interview questions - AI analyzes resume and job description
      toast.loading(
        `AI is analyzing your resume and job description to generate ${maxQuestions} personalized questions...`, 
        { id: "questions", duration: 10000 }
      );
      
      const questionsResult = await interviewService.getInterviewQuestions(
        uploadResult.candidate_id,
        jobDescription.trim(),
        maxQuestions
      );
      
      toast.success(`Generated ${questionsResult.questions.length} personalized questions!`, { id: "questions" });

      // Backend returns exactly maxQuestions personalized questions
      const limitedQuestions = questionsResult.questions.slice(0, maxQuestions);

      setInterviewSetup({
        candidateId: uploadResult.candidate_id,
        candidateName: uploadResult.name,
        resumeHighlights: uploadResult.resume_highlights,
        jobDescription: jobDescription,
        maxQuestions: maxQuestions,
        questions: limitedQuestions,
      });

      setCurrentScreen("welcome");
    } catch (error: any) {
      console.error("Setup error:", error);
      toast.error(error.message || "Failed to process resume. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleStartInterview = () => {
    if (!interviewSetup) {
      toast.error("Interview setup not completed");
      return;
    }
    // Ensure responses are cleared when starting interview
    setResponses([]);
    setCurrentQuestionIndex(0);
    setCurrentScreen("recording");
  };

  const handleQuestionComplete = async (response: InterviewResponse) => {
    if (!interviewSetup) return;

    // Validate response has transcript
    if (!response.transcript || response.transcript.trim().length < 10) {
      toast.error("Answer is too short. Please provide a more detailed response.");
      return;
    }

    // Save response WITHOUT evaluation (evaluation happens after all questions)
    const newResponses = [...responses, response];
    setResponses(newResponses);

    // Check if all questions are answered
    if (newResponses.length >= interviewSetup.maxQuestions) {
      // All questions completed - NOW evaluate all answers
      setIsProcessing(true);
      try {
        toast.loading("AI is analyzing all your answers...", { id: "analyze", duration: 20000 });
        
        // Evaluate all answers at once
        const evaluatedResponses = await evaluateAllAnswers(newResponses);
        
        // Update responses with scores and feedback
        setResponses(evaluatedResponses);
        
        // Submit complete interview
        toast.loading("Submitting interview...", { id: "submit" });
        await submitInterview(evaluatedResponses);
        toast.success("Interview completed! Analyzing results...", { id: "submit" });
        
        saveProgress("complete", currentQuestionIndex, evaluatedResponses);
        
        // Move to completion screen
        setTimeout(() => {
          setCurrentScreen("complete");
        }, 100);
      } catch (error: any) {
        console.error("Evaluation error:", error);
        toast.error(error.message || "Failed to analyze answers. Please try again.");
      } finally {
        setIsProcessing(false);
      }
    } else {
      // Move to next question immediately (no evaluation yet)
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      setResponses(newResponses);
      saveProgress("recording", nextIndex, newResponses);
      
      // Show success message and move to next question
      toast.success("Answer saved! Moving to next question...");
      
      // Small delay to ensure state updates
      setTimeout(() => {
        setCurrentScreen("recording");
      }, 50);
    }
  };

  // Evaluate all answers after interview is complete
  const evaluateAllAnswers = async (allResponses: InterviewResponse[]): Promise<InterviewResponse[]> => {
    if (!interviewSetup) return allResponses;

    const evaluatedResponses: InterviewResponse[] = [];

    for (let i = 0; i < allResponses.length; i++) {
      const response = allResponses[i];
      const isLast = i === allResponses.length - 1;

      try {
        // Evaluate each answer
        const evaluation = await interviewService.evaluateAnswer({
          candidate_id: interviewSetup.candidateId,
          question_id: response.questionId,
          question_text: response.question,
          answer_transcript: response.transcript,
          audio_duration: response.duration,
        });

        // Validate evaluation response
        if (!evaluation || evaluation.score === undefined || !evaluation.feedback) {
          console.warn(`Evaluation failed for question ${i + 1}, using default`);
          evaluatedResponses.push({
            ...response,
            score: 0,
            feedback: "Evaluation pending",
          });
          continue;
        }

        // Validate feedback quality
        const feedback = evaluation.feedback.trim();
        if (feedback.length < 50) {
          console.warn(`Feedback too short for question ${i + 1}`);
        }

        // Add evaluated response
        evaluatedResponses.push({
          ...response,
          score: evaluation.score,
          feedback: evaluation.feedback,
        });

        // Update progress
        toast.loading(`Analyzing answer ${i + 1}/${allResponses.length}...`, { 
          id: "analyze-progress",
          duration: 5000 
        });
      } catch (error: any) {
        console.error(`Error evaluating question ${i + 1}:`, error);
        // Continue with next question even if one fails
        evaluatedResponses.push({
          ...response,
          score: 0,
          feedback: `Evaluation error: ${error.message}`,
        });
      }
    }

    toast.success("All answers analyzed!", { id: "analyze-progress" });
    return evaluatedResponses;
  };

  // Submit complete interview
  const submitInterview = async (allResponses: InterviewResponse[]) => {
    if (!interviewSetup) return;

    try {
      const conversations = allResponses.map((r) => ({
        question: r.question,
        candidate_answer: r.transcript,
        evaluation: r.score || 0,
        feedback: r.feedback || "No feedback provided",
      }));

      const result = await interviewService.submitInterview({
        candidate_id: interviewSetup.candidateId,
        name: interviewSetup.candidateName,
        resume_highlights: interviewSetup.resumeHighlights,
        job_description: interviewSetup.jobDescription,
        conversations: conversations,
      });

      toast.success(`Interview submitted! Overall score: ${result.overall_score}/10`);
    } catch (error: any) {
      console.error("Submit error:", error);
      toast.error("Failed to submit interview");
    }
  };

  const handleReviewResponse = (questionIndex: number) => {
    setReviewQuestionIndex(questionIndex);
    setCurrentScreen("review");
  };

  const handleReviewComplete = (updatedResponse: InterviewResponse, questionIndex: number) => {
    const newResponses = [...responses];
    newResponses[questionIndex] = updatedResponse;
    setResponses(newResponses);
    saveProgress("recording", currentQuestionIndex, newResponses);
    setCurrentScreen("recording");
  };

  const handleSkipToNext = () => {
    if (currentQuestionIndex < 4) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      saveProgress("recording", currentQuestionIndex + 1, responses);
    }
  };

  // Always ensure we have a screen to show
  const getCurrentScreen = () => {
    switch (currentScreen) {
      case "setup":
        return (
          <VoiceInterviewWelcome
            onSetupComplete={handleSetupComplete}
            isProcessing={isProcessing}
            mode="setup"
          />
        );
      
      case "welcome":
        if (!interviewSetup) {
          // If we're on welcome but no setup, go back to setup
          return (
            <VoiceInterviewWelcome
              onSetupComplete={handleSetupComplete}
              isProcessing={isProcessing}
              mode="setup"
            />
          );
        }
        return (
          <VoiceInterviewWelcome
            onSetupComplete={handleSetupComplete}
            onStart={handleStartInterview}
            isProcessing={isProcessing}
            mode="ready"
            candidateName={interviewSetup.candidateName}
            maxQuestions={interviewSetup.maxQuestions}
          />
        );
      
      case "recording":
        if (!interviewSetup) {
          // If we're on recording but no setup, go back to setup
          return (
            <VoiceInterviewWelcome
              onSetupComplete={handleSetupComplete}
              isProcessing={isProcessing}
              mode="setup"
            />
          );
        }
        // Check if we have a valid question for current index
        const currentQuestion = interviewSetup.questions[currentQuestionIndex];
        if (!currentQuestion) {
          // No question available, might be loading or error
          return (
            <div className="min-h-screen bg-gray-900 dark:bg-gray-950 flex items-center justify-center">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                <p className="text-gray-300">Loading question...</p>
              </div>
            </div>
          );
        }
        return (
          <VoiceInterviewRecording
            questionIndex={currentQuestionIndex}
            question={currentQuestion}
            onComplete={handleQuestionComplete}
            onReview={(index) => handleReviewResponse(index)}
            onSkip={handleSkipToNext}
            previousResponses={responses}
            totalQuestions={interviewSetup.maxQuestions}
            candidateId={interviewSetup.candidateId}
            isProcessing={isProcessing}
          />
        );
      
      case "review":
        return (
          <VoiceInterviewReview
            questionIndex={reviewQuestionIndex}
            response={responses[reviewQuestionIndex]}
            onComplete={(updated) => handleReviewComplete(updated, reviewQuestionIndex)}
            onBack={() => setCurrentScreen("recording")}
          />
        );
      
      case "complete":
        return (
          <VoiceInterviewComplete
            responses={responses}
            candidateName={interviewSetup?.candidateName || ""}
            onBackToDashboard={() => {
              // Clear all interview data when going back
              setResponses([]);
              setCurrentQuestionIndex(0);
              setInterviewSetup(null);
              localStorage.removeItem("voiceInterviewProgress");
              setCurrentScreen("setup");
            }}
          />
        );
      
      default:
        // Fallback to setup screen
        return (
          <VoiceInterviewWelcome
            onSetupComplete={handleSetupComplete}
            isProcessing={isProcessing}
            mode="setup"
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {getCurrentScreen()}
    </div>
  );
}
