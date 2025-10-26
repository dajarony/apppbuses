
import { useState, useCallback, useRef } from 'react';
import { getTextToSpeech } from '../services/geminiService';
import { decode, decodeAudioData } from '../utils/audio';

// Extend window interface for AudioContext
declare global {
    interface Window {
      webkitAudioContext: typeof AudioContext
    }
}

export const useTextToSpeech = () => {
    const [isLoadingAudio, setIsLoadingAudio] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const audioContextRef = useRef<AudioContext | null>(null);
    const sourceRef = useRef<AudioBufferSourceNode | null>(null);

    const speak = useCallback(async (text: string) => {
        if (isSpeaking || isLoadingAudio) return;

        setIsLoadingAudio(true);
        try {
            const base64Audio = await getTextToSpeech(text);
            if (!base64Audio) throw new Error("No audio data received");
            
            if (!audioContextRef.current) {
                audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 24000 });
            }
            const audioContext = audioContextRef.current;
            
            const audioBuffer = await decodeAudioData(
                decode(base64Audio),
                audioContext,
                24000,
                1,
            );

            const source = audioContext.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(audioContext.destination);

            source.onended = () => {
                setIsSpeaking(false);
                sourceRef.current = null;
            };

            source.start(0);
            sourceRef.current = source;
            setIsSpeaking(true);

        } catch (error) {
            console.error("Error in text-to-speech:", error);
        } finally {
            setIsLoadingAudio(false);
        }
    }, [isSpeaking, isLoadingAudio]);

    return { speak, isLoadingAudio, isSpeaking };
};
