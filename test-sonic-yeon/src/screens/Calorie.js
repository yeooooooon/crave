import axios from 'axios';
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

const Calorie = () => {
  const [foodItems, setFoodItems] = useState(''); // 먹은 음식 입력
  const [calories, setCalories] = useState(''); // 계산된 칼로리
  const [loading, setLoading] = useState(false); // 로딩 상태

  // 칼로리 계산 함수
  const calculateCalories = async () => {
    try {
      setLoading(true); // 로딩 상태 시작

      const prompt = `오늘 먹은 음식: "${foodItems}". 각 음식의 칼로리를 "음식명: 칼로리 kcal" 형식으로만 출력해 주세요. 총 칼로리도 이 형식으로 표시하세요.`;

      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions', // GPT-3.5 Turbo 엔드포인트
        {
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: '당신은 유용한 칼로리 계산 도우미입니다.' },
            { role: 'user', content: prompt },
          ],
          max_tokens: 500,
          temperature: 0.5,
        },
        {
          headers: {
            Authorization: `Bearer REMOVED`, // 실제 API 키로 교체
            'Content-Type': 'application/json',
          },
        }
      );

      const result = response.data.choices[0].message.content
        .split('\n') // 줄 바꿈으로 구분된 항목을 배열로 변환
        .filter(line => line.includes(':')); // "음식명: 칼로리" 형식만 남김
      setCalories(result.join('\n')); // 결과를 화면에 출력
    } catch (error) {
      console.error('Error calculating calories:', error);
    } finally {
      setLoading(false); // 로딩 상태 종료
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>칼로리 계산기</Text>
      <Text style={styles.subHeader}>오늘 먹은 음식의 칼로리를 계산합니다.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>오늘 먹은 음식을 입력하세요</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 사과, 피자"
          placeholderTextColor="#BDBDBD"
          value={foodItems}
          onChangeText={setFoodItems}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={calculateCalories}>
        <Text style={styles.buttonText}>{loading ? '생성 중...' : '📊 생성하기'}</Text>
      </TouchableOpacity>

      {calories ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>계산된 칼로리:</Text>
          <Text style={styles.resultText}>{calories}</Text>
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#C9FFD9',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 16,
    color: '#000',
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
  input: {
    height: 40,
    backgroundColor: '#F7F8FC',
    borderRadius: 8,
    paddingHorizontal: 8,
    color: '#333',
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    width: 120,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 5,
  },
  buttonText: {
    color: '#151515',
    fontSize: 17,
    fontWeight: 'bold',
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
    marginTop: 20,
  },
  resultText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

export default Calorie;
