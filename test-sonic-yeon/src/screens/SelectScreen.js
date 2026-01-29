import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Animated } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from '../../firebase'; // Firestore 연결

const CircleButton = ({ text, color, onPress, style }) => {
  return (
    <TouchableOpacity
      style={[styles.circle, { backgroundColor: color }, style]}
      onPress={onPress}
    >
      <Text style={styles.circleText}>{text}</Text>
    </TouchableOpacity>
  );
};

const SelectScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { email } = route.params;  
  const [selectedButton, setSelectedButton] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    const fetchUserSelection = async () => {
      const userRef = doc(db, "users", email); // 사용자의 이메일을 기준으로 도큐먼트 참조
      const userDoc = await getDoc(userRef);
      
      if (userDoc.exists()) {
        const userData = userDoc.data();
        if (userData.selectedButton) {
          // 사용자가 이전에 선택한 버튼이 있을 경우 바로 Home 화면으로 이동
          navigation.replace('Home', { email: email, selectedButton: userData.selectedButton });
        }
      }
    };

    fetchUserSelection();
  }, [email, navigation]);

  const handleButtonPress = (button) => {
    setSelectedButton(button);
  };

  const handleHomePress = () => {
    if (selectedButton) {
      // Firestore에 선택한 버튼 저장
      const userRef = doc(db, "users", email);
      setDoc(userRef, { selectedButton: selectedButton }, { merge: true }); // 기존 데이터와 병합
      navigation.replace('Home', { email: email, selectedButton: selectedButton });
    } else {
      setShowAlert(true);
      fadeIn();
      setTimeout(() => {
        fadeOut();
      }, 2000);
    }
  };
  
  const fadeIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300, // 300ms 동안 페이드 인
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 300, // 300ms 동안 페이드 아웃
      useNativeDriver: true,
    }).start(() => setShowAlert(false)); // 애니메이션 완료 후 알림 숨김
  };

  const getMessageBoxPosition = () => {
    switch (selectedButton) {
      case '창작':
        return { top: '23%', left: '24%' };
      case '라이프스타일':
        return { top: '20%', left: '63%' };
      case '문서':
        return { top: '39%', left: '49.5%' };
      case '도구/기타':
        return { top: '55%', left: '20%' };
      case '엔터테인먼트':
        return { top: '60%', left: '63.5%' };
      case 'MBTI/성격':
        return { top: '75%', left: '22.5%' };
      default:
        return { top: 0, left: 0 };
    }
  };

  const messageBoxPosition = getMessageBoxPosition();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>관심있는 분야를 선택해주세요!</Text>

      <View style={styles.circleContainer}>
        <CircleButton
          text="창작"
          color="#98FB98"
          onPress={() => handleButtonPress('창작')}
          style={styles.circle1}
        />
        <CircleButton
          text="라이프스타일"
          color="#87CEFA"
          onPress={() => handleButtonPress('라이프스타일')}
          style={styles.circle2}
        />
        <CircleButton
          text="문서"
          color="#DA70D6"
          onPress={() => handleButtonPress('문서')}
          style={styles.circle3}
        />
        <CircleButton
          text="도구/기타"
          color="#00CED1"
          onPress={() => handleButtonPress('도구/기타')}
          style={styles.circle4}
        />
        <CircleButton
          text="엔터테인먼트"
          color="#ADD8E6"
          onPress={() => handleButtonPress('엔터테인먼트')}
          style={styles.circle5}
        />
        <CircleButton
          text="MBTI/성격"
          color="#F4A460"
          onPress={() => handleButtonPress('MBTI/성격')}
          style={styles.circle6}
        />
      </View>

      {selectedButton && (
        <View style={[styles.messageBox, messageBoxPosition]}>
          <Text style={styles.messageText}>Pick</Text>
          <View style={styles.arrow} />
        </View>
      )}

      <TouchableOpacity style={styles.homeButton} onPress={handleHomePress}>
        <Ionicons name="arrow-forward" size={45} color="#000" />
      </TouchableOpacity>

      {showAlert && (
        <Animated.View style={[styles.alertBox, { opacity: fadeAnim }]}>
          <Text style={styles.alertText}>먼저 관심 있는 분야를 선택해주세요!</Text>
        </Animated.View>
      )}
    </View>
  );
};

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: 85,
  },
  title: {
    fontSize: 24,
    color: '#000',
    fontWeight: 'bold',
    marginBottom: 30,
  },
  circleContainer: {
    width: '100%',
    height: '60%',
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  circle1: {
    width: 145,
    height: 145,
    borderRadius: 72,
    backgroundColor: '#FF94E8',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: '6%',
    left: '11%',
  },
  circle2: {
    width: 145,
    height: 145,
    borderRadius: 72,
    backgroundColor: '#9CFF35',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: '1%',
    right: '11.5%',
  },
  circle3: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#74A5FF',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: '32.5%',
    left: '34.2%',
  },
  circle4: {
    width: 145,
    height: 145,
    borderRadius: 72,
    backgroundColor: '#FFBD1F',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: '59%',
    right: '54.2%',
  },
  circle5: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#FF836A',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: '67.7%',
    left: '43.2%',
  },
  circle6: {
    width: 145,
    height: 145,
    borderRadius: 72,
    backgroundColor: '#FFC6E3',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: '92.5%',
    right: '52%',
  },
  circleText: {
    color: '#000',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 18,
  },
  homeButton: {
    position: 'absolute',
    bottom: 60,
    right: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messageBox: {
    position: 'absolute',
    backgroundColor: '#000',
    padding: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#000',
    zIndex: 1,
  },
  messageText: {
    fontSize: 14,
    fontWeight: 'regular',
    color: '#fff',
  },
  arrow: {
    position: 'absolute',
    bottom: -9,
    left: '47%',
    marginLeft: 1,
    width: 0,
    height: 0,
    borderLeftWidth: 8,
    borderLeftColor: 'transparent',
    borderRightWidth: 8,
    borderRightColor: 'transparent',
    borderTopWidth: 8,
    borderTopColor: '#000',
  },
  alertBox: {
    position: 'absolute',
    bottom: 120,
    left: 20,
    backgroundColor: '#F44336',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 5,
  },
  alertText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default SelectScreen;
