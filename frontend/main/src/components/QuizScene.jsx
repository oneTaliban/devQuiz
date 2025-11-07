import React, {useState, useEffect, useRef} from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float, Text, OrbitControls, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

const QuestionCube = ({ question, onAnswerSelect, position}) => {
    const meshRef = useRef();
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x += 0.01;
            meshRef.current.rotation.y += 0.01;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={2}>
            <mesh 
                ref={meshRef}
                position={position}
                scale={hovered ? 1.2 : 1}
                onPointerOver={() => setHovered(true)}
                onPointerOut={() => setHovered(false)}
                onClick={() => onAnswerSelect('A')}
            >
                <boxGeometry args={[2,2, 2]}></boxGeometry>
                <meshStandardMaterial
                    color={hovered ? '#ff6b6b' : '#4ecdc4'}
                    transparent
                    opacity={0.8}
                ></meshStandardMaterial>
                <Text
                    position={[0, 0, 1.1]}
                    fontSize={0.5}
                    color="white"
                    anchorX="center"
                    anchorY="center"
                >
                    A
                </Text>
            </mesh>
        </Float>
    );
};

const AnswerSpheres = ({ options, onAnswerSelect}) => {
    const positions = [
        [-3, 0, 0], //A
        [0, 0, -3], //B
        [3, 0, 0], //C
        [0, 0, 3] //D
    ];

    return options ? Object.entries(options).map(([key, value], index) => (
        <AnswerSphere
            key={key}
            optionKey={key}
            optionText={value}
            position={positions[index]}
            onselect={onAnswerSelect}
        ></AnswerSphere>
    )) : null;
};

const AnswerSphere = ({optionKey, optionText, position, onselect}) => {
    const meshRef = useRef();
    const [hovered, setHovered] = useState(false);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.2;
        }
    });

    return (
        <mesh
            ref={meshRef}
            position={position}
            scale={hovered ? 1.3 : 1}
            onPointerOver={() => setHovered(true)}
            onPointerOut={() => setHovered(false)}
            onClick={() => onselect(optionKey)}
        >
            <sphereGeometry args={[0.8, 16, 16]}></sphereGeometry>
            <meshStandardMaterial
                color={hovered ? '#ffd93d' : '#6bffb8'}
                transparent
                opacity={0.7}
            ></meshStandardMaterial>
            <Text
                position={[0, 0, 0.9]}
                fontSize={0.4}
                color="black"
                anchorX="center"
                anchorY="center"
            >
                {optionKey}
            </Text>
        </mesh>
    );
};

const QuizScene = ({ currentQuestion, onAnswerSelect}) => {
    const { camera } = useThree();

    useEffect(() => {
        camera.position.set(0, 5, 10);
        camera.lookAt(0, 0, 0);
    }, [camera]);


  return (
    <>
        <OrbitControls enableZoom={true}></OrbitControls>
        <ambientLight intensity={0.6}></ambientLight>
        <pointLight position={[10, 10, 10]} intensity={1}></pointLight>
        <Sparkles count={200} scale={10} size={3} speed={0.3}></Sparkles>

        {/* Central question display */}
        {currentQuestion && (
            <Text
                position={[0, 3, 0]}
                fontSize={0.4}
                color="white"
                maxWidth={8}
                textAlign='center'
                anchorX="center"
                anchorY="middle"
            >
                {currentQuestion.text}
            </Text>
        )}

        {/* Answer Options */}
        <AnswerSpheres
            options={currentQuestion?.options}
            onAnswerSelect={onAnswerSelect}
        ></AnswerSpheres>

        {/* Floating info cubes */}
        {currentQuestion && (
            <>
                <QuestionCube
                    question={currentQuestion}
                    onAnswerSelect={onAnswerSelect}
                    position={[0, -2, 0]}
                ></QuestionCube>
                <Text
                    position={[0, -4, 0]}
                    fontSize={0.2}
                    color="#ffd939"
                    anchorX="center"
                    anchorY="center"
                >
                    {currentQuestion.category} - {currentQuestion.difficulty}
                </Text>
            </>
        )}
    </>
  )
}

export default QuizScene