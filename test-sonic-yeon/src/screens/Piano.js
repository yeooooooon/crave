import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';

const Piano = () => {
  const [melodyFeeling, setMelodyFeeling] = useState('');
  const [sheetMusic, setSheetMusic] = useState('');
  const [loading, setLoading] = useState(false);

  const generateSong = async () => {
    setLoading(true);
    setSheetMusic('');
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer REMOVED',
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'user',
              content: `Generate a 1-minute piano song based on the feeling: ${melodyFeeling}. Format the output as follows:

1-4 bars (A part)
Melody:
1 bar: C E G C
2 bar: D F A D
3 bar: E G B E
4 bar: F A C F
Chords:
1 bar: C (C E G)
2 bar: Dm (D F A)
3 bar: Em (E G B)
4 bar: F (F A C)

5-8 bars (B part)
Melody:
5 bar: G B D G
6 bar: A C E A
7 bar: B D F# B
8 bar: C E G C
Chords:
5 bar: G (G B D)
6 bar: Am (A C E)
7 bar: Bm (B D F#)
8 bar: C (C E G)

Provide the notes for each hand separately and clearly indicate the left and right hand.`
            }
          ],
        }),
      });

      const data = await response.json();
      setSheetMusic(data.choices[0].message.content);
    } catch (error) {
      console.error("Error generating song:", error);
      setSheetMusic("An error occurred while generating the song.");
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>피아노 멜로디 생성기</Text>
      <Text style={styles.subHeader}>원하는 멜로디의 느낌을 입력하세요.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>느낌 입력</Text>
        <TextInput
          style={styles.input}
          placeholder="예: 행복, 슬픔"
          placeholderTextColor="#BDBDBD"
          value={melodyFeeling}
          onChangeText={setMelodyFeeling}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={generateSong}>
      <Text style={styles.buttonText}>{loading ? '생성 중...' : '🎶 생성하기'}</Text>
      </TouchableOpacity>


      {sheetMusic ? (
        <View style={styles.resultContainer}>
          <Text style={styles.label}>생성된 악보:</Text>
          <ScrollView style={styles.sheetMusic}>
            <Text style={styles.sheetMusicText}>{sheetMusic}</Text>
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
    marginTop: 20,
  },
  sheetMusic: {
    maxHeight: 270,
  },
  sheetMusicText: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  },
});

export default Piano;
