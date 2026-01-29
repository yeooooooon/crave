import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';

// 재미있는 심리 테스트 질문을 정의
const questions = [
  "만약 당신이 동물로 변신할 수 있다면 어떤 동물로 변신하고 싶나요? 그 이유는 무엇인가요?",
  "만약 당신이 한 가지 초능력을 가질 수 있다면 어떤 초능력을 원하나요? 그 이유는 무엇인가요?",
  "당신이 우주 여행을 할 수 있다면 어떤 행성에 가고 싶고, 그곳에서 무엇을 하고 싶나요?",
  "하루 동안 누구든지 당신을 따라할 수 있다면, 그 사람은 누구이고, 어떤 행동을 따라하게 하고싶나요?",
  "만약 당신의 삶이 영화로 만들어진다면, 어떤 장르의 영화가 되고 싶고, 주인공은 누구일까요?"
];

const Simtest = () => {
  const [userInput, setUserInput] = useState(''); // 사용자 입력
  const [result, setResult] = useState(''); // 최종 결과
  const [loading, setLoading] = useState(false); // 로딩 상태
  const [currentQuestion, setCurrentQuestion] = useState(''); // 현재 질문
  const [isResultVisible, setIsResultVisible] = useState(false); // 결과 페이지 여부

  // 질문을 랜덤하게 선택
  const getRandomQuestion = () => {
    const randomIndex = Math.floor(Math.random() * questions.length);
    setCurrentQuestion(questions[randomIndex]);
  };

  // 사용자의 입력을 기반으로 결과 설정
  const handleSubmit = async () => {
    setLoading(true); // 로딩 시작

    // ChatGPT API를 통해 사용자 입력 기반의 해석 생성
    try {
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'user', content: `이 질문에 대한 사용자의 답변은 "${userInput}"입니다. 이 정보를 바탕으로 심리 해석을 해주세요.` }
        ]
      }, {
        headers: {
          'Authorization': `Bearer REMOVED`, // 여기에 본인의 API 키 입력
          'Content-Type': 'application/json',
        },
      });
      setResult(response.data.choices[0].message.content); // 결과 설정
      setIsResultVisible(true); // 결과 페이지 표시
    } catch (error) {
      console.error(error);
      setResult('결과를 가져오는 데 문제가 발생했습니다.'); // 에러 처리
    }
    setLoading(false); // 로딩 종료
  };

  // 새로운 질문으로 설정
  const startNewTest = () => {
    setResult(''); // 결과 초기화
    setUserInput(''); // 입력 초기화
    setIsResultVisible(false); // 결과 페이지 숨김
    getRandomQuestion(); // 새로운 질문 설정
  };

  // 컴포넌트가 처음 렌더링될 때 질문 설정
  React.useEffect(() => {
    getRandomQuestion(); // 페이지에 들어갈 때 랜덤 질문 설정
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>심리 테스트</Text>
      <Text style={styles.subHeader}>재미있는 질문에 답해보세요!</Text>
      
      {loading ? (
        <ActivityIndicator size="large" color="#FFFFFF" />
      ) : (
        <>
          {isResultVisible ? (
            <View style={styles.resultContainer}>
              <Text style={styles.label}>결과:</Text>
              <Text style={styles.result}>{result}</Text>
            </View>
          ) : (
            <View style={styles.inputContainer}>
              <Text style={styles.label}>질문:</Text>
              <Text style={styles.question}>{currentQuestion}</Text>
              <TextInput
                style={styles.input}
                placeholder="답변을 입력하세요"
                value={userInput}
                onChangeText={setUserInput}
                returnKeyType="done"
                blurOnSubmit={true}
              />
            </View>
          )}
          {/* 결과 보러가기 버튼을 입력 컨테이너 밖으로 이동 */}
          {isResultVisible ? (
            <TouchableOpacity style={styles.resultbutton} onPress={startNewTest}>
              <Text style={styles.buttonText}>다른 심리 테스트 하러 가기</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={!userInput}>
              <Text style={styles.buttonText}>결과 보러가기 ⁉️</Text>
            </TouchableOpacity>
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FF6FD3',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 18,
    textAlign: 'center',
  },
  inputContainer: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 1.5,
    elevation: 5,
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#151515',
    marginBottom: 8,
  },
  question: {
    fontSize: 18,
    marginBottom: 12,
    color: '#333',
  },
  input: {
    height: 40,
    backgroundColor: '#F7F8FC',
    borderRadius: 8,
    paddingHorizontal: 8,
    color: '#333',
  },
  resultbutton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    width: 180,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 5,

  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    width: 132,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 5,
  },
  buttonText: {
    color: '#151515',
    fontSize: 16,
    fontWeight: 'bold',
    width : '117%',
    left : 8,
  },
  resultContainer: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 1.5,
    elevation: 5,
    marginTop: 5,
  },
  result: {
    fontSize: 17,
    marginTop: 2,
    color: '#333',
    lineHeight: 26, // 줄 간격 조정
  },
});

export default Simtest;
