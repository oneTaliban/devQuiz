import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { Canvas } from  '@react-three/fiber'
import QuizScene from './components/QuizScene'
import QuestionPanel from './components/QuestionPanel'
import ProgressTracker from './components/ProgressTracker'
import { generateUUID } from 'three/src/math/MathUtils.js'

function App() {

  const [socket, setSocket] = useState(null);
  const [participantId, setParticipantId] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [progress, setProgress] = useState(null);
  const [sessionId, setSessionId] = useState('24cbe170-f62c-48ea-95bb-9a0c80ca66a5');

  useEffect(() => {
    
    const stringToUuid = (input) => {
      if (!input || typeof input !== 'string') {
        return generateUUID();
      }
    };
    console.log("UUid generated: ", stringToUuid());
    setSessionId(stringToUuid());

    const ws = new WebSocket(`ws://localhost:8000/ws/quiz/${sessionId}/`);

    ws.onopen = () => {
      console.log("Connected to websocket");
      setSocket(ws);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      switch (data.type) { 
        case 'connection_established':
          console.log("Data for connection established", data);
          setParticipantId(data.participant_id);
          break;
        
        case 'next_question':
          setCurrentQuestion(data.question);
          console.log(data);
          break;

        case 'answer_results':
          console.log("Answer result: ", data);
          break;
        
        case 'progress_update':
          setProgress(data.progress);
          break;

        default:
          console.log("Unknown message type: ", data.type);
      }
    };

    ws.onclose = () => {
      console.log("Websocket disconnected");
    };

    return () => {
      ws.close();
    };
  }, []);

  useEffect(() => {
    const timo = setTimeout(() => {
      requestNextQuestion();
    }, 10000);
    
    return () => {
      clearTimeout(timo);
    };
  }, [currentQuestion]);

  const submitAnswer = (selectedAnswer) => {
    if (socket && currentQuestion) {
      socket.send(JSON.stringify({
        type: 'answer_submitted',
        question_id: currentQuestion.id,
        selected_answer: selectedAnswer
      }));
    }
  };

  const requestNextQuestion = () => {
    if (socket) {
      socket.send(JSON.stringify({
        type: 'request_next_question'
      }));
    }
  };
  
  return (
    <div className="w-full h-screen bg-gradient-to-br from-purple-900 to-blue-900 relative">
      {/* 3D canvas */}
      <Canvas className="absolute inset-0 min-h-screen">
        <QuizScene
          currentQuestion={currentQuestion}
          onAnswerSelect={submitAnswer}
        ></QuizScene>
      </Canvas>

      {/* UI overlay */}
      <div className="absolute top-4 right-4 left-4 z-10 hidden md:block ">
        <ProgressTracker progress={progress} participantId={participantId}></ProgressTracker>
      </div>

      <div className="absolute bottom-4 left-4 right-4 z-10 hidden md:block">
        <QuestionPanel
          question={currentQuestion}
          onAnswerSelect={submitAnswer}
          onNextQuestion={requestNextQuestion}
        ></QuestionPanel>
      </div>
    </div>
  )
}

export default App
