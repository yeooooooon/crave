import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import axios from 'axios';

const DramaRecom = () => {
  const [genre, setGenre] = useState('');
  const [interest, setInterest] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const getDramaRecommendation = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'user',
              content: `저는 ${genre} 장르의 드라마를 좋아하고, ${interest}에 관심이 있습니다. 저에게 추천할 만한 드라마 제목을 세 개만 알려주세요.`
            }
          ]
        },
        {
          headers: {
            'Authorization': `Bearer REMOVED`,
            'Content-Type': 'application/json'
          }
        }
      );

      // 추천 결과에서 드라마 제목만 분리하여 상태 업데이트
      const movieList = response.data.choices[0].message.content
        .split('\n')
        .filter(title => title.trim() !== '')
        .slice(0, 3); // 최대 3개의 제목만 추출
      setRecommendations(movieList);
    } catch (error) {
      console.error("드라마 추천을 가져오는 중 오류 발생:", error);
      setRecommendations(['추천을 가져오는 데 오류가 발생했습니다.']);
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>드라마 추천 도우미</Text>
      <Text style={styles.subHeader}>장르와 관심사를 입력하고 추천을 받아보세요.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>장르 입력</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 로맨스, 스릴러"
          placeholderTextColor="#BDBDBD"
          value={genre}
          onChangeText={setGenre}
          returnKeyType="done"
          blurOnSubmit={true}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>관심사 입력</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 친구, 사랑"
          placeholderTextColor="#BDBDBD"
          value={interest}
          onChangeText={setInterest}
          returnKeyType="done"
          blurOnSubmit={true}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={getDramaRecommendation}>
      <Text style={styles.buttonText}>{loading ? '추천 중...' : '👀 추천받기'}</Text>
      </TouchableOpacity>

      {recommendations.length > 0 && (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>추천 드라마:</Text>
          <ScrollView style={styles.recommendation}>
            {recommendations.map((rec, index) => (
              <Text key={index} style={styles.recommendationText}>{rec}</Text>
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
    backgroundColor: '#00007B',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 16,
    color: '#FFFFFF',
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
  recommendation: {
    maxHeight: 150,
  },
  recommendationText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

export default DramaRecom;
