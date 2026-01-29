import React, { useState } from 'react';
import axios from 'axios';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { openaiHeaders } from '../config/api';

const SpellCheckerScreen = () => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [loading, setLoading] = useState(false);

  const translateText = async () => {
    if (!inputText) return;

    try {
      setLoading(true);
      const prompt = `다음 영어 문장을 한국어로 번역해 주세요: "${inputText}"`;

      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
          max_tokens: 150,
          temperature: 0.5,
        },
        {
                           headers: openaiHeaders(),
                                        }
      );

      const translation = response.data.choices[0].message.content;
      setTranslatedText(translation);
    } catch (error) {
      console.error('Error translating text:', error);
      setTranslatedText('번역 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>영어 - 한국어 번역기</Text>
      <Text style={styles.subHeader}>번역할 영어 문장을 입력하세요.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>영어 문장</Text>
        <TextInput
          style={styles.input}
          placeholder="영어 문장을 입력하세요..."
          placeholderTextColor="#BDBDBD"
          value={inputText}
          onChangeText={setInputText}
          returnKeyType="done"
          blurOnSubmit={true} // Enter키로 제출 시 자동으로 키보드 닫기
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={translateText}>
        <Text style={styles.buttonText}>{loading ? '번역 중...' : '🔤 번역하기'}</Text>
      </TouchableOpacity>

      {translatedText ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>번역 결과:</Text>
          <ScrollView style={styles.resultTextContainer}>
            <Text style={styles.resultText}>{translatedText}</Text>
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
    backgroundColor: '#74A5FF',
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

export default SpellCheckerScreen;
