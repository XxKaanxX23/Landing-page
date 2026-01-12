import React, { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';
import { Play, Pause, Activity } from 'lucide-react';

// Helper to synthesize a Kick Drum WAV file in memory
// This ensures 100% reliability (no network fetch errors) and fits the "engineering" theme.
function createSyntheticKickUrl(): string {
  const sampleRate = 44100;
  const duration = 0.6; // seconds
  const numChannels = 1;
  const numFrames = sampleRate * duration;
  const bytesPerSample = 2; // 16-bit
  const blockAlign = numChannels * bytesPerSample;
  const byteRate = sampleRate * blockAlign;
  const dataSize = numFrames * blockAlign;

  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  // --- WAV HEADER ---
  const writeString = (offset: number, string: string) => {
    for (let i = 0; i < string.length; i++) view.setUint8(offset + i, string.charCodeAt(i));
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true); // File size
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true); // Chunk size
  view.setUint16(20, 1, true); // PCM
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true); // Bits per sample
  writeString(36, 'data');
  view.setUint32(40, dataSize, true);

  // --- AUDIO DATA (Kick Synthesis) ---
  for (let i = 0; i < numFrames; i++) {
    const t = i / sampleRate;
    
    // Pitch Envelope: Drops from 180Hz to 0Hz exponentially
    const frequency = 180 * Math.exp(-25 * t);
    
    // Amplitude Envelope: Sharp attack, exponential decay
    const amplitude = Math.exp(-8 * t);
    
    // Waveform: Sine wave driven by the changing frequency
    const sample = Math.sin(2 * Math.PI * frequency * t) * amplitude;

    // Soft clip distortion for "Analog" feel
    const clipped = Math.tanh(sample * 1.5);

    // Convert float to int16
    const intSample = Math.max(-1, Math.min(1, clipped)) * 0x7FFF;
    view.setInt16(44 + i * 2, intSample, true);
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

interface AudioPreviewProps {
  className?: string;
  playerClassName?: string;
  url?: string;
  label?: string;
}

export const AudioPreview: React.FC<AudioPreviewProps> = ({ 
  className = '', 
  playerClassName = 'bg-zinc-900 border-zinc-800/50',
  url,
  label = "DMS MASTER DEMO.WAV"
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const wavesurfer = useRef<WaveSurfer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Use provided URL or generate synthetic one
    let finalUrl = url;
    if (!finalUrl) {
      finalUrl = createSyntheticKickUrl();
      audioUrlRef.current = finalUrl;
    }

    try {
      wavesurfer.current = WaveSurfer.create({
        container: containerRef.current,
        waveColor: '#52525b', // zinc-600
        progressColor: '#d4d4d8', // zinc-300
        cursorColor: '#FAFAFA',
        barWidth: 2,
        barRadius: 2,
        barGap: 3,
        height: 32, // Smaller height to match design
        normalize: true,
        url: finalUrl,
      });

      wavesurfer.current.on('ready', () => {
        setIsReady(true);
        setHasError(false);
      });

      wavesurfer.current.on('play', () => setIsPlaying(true));
      wavesurfer.current.on('pause', () => setIsPlaying(false));
      wavesurfer.current.on('finish', () => setIsPlaying(false));
      
      wavesurfer.current.on('error', (err) => {
        console.error("Audio preview error:", err);
        setHasError(true);
      });

    } catch (e) {
      console.error("WaveSurfer init error:", e);
      setHasError(true);
    }

    return () => {
      wavesurfer.current?.destroy();
      // Cleanup blob URL to avoid memory leaks if we created one
      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
        audioUrlRef.current = null;
      }
    };
  }, [url]);

  const togglePlay = () => {
    wavesurfer.current?.playPause();
  };

  return (
    <div className={`w-full ${className}`}>
      <div className="flex items-center justify-end mb-2 px-1">
        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider truncate max-w-full">
          {label}
        </span>
      </div>

      <div className={`rounded-md border p-3 flex items-center gap-4 ${playerClassName}`}>
        <button
          onClick={togglePlay}
          disabled={!isReady || hasError}
          className={`flex-shrink-0 w-8 h-8 flex items-center justify-center transition-all duration-200 ${
            isReady && !hasError
              ? 'text-white hover:text-zinc-300' 
              : 'text-zinc-600 cursor-not-allowed'
          }`}
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-white" />
          ) : (
            <Play className="w-5 h-5 fill-white ml-0.5" />
          )}
        </button>

        <div className="flex-1 relative h-8" ref={containerRef}>
          {(!isReady && !hasError) && (
            <div className="absolute inset-0 flex items-center justify-center gap-2 text-zinc-600">
              <Activity className="w-3 h-3 animate-spin" />
              <span className="text-[10px] font-mono">LOADING...</span>
            </div>
          )}
          {hasError && (
            <div className="absolute inset-0 flex items-center justify-center gap-2 text-red-500">
              <span className="text-[10px] font-mono">ERROR</span>
            </div>
          )}
        </div>
        
        <div className="hidden sm:flex flex-col items-end justify-center min-w-[60px]">
           <span className="text-[10px] font-mono text-zinc-500">24-BIT</span>
           <span className="text-[10px] font-mono text-zinc-500">44.1KHZ</span>
        </div>
      </div>
    </div>
  );
};