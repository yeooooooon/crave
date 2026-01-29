import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';


const questions = [
  {
    question: '1. 당신은 세부적인 사실보다 전체적인 그림을 더 중시하나요?',
    options: ['네', '아니오'],
  },
  {
    question: '2. 일상생활에서 새롭고 혁신적인 아이디어를 자주 생각하나요?',
    options: ['네', '아니오'],
  },
  {
    question: '3. 상황을 이해할 때 직감이나 영감을 많이 사용하나요?',
    options: ['네', '아니오'],
  },
  {
    question: '4. 숫자나 데이터보다는 사람들의 감정이 더 중요하다.',
    options: ['네', '아니오'],
  },
  {
    question: '5. 사실에 기반한 주장보다 감정적으로 공감 가는 내용이 더 설득력 있다고 느낀다.',
    options: ['네', '아니오'],
  },
  {
    question: '6. 기존의 검증된 방법보다는 새로운 방법을 더 선호하나요?',
    options: ['네', '아니오'],
  },
  {
    question: '7. 단순하고 직관적인 아이디어보다는 복잡하고 참신한 아이디어에 흥미를 느낀다.',
    options: ['네', '아니오'],
  },
];

const MBTI_N_S = () => {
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
      const resultType = yesCount >= 4 ? 'N' : 'S'; // '네'가 4개 이상이면 N
      Alert.alert('결과', `당신은 ${resultType} 유형입니다.`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>MBTI N/S 구분 👀</Text>
      <Text style={styles.subHeader}>혹시... 너 좀비로 변하면 어떻게 할 거야?</Text>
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
    backgroundColor: '#FFBD6A', // 배경색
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
    backgroundColor: '#FFF29E',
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

export default MBTI_N_S;
