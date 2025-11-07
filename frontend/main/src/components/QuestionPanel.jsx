import React from 'react'

const QuestionPanel = ({ question, onAnswerSelect, onNextQuestion}) => {
    if (!question) {
        return (
            <div className="bg-black/50 backdrop-blur-sm rounded-lg p-6 text-white text-center">
                <div className="animate-pulse">
                    <div className="h-4 bg-gray-300 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2 "></div>
                </div>
            </div>
        );
    }

  return (
    <div className="bg-black/50 backdrop-blur-sm rounded-lg p-6 text-white">
        <div className="flex justify-between items-start mb-4">
            <div>
                <span className="inline-block bg-blue-500 text-xs px-2 py-1 rounded mr-2">
                    {question.category}
                </span>
                <span className="inline-block bg-blue-500 text-xs px-2 py-1 rounded">
                    {question.difficulty}
                </span>
            </div>
            <div className="text-sm text-gray-300">
                Select an answer in 3D or click below
            </div>
        </div>

        <h2 className="text-xl font-semibold mb-6">{question.text}</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {Object.entries(question.options).map(([key, value], index) => (
                <button
                    key={key}
                    onClick={() => onAnswerSelect(key)}
                    className='bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition-all duration-200 cursor-pointer transform hover:scale-105 text-left'
                >
                    <span className="font-bold">{key} :</span>{' '}
                    {value}
                </button>
            ))}
        </div>

        <div className="flex justify-between items-center">
            <div className="text-sm text-gray-300">
                Click on the 3D objects to select answers!
            </div>
            <button
                onClick={onNextQuestion}
                className='bg-purple-600 hover:bg-purple-700 text-white py-2 px-6 rounded-lg transition-colors duration-200'
            >
                Skip Question
            </button>
        </div>
    </div>
  );
};

export default QuestionPanel;