import React, { useState, useEffect } from 'react';
import { View, TextInput, Text, FlatList, TouchableOpacity, StyleSheet, Keyboard, SafeAreaView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Ionicons as Icon } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SearchScreen = ({ navigation, route }) => {
  const { allButtons,email } = route.params;
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);

  // 최근 검색어 로드
  useEffect(() => {
    const loadRecentSearches = async () => {
      try {
        const storedSearches = await AsyncStorage.getItem('recentSearches');
        if (storedSearches) {
          setRecentSearches(JSON.parse(storedSearches));
        }
      } catch (error) {
        console.error("Failed to load recent searches", error);
      }
    };

    loadRecentSearches();
  }, []);

  // 검색어 변경 시 호출되는 함수
  const handleSearch = (text) => {
    setSearchTerm(text);
    if (text) {
      const filtered = allButtons.filter(item =>
        item.title.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredData(filtered);
    } else {
      setFilteredData([]);
    }
  };

  // 검색어를 AsyncStorage에 저장하는 함수
  const saveSearchTerm = async (term) => {
    try {
      const updatedSearches = [term, ...recentSearches.filter(search => search !== term)];
      if (updatedSearches.length > 4) updatedSearches.pop(); // 최대 5개로 제한
      setRecentSearches(updatedSearches);
      await AsyncStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
    } catch (error) {
      console.error("Failed to save search term", error);
    }
  };

  // 검색 결과 클릭 시 처리
  const handleItemPress = (item) => {
    saveSearchTerm(item.title); // 검색어 저장
    navigation.navigate(item.screen); // 해당 페이지로 이동
  };

  // 최근 검색어 클릭 시 처리
  const handleRecentSearchPress = (term) => {
    setSearchTerm(term);
    handleSearch(term); // 최근 검색어로 검색
  };

  // 검색 입력 후 제출
  const handleSubmitEditing = () => {
    if (searchTerm) {
      saveSearchTerm(searchTerm);
      const filtered = allButtons.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredData(filtered);
      Keyboard.dismiss(); // 키보드 닫기
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={30} color="#000" />
        </TouchableOpacity>
        <Text style={styles.searchText}>Search</Text>
      </View>

      <View style={styles.searchInputContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="검색어를 입력하세요."
          value={searchTerm}
          onChangeText={handleSearch}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={handleSubmitEditing}
        />
      </View>

      {filteredData.length > 0 ? (
        <FlatList
          data={filteredData}
          keyExtractor={(item, index) => `${item.title}-${index}`}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.itemContainer}
              onPress={() => handleItemPress(item)} // 클릭 시 해당 화면으로 이동
            >
              <Text style={styles.itemText}>{item.title}</Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <Text style={styles.noResultsText}>검색 결과가 없습니다.</Text>
      )}

      {/* 최근 검색어 표시 */}
      {recentSearches.length > 0 && (
        <>
          <Text style={styles.recentSearchesTitle}>최근 검색어</Text>
          <FlatList
            data={recentSearches}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.recentSearchItem} onPress={() => handleRecentSearchPress(item)}>
                <Text style={styles.recentSearchText}>{item}</Text>
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.recentSearchesContainer}
            showsVerticalScrollIndicator={false}
          />
        </>
      )}


    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    height: 60, // 고정된 높이 설정
    backgroundColor: '#fff',
    marginTop: 0, // marginTop을 0으로 설정하여 기기마다 불필요한 여백 제거
  },
  backButton: {
    position: 'absolute',
    left: 8,
    padding: 5,
  },
  searchText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#030303',
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 40,
    paddingHorizontal: 15,
    marginTop: 10, // 여백 조정
    marginBottom: 20,
    width: '90%',
    alignSelf: 'center',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
  },
  listContainer: {
    paddingBottom: 0,
  },
  itemContainer: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  itemText: {
    fontSize: 18,
  },
  noResultsText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginTop: 32,
    marginBottom: 32,
  },
  recentSearchesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    margin: 10,
    marginTop: 20,
  },
  recentSearchesContainer: {
    paddingBottom: 170,
    paddingTop: 10,
  },
  recentSearchItem: {
    padding: 13,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
  },
  recentSearchText: {
    fontSize: 16,
  },

});

export default SearchScreen;
