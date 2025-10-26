
import React from 'react';
import { Message } from '../types';
import { BotIcon, UserIcon, MapIcon, SpeakerIcon, LoadingSpinnerIcon } from './icons';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { marked } from 'marked';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const { speak, isSpeaking, isLoadingAudio } = useTextToSpeech();
  const isUser = message.sender === 'user';

  const handleSpeak = () => {
    if (!isSpeaking) {
      speak(message.text);
    }
  };

  const createMarkup = (text: string) => {
    // Basic sanitization
    const sanitizedHtml = marked.parse(text, { breaks: true });
    return { __html: sanitizedHtml as string };
  };

  return (
    <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-8 h-8 rounded-full bg-cyan-500 flex-shrink-0 flex items-center justify-center">
          <BotIcon className="h-5 w-5 text-white" />
        </div>
      )}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-xl p-3 max-w-lg shadow-md ${isUser ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-700 text-gray-200 rounded-bl-none'}`}>
          <div className="prose prose-invert prose-sm" dangerouslySetInnerHTML={createMarkup(message.text)} />
        </div>
        {!isUser && message.groundingChunks && message.groundingChunks.length > 0 && (
          <div className="mt-2 space-y-2 max-w-lg w-full">
            <h4 className="text-xs font-semibold text-gray-400">Sources from Google Maps:</h4>
            {/* FIX: Filter for chunks that have a valid maps URI and handle optional title. */}
            {message.groundingChunks
              .filter(chunk => chunk.maps?.uri)
              .map((chunk, index) => (
                <a
                  key={index}
                  href={chunk.maps!.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700/50 p-2 rounded-lg transition-colors text-sm"
                >
                  <MapIcon className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                  <span className="truncate text-cyan-300">{chunk.maps!.title || 'Map Source'}</span>
                </a>
              ))}
          </div>
        )}
        {!isUser && (
          <div className="mt-2">
            <button
              onClick={handleSpeak}
              disabled={isSpeaking || isLoadingAudio}
              className="p-1.5 rounded-full text-gray-400 hover:bg-gray-700/50 hover:text-cyan-300 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Read message aloud"
            >
              {isLoadingAudio ? <LoadingSpinnerIcon className="h-4 w-4" /> : <SpeakerIcon className="h-4 w-4" />}
            </button>
          </div>
        )}
      </div>
      {isUser && (
        <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center">
          <UserIcon className="h-5 w-5 text-white" />
        </div>
      )}
    </div>
  );
};
