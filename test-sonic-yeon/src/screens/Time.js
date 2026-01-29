import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, Alert,Keyboard} from 'react-native';


const Time = () => {
    const [task, setTask] = useState('');
    const [estimatedTime, setEstimatedTime] = useState('');
    const [tasks, setTasks] = useState([]);
    const [timer, setTimer] = useState(0);
    const [isTiming, setIsTiming] = useState(false);

    const addTask = () => {
        if (task && estimatedTime) {
            setTasks([...tasks, { task, estimatedTime, priority: '' }]);
            setTask('');
            setEstimatedTime('');
        }
    };

    const setTaskPriority = (index, priorityLevel) => {
        const updatedTasks = [...tasks];
        updatedTasks[index].priority = priorityLevel;
        setTasks(updatedTasks);
    };

    const startTimer = () => {
        if (!isTiming) {
            setIsTiming(true);
            const totalTime = tasks.reduce((total, task) => total + Number(task.estimatedTime), 0);
            setTimer(totalTime * 60);
            const interval = setInterval(() => {
                setTimer((prev) => {
                    if (prev <= 1) {
                        clearInterval(interval);
                        setIsTiming(false);
                        Alert.alert('타이머가 종료되었습니다!');
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
    };

    const resetTimer = () => {
        setTimer(0);
        setIsTiming(false);
        setTasks([]);
    };

    const getPriorityColor = (priority) => {
        switch (priority) {
            case '높음':
                return '#FF6B6B';
            case '중간':
                return '#FFD93D';
            case '낮음':
                return '#6BCB77';
            default:
                return '#FFFFFF';
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.header}>🕒 시간 관리 도구</Text>
            <Text style={styles.subHeader}>일정을 추가하고 타이머를 설정하세요!</Text>
            <View style={styles.inputContainer}>
                <Text style={styles.label}>할 일</Text>
                <TextInput
                    style={styles.input}
                    placeholder="할 일을 입력하세요"
                    value={task}
                    onChangeText={setTask}
                    onSubmitEditing={Keyboard.dismiss}
                    returnKeyType="done"
                />
                <Text style={styles.label}>예상 소요 시간 (분)</Text>
                <TextInput
                    style={styles.input}
                    placeholder="예: 30"
                    value={estimatedTime}
                    onChangeText={setEstimatedTime}
                    keyboardType="numeric"
                    onSubmitEditing={Keyboard.dismiss}
                    returnKeyType="done"
                />
            </View>

            <TouchableOpacity style={styles.button} onPress={addTask}>
                <Text style={styles.buttonText}>할 일 추가</Text>
            </TouchableOpacity>

            <View style={styles.taskContainer}>
                <Text style={styles.label}>할 일 목록(우선순위)</Text>
                <ScrollView style={styles.scrollableTaskList}>
                    {tasks.map((item, index) => (
                        <View key={index} style={[styles.taskItem, { backgroundColor: getPriorityColor(item.priority) }]}>
                            <Text style={styles.taskText}>{item.task} - 예상 시간: {item.estimatedTime}분</Text>
                            <View style={styles.priorityContainer}>
                                <TouchableOpacity onPress={() => setTaskPriority(index, '높음')}>
                                    <Text style={styles.priorityButtonText}>높음</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setTaskPriority(index, '중간')}>
                                    <Text style={styles.priorityButtonText}>중간</Text>
                                </TouchableOpacity>
                                <TouchableOpacity onPress={() => setTaskPriority(index, '낮음')}>
                                    <Text style={styles.priorityButtonText}>낮음</Text>
                                </TouchableOpacity>
                            </View>
                            {item.priority && <Text>우선순위: {item.priority}</Text>}
                        </View>
                    ))}
                </ScrollView>
            </View>

            <View style={styles.timerContainer}>
                <Text style={styles.timerText}>
                    {isTiming ? `남은 시간: ${Math.floor(timer / 60)}:${('0' + (timer % 60)).slice(-2)}` : '타이머가 설정되지 않았습니다.'}
                </Text>
                <TouchableOpacity style={styles.button} onPress={startTimer}>
                    <Text style={styles.buttonText}>타이머 시작</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.button} onPress={resetTimer}>
                    <Text style={styles.buttonText}>타이머 재설정</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#A7ABE7',
        padding: 1,
        paddingTop : 50
      },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 8,
    },
    subHeader: {
        fontSize: 16,
        color: '#000',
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
        marginBottom: 16,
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
        marginBottom: 12,
    },
    button: {
        backgroundColor: '#FFFFFF',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 50,
        alignItems: 'center',
        width: 115,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 2,
        elevation: 5,
        marginBottom: 16,
    },
    buttonText: {
        color: '#151515',
        fontSize: 16,
        fontWeight: 'bold',
    },
    taskContainer: {
        width: '90%',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.3,
        shadowRadius: 1.5,
        elevation: 5,
        marginBottom: 16,
        maxHeight: 180, // 목록 크기 제한
    },
    scrollableTaskList: {
        maxHeight: 170, // 스크롤 가능한 목록 크기 조정
    },
    taskItem: {
        marginBottom: 12,
        padding: 10,
        borderRadius: 5,
    },
    taskText: {
        fontSize: 16,
        color: '#333',
    },
    priorityContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginTop: 5,
    },
    priorityButtonText: {
        color: '#151515',
        fontSize: 14,
        marginBottom : 6,
        marginTop : -1,
    },
    timerContainer: {
        alignItems: 'center',
        marginVertical: 20,
    },
    timerText: {
        fontSize: 18,
        marginBottom: 10,
        marginTop : -20
    },
});

export default Time;
