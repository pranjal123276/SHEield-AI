
"use client";

import { useEffect, useRef, useState } from "react";
import { processVoiceCommand } from "../services/voiceService";

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  [index: number]: {
    transcript: string;
  };
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionWindow extends Window {
  SpeechRecognition?: new () => SpeechRecognitionLike;
  webkitSpeechRecognition?: new () => SpeechRecognitionLike;
}

export default function useVoice() {
  const [listening, setListening] = useState(false);
  const [response, setResponse] = useState("");
  const [emergencyPending, setEmergencyPending] = useState(false);
  const [countdown, setCountdown] = useState(10);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const emergencyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearEmergencyTimer = () => {
    if (emergencyTimerRef.current) {
      clearTimeout(emergencyTimerRef.current);
      emergencyTimerRef.current = null;
    }
  };

  const triggerEmergency = (transcript: string) => {
    clearEmergencyTimer();

    setResponse(`⚠️ Emergency detected: "${transcript}"`);
    setEmergencyPending(true);
    setCountdown(10);

    let remaining = 10;

    const tick = () => {
      remaining -= 1;
      setCountdown(remaining);

      if (remaining <= 0) {
        emergencyTimerRef.current = null;
        setEmergencyPending(false);
        setResponse(
          "⚠️ SOS automatically confirmed after 10 seconds. Alert service is not connected yet. No message or call was sent."
        );
        return;
      }

      emergencyTimerRef.current = setTimeout(tick, 1000);
    };

    emergencyTimerRef.current = setTimeout(tick, 1000);
  };

  const startListening = () => {
    const browserWindow = window as SpeechRecognitionWindow;

    const SpeechRecognitionAPI =
      browserWindow.SpeechRecognition ||
      browserWindow.webkitSpeechRecognition;

    if (!SpeechRecognitionAPI) {
      setResponse("Voice recognition is not supported. Please use Chrome.");
      return;
    }

    try {
      clearEmergencyTimer();
      setEmergencyPending(false);
      setCountdown(10);

      const recognition = new SpeechRecognitionAPI();

      recognition.lang = "en-IN";
      recognition.continuous = true;
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const result = event.results[i];

          if (!result.isFinal) continue;

          const transcript = result[0].transcript;
          const command = processVoiceCommand(transcript);

          if (command.emergency) {
            triggerEmergency(transcript);
            recognition.stop();
            setListening(false);
            break;
          }

          setResponse(`Heard: ${transcript}`);
        }
      };

      recognition.onerror = (event) => {
        setResponse(`Voice error: ${event.error}. Check microphone permission.`);
        setListening(false);
      };

      recognition.onend = () => {
        setListening(false);
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      setResponse("Listening for emergency words...");
      recognition.start();
      setListening(true);
    } catch {
      setResponse("Unable to start microphone. Check browser permission.");
      setListening(false);
    }
  };

  const stopListening = (text?: string) => {
    if (text) {
      const result = processVoiceCommand(text);

      if (result.emergency) {
        triggerEmergency(text);
      } else {
        setResponse(result.response);
      }
    }

    recognitionRef.current?.stop();
    recognitionRef.current = null;
    setListening(false);
  };

  const confirmEmergency = () => {
    clearEmergencyTimer();
    setEmergencyPending(false);
    setResponse(
      "SOS confirmed. Alert service is not connected yet. No message or call was sent."
    );
  };

  const cancelEmergency = () => {
    clearEmergencyTimer();
    setEmergencyPending(false);
    setCountdown(10);
    setResponse("SOS cancelled. No alert was sent.");
  };

  useEffect(() => {
    return () => {
      clearEmergencyTimer();
      recognitionRef.current?.stop();
      recognitionRef.current = null;
    };
  }, []);

  return {
    listening,
    response,
    startListening,
    stopListening,
    emergencyPending,
    countdown,
    confirmEmergency,
    cancelEmergency,
  };
}
