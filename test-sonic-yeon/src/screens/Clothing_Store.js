import React, { useState } from 'react';
import axios from 'axios';
import { SafeAreaView, View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const ClothingStoreScreen = () => {
  const [category, setCategory] = useState('');
  const [style, setStyle] = useState('');
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchStores = async () => {
    if (!category || !style) {
      alert('카테고리와 스타일을 선택해주세요.');
      return;
    }
    try {
      setLoading(true);
      const prompt = `사용자의 취향에 맞는 "${category}" 카테고리의 "${style}" 스타일에 맞는 유명한 옷가게를 추천해 주세요.`;

      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 300,
          temperature: 0.5,
        },
        {
          headers: {
            Authorization: `Bearer REMOVED`, // API 키를 자신의 것으로 변경하세요
            'Content-Type': 'application/json',
          },
        }
      );

      const newStores = response.data.choices[0].message.content;
      setStores(newStores.split('\n').filter((line) => line)); // 빈 줄 제거
    } catch (error) {
      console.error('Error fetching stores:', error);
      setStores(['매장 추천 가져오는 중 오류가 발생했습니다.']);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>옷가게 추천</Text>
      <Text style={styles.subHeader}>의류 카테고리와 스타일을 선택하세요.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>의류 카테고리 선택:</Text>
        <View style={styles.buttonContainer}>
          {['아우터', '상의', '하의', '원피스', '언더웨어', '홈웨어', '가방', '신발', '주얼리', '패션소품'].map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.button, category === item && styles.selectedButton]}
              onPress={() => setCategory(item)}
            >
              <Text style={styles.buttonText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>패션 스타일 선택:</Text>
        <View style={styles.buttonContainer}>
          {['힙', '청순', '클래식', '섹시', '캐주얼', '믹스앤매치', '미니멀리즘', '스포티'].map((item) => (
            <TouchableOpacity
              key={item}
              style={[styles.button, style === item && styles.selectedButton]}
              onPress={() => setStyle(item)}
            >
              <Text style={styles.buttonText}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.generateButton} onPress={fetchStores}>
        <Text style={styles.buttonText}>{loading ? '로딩 중...' : '👔 추천 받기'}</Text>
      </TouchableOpacity>

      {stores.length > 0 && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>추천 매장:</Text>
          <ScrollView style={styles.storeList}>
            {stores.map((store, index) => (
              <Text key={index} style={styles.storeText}>{store}</Text>
            ))}
          </ScrollView>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFF874',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#151515',
    marginBottom: 10,
    marginTop: 170, // 변경된 부분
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
    height :255
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#151515',
    marginBottom: 5,
},
  resultTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#151515',
    marginBottom: 8,
},
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#e0e0e0',
    padding: 10,
    margin: 3,
    borderRadius: 15,
    elevation: 3,
  },
  selectedButton: {
    backgroundColor: '#FFF874',
  },
  buttonText: {
    color: '#000',
    fontSize: 15,
    fontWeight: 'bold',
  },
  generateButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
    width: '35%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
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
    marginTop: 13,
    maxHeight: 130,
  },
  storeList: {
    paddingBottom: 16,
  },
  storeText: {
    fontSize: 16,
    lineHeight: 22,
    color: '#333',
    marginTop : -4,
    marginBottom: 3,
    textAlign: 'left',
    alignSelf: 'center',
  },
});

export default ClothingStoreScreen;
