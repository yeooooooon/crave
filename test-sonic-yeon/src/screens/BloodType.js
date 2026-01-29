import React, { useState } from 'react';
import { SafeAreaView, View, Text, TextInput, Button, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import axios from 'axios';

const BloodType = () => {
    const [bloodType1, setBloodType1] = useState('');
    const [bloodType2, setBloodType2] = useState('');
    const [compatibility, setCompatibility] = useState('');
    const [loading, setLoading] = useState(false);

    const getCompatibility = async () => {
        setLoading(true);
        setCompatibility('');

        try {
            const response = await axios.post(
                'https://api.openai.com/v1/chat/completions',
                {
                    model: 'gpt-3.5-turbo',
                    messages: [
                        {
                            role: 'system',
                            content: '당신은 전문 혈액형 궁합 분석가입니다. 아래 입력된 두 혈액형의 궁합을 분석하세요.'
                        },
                        {
                            role: 'user',
                            content: `사람1의 혈액형: ${bloodType1}, 사람2의 혈액형: ${bloodType2}. 두 사람의 궁합을 알려주세요.`
                        }
                    ],
                    max_tokens: 150,
                    temperature: 0.7,
                },
                {
                    headers: {
                        Authorization: `Bearer REMOVED`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            const result = response.data.choices[0].message.content;
            setCompatibility(result);
        } catch (error) {
            console.error('Error fetching compatibility:', error);
            setCompatibility('혈액형 궁합을 가져오는 중 오류가 발생했습니다. 다시 시도해주세요.');
        } finally {
            setLoading(false);
        }
    };

    return (
      <SafeAreaView style={styles.container}>
          <Text style={styles.header}>혈액형 궁합 보기</Text>
          <Text style={styles.subHeader}>사람 1과 사람 2의 혈액형을 입력하세요.</Text>

          <View style={styles.inputContainer}>
              <Text style={styles.label}>사람 1 혈액형:</Text>
              <TextInput
                  style={styles.input}
                  placeholder="A, B, O, AB"
                  placeholderTextColor="#BDBDBD"
                  value={bloodType1}
                  onChangeText={setBloodType1}
              />
          </View>

          <View style={styles.inputContainer}>
              <Text style={styles.label}>사람 2 혈액형:</Text>
              <TextInput
                  style={styles.input}
                  placeholder="A, B, O, AB"
                  placeholderTextColor="#BDBDBD"
                  value={bloodType2}
                  onChangeText={setBloodType2}
              />
          </View>

          <TouchableOpacity 
              style={styles.button} 
              onPress={getCompatibility} 
              disabled={!bloodType1 || !bloodType2}
          >
              <Text style={styles.buttonText}>
                  {loading ? '확인중...' : '궁합 보기 💛'}
              </Text>
          </TouchableOpacity>

          {compatibility ? (
              <View style={styles.resultContainer}>
                  <Text style={styles.label}>궁합 결과:</Text>
                  <ScrollView style={styles.resultScroll}>
                      <Text style={styles.resultText}>{compatibility}</Text>
                  </ScrollView>
              </View>
          ) : null}
      </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#FAFF8A',
      padding: 16,
  },
  header: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#151515',
      marginBottom: 10,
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
      paddingVertical: 14,
      paddingHorizontal: 16,
      borderRadius: 25,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 10,
      width: '30%',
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
  resultScroll: {
      maxHeight: 200,
  },
  resultText: {
      fontSize: 16,
      color: '#333',
      textAlign: 'left', // Adjusted to left alignment for better readability
      lineHeight: 24, // Added line height for better readability
  },
});

export default BloodType;
