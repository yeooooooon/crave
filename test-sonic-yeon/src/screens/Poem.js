import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, Button, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import axios from 'axios';
import { openaiHeaders } from '../config/api';

const Poem = () => {
  const [keyword, setKeyword] = useState(''); // 키워드 입력
  const [poemType, setPoemType] = useState('서정시'); // 선택한 시 종류
  const [poem, setPoem] = useState(''); // 생성된 시
  const [loading, setLoading] = useState(false); // 로딩 상태

  const handleGeneratePoem = async () => {
    setLoading(true); // 로딩 시작

    // ChatGPT API를 통해 시 생성 요청
    try {
      const response = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'user', content: `다음 키워드 "${keyword}"와 종류 "${poemType}"에 맞는 시를 작성해 주세요.` }
        ]
      }, {
                                     headers: openaiHeaders(),
                                                  });
      setPoem(response.data.choices[0].message.content); // 생성된 시 설정
    } catch (error) {
      console.error(error);
      setPoem('시 생성에 실패했습니다.'); // 에러 처리
    }
    setLoading(false); // 로딩 종료
  };

  const isSelected = (type) => poemType === type; // 선택된 시 종류 확인

  return (
    <View style={styles.container}>
      <Text style={styles.header}>시 생성기</Text>
      <Text style={styles.subHeader}>원하는 시의 키워드를 입력하세요.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>키워드 입력</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 사랑, 자연"
          placeholderTextColor="#BDBDBD"
          value={keyword}
          onChangeText={setKeyword}
        />
      </View>

      <View style={styles.poemTypeContainer}>
        {['서정시', '서사시', '극시'].map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.poemTypeButton, isSelected(type) && styles.selectedButton]} // 선택된 버튼 스타일 적용
            onPress={() => setPoemType(type)}
          >
            <Text style={styles.buttonText}>{type}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.button} onPress={handleGeneratePoem} disabled={!keyword}>
      <Text style={styles.buttonText}>{loading ? '생성 중...' : '📜 시 만들기'}</Text>
      </TouchableOpacity>

      {poem ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>생성된 시:</Text>
          <ScrollView style={styles.poemContainer}>
            <Text style={styles.poemText}>{poem}</Text>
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
    backgroundColor: '#FF930A',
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
  poemTypeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    width: '90%',
  },
  poemTypeButton: {
    flex: 1,
    marginHorizontal: 5,
    padding: 10,
    backgroundColor: '#f0f0f0', // 기본 버튼 색상
    alignItems: 'center',
    borderRadius: 5,
  },
  selectedButton: {
    backgroundColor: '#aaf', // 선택된 버튼 색상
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
  poemContainer: {
    maxHeight: 270,
  },
  poemText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

export default Poem;