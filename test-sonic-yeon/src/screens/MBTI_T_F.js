import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

const questions = [
  {
    question: '1. 친구의 기분이 좋지 않을 때, 그들의 기분을 나의 기분보다 우선시하나요?',
    options: ['네', '아니오'],
  },  
  {
    question: '2. 공동체나 팀의 조화를 위해 개인의 의견을 포기할 수 있나요?',
    options: ['네', '아니오'],
  },
  {
    question: '3. 다른 사람을 기쁘게 하는 것이 중요하다고 느끼나요?',
    options: ['네', '아니오'],
  },
  {
    question: '4. 다른 사람의 감정이나 기분에 대해 신경을 많이 쓰나요?',
    options: ['네', '아니오'],
  },
  {
    question: '5. 갈등 상황에서 상대방의 입장을 이해하고 싶어 하나요?',
    options: ['네', '아니오'],
  },
  {
    question: '6. 당신은 종종 직관적으로 사람들에게 감정적으로 반응하나요?',
    options: ['네', '아니오'],
  },
  {
    question: '7. 문제를 해결할 때 논리보다는 감정을 우선시하나요?',
    options: ['네', '아니오'],
  },
];

const MBTI_T_F = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [yesCount, setYesCount] = useState(0); // '네'의 개수 카운트
  
  const handleAnswer = (answer) => {
    if (answer === '네') {
      setYesCount(yesCount + 1);
    }
    
    const nextQuestionIndex = currentQuestionIndex + 1;
    if (nextQuestionIndex < questions.length) {
      setCurrentQuestionIndex(nextQuestionIndex);
    } else {
      // 마지막 질문이 끝났을 때 결과를 보여줍니다.
      const resultType = yesCount >= 3 ? 'F' : 'T'; // F는 '네'가 4개 이상일 때
      Alert.alert('결과', `당신은 ${resultType} 유형입니다.`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>MBTI T/F 구분 👀</Text>
      <Text style={styles.subHeader}>혹시... 너 T야?</Text>
      <View style={styles.questionContainer}>
        <Text style={styles.questionText}>{questions[currentQuestionIndex].question}</Text>
        {questions[currentQuestionIndex].options.map((option, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.optionButton} 
            onPress={() => handleAnswer(option)}
          >
            <Text style={styles.optionText}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#C96FD9', // 배경색
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#fff', // 텍스트 색상
  },
  subHeader: {
    fontSize: 18,
    marginBottom: 20,
    color: '#fff', // 텍스트 색상
  },
  questionContainer: {
    backgroundColor: '#fff', // 질문 컨테이너 배경색
    borderRadius: 15,
    padding: 20,
    width: '100%', // 컨테이너 너비
    alignItems: 'center', // 버튼 정렬
    shadowColor: '#000', // 그림자 효과
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5, // 안드로이드 그림자 효과
  },
  questionText: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: 'center',
    color: '#000', // 질문 텍스트 색상
  },
  optionButton: {
    backgroundColor: '#FFD9FA',
    padding: 15,
    borderRadius: 10,
    marginVertical: 5,
    width: '80%',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 18,
    color: '#151515',
  },
});

export default MBTI_T_F;
