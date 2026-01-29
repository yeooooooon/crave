import React, { useState } from 'react';
import { SafeAreaView, View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import axios from 'axios';
import { openaiHeaders } from '../config/api';

const TarotScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [gameFeeling, setGameFeeling] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendedGame, setRecommendedGame] = useState('');

  const gameCategories = [
    '슈팅게임', '액션게임', '어드벤쳐 게임', '시뮬레이션 게임', '롤 플레잉 게임', '스포츠 게임', 'FPS', 'RPG'
  ];

  const playTimes = ['10분', '30분', '50분', '제한없음'];

  const handleRecommendation = async () => {
    if (!selectedCategory || !selectedTime || !gameFeeling) {
      Alert.alert('알림', '모든 항목을 선택해주세요.');
      return;
    }

    setLoading(true);
    setRecommendedGame('');

    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'user',
              content: `추천 게임 카테고리: "${selectedCategory}", 플레이 시간: "${selectedTime}", 게임 느낌: "${gameFeeling}". 여기에 맞는 게임을 추천해주세요.`
            }
          ],
          max_tokens: 300,
        },
        {
                           headers: openaiHeaders(),
                                        }
      );

      const gameRecommendation = response.data.choices[0].message.content.trim();
      setRecommendedGame(gameRecommendation);
    } catch (err) {
      Alert.alert('오류', '게임 추천을 가져오는데 실패했습니다. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <SafeAreaView style={styles.innerContainer}>
        <Text style={styles.header}>게임 추천 받기</Text>
        <Text style={styles.subHeader}> 원하는 느낌의 게임을 추천받아보세요.</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>게임 카테고리 선택</Text>
          <View style={styles.buttonContainer}>
            {gameCategories.map((category, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.button, selectedCategory === category && styles.selectedButton]}
                onPress={() => setSelectedCategory(category)}
              >
                <Text style={styles.buttonText}>{category}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>플레이 시간 선택</Text>
          <View style={styles.buttonContainer}>
            {playTimes.map((time, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.button, selectedTime === time && styles.selectedButton]}
                onPress={() => setSelectedTime(time)}
              >
                <Text style={styles.buttonText}>{time}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.label}>게임 느낌 작성</Text>
          <TextInput
            style={styles.input}
            placeholder="게임 느낌을 작성하세요"
            value={gameFeeling}
            onChangeText={setGameFeeling}
            returnKeyType="done"
            blurOnSubmit={true}
          />
        </View>

        <TouchableOpacity style={styles.generateButton} onPress={handleRecommendation}>
          <Text style={styles.buttonText}>{loading ? '생성중...' : '🎮 추천받기'}</Text>
        </TouchableOpacity>


        {recommendedGame ? (
          <View style={styles.resultContainer}>
            <Text style={styles.label}>추천 게임:</Text>
            <ScrollView style={styles.recommendationContainer}>
              <Text style={styles.recommendationText}>{recommendedGame}</Text>
            </ScrollView>
          </View>
        ) : null}
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#15202B',
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    marginTop: 15,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 14,
    textAlign: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#151515',
    marginBottom: 8,
  },
  buttonContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#e0e0e0',
    padding: 10,
    margin: 3,
    borderRadius: 15,
    elevation: 3,
  },
  selectedButton: {
    backgroundColor: '#FAEBD7',
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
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
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
    width: '100%',
    marginTop: 10,
  },
  generateButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    width: '35%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 2,
    elevation: 5,
  },
  loadingIndicator: {
    marginTop: 20,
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
  recommendationContainer: {
    maxHeight: 120,
  },
  recommendationText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'left',
    lineHeight: 24,
    marginVertical: 5,
  },
});

export default TarotScreen;
