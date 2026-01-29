import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import axios from 'axios';
import { openaiHeaders } from '../config/api';

const Story = () => {
  const [topic, setTopic] = useState('');
  const [characters, setCharacters] = useState('');
  const [story, setStory] = useState('');
  const [loading, setLoading] = useState(false);

  const generateStory = async () => {
    setLoading(true);
    try {
      const prompt = `주제 "${topic}"에 대해 등장인물 수 ${characters}명으로 한국어 소설을 만들어주세요.`;

      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [
            { role: 'system', content: '당신은 유용한 한국어 소설 생성 도우미입니다.' },
            { role: 'user', content: prompt }
          ],
          max_tokens: 1000,
          temperature: 0.7,
        },
        {
                           headers: openaiHeaders(),
                                        }
      );

      const newText = response.data.choices[0].message.content;
      setStory(newText);
    } catch (error) {
      console.error('Error generating story:', error);
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>나만의 소설 만들기</Text>
      <Text style={styles.subHeader}>주제와 등장인물 수를 입력하고 소설을 생성해보세요.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>주제 입력</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 사랑, 우정"
          placeholderTextColor="#BDBDBD"
          value={topic}
          onChangeText={setTopic}
          returnKeyType="done"
          blurOnSubmit={true}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>등장인물 수 입력</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 2, 3"
          keyboardType="numeric"
          placeholderTextColor="#BDBDBD"
          value={characters}
          onChangeText={setCharacters}
          returnKeyType="done"
          blurOnSubmit={true}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={generateStory}>
      <Text style={styles.buttonText}>{loading ? '생성 중...' : '📖 생성하기'}</Text>
      </TouchableOpacity>

      {story ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>생성된 소설:</Text>
          <ScrollView style={styles.story}>
            <Text style={styles.storyText}>{story}</Text>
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
    backgroundColor: '#FFF612',
    padding: 16,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#151515',
    marginBottom: 8,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 16,
    color: '#151515',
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
  story: {
    maxHeight: 150,
  },
  storyText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

export default Story;
