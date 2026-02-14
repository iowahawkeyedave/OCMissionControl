"use client";

import { useState } from "react";
import { Mic, MicOff } from "lucide-react";
import { Button } from "@/components/ui/button";

declare global {
  interface SpeechRecognitionLike {
    lang: string;
    onresult: (event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
    onend: () => void;
    start: () => void;
  }

  interface Window {
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    SpeechRecognition?: new () => SpeechRecognitionLike;
  }
}

export function VoiceInput({ onTranscript }: { onTranscript: (text: string) => void }) {
  const [listening, setListening] = useState(false);

  const start = () => {
    const Recognizer = window.SpeechRecognition ?? window.webkitSpeechRecognition;
    if (!Recognizer) return;
    const recognition = new Recognizer();
    recognition.lang = "en-US";
    recognition.onresult = (event) => {
      const spoken = event.results[0][0].transcript;
      onTranscript(spoken);
    };
    recognition.onend = () => setListening(false);
    setListening(true);
    recognition.start();
  };

  return <Button onClick={start}>{listening ? <MicOff className="size-3" /> : <Mic className="size-3" />}</Button>;
}
