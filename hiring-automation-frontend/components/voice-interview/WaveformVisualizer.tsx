"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface WaveformVisualizerProps {
  isRecording: boolean;
  isPlaying?: boolean;
  audioData?: number[];
  analyserNode?: AnalyserNode | null;
  className?: string;
  height?: number;
}

export const WaveformVisualizer: React.FC<WaveformVisualizerProps> = ({
  isRecording,
  isPlaying = false,
  audioData,
  analyserNode,
  className,
  height = 300,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const dataArrayRef = useRef<Uint8Array | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Function to set canvas size
    const setCanvasSize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${height}px`;
    };

    setCanvasSize();
    
    // Handle window resize
    const handleResize = () => {
      setCanvasSize();
    };
    window.addEventListener("resize", handleResize);

    const dpr = window.devicePixelRatio || 1;

    // Initialize data array if analyser is provided
    if (analyserNode && !dataArrayRef.current) {
      analyserNode.fftSize = 2048;
      const bufferLength = analyserNode.frequencyBinCount;
      dataArrayRef.current = new Uint8Array(bufferLength);
    }

    const drawWaveform = () => {
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

      const width = canvas.width / dpr;
      const centerY = canvas.height / dpr / 2;
      const barCount = 120; // More bars for smoother visualization
      const barWidth = width / barCount;
      const maxBarHeight = centerY - 30;

      let data: number[] = [];

      // Get real audio data from analyser
      if (analyserNode && dataArrayRef.current && (isRecording || isPlaying)) {
        analyserNode.getByteFrequencyData(dataArrayRef.current);
        
        // Convert frequency data to waveform bars with better distribution
        const bufferLength = dataArrayRef.current.length;
        // Focus on lower frequencies (voice range: 85Hz - 3400Hz)
        // Map to bars with emphasis on voice frequencies
        const voiceStartFreq = Math.floor(bufferLength * 0.05); // ~85Hz
        const voiceEndFreq = Math.floor(bufferLength * 0.4); // ~3400Hz
        
        for (let i = 0; i < barCount; i++) {
          // Map bar index to frequency range (logarithmic for better visualization)
          const normalizedIndex = i / barCount;
          const freqIndex = Math.floor(
            voiceStartFreq + 
            (voiceEndFreq - voiceStartFreq) * 
            (1 - Math.pow(1 - normalizedIndex, 2)) // Logarithmic mapping
          );
          
          const value = dataArrayRef.current[Math.min(freqIndex, bufferLength - 1)] / 255;
          
          // Apply smoothing, amplification, and normalization
          const smoothed = Math.pow(value, 0.5) * 2.0; // Power curve for better visualization
          // Normalize to make it more responsive
          const normalized = Math.min(smoothed, 1);
          data.push(normalized);
        }
      } else if (audioData && audioData.length > 0) {
        // Use provided audio data
        data = audioData;
      } else if (isRecording || isPlaying) {
        // Fallback: Generate subtle animated waveform
        const time = Date.now() / 1000;
        for (let i = 0; i < barCount; i++) {
          const frequency = 0.3 + (i / barCount) * 1.5;
          const amplitude = 0.15 + Math.sin(time * frequency + i * 0.15) * 0.1;
          data.push(amplitude);
        }
      } else {
        // Static minimal waveform
        data = new Array(barCount).fill(0.05);
      }

      // Draw waveform with smooth bars
      data.forEach((amplitude, index) => {
        const x = index * barWidth;
        const barHeight = amplitude * maxBarHeight;
        
        // Skip drawing if bar is too small
        if (barHeight < 2) return;

        // Create smooth rounded bars
        const roundedBarHeight = Math.max(barHeight, 3);
        
        // Create gradient based on amplitude
        const gradient = ctx.createLinearGradient(
          x,
          centerY - roundedBarHeight,
          x,
          centerY + roundedBarHeight
        );
        
        // Dynamic gradient based on amplitude
        if (amplitude > 0.7) {
          // High amplitude - bright gradient
          gradient.addColorStop(0, "#0066CC"); // Primary blue
          gradient.addColorStop(0.3, "#3385D6"); // Primary light
          gradient.addColorStop(0.6, "#EC4899"); // Pink
          gradient.addColorStop(1, "#F472B6"); // Pink light
        } else if (amplitude > 0.4) {
          // Medium amplitude
          gradient.addColorStop(0, "#0066CC");
          gradient.addColorStop(0.5, "#3385D6");
          gradient.addColorStop(1, "#EC4899");
        } else {
          // Low amplitude
          gradient.addColorStop(0, "#0066CC");
          gradient.addColorStop(1, "#3385D6");
        }

        // Draw bar with rounded corners
        ctx.fillStyle = gradient;
        const barX = x + barWidth * 0.1;
        const barY = centerY - roundedBarHeight;
        const barW = barWidth * 0.8;
        const barH = roundedBarHeight * 2;
        const radius = Math.min(3, barW / 2);
        
        // Draw rounded rectangle manually for better compatibility
        ctx.beginPath();
        ctx.moveTo(barX + radius, barY);
        ctx.lineTo(barX + barW - radius, barY);
        ctx.quadraticCurveTo(barX + barW, barY, barX + barW, barY + radius);
        ctx.lineTo(barX + barW, barY + barH - radius);
        ctx.quadraticCurveTo(barX + barW, barY + barH, barX + barW - radius, barY + barH);
        ctx.lineTo(barX + radius, barY + barH);
        ctx.quadraticCurveTo(barX, barY + barH, barX, barY + barH - radius);
        ctx.lineTo(barX, barY + radius);
        ctx.quadraticCurveTo(barX, barY, barX + radius, barY);
        ctx.closePath();
        ctx.fill();

        // Add glow effect for higher amplitudes
        if (amplitude > 0.6) {
          ctx.shadowBlur = 8;
          ctx.shadowColor = "#0066CC";
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Draw subtle background grid
      ctx.strokeStyle = "rgba(0, 102, 204, 0.05)";
      ctx.lineWidth = 1;
      for (let i = 0; i <= 4; i++) {
        const y = centerY - maxBarHeight + (maxBarHeight * 2 * i) / 4;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw center line with gradient
      const centerGradient = ctx.createLinearGradient(0, centerY - 1, 0, centerY + 1);
      centerGradient.addColorStop(0, "rgba(0, 102, 204, 0.3)");
      centerGradient.addColorStop(0.5, "rgba(0, 102, 204, 0.1)");
      centerGradient.addColorStop(1, "rgba(0, 102, 204, 0.3)");
      ctx.strokeStyle = centerGradient;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, centerY);
      ctx.lineTo(width, centerY);
      ctx.stroke();

      // Continue animation if recording or playing
      if (isRecording || isPlaying) {
        animationFrameRef.current = requestAnimationFrame(drawWaveform);
      }
    };

    // Start drawing
    drawWaveform();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isRecording, isPlaying, audioData, analyserNode, height]);

  return (
    <div className={cn("w-full relative", className)}>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: "block" }}
      />
      {isRecording && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative">
            {/* Outer pulse ring */}
            <div className="absolute inset-0 w-32 h-32 rounded-full border-4 border-primary/20 animate-ping"></div>
            {/* Middle ring */}
            <div className="absolute inset-0 w-28 h-28 rounded-full border-4 border-primary/30 animate-pulse"></div>
            {/* Inner circle with gradient */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary/30 via-primary-light/30 to-pink-500/30 flex items-center justify-center backdrop-blur-sm">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary via-primary-light to-pink-500 flex items-center justify-center shadow-lg">
                <div className="w-8 h-8 rounded-full bg-white/90"></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
