import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, Alert, Keyboard } from 'react-native';
import axios from 'axios';

const TravelPlan = () => {
    const [destination, setDestination] = useState('');
    const [month, setMonth] = useState('');
    const [days, setDays] = useState('');
    const [itinerary, setItinerary] = useState('');
    const [loading, setLoading] = useState(false);

    // 월에서 계절을 파악하는 함수
    const getSeasonFromMonth = (inputMonth) => {
        const month = parseInt(inputMonth);
        if (month >= 3 && month <= 5) return '봄';
        if (month >= 6 && month <= 8) return '여름';
        if (month >= 9 && month <= 11) return '가을';
        return '겨울';
    };

    const getItinerary = async () => {
        if (!month || !days || !destination) {
            Alert.alert('입력 오류', '여행지, 월, 여행일수를 모두 입력하세요.');
            return;
        }

        if (month < 1 || month > 12) {
            Alert.alert('입력 오류', '월은 1에서 12 사이의 숫자여야 합니다.');
            return;
        }

        if (days < 1 || days > 5) {
            Alert.alert('입력 오류', '여행일수는 1에서 5 사이여야 합니다.');
            return;
        }

        const season = getSeasonFromMonth(month);
        const numberOfDays = parseInt(days);
        setItinerary('');
        setLoading(true);

        try {
            const response = await axios.post(
                'https://api.openai.com/v1/chat/completions',
                {
                    model: 'gpt-4',
                    messages: [
                        {
                            role: 'user',
                            content: `${destination}로 ${numberOfDays}일간의 ${season} 여행 일정을 시간대별로 작성해주세요. 관광명소와 음식점만 포함해주세요. 불필요한 설명은 생략하고 바로 일정을 작성해주세요.`,
                        },
                    ],
                    max_tokens: 500,
                    temperature: 0.7,
                },
                {
                    headers: {
                        Authorization: `Bearer REMOVED`,
                        'Content-Type': 'application/json',
                    },
                }
            );

            let result = response.data.choices[0].message.content;
            result = result.replace(/###/g, '- ');
            setItinerary(result);
        } catch (error) {
            console.error('Error fetching itinerary:', error);
            Alert.alert('에러', '일정을 가져오는 중 문제가 발생했습니다.');
        } finally {
            setLoading(false);
            Keyboard.dismiss();
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>여행 일정 계획하기</Text>
            <Text style={styles.subHeader}>원하는 여행지와 일정을 입력하세요.</Text>

            <View style={styles.inputContainer}>
                <Text style={styles.label}>여행지 입력</Text>
                <TextInput
                    style={styles.input}
                    placeholder="여행지 입력"
                    placeholderTextColor="#BDBDBD"
                    value={destination}
                    onChangeText={setDestination}
                    onSubmitEditing={Keyboard.dismiss}
                    returnKeyType="done"
                />
            </View>

            <View style={styles.inputContainer}>
                <Text style={styles.label}>여행 월 (1~12)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="여행 월 (1~12)"
                    placeholderTextColor="#BDBDBD"
                    value={month}
                    onChangeText={setMonth}
                    keyboardType="numeric"
                    onSubmitEditing={Keyboard.dismiss}
                    returnKeyType="done"
                />
            </View>

            <View style={styles.inputContainer}>
                <Text style={styles.label}>여행일수 (1~5일)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="여행일수"
                    placeholderTextColor="#BDBDBD"
                    value={days}
                    onChangeText={setDays}
                    keyboardType="numeric"
                    onSubmitEditing={Keyboard.dismiss} // 일정 생성 버튼을 누르기 전까지 함수 호출 안 함
                    returnKeyType="done"
                />
            </View>

            <TouchableOpacity style={styles.button} onPress={getItinerary}>
                <Text style={styles.buttonText}>{loading ? '분석 중...' : '✈️ 일정 생성하기'}</Text>
            </TouchableOpacity>

            {itinerary ? (
                <View style={styles.resultContainer}>
                    <Text style={styles.resultTitle}>여행일정:</Text>
                    <ScrollView style={styles.resultContent}>
                        <Text style={styles.resultText}>{itinerary}</Text>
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
        backgroundColor: '#89FFC7',
        padding: 16,
    },
    header: {
        fontSize: 32,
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
        height: 90,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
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
        marginTop: 1,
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
        marginTop: 12,
    },
    resultContent: {
        maxHeight: 140,
    },
    resultTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
      },
    resultText: {
        fontSize: 16,
        color: '#333',
    },
});

export default TravelPlan;
