import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity, ScrollView, Keyboard } from 'react-native';
import axios from 'axios';

const TextTransformation = () => {
  const [inputText, setInputText] = useState(''); // 입력 문장
  const [transformedTexts, setTransformedTexts] = useState([]); // 변환된 문장 목록
  const [loading, setLoading] = useState(false); // 로딩 상태

  // 문장 변환 함수
  const transformText = async () => {
    if (!inputText) return;

    setLoading(true); // 로딩 시작
    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions', // GPT-3.5 Turbo 엔드포인트
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: '주어진 문장과 비슷한 의미를 가진 여러 문장을 만들어주세요.'
            },
            {
              role: 'user',
              content: `문장: "${inputText}"에 대해 비슷한 문장을 5개 만들어주세요.`
            }
          ],
          max_tokens: 150,
          temperature: 0.7,
        },
        {
          headers: {
            Authorization: `Bearer REMOVED`, // 당신의 API 키
            'Content-Type': 'application/json',
          }
        }
      );

      const similarSentences = response.data.choices[0].message.content.split('\n').filter(sentence => sentence.trim() !== ''); // 비슷한 문장 리스트
      setTransformedTexts(similarSentences); // 변환된 문장 설정
      setInputText(''); // 입력 초기화
    } catch (error) {
      console.error('Error transforming text:', error);
    } finally {
      setLoading(false); // 로딩 종료
      Keyboard.dismiss();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>문장 변환기</Text>
      <Text style={styles.subHeader}>입력한 문장과 비슷한 문장을 생성합니다.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>변환할 문장을 입력하세요.</Text>
        <TextInput
          style={styles.input}
          placeholder="여기에 입력해주세요"
          placeholderTextColor="#BDBDBD"
          value={inputText}
          onChangeText={setInputText}
          multiline
          numberOfLines={4}
          returnKeyType="done"
          blurOnSubmit={true}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={transformText}>
        <Text style={styles.buttonText}>{loading ? '변환 중...' : '🔄️ 변환하기'}</Text>
      </TouchableOpacity>

      {transformedTexts.length > 0 && (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>변환된 문장:</Text>
          <ScrollView style={styles.resultTextContainer}>
            {transformedTexts.map((text, index) => (
              <Text key={index} style={styles.transformedText}>{text}</Text>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

// 스타일 설정
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFDAB9',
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
  transformedText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginVertical: 5,
  },
});

export default TextTransformation;
