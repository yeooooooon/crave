import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ImageBackground, ActivityIndicator, Alert, Keyboard, ScrollView, TouchableOpacity } from 'react-native';
import axios from 'axios';

const Dream = () => {
  const [dreamInput, setDreamInput] = useState('');
  const [interpretation, setInterpretation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDreamSubmit = async () => {
    if (!dreamInput) {
      Alert.alert('입력 오류', '꿈을 입력해 주세요.');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: '당신은 꿈 해몽 전문가입니다.' },
          { role: 'user', content: dreamInput },
        ],
      }, {
        headers: {
          Authorization: `Bearer REMOVED`,
          'Content-Type': 'application/json',
        },
      });

      const result = response.data.choices[0].message.content;
      setInterpretation(result);
      setDreamInput('');
      Keyboard.dismiss();
    } catch (error) {
      console.error('Error fetching interpretation:', error);
      Alert.alert('오류', '해몽을 가져오는 데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = ({ nativeEvent }) => {
    if (nativeEvent.key === 'Enter') {
      Keyboard.dismiss();
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>꿈 해몽</Text>
      <Text style={styles.subHeader}>당신의 꿈을 입력하세요</Text>

      <View style={styles.inputContainer}>
      <Text style={styles.label}>오늘 어떤 꿈을 꾸셨나요??</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 높은 곳에서 떨어지는 꿈"
          placeholderTextColor="#BDBDBD"
          value={dreamInput}
          onChangeText={setDreamInput}
          multiline
          numberOfLines={4}
          onKeyPress={handleKeyPress}
          returnKeyType="done"
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleDreamSubmit}>
        <Text style={styles.buttonText}>{loading ? '해몽 중...' : '😴 해몽하기'}</Text>
      </TouchableOpacity>


      {interpretation ? (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>해몽 결과:</Text>
          <ScrollView style={styles.resultContent}>
            <Text style={styles.resultText}>{interpretation}</Text>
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
    backgroundColor: '#FFBBA7',
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#151515',
    marginBottom: 8,
  },
  header: {
    fontSize: 32,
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
    fontSize: 17,
    fontWeight: 'bold',
  },
  loading: {
    marginTop: 10,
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
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#151515',
    marginBottom: 10,
  },
  resultContent: {
    maxHeight: 200,
  },
  resultText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
});

export default Dream;
