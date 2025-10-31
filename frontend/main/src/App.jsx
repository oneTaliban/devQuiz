import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import { Canvas } from  '@react-three/drei'

function App() {

  const [socket, setSocket] = useState(null);
  const [participantId, setParticipantId] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [progress, setProgress] = useState(null);
  const [sessionId] = useState('default-session');

  useEffect(() => {
    const ws = new WebSocket(`ws://localhost:8000/ws/quiz/${sessionId}/`);

    ws.onopen = () => {
      console.log("Connected to websocket");
      setSocket(ws);
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      switch (data.type) { 
        case 'connection_established':
          setParticipantId(data.participantId);
          break;
        
        case 'next_question':
          setCurrentQuestion(data.question);
          break;

        case 'answer_result':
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
  }, [sessionId]);

  const submitAnswer = (selectedAnswer) => {
    if (socket && currentQuestion) {
      socket.send(JSON.stringify({
        type: 'answer_submitted',
        question_id: currentQuestion.id,
        selcted_answer: selectedAnswer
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
      <Canvas className="absolute inset-0">

      </Canvas>

      {/* UI overlay */}
      <div className="absolute top-4 right-4 left-4 z-10">

      </div>

      <div className="absolute bottom-4 left-4 right-4 z-10"></div>
    </div>
  )
}

export default App
