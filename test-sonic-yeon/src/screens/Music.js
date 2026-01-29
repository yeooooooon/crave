import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { openaiHeaders } from '../config/api';

const Music = () => {
  const [mood, setMood] = useState('');
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleRecommendMusic = async () => {
    try {
      setLoading(true);

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
       headers: openaiHeaders()
                                ,
       
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: `기분이나 상황에 맞는 음악을 추천해줘. 상황: ${mood}` }],
        }),
      });

      const data = await response.json();
      setRecommendations(data.choices[0].message.content.split('\n').filter(item => item));
    } catch (error) {
      console.error('Error fetching music recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>음악 추천</Text>
      <Text style={styles.subHeader}>상황이나 장르에 맞는 음악을 추천해 드립니다.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>상황 또는 장르 입력</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 집중할 때, 운동할 때 듣는 음악"
          placeholderTextColor="#BDBDBD"
          value={mood}
          onChangeText={setMood}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRecommendMusic}>
        <Text style={styles.buttonText}>{loading ? '생성 중...' : '🎶 생성하기'}</Text>
      </TouchableOpacity>

      {recommendations.length > 0 && (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>추천 음악:</Text>
          <ScrollView style={styles.recommendations}>
            {recommendations.map((item, index) => (
              <Text key={index} style={styles.recommendationText}>
                {item}
              </Text>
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
    backgroundColor: '#FFEBE7',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 10,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 16,
    color: '#000',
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
  recommendations: {
    maxHeight: 150,
  },
  recommendationText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 5,
  },
});

export default Music;
