import { usePerformanceMonitor } from '@react-three/drei';
import React from 'react'

const ProgressTracker = ({ progress, participantId}) => {
    const useProgress = progress ? progress[participantId] : null ;

    if (!useProgress) {
        return (
            <div className="bg-black/50 backdrop-blur-sm rounded-lg p-4 text-white">
                <div className="flex items-center space-x-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span>Connection to quiz...</span>
                </div>
            </div>
        );
    }
  return (
    <div className="bg-black/50 backdrop-blur-sm rounded-lg p-6 text-white">
        <h3 className="text-xl font-bold mb-4">Quiz Progress</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-500/20 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-blue-300">
                    {useProgress.total_answered}
                </div>
                <div className="text-sm text-blue-200">Questions Answered</div>
            </div>
            
            <div className="bg-green-500/20 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-green-300">
                    {useProgress.correct_answers}
                </div>
                <div className="text-sm text-green-200">Correct Answers</div>
            </div>

            <div className="bg-purple-500/20 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold text-purple-300">
                    {useProgress.accuracy}%
                </div>
                <div className="text-sm text-purple-200">Accuracy</div>
            </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
            <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span>{useProgress.total_answered} questions</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((useProgress.total_answered / 10) * 100, 100)}%`}}    
                ></div>
            </div>
        </div>
    </div>
  )
}

export default ProgressTracker