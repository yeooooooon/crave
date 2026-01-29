import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import axios from 'axios'; // Axios를 사용하여 API 호출

const InstagramIDScreen = () => {
  const [nickname, setNickname] = useState('');
  const [generatedIDs, setGeneratedIDs] = useState([]); // 여러 개의 ID 저장
  const [loading, setLoading] = useState(false); // 로딩 상태 추가

  const generateInstagramIDs = async () => {
    if (!nickname) {
      Alert.alert('입력 오류', '별명을 입력해주세요.');
      return;
    }

    setLoading(true); // 로딩 시작
    try {
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: "gpt-3.5-turbo",
        messages: [{ role: "user", content: `${nickname}를 기반으로 한 인스타그램 아이디 10개를 생성해줘.` }], // 10개 요청
      }, {
        headers: {
          'Authorization': `Bearer REMOVED`, // ChatGPT API 키를 여기에 넣으세요
          'Content-Type': 'application/json',
        }
      });

      const ids = response.data.choices[0].message.content.trim().split('\n'); // 줄바꿈으로 분리
      setGeneratedIDs(ids); // ID 목록 저장
    } catch (error) {
      console.error(error);
      Alert.alert('오류', '아이디 생성에 실패했습니다.');
    } finally {
      setLoading(false); // 로딩 끝
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>인스타그램 아이디 생성기</Text>
      <Text style={styles.subHeader}>별명을 입력하세요.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>별명 입력</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 행복, 슬픔"
          placeholderTextColor="#BDBDBD"
          value={nickname}
          onChangeText={setNickname}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={generateInstagramIDs} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? '생성 중...' : '😎 생성하기'}</Text>
      </TouchableOpacity>

      {generatedIDs.length > 0 && (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>생성된 아이디</Text>
          <ScrollView style={styles.sheetMusic}>
            {generatedIDs.map((id, index) => (
              <Text key={index} style={styles.result}>나만의 아이디: {id}</Text>
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00700C',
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
  loadingText: {
    marginTop: 10,
    color: '#FFFFFF',
    fontSize: 16,
    textAlign: 'center',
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
  sheetMusic: {
    maxHeight: 270,
  },
  result: {
    fontSize: 16,
    color: '#333',
    textAlign: 'left',
  },
});

export default InstagramIDScreen;
