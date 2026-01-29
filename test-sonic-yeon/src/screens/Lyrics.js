import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import axios from 'axios';

const Lyrics = () => {
  const [genre, setGenre] = useState(''); // 선택된 장르
  const [keyword, setKeyword] = useState(''); // 키워드
  const [lyrics, setLyrics] = useState(''); // 생성된 가사
  const [loading, setLoading] = useState(false); // 가사 생성 중 상태

  // 선택된 장르인지 확인하는 함수
  const isSelected = (type) => genre === type;

  // 가사 생성 함수
  const generateLyrics = async () => {
    setLoading(true); // 가사 생성 시작
    setLyrics(''); // 이전 가사 초기화
  
    try {
      const fullLyrics = []; // 전체 가사를 담을 배열
  
      // 여러 번 요청하여 가사 이어붙이기
      for (let i = 0; i < 1; i++) { // 요청 수를 조정 (예: 3번)
        const response = await axios.post(
          'https://api.openai.com/v1/chat/completions',
          {
            model: 'gpt-3.5-turbo',
            messages: [
              {
                role: 'user',
                content: `장르: ${genre}, 키워드: ${keyword}. 가사를 길게 만들어주세요. 형식은 자유롭게 해주세요.`
              }
            ],
            max_tokens: 300, // 가사 길이 설정
            temperature: 0.7,
          },
          {
            headers: {
              Authorization: `Bearer REMOVED`, // 여기에 실제 API 키를 입력하세요
              'Content-Type': 'application/json',
            },
          }
        );
  
        const generatedLyrics = response.data.choices[0].message.content; // 생성된 가사
        fullLyrics.push(generatedLyrics.trim()); // 배열에 추가
      }
  
      setLyrics(fullLyrics.join('\n\n')); // 배열을 문자열로 변환하여 상태 업데이트
    } catch (error) {
      console.error('Error generating lyrics:', error);
    } finally {
      setLoading(false); // 가사 생성 완료
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>가사 생성기</Text>
      <Text style={styles.subHeader}>장르와 관심사를 입력하고 추천을 받아보세요.</Text>

      <View style={styles.genreContainer}>
        {['랩', 'k-pop', '락', '알앤비'].map((type) => (
          <TouchableOpacity
            key={type}
            style={[styles.genreButton, isSelected(type) && styles.selectedButton]} // 선택된 버튼 스타일 적용
            onPress={() => setGenre(type)}
          >
            <Text style={styles.buttonText}>{type}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.selectedGenre}>선택된 장르: {genre}</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>키워드 입력</Text>
        <TextInput
          style={styles.input}
          placeholder="키워드를 입력하세요"
          placeholderTextColor="#BDBDBD"
          value={keyword}
          onChangeText={setKeyword}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={generateLyrics} disabled={!keyword}>
      <Text style={styles.buttonText}>{loading ? '생성 중...' : '🎵 가사 만들기'}</Text>
      </TouchableOpacity>

      

      {lyrics ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>생성된 가사:</Text>
          <ScrollView style={styles.lyricsContainer}>
            <Text style={styles.lyrics}>{lyrics}</Text>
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
    backgroundColor: '#105BFF',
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
  genreContainer: {
    flexDirection: 'row',
    marginVertical: 4,
  },

  genreButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 14,
    margin: 2,
    marginTop : -7,
    alignSelf: 'center',
  },

  selectedButton: {
    backgroundColor: '#aaf', // 선택된 버튼 색상
  },
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    width: 130,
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
    height : 250,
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
  selectedGenre : {
    fontSize: 15,
    color: '#fff',
    marginTop : 5,
    marginBottom : 10,
  },
  lyricsContainer: {
    maxHeight: 300,
  },
  lyrics: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

export default Lyrics;
