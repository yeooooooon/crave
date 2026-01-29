import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import axios from 'axios';

const BookRecommendation = () => {
  const [bookTitle, setBookTitle] = useState('');
  const [booksRead, setBooksRead] = useState([]);
  const [recommendations, setRecommendations] = useState('');
  const [loading, setLoading] = useState(false); // 로딩 상태

  const addBook = () => {
    if (bookTitle.trim() !== '') {
      setBooksRead([...booksRead, bookTitle]);
      setBookTitle('');
    }
  };

  const getBookRecommendations = async () => {
    try {
      setLoading(true);
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'user',
              content: `다음 책들을 읽었습니다: ${booksRead.join(', ')}. 이와 비슷한 주제나 장르의 책을 추천해 주세요. 추천할 때 "책제목 - 지은이" 형식으로 작성해 주세요.`,
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer REMOVED`,
            'Content-Type': 'application/json',
          },
        }
      );

      // 추천된 책 정보를 "책제목 - 지은이" 형식으로 변환
      const recommendationsArray = response.data.choices[0].message.content.split('\n');
      const formattedRecommendations = recommendationsArray
        .filter(line => line.trim() !== '') // 빈 줄 제거
        .map(line => {
          const [title, author] = line.split(' - ');
          return `${title.trim()} - ${author ? author.trim() : '지은이 미상'}`;
        })
        .join('\n');

      setRecommendations(formattedRecommendations);
      setBooksRead([]); // 읽은 책 목록 초기화
    } catch (error) {
      console.error('책 추천을 가져오는 중 오류 발생:', error);
    }
    setLoading(false); // 로딩 상태 종료
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📚 책 추천 도우미</Text>
      <Text style={styles.subHeader}>읽은 책을 추가하고 비슷한 책을 추천받으세요!</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>읽은 책 제목</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 해리포터, 반지의 제왕"
          placeholderTextColor="#BDBDBD"
          value={bookTitle}
          onChangeText={setBookTitle}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={addBook}>
        <Text style={styles.buttonText}>📖 책 추가</Text>
      </TouchableOpacity>

      <View style={styles.booksReadContainer}>
        <Text style={styles.label}>읽은 책 목록:</Text>
        <ScrollView style={styles.scrollView}>
          {booksRead.map((book, index) => (
            <Text key={index} style={styles.bookItem}>{book}</Text>
          ))}
        </ScrollView>
      </View>

      <TouchableOpacity style={styles.button} onPress={getBookRecommendations}>
        <Text style={styles.buttonText}>{loading ? '생성 중...' : '📊 생성하기'}</Text>
      </TouchableOpacity>

      {recommendations ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>추천 도서:</Text>
          <ScrollView style={styles.recommendations}>
            <Text style={styles.recommendationText}>{recommendations}</Text>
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
    backgroundColor: '#FAF0E6',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 16,
    color: '#000',
    marginBottom: 14,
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
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 50,
    alignItems: 'center',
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
  booksReadContainer: {
    width: '90%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 1.5,
    elevation: 5,
    marginTop: 20,
  },
  scrollView: {
    maxHeight: 150,
  },
  bookItem: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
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
  recommendations: {
    maxHeight: 150,
  },
  recommendationText: {
    fontSize: 16,
    color: '#333',
  },
});

export default BookRecommendation;
