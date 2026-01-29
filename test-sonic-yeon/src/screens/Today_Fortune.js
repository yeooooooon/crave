import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, ActivityIndicator } from 'react-native';
import axios from 'axios';

const TodayFortune = () => {
    const [fortune, setFortune] = useState('');
    const [loading, setLoading] = useState(false);

    const getFortune = async () => {
        setLoading(true);
        setFortune('');

        try {
            let completeResponse = '';
            let continueFlag = true;
            let prompt = `당신은 전문적인 운세 도우미입니다. 매번 다른 주제와 상황을 포함하여 오늘의 운세를 간결하게 정리해서 알려주세요.`;

            while (continueFlag) {
                const response = await axios.post(
                    'https://api.openai.com/v1/chat/completions',
                    {
                        model: 'gpt-3.5-turbo',
                        messages: [
                            {
                                role: 'system',
                                content: prompt
                            },
                            {
                                role: 'user',
                                content: '오늘의 운세를 알려주세요. 매번 다른 내용으로 다양한 주제와 상황을 포함해주세요.'
                            }
                        ],
                        max_tokens: 1000,
                        temperature: 0.9,
                        top_p: 1.0,
                    },
                    {
                        headers: {
                            Authorization: `Bearer REMOVED`,
                            'Content-Type': 'application/json',
                        },
                    }
                );

                const chunk = response.data.choices[0].message.content;
                completeResponse += chunk;

                if (!response.data.choices[0].finish_reason || response.data.choices[0].finish_reason !== 'length') {
                    continueFlag = false;
                } else {
                    prompt = `이어지는 내용: `;
                }
            }

            setFortune(completeResponse);
        } catch (error) {
            console.error('Error fetching fortune:', error);
            setFortune('운세를 가져오는 중 오류가 발생했습니다. 다시 시도해주세요.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>오늘의 운세</Text>
            <Text style={styles.subHeader}>오늘 나의 운세는?!</Text>

            <TouchableOpacity style={styles.button} onPress={getFortune}>
                <Text style={styles.buttonText}>{loading ? '두구두구..!!' : '☘️ 운세 보기'}</Text>
            </TouchableOpacity>

            {fortune ? (
                <View style={styles.resultContainer}>
                    <Text style={styles.label}>오늘의 운세:</Text>
                    <ScrollView style={styles.fortuneContainer}>
                        <Text style={styles.fortuneText}>{fortune}</Text>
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
        backgroundColor: '#8BD361',
        padding: 16,
    },
    header: {
        fontSize: 34,
        fontWeight: 'bold',
        color: '#FFFFFF',
        marginBottom: 10,
        textAlign: 'center',
    },
    subHeader: {
        fontSize: 18,
        color: '#FFFFFF',
        marginBottom: 18,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#FFFFFF',
        paddingVertical: 13,
        paddingHorizontal: 16,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        width: 130,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 2,
        elevation: 5,
    },
    buttonText: {
        color: '#151515',
        fontSize: 19,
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
    label: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#151515',
        marginBottom: 8,
    },
    fortuneContainer: {
        maxHeight: 270,
    },
    fortuneText: {
        fontSize: 17,
        color: '#333',
        textAlign: 'justify', // Aligns the text for easier reading
        lineHeight: 25, // Adds more space between lines for readability
        paddingVertical: 5, // Adds spacing at the top and bottom
        paddingHorizontal: 10, // Adds spacing on both sides
    },
});

export default TodayFortune;
