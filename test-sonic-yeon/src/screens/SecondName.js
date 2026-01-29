import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import axios from 'axios';

const SecondName = () => {
    const [name, setName] = useState('');
    const [features, setFeatures] = useState('');
    const [nicknames, setNicknames] = useState([]); // 애칭을 배열로 저장
    const [loading, setLoading] = useState(false); // 로딩 상태

    const generateNicknames = async () => {
        const prompt = `이름: ${name}, 특징: ${features}에 어울리는 애칭/별명을 5개 추천해줘.`;
        
        try {
            setLoading(true);
            const response = await axios.post('https://api.openai.com/v1/chat/completions', {
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: prompt }],
            }, {
                headers: {
                    'Authorization': `Bearer REMOVED`,
                    'Content-Type': 'application/json',
                },
            });

            // 별명을 줄바꿈 기준으로 분리하여 배열에 저장
            const receivedNicknames = response.data.choices[0].message.content.split('\n').filter(Boolean);
            setNicknames(receivedNicknames);
        } catch (error) {
            console.error(error);
        }
        setLoading(false); // 로딩 상태 종료
    };

    return (
        <View style={styles.wrapper}>
            <Text style={styles.header}>애칭/별명 만들기</Text>
            <Text style={styles.subHeader}>애칭/별명을 만들어보세요.</Text>

            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.inputContainer}>
                <Text style={styles.label}>이름 및 특징 입력</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="이름"
                        value={name}
                        onChangeText={setName}
                    />
                    <TextInput
                        style={styles.input}
                        placeholder="특징"
                        value={features}
                        onChangeText={setFeatures}
                    />
                </View>

                {/* 버튼을 입력 컨테이너와 결과 컨테이너 사이에 위치 */}
                <TouchableOpacity style={styles.button} onPress={generateNicknames}>
                <Text style={styles.buttonText}>{loading ? '생성 중...' : '⭐ 생성하기'}</Text>
                </TouchableOpacity>

                {nicknames.length > 0 && (
                    <View style={styles.resultContainer}>
                        <Text style={styles.resultText}>추천 애칭/별명:</Text>
                        {nicknames.map((nickname, index) => (
                            <Text key={index} style={styles.nickname}>{nickname}</Text>
                        ))}
                    </View>
                )}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        flex: 1,
        backgroundColor: '#5F0030',
        paddingTop: 250,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#FFFFFF',
        textAlign: 'center',
        marginBottom: 10,
    },
    subHeader: {
        fontSize: 16,
        color: '#FFFFFF',
        marginBottom: 18,
        textAlign: 'center',
      },
      label: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#151515',
        marginBottom: 8,
      },
    container: {
        alignItems: 'center',
        paddingBottom: 20,
    },
    inputContainer: {
        width: '90%',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
    },
    input: {
        height: 40,
        backgroundColor: '#F7F8FC',
        borderRadius: 8,
        paddingHorizontal: 8,
        color: '#333',
        marginBottom: 10,
    },
    resultContainer: {
        width: '90%',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 12,
        marginTop: 20,
    },
    resultText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    nickname: {
        fontSize: 16,
        color: '#333',
        textAlign: 'center',
        marginTop: 5,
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
});

export default SecondName;