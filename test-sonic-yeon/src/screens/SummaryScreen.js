import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Keyboard } from 'react-native';
import axios from 'axios';

const SummaryScreen = () => {
  const [textToSummarize, setTextToSummarize] = useState(''); // 요약할 텍스트
  const [summary, setSummary] = useState(''); // 요약된 텍스트
  const [loading, setLoading] = useState(false); // 로딩 상태

  // 글 요약 함수
  const summarizeText = async () => {
    if (!textToSummarize) return;

    setLoading(true);
    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'user',
              content: `다음 글을 요약해주세요: "${textToSummarize}"`,
            },
          ],
          max_tokens: 150,
          temperature: 0.7,
        },
        {
          headers: {
            Authorization: `Bearer REMOVED`, // API 키
            'Content-Type': 'application/json',
          },
        }
      );

      const summaryText = response.data.choices[0].message.content;
      setSummary(summaryText);
    } catch (error) {
      console.error('Error summarizing text:', error);
    } finally {
      setLoading(false);
      Keyboard.dismiss();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>글 요약하기</Text>
      <Text style={styles.subHeader}>긴 글을 간단하게 요약합니다.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>텍스트</Text>
        <TextInput
          style={styles.input}
          placeholder="요약할 텍스트를 입력하세요..."
          placeholderTextColor="#BDBDBD"
          value={textToSummarize}
          onChangeText={setTextToSummarize}
          multiline
          numberOfLines={4}
          returnKeyType="done"
          blurOnSubmit={true} // Enter키로 제출 시 자동으로 키보드 닫기
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={summarizeText}>
        <Text style={styles.buttonText}>{loading ? '요약 중...' : '✒️ 요약하기'}</Text>
      </TouchableOpacity>

      {summary ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>요약된 텍스트:</Text>
          <ScrollView style={styles.resultTextContainer}>
            <Text style={styles.resultText}>{summary}</Text>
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
    backgroundColor: '#FF29B5',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 16,
    color: '#fff',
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
    height: 80,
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

export default SummaryScreen;
