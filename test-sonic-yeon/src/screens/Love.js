import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import axios from 'axios';

const Love = () => {
  const [mbti, setMbti] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);

  const apiKey = 'REMOVED'; // ChatGPT API 키 입력
  const prompt = (mbti) => `MBTI 유형이 ${mbti}인 사람에게 어울리는 한국 도서를 5권 추천해줘. 목록 형식으로 책 제목과 간단한 설명을 포함해줘.`;

  const getBookRecommendation = async () => {
    setLoading(true); // 로딩 시작
    setRecommendation(''); // 이전 추천 초기화

    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt(mbti) }],
        },
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
        }
      );
      setRecommendation(response.data.choices[0].message.content.trim());
    } catch (error) {
      console.error(error);
      setRecommendation('추천 도서를 불러오는 중 오류가 발생했습니다.');
    }
    setLoading(false); // 로딩 종료
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>MBTI 기반 한국 도서 추천</Text>
      <Text style={styles.subHeader}>MBTI 유형을 입력하고 추천 도서를 받아보세요.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>MBTI 유형:</Text>
        <TextInput
          style={styles.input}
          placeholder="예: INFP"
          placeholderTextColor="#BDBDBD"
          value={mbti}
          onChangeText={setMbti}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={getBookRecommendation} disabled={!mbti || loading}>
        <Text style={styles.buttonText}>
          {loading ? '생성중...' : '📚 추천받기'}
        </Text>
      </TouchableOpacity>

      {recommendation ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>추천 도서 목록:</Text>
          <ScrollView style={styles.resultScroll}>
            {recommendation.split('\n').map((item, index) => (
              <Text key={index} style={styles.resultText}>
                {item.trim()}
              </Text>
            ))}
          </ScrollView>
        </View>
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#9BFFA5',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#151515',
    marginBottom: 10,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 16,
    color: '#151515',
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
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    width: '35%',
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
  resultScroll: {
    maxHeight: 200,
  },
  resultText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'left',
    lineHeight: 24,
  },
});

export default Love;
