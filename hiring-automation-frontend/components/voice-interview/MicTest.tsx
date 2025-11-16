"use client";

import React, { useState, useRef, useEffect } from "react";
import { FiMic, FiCheck, FiX } from "react-icons/fi";
import { Button } from "@/components/ui/Button";
import { WaveformVisualizer } from "./WaveformVisualizer";
import { cn } from "@/lib/utils";

interface MicTestProps {
  onComplete: (success: boolean) => void;
}

export const MicTest: React.FC<MicTestProps> = ({ onComplete }) => {
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<"idle" | "success" | "error">("idle");
  const [audioLevel, setAudioLevel] = useState(0);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number>();

  const startTest = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioContext;

      const analyser = audioContext.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      const source = audioContext.createMediaStreamSource(stream);
      source.connect(analyser);

      setIsTesting(true);
      setTestResult("idle");

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const updateAudioLevel = () => {
        if (!analyserRef.current) return;

        analyserRef.current.getByteFrequencyData(dataArray);
        const average = dataArray.reduce((a, b) => a + b) / dataArray.length;
        const normalized = average / 255;
        setAudioLevel(normalized);

        if (normalized > 0.1) {
          setTestResult("success");
        }

        if (isTesting) {
          animationFrameRef.current = requestAnimationFrame(updateAudioLevel);
        }
      };

      updateAudioLevel();

      // Auto-complete after 3 seconds if audio detected
      setTimeout(() => {
        if (testResult === "success" || audioLevel > 0.1) {
          stopTest(true);
        } else {
          stopTest(false);
        }
      }, 3000);
    } catch (error) {
      console.error("Error accessing microphone:", error);
      setTestResult("error");
      setIsTesting(false);
    }
  };

  const stopTest = (success: boolean) => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    setIsTesting(false);
    setTestResult(success ? "success" : "error");
    onComplete(success);
  };

  useEffect(() => {
    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-center">
        <div
          className={cn(
            "w-20 h-20 rounded-full flex items-center justify-center transition-all",
            testResult === "success"
              ? "bg-green-100 dark:bg-green-900/30"
              : testResult === "error"
              ? "bg-red-100 dark:bg-red-900/30"
              : isTesting
              ? "bg-primary/10"
              : "bg-gray-100 dark:bg-gray-800"
          )}
        >
          {testResult === "success" ? (
            <FiCheck className="text-3xl text-green-600 dark:text-green-400" />
          ) : testResult === "error" ? (
            <FiX className="text-3xl text-red-600 dark:text-red-400" />
          ) : (
            <FiMic
              className={cn(
                "text-3xl transition-colors",
                isTesting ? "text-primary animate-pulse" : "text-gray-400"
              )}
            />
          )}
        </div>
      </div>

      {isTesting && (
        <div className="h-32">
          <WaveformVisualizer isRecording={true} height={128} />
        </div>
      )}

      <div className="text-center">
        {testResult === "idle" && !isTesting && (
          <Button onClick={startTest} size="lg" className="w-full">
            <FiMic className="mr-2" />
            Test Your Microphone
          </Button>
        )}

        {testResult === "success" && (
          <p className="text-sm text-green-600 dark:text-green-400 font-medium">
            ✓ Microphone working perfectly!
          </p>
        )}

        {testResult === "error" && (
          <div className="space-y-2">
            <p className="text-sm text-red-600 dark:text-red-400 font-medium">
              ✗ Could not access microphone
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Please check your browser permissions and try again
            </p>
          </div>
        )}

        {isTesting && (
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Speak into your microphone...
          </p>
        )}
      </div>
    </div>
  );
};

