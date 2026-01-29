import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity, ScrollView, Keyboard } from 'react-native';
import axios from 'axios';

const CorrectedSentenceScreen = () => {
  const [input, setInput] = useState('');
  const [corrected, setCorrected] = useState('');
  const [loading, setLoading] = useState(false);

  const checkSpelling = async () => {
    if (!input) return;
    
    setLoading(true);
    try {
      // 맞춤법 교정 요청을 한국어로 수정
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: `이 문장을 맞춤법에 맞게 고쳐주세요: "${input}"` }],
      }, {
        headers: {
          'Authorization': 'Bearer REMOVED', // 본인의 OpenAI API 키로 변경하세요
          'Content-Type': 'application/json',
        },
      });

      const correctedText = response.data.choices[0].message.content;
      setCorrected(correctedText);
    } catch (error) {
      console.error(error);
      setCorrected('오류가 발생했습니다.');
    } finally {
      setLoading(false);
      Keyboard.dismiss();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>옳은 문장 변환기</Text>
      <Text style={styles.subHeader}>틀린 문장을 옳은 문장으로 변환합니다.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>검사할 문장을 입력하세요.</Text>
        <TextInput
          style={styles.input}
          placeholder="여기에 입력해주세요"
          placeholderTextColor="#BDBDBD"
          value={input}
          onChangeText={setInput}
          multiline
          numberOfLines={4}
          returnKeyType="done"
          blurOnSubmit={true}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={checkSpelling}>
        <Text style={styles.buttonText}>{loading ? '검사 중...' : '😖 검사하기'}</Text>
      </TouchableOpacity>

      {corrected ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>수정된 문장:</Text>
          <ScrollView style={styles.resultTextContainer}>
            <Text style={styles.correctedText}>{corrected}</Text>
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
    backgroundColor: '#FF774A',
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
  correctedText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

export default CorrectedSentenceScreen;
