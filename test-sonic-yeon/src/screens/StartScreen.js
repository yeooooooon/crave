import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; // 화살표 아이콘 추가


const StartScreen = ({ navigation }) => {
  return (
    <ImageBackground 
      source={require('../../assets/clover.jpg')}
      style={styles.container}
    >
      <TouchableOpacity 
        style={styles.button} 
        onPress={() => navigation.replace('Login')} // replace 사용하여 StartScreen을 스택에서 제거
      >
        <Text style={styles.buttonText}>GET STARTED</Text>
        <Ionicons name="arrow-forward" size={20} color="#FFFFFF" style={styles.icon} />
      </TouchableOpacity>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-end', // 하단 배치
    alignItems: 'center',
    paddingBottom: 67, // 하단 여백
  },
  button: {
    backgroundColor: '#6E6E6E',
    flexDirection: 'row', // 텍스트와 아이콘을 나란히
    alignItems: 'center',
    paddingVertical: 34,
    paddingHorizontal: 86,
    borderRadius: 50,
  },
  buttonText: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'regular',
    marginRight: 10, // 텍스트와 아이콘 사이 여백
  },
  icon: {
    marginLeft: 5,
  },
});

export default StartScreen;
