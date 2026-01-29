import React, { useState } from 'react';
import axios from 'axios';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';

const DictionaryScreen = () => {
  const [word, setWord] = useState(''); // 입력된 단어
  const [definition, setDefinition] = useState(''); // 단어의 정의
  const [loading, setLoading] = useState(false); // 로딩 상태

  // 단어 정의 가져오기 함수
  const fetchDefinition = async () => {
    if (!word) return;

    try {
      setLoading(true); // 로딩 시작
      const prompt = `단어 "${word}"의 뜻을 설명해주세요.`;

      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions', // GPT-3.5 Turbo 엔드포인트
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
          max_tokens: 300,
          temperature: 0.5,
        },
        {
          headers: {
            Authorization: `Bearer REMOVED`,
            'Content-Type': 'application/json',
          },
        }
      );

      const newDefinition = response.data.choices[0].message.content; // 가져온 정의
      setDefinition(newDefinition);
    } catch (error) {
      console.error('Error fetching definition:', error);
      setDefinition('정의 가져오는 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>단어 사전</Text>
      <Text style={styles.subHeader}>뜻을 알고 싶은 단어를 입력하세요.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>단어</Text>
        <TextInput
          style={styles.input}
          placeholder="단어를 입력하세요..."
          placeholderTextColor="#BDBDBD"
          value={word}
          onChangeText={setWord}
          returnKeyType="done"
          blurOnSubmit={true} // Enter키로 제출 시 자동으로 키보드 닫기
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={fetchDefinition}>
        <Text style={styles.buttonText}>{loading ? '검색중...' : '📚 검색하기'}</Text>
      </TouchableOpacity>

      {definition ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>단어의 정의:</Text>
          <ScrollView style={styles.resultTextContainer}>
            <Text style={styles.resultText}>{definition}</Text>
          </ScrollView>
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
    backgroundColor: '#FFC6E3',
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
    fontSize: 16,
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
  resultTextContainer: {
    maxHeight: 270,
  },
  resultText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

export default DictionaryScreen;
