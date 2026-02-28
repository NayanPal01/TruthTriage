import React from 'react';
import { motion } from 'framer-motion';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import { Clock, CheckCircle } from 'lucide-react';

const ChatMessage = ({ message, isUser, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.4,
        delay: index * 0.05,
        type: "spring"
      }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6`}
    >
      <motion.div
        whileHover={{ scale: 1.01 }}
        className={`max-w-3xl rounded-2xl px-6 py-5 shadow-xl ${
          isUser
            ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white'
            : 'bg-white text-gray-800 border-2 border-gray-100'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring" }}
              className="text-2xl"
            >
              {isUser ? '👤' : '🤖'}
            </motion.div>
            <div className={`text-sm font-bold ${isUser ? 'text-blue-100' : 'text-gray-600'}`}>
              {isUser ? 'You' : 'TruthTriage AI'}
            </div>
          </div>

          {/* Metrics for AI responses */}
          {!isUser && message.confidence !== undefined && (
            <div className="flex items-center gap-3">
              {message.responseTime && (
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Clock className="w-3 h-3" />
                  <span>{message.responseTime}s</span>
                </div>
              )}
              <div className="w-10 h-10">
                <CircularProgressbar
                  value={message.confidence}
                  text={`${message.confidence}%`}
                  styles={buildStyles({
                    textSize: '28px',
                    pathColor: message.confidence > 70 ? '#22c55e' : message.confidence > 40 ? '#f59e0b' : '#ef4444',
                    textColor: message.confidence > 70 ? '#22c55e' : message.confidence > 40 ? '#f59e0b' : '#ef4444',
                    trailColor: '#e5e7eb',
                    strokeLinecap: 'round'
                  })}
                />
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-base leading-relaxed whitespace-pre-wrap"
        >
          {message.content}
        </motion.div>
        
        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            transition={{ delay: 0.3 }}
            className="mt-5 pt-5 border-t-2 border-gray-100"
          >
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <span className="text-sm font-bold text-gray-700">Verified Sources ({message.sources.length}):</span>
            </div>
            <div className="space-y-3">
              {message.sources.map((source, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + idx * 0.1 }}
                  whileHover={{ scale: 1.03, x: 5 }}
                  className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-xl p-4 border-l-4 border-blue-500 cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-blue-700">
                      📄 {source.metadata.source}
                    </span>
                    <span className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full font-semibold">
                      Page {source.metadata.page}
                    </span>
                  </div>
                  <div className="text-xs text-gray-600 italic leading-relaxed">
                    "{source.content.substring(0, 150)}..."
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default ChatMessage;