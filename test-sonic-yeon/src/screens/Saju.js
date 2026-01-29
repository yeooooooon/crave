import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView, TouchableOpacity, Alert, Keyboard } from 'react-native';

const Saju = () => {
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [sajuReading, setSajuReading] = useState('');
  const [loading, setLoading] = useState(false);

  const generateSaju = async () => {
    if (!name || !birthDate || !birthTime) {
      Alert.alert('입력 오류', '모든 입력을 채워주세요.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer REMOVED',
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'user',
              content: `이름: ${name}, 생년월일: ${birthDate}, 태어난 시: ${birthTime}. 이 정보를 바탕으로 사주풀이를 자세하고 길게 해주세요.`
            }
          ],
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setSajuReading(data.choices[0].message.content);
      } else {
        setSajuReading('사주 분석에 실패했습니다. 다시 시도해 주세요.');
      }
    } catch (error) {
      setSajuReading('에러가 발생했습니다. 다시 시도해 주세요.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>사주 분석기</Text>
      <Text style={styles.subHeader}>이름과 생년월일, 태어난 시간을 입력하세요</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>이름</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 홍길동"
          placeholderTextColor="#BDBDBD"
          value={name}
          onChangeText={setName}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>생년월일</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 1990-01-01"
          placeholderTextColor="#BDBDBD"
          value={birthDate}
          onChangeText={setBirthDate}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>태어난 시</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 14:30 or 모름"
          placeholderTextColor="#BDBDBD"
          value={birthTime}
          onChangeText={setBirthTime}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={generateSaju}>
        <Text style={styles.buttonText}>{loading ? '분석 중...' : '🔍 사주 분석'}</Text>
      </TouchableOpacity>

      {sajuReading ? (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>사주 풀이 결과:</Text>
          <ScrollView style={styles.resultContent}>
            <Text style={styles.resultText}>{sajuReading}</Text>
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
    backgroundColor: '#00D4B6',
    padding: 16,
  },
  header: {
    fontSize: 32,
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
    height : 90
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
    marginTop:5,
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
    marginTop: 15,
    maxHeight: 170, // 목록 크기 제한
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

export default Saju;
