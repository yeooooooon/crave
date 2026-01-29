import React, { useState } from 'react';
import { SafeAreaView, View, Text, Button, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import axios from 'axios';

const Food = () => {
    const [cuisine, setCuisine] = useState('한식');
    const [occasion, setOccasion] = useState('손님대접');
    const [recommendation, setRecommendation] = useState('');
    const [loading, setLoading] = useState(false);

    const cuisines = ['한식', '중식', '일식', '양식', '보양식'];
    const occasions = ['손님대접', '스피드', '해장', '다이어트', '브런치', '점심', '저녁', '야식'];

    const getFoodRecommendation = async () => {
        setLoading(true);
        setRecommendation('');

        try {
            let completeResponse = '';
            let prompt = `음식 종류: ${cuisine}, 상황: ${occasion}. 추천해주세요.`;
            let isComplete = false;

            while (!isComplete) {
                const response = await axios.post(
                    'https://api.openai.com/v1/chat/completions',
                    {
                        model: 'gpt-3.5-turbo',
                        messages: [
                            {
                                role: 'system',
                                content: '당신은 전문적인 요리 추천 도우미입니다. 아래의 선택에 맞춰 요리를 추천하세요.'
                            },
                            {
                                role: 'user',
                                content: prompt
                            }
                        ],
                        max_tokens: 1000,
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
                completeResponse += result;

                if (response.data.choices[0].finish_reason !== 'length') {
                    isComplete = true;
                } else {
                    prompt = '계속 이어서 작성해주세요.';
                }
            }

            setRecommendation(completeResponse);
        } catch (error) {
            console.error('Error fetching food recommendation:', error);
            setRecommendation('음식 추천을 가져오는 중 오류가 발생했습니다. 다시 시도해주세요.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.header}>음식 추천</Text>
            <Text style={styles.subHeader}>음식 종류와 상황을 선택하세요.</Text>

            <View style={styles.inputContainer}>
                <Text style={styles.label}>음식 종류 선택:</Text>
                <View style={styles.buttonContainer}>
                    {cuisines.map((item) => (
                        <TouchableOpacity
                            key={item}
                            style={[styles.button, cuisine === item && styles.selectedButton]}
                            onPress={() => setCuisine(item)}
                        >
                            <Text style={styles.buttonText}>{item}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.label}>상황 선택:</Text>
                <View style={styles.buttonContainer}>
                    {occasions.map((item) => (
                        <TouchableOpacity
                            key={item}
                            style={[styles.button, occasion === item && styles.selectedButton]}
                            onPress={() => setOccasion(item)}
                        >
                            <Text style={styles.buttonText}>{item}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <TouchableOpacity style={styles.generateButton} onPress={getFoodRecommendation}>
                <Text style={styles.buttonText}>{loading ? '생성중...' : '🍽️ 추천받기'}</Text>
            </TouchableOpacity>

            {recommendation ? (
                <View style={styles.resultContainer}>
                    <Text style={styles.label}>추천 음식:</Text>
                    <ScrollView style={styles.recommendationContainer}>
                        <Text style={styles.recommendationText}>{recommendation}</Text>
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
        backgroundColor: '#FAEBD7',
        padding: 16,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#151515',
        marginBottom: 10,
        marginTop: 15, // 변경된 부분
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
        height: 222,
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
        borderRadius: 5,
        elevation: 3,
        borderRadius: 15,
    },
    selectedButton: {
        backgroundColor: '#FAEBD7',
    },
    buttonText: {
        color: '#000',
        fontSize: 16,
        fontWeight: 'bold',
    },  
    generateButton: {
        backgroundColor: '#FFFFFF',
        paddingVertical: 13,
        paddingHorizontal: 16,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop:1, // 변경된 부분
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
        marginTop: 13,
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

export default Food;
