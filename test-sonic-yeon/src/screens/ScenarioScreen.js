import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import axios from 'axios';
import { openaiHeaders } from '../config/api';

const ScenarioScreen = () => {
  const [situation, setSituation] = useState('');
  const [characters, setCharacters] = useState('');
  const [background, setBackground] = useState('');
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState('');

  const handleGenerateScript = async () => {
    setLoading(true);
    setScript('');

    try {
      const response = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'user',
              content: `상황: "${situation}", 인물 수: ${characters}, 배경: "${background}". 이 정보를 기반으로 대본을 작성해주세요.`
            }
          ],
          max_tokens: 500,
        },
        {
                           headers: openaiHeaders(),
                                        }
      );

      const generatedScript = response.data.choices[0].message.content;
      setScript(generatedScript);
    } catch (err) {
      setScript('대본 생성에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>대본 생성기</Text>
      <Text style={styles.subHeader}>상황, 인물 수, 배경을 입력하세요.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>상황 설명</Text>
        <TextInput
          style={styles.input}
          placeholder="상황 설명을 입력하세요"
          value={situation}
          onChangeText={setSituation}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>인물 수</Text>
        <TextInput
          style={styles.input}
          placeholder="인물 수를 입력하세요"
          value={characters}
          onChangeText={setCharacters}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>배경</Text>
        <TextInput
          style={styles.input}
          placeholder="배경을 입력하세요"
          value={background}
          onChangeText={setBackground}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={handleGenerateScript}>
      <Text style={styles.buttonText}>{loading ? '생성 중...' : '🎭 대본 생성하기'}</Text>
      </TouchableOpacity>

      

      {script ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>생성된 대본:</Text>
          <ScrollView style={styles.scriptContainer}>
            <Text style={styles.scriptText}>{script}</Text>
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
    backgroundColor: '#DDA0DD',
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
    paddingVertical: 15,
    paddingHorizontal: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    width: 140,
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
    marginTop: 10,
  },
  scriptContainer: {
    maxHeight: 230,
  },
  scriptText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'left',
  },
});

export default ScenarioScreen;