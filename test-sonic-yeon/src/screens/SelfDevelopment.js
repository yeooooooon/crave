import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const SelfDevelopment = () => {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false); // 로딩 상태 추가

  const handleButtonPress = () => {
    setLoading(true); // 버튼 클릭 시 로딩 시작

    // 일정 시간 후에 로딩을 종료하도록 설정
    setTimeout(() => {
      // 40% 확률로 당첨, 60% 확률로 미당첨
      const randomValue = Math.random();
      if (randomValue < 0.5) {




        
        setResult('간식 받아가세요! 🎉');
      } else {
        setResult('꽝...다음 기회에.. 😢');
      }
      setLoading(false); // 로딩 종료
    }, 1000); // 1초 후에 결과 설정
  };


  return (
    <View style={styles.container}>
      <Text style={styles.header}>🎉깜짝 이벤트🎉</Text>
      <Text style={styles.subHeader}>Crave 많관부</Text>

      <TouchableOpacity style={styles.button} onPress={handleButtonPress}>
        <Text style={styles.buttonText}>{loading ? '두구두구..!!' : '당첨 확인하기'}</Text>
      </TouchableOpacity>

      {result ? (
        <View style={styles.resultContainer}>
          <Text style={styles.resultText}>{result}</Text>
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
    backgroundColor: '#8AD4FF',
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
  button: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 13,
    paddingHorizontal: 16,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 12,
    width: 150,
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
    alignItems: 'center',
  },
  resultText: {
    fontSize: 20,
    color: '#333',
  },
});

export default SelfDevelopment;
