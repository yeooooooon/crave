import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity, ScrollView, Alert, Keyboard } from 'react-native';
import axios from 'axios';

const Favorite = () => {
  const [interest, setInterest] = useState('');
  const [time, setTime] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);

  const getHobbyRecommendation = async () => {
    if (!interest || !time) {
      Alert.alert('입력 오류', '모든 입력을 채워주세요.');
      return;
    }
    
    setLoading(true);
    try {
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: `저는 ${interest}에 관심이 있고, 매주 ${time}시간을 사용할 수 있습니다. 저에게 적합한 취미를 추천해 주세요.`
          }
        ],
      }, {
        headers: {
          'Authorization': `Bearer REMOVED`,
          'Content-Type': 'application/json'
        }
      });

      setRecommendation(response.data.choices[0].message.content);
    } catch (error) {
      console.error("취미 추천을 가져오는 중 오류 발생:", error);
      setRecommendation('추천을 가져오는데 실패했습니다. 다시 시도해 주세요.');
    } finally {
      setLoading(false);
    }
  };

  const dismissKeyboard = () => {
    // 이 함수는 키보드를 내립니다.
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>취미 추천</Text>
      <Text style={styles.subHeader}>관심사와 사용 가능 시간을 입력하세요</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>관심사</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 독서, 운동"
          placeholderTextColor="#BDBDBD"
          value={interest}
          onChangeText={setInterest}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>주당 사용할 시간 (시간 단위)</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 5"
          placeholderTextColor="#BDBDBD"
          value={time}
          onChangeText={setTime}
          keyboardType="numeric"
          returnKeyType="done" // '완료' 버튼 설정
          onSubmitEditing={dismissKeyboard} // '완료' 버튼 클릭 시 키보드 내리기
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={getHobbyRecommendation}>
        <Text style={styles.buttonText}>{loading ? '추천 중...' : '🥸 추천 받기'}</Text>
      </TouchableOpacity>

      {recommendation ? (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>추천 결과:</Text>
          <ScrollView style={styles.resultContent}>
            <Text style={styles.resultText}>{recommendation}</Text>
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
    backgroundColor: '#FFD35F',
    padding: 16,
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
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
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
    color: '#333',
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
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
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

export default Favorite;
