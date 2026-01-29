import React, {useState,useEffect} from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView,Modal,SafeAreaView } from 'react-native';
import { Ionicons as Icon } from '@expo/vector-icons';

const recommendedData = [
  { title: '맞춤법 검사기 😖', description: '텍스트의 맞춤법을 검사합니다.', screen: 'Translator', color: '#FFBD1F', image: require('../../assets/AppIcon.jpg') },
  { title: '번역기(영어) 🔤', description: '영어 문장을 번역합니다.', screen: 'SpellChecker', color: '#74A5FF', image: require('../../assets/Asset 5.png') },
  { title: '사전-모르는 단어검색 📚', description: '모르는 단어의 의미를 찾습니다.', screen: 'Dictionary', color: '#FFC6E3', image: require('../../assets/Asset 4.png') },
  { title: '글 요약하기 ✒️', description: '긴 글을 간단하게 요약합니다.', screen: 'Summary', color: '#E6E6FA', image: require('../../assets/Asset 3.png') },
  { title: '비슷한 문장 변환기 🔄️', description: '비슷한 문장으로 변환합니다.', screen: 'TextTransformation', color: '#FFDAB9', image: require('../../assets/Asset 5.png') },
];

const creationData = [ //창작
  { title: '🎉깜짝 이벤트', description: '엔터가 준비한 깜짝이벤트🥳🥳🥳', screen: 'SelfDevelopment', color: '#8AD4FF', image: require('../../assets/Asset 5.png') },
  { title: '나만의 소설만들기 📝', description: '나만의 소설을 만들어보세요.', screen: 'Story', color: '#FFF612',textColor: '#15202B', image: require('../../assets/Asset 1.png')},
  { title: '가사 생성하기 🎼', description: '나만의 가사를 만들어보세요.', screen: 'Lyrics', color: '#105BFF',textColor: 'white',image: require('../../assets/Asset 5.png')},
  { title: '피아노 멜로디 만들기 🎹', description: '멜로디를 만들어보세요.', screen: 'Piano', color: '#DDA0DD',textColor: '#15202B',image: require('../../assets/Asset 4.png')},
  { title: '애칭/별명 만들기 🐽', description: '애칭/별명을 만들어보세요.', screen: 'SecondName', color: '#5F0030',textColor: 'white',image: require('../../assets/Asset 3.png')},
  { title: '인스타아이디 만들기 ⭐', description: '인스타 아이디를 만들어보세요.', screen: 'Instagram_ID', color: '#00700C',textColor: 'white',image: require('../../assets/Asset 2.png')},
  { title: '대본 만들기 📖', description: '대본을 만들어보세요.', screen: 'Scenario', color: '#9D0005',textColor: 'white',image: require('../../assets/Asset 6.png')},
  { title: '시 만들기 ✍️', description: '시를 만들어보세요.', screen: 'Poem', color: '#FF930A',textColor: 'white',image: require('../../assets/Asset 7.png')},
];

const entertainmentData = [ //엔터테인먼트
  { title: '드라마 추천 👀', description: '원하는 드라마를 찾아보세요.', screen: 'DramaRecom',color:'#00007B',textColor: '#15202B', image: require('../../assets/Asset 3.png')},
  { title: '영화 추천 👀', description: '원하는 영화를 찾아보세요.', screen: 'MovieRecom',color:'#BF0000',textColor: '#15202B', image: require('../../assets/Asset 2.png')},
  { title: '심리테스트 🔮', description: '심리를 테스트해보세요.', screen: 'Simtest',color:'#FF6FD3',textColor: '#15202B', image: require('../../assets/Asset 5.png')},
  { title: '게임 추천 🎮', description: '원하는 느낌의 게임을 추천받아보세요.', screen: 'Tarot',color:'#15202B',textColor: '#15202B', image: require('../../assets/Asset 6.png')},
];

const lifestyleData = [ //라이프스타일
  { title: '오늘의 운세 🍀', description: '오늘의 운세를 확인해보세요.', screen: 'Today_Fortune', color: '#8BD361', image: require('../../assets/Asset 4.png')},
  { title: '꿈해몽 🌜', description: '꿈을 해석해보세요.', screen: 'Dream', color: '#FFBBA7', image: require('../../assets/Asset 7.png') },
  { title: '사주풀이 ✏️', description: '사주풀이를 해보세요.', screen: 'Saju', color: '#00D4B6', image: require('../../assets/Asset 6.png') },    
  { title: '취미추천 🎶', description: '새로운 취미를 찾아보세요.', screen: 'Favorite', color: '#FFD35F',textColor: '#15202B', image: require('../../assets/Asset 3.png') },
  
  { title: '식사추천 🍽️', description: '오늘의 식사를 추천합니다.', screen: 'Food', color: '#FAEBD7', image: require('../../assets/Asset 2.png') },
  { title: '옷 추천(가게) 👔', description: '원하는 느낌의 옷가게를 추천합니다.', screen: 'Clothing_Store', color: '#FFF874', image: require('../../assets/Asset 1.png') },
  { title: '여행 플래너🛬', description: '여행지와 날짜를 작성해보세요.', screen: 'Travel_Plan',color: '#89FFC7', image: require('../../assets/Asset 3.png') },
 
];

const documentData = [ //문서
  { title: '옳은 문장 변환기 😖', description: '틀린 문장을 옳은 문장으로 변환합니다.', screen: 'Translator', color: '#FF774A', image: require('../../assets/Asset 5.png') },
  { title: '번역기(영어) 🔤', description: '영어 문장을 번역합니다.', screen: 'SpellChecker', color: '#74A5FF', image: require('../../assets/Asset 6.png') },
  { title: '사전-모르는 단어검색 📚', description: '모르는 단어의 의미를 찾습니다.', screen: 'Dictionary', color: '#FFC6E3', image: require('../../assets/Asset 4.png') },
  { title: '글 요약하기 ✒️', description: '긴 글을 간단하게 요약합니다.', screen: 'Summary', color: '#FF29B5', image: require('../../assets/Asset 3.png')},
  { title: '비슷한 문장 변환기 🔄️', description: '비슷한 문장으로 변환합니다.', screen: 'TextTransformation', color: '#FFDAB9',textColor: '#15202B', image: require('../../assets/Asset 1.png')},
];

const exData = [ //도구/기타
  { title: '음악 추천도구 🎼', description: '상황에 맞는 음악을 추천받아보세요.', screen: 'Music', color: '#FFEBE7', image: require('../../assets/Asset 1.png') },
  { title: '칼로리 계산기 📊', description: '오늘 먹은 음식의 칼로리를 계산합니다.', screen: 'Calorie', color: '#C9FFD9', image: require('../../assets/Asset 3.png') },
  { title: '시간 관리도구 🕒', description: '우선순위로 타이머를 설정하세요.', screen: 'Time', color: '#A7ABE7', image: require('../../assets/Asset 6.png') },
  { title: '독서 추천도구 📚', description: '독서를 기록하고 추천받아보세요.', screen: 'BookRecommendation', color: '#FAF0E6', image: require('../../assets/Asset 7.png') },
];
const personalData = [ //MBTI/성격
  { title: 'Mbti T/F 🩷', description: '엠비티아이 T/F 확인해보세요.', screen: 'MBTI_T_F', color: '#C96FD9' ,textColor: 'white',image: require('../../assets/Asset 7.png') },
  { title: 'Mbti N/S 💛', description: '엠비티아이 N/S 확인해보세요.', screen: 'MBTI_N_S', color: '#FFBD6A', image: require('../../assets/Asset 4.png') },
  { title: '혈액형 궁합 🩸', description: '혈액형 궁합을 확인해보세요.', screen: 'BloodType', color: '#FAFF8A', image: require('../../assets/Asset 5.png') },
  { title: 'MBTI별 책 추천 📕', description: '엠비티아이별 책을 추천합니다.', screen: 'Love', color: '#9BFFA5', image: require('../../assets/Asset 6.png') },
];

const HomeScreen = ({ navigation, route }) => {
  const { selectedButton,email} = route.params || {}; // 전달된 파라미터 받기
  const [updatedRecommendedData, setUpdatedRecommendedData] = useState(recommendedData); // 상태로 관리
  const [modalVisible, setModalVisible] = React.useState(false);

  const openPersonInfo = () => {
    setModalVisible(true);  // 모달 열기
  };

  const closePersonInfo = () => {
    setModalVisible(false);  // 모달 닫기
  };

  const closePersonInfoAndLogout = () => {
    closePersonInfo(); // 모달 닫기
    navigation. navigate("Login"); // 로그인 화면으로 이동
  };

  const imageMapping = {
    /*창작*/
    '나만의 소설만들기 📝': require('../../assets/image18.jpg'),
    '가사 생성하기 🎼': require('../../assets/image13.jpg'),
    '피아노 멜로디 만들기 🎹': require('../../assets/image14.jpg'),
    '애칭/별명 만들기 🐽': require('../../assets/image11.jpg'),
    '인스타아이디 만들기 ⭐': require('../../assets/image12.jpg'),
    '대본 만들기 📖': require('../../assets/image16.jpg'),
    '시 만들기 ✍️': require('../../assets/image15.jpg'),
    /*엔터테인먼트*/
    '드라마 추천 👀': require('../../assets/image16.jpg'),
    '영화 추천 👀': require('../../assets/image11.jpg'),
    '심리테스트 🔮': require('../../assets/image12.jpg'),
    '게임 추천 🎮': require('../../assets/image18.jpg'),
    /*라이프스타일*/
    '오늘의 운세 🍀': require('../../assets/image14.jpg'),
    '꿈해몽 🌜': require('../../assets/image12.jpg'),
    '사주풀이 ✏️': require('../../assets/image15.jpg'),
    '취미추천 🎶': require('../../assets/image13.jpg'),
    '🎉깜짝 이벤트': require('../../assets/image15.jpg'),
    '식사추천 🍽️': require('../../assets/image17.jpg'),
    '옷 추천(가게) 👔': require('../../assets/image9.jpg'),
    '여행 플래너🛬': require('../../assets/image4.jpg'),
    /*문서*/
    '옳은 문장 변환기 😖': require('../../assets/image14.jpg'),
    '번역기(영어) 🔤': require('../../assets/image17.jpg'),
    '사전-모르는 단어검색 📚': require('../../assets/image18.jpg'),
    '글 요약하기 ✒️': require('../../assets/image16.jpg'),
    '비슷한 문장 변환기 🔄️': require('../../assets/image15.jpg'),
    /*도구/기타*/
    '음악 추천도구 🎼': require('../../assets/image13.jpg'),
    '칼로리 계산기 📊': require('../../assets/image11.jpg'),
    '시간 관리도구 🕒': require('../../assets/image12.jpg'),
    '독서 추천도구 📚': require('../../assets/image4.jpg'),
    /*mbti/성격*/
    'Mbti T/F 🩷': require('../../assets/image17.jpg'),
    'Mbti N/S 💛': require('../../assets/image9.jpg'),
    '혈액형 궁합 🩸': require('../../assets/image13.jpg'),
    'MBTI별 책 추천 📕': require('../../assets/image11.jpg'),
  };
  
  useEffect(() => {
    let newRecommendedData = recommendedData;
  
    if (selectedButton === '창작') {
      newRecommendedData = creationData;
    } else if (selectedButton === '라이프스타일') {
      newRecommendedData = lifestyleData;
    } else if (selectedButton === '문서') {
      newRecommendedData = documentData;
    } else if (selectedButton === '도구/기타') {
      newRecommendedData = exData;
    } else if (selectedButton === '엔터테인먼트') {
      newRecommendedData = entertainmentData;
    } else if (selectedButton === 'MBTI/성격') {
      newRecommendedData = personalData;
    }
  
    const updatedDataWithImages = newRecommendedData.map(item => {
      const newImage = imageMapping[item.title] || item.image; // 매핑된 이미지 또는 기존 이미지
      return { ...item, image: newImage };
    });
  
    setUpdatedRecommendedData(updatedDataWithImages);
  }, [selectedButton]);
  
// 홈 스크린에서 모든 버튼 데이터 통합
const allButtons = [
  ...recommendedData,
  ...creationData,
  ...entertainmentData,
  ...lifestyleData,
  ...documentData,
  ...exData,
  ...personalData,
];

return (
  <SafeAreaView style={styles.container}>
    {/* 상단 헤더 */}
    <View style={styles.headerContainer}>
      <Image source={require('../../assets/AppIcon.jpg')} style={styles.profileImage} />
      <Text style={styles.homeText}>Home</Text>
      <TouchableOpacity style={styles.infoButton} onPress={openPersonInfo}>
        <Icon name="person" size={24} color="#15202B" />
      </TouchableOpacity>
    </View>

    {/* 세로스크롤 */}
    <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
      {/* Recommended 텍스트 */}
      <Text style={styles.recommendedText}>Recommended</Text>

      {/* 카드 형식 버튼 추가 (가로 슬라이드) */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardContainer}>
        {updatedRecommendedData.map((button, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.recommendedCard, { backgroundColor: button.color }]}
            onPress={() => navigation.navigate(button.screen)}
          >
            <Image source={button.image} style={styles.cardImage} />
            <View style={styles.cardBottom}>
              {/* cardBottom 안에 텍스트 추가 */}
              <View style={styles.cardContent}>
              <Text style={styles.recommendedCardTitle}>{button.title}</Text>
              <Text style={styles.recommendedCardDescription}>{button.description}</Text>
            </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

        {/* 창작 텍스트 추가 */}
        <Text style={styles.creationText}>창작</Text>

        {/* 창작 카드 형식 버튼 추가 (가로 슬라이드) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardContainer}>
          {creationData.map((button, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.creationCard, { backgroundColor: button.color }]}
              onPress={() => navigation.navigate(button.screen)}
            >
              {/* 이미지 추가 */}
              <Image source={button.image} style={styles.imageStyle} />
              <Text style={[styles.cardTitle, {color: button.textColor}]}>{button.title}</Text>
              <Text style={[styles.cardDescription, {color: button.textColor}]}>{button.description}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* 엔터테인먼트 텍스트 추가 */}
        <Text style={styles.entertainmentText}>엔터테인먼트</Text>

        {/* 엔터테인먼트 카드 형식 버튼 추가 (가로 슬라이드) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardContainer}>
          {entertainmentData.map((button, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.creationCard, { backgroundColor: button.color }]}
              onPress={() => navigation.navigate(button.screen)}
            >
              {/* 이미지 추가 */}
              <Image source={button.image} style={styles.imageStyle} />
              <Text style={styles.cardTitle}>{button.title}</Text>
              <Text style={styles.cardDescription}>{button.description}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* 라이프스타일 텍스트 추가 */}
        <Text style={styles.entertainmentText}>라이프스타일</Text>

        {/* 라이프스타일 카드 형식 버튼 추가 (가로 슬라이드) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardContainer}>
          {lifestyleData.map((button, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.creationCard, { backgroundColor: button.color }]}
              onPress={() => navigation.navigate(button.screen)}
            >
              {/* 이미지 추가 */}
              <Image source={button.image} style={styles.imageStyle} />
              <Text style={[styles.cardTitle, {color: button.textColor}]}>{button.title}</Text>
              <Text style={[styles.cardDescription, {color: button.textColor}]}>{button.description}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* 문서 텍스트 추가 */}
        <Text style={styles.entertainmentText}>문서</Text>

        {/* 문서 카드 형식 버튼 추가 (가로 슬라이드) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardContainer}>
          {documentData.map((button, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.creationCard, { backgroundColor: button.color }]}
              onPress={() => navigation.navigate(button.screen)}
            >
              {/* 이미지 추가 */}
              <Image source={button.image} style={styles.imageStyle} />
              <Text style={[styles.cardTitle, {color: button.textColor}]}>{button.title}</Text>
              <Text style={[styles.cardDescription, {color: button.textColor}]}>{button.description}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* 도구/기타 텍스트 추가 */}
        <Text style={styles.entertainmentText}>도구/기타</Text>

        {/* 도구/기타 카드 형식 버튼 추가 (가로 슬라이드) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardContainer}>
          {exData.map((button, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.creationCard, { backgroundColor: button.color }]}
              onPress={() => navigation.navigate(button.screen)}
            >
              {/* 이미지 추가 */}
              <Image source={button.image} style={styles.imageStyle} />
              <Text style={[styles.cardTitle, {color: button.textColor}]}>{button.title}</Text>
              <Text style={[styles.cardDescription, {color: button.textColor}]}>{button.description}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* mbti 텍스트 추가 */}
        <Text style={styles.entertainmentText}>Mbti/성격</Text>

        {/* mbti 카드 형식 버튼 추가 (가로 슬라이드) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardContainer}>
          {personalData.map((button, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.creationCard, { backgroundColor: button.color }]}
              onPress={() => navigation.navigate(button.screen)}
            >
              {/* 이미지 추가 */}
              <Image source={button.image} style={styles.imageStyle} />
              <Text style={[styles.cardTitle, {color: button.textColor}]}>{button.title}</Text>
              <Text style={[styles.cardDescription, {color: button.textColor}]}>{button.description}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>

      {/* 모달창 */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={closePersonInfo}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>사용자 정보</Text>
            <Text style={styles.modalText}>Email : {email}</Text>
            <TouchableOpacity onPress={closePersonInfoAndLogout}>
            <Text style={styles.logoutText}>로그아웃</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={closePersonInfo} style={styles.closeButton}>
              <Text style={styles.buttonText}>Close</Text>
            </TouchableOpacity>
            
          </View>
        </View>
      </Modal>

      {/* 하단 버튼 바 추가 (스크롤 뷰 외부에 위치) */}
      <View style={styles.bottomBar}>
      <TouchableOpacity style={styles.circleButton}>
        <Icon name="home" size={27} color="#15202B" />
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.circleButton} 
        onPress={() => navigation.navigate('Search', { allButtons })} // 모든 버튼 데이터 전달
      >
        <Icon name="search" size={27} color="#15202B" />
      </TouchableOpacity>


            
      </View>
    </SafeAreaView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 0,
    backgroundColor: '#fff', // 앱 전체 배경을 흰색으로 설정
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical :10, // 헤더를 조금 아래로 내리기
    backgroundColor: '#fff', // 헤더 배경색을 흰색으로 설정
    marginTop:0,
  },
  profileImage: {
    width: 35,
    height: 35,
    borderRadius: 20, // 동그란 모양으로 만들기
  },
  homeText: {
    flex: 1, // 중앙 정렬을 위해 flex 사용
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center', // 텍스트를 중앙 정렬
    fontSize: 20,
    fontWeight: 'bold',
    color: '#030303', // 글씨 색상 검정
    marginRight: 10, 
    left:3
  },
  recommendedText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#030303', // 글씨 색상 검정
    paddingHorizontal: 20, // 좌우 패딩 추가
    marginTop: 10, // 헤더와 간격을 좁히기 위해 음수 마진 추가
    marginBottom : 5
  },
  cardContainer: {
    padding: 12, // 카드 컨테이너에 패딩 추가
  },
  recommendedCard: {
    borderRadius: 20,
    marginRight: 10,
    width: 215,
    height: 280,
    overflow: 'hidden', // 이미지가 카드의 경계를 넘지 않도록 설정
  },
  cardImage: {
    width: '100%', // 카드 너비에 맞춤
    height: 185, // 이미지 높이 조정
    borderRadius: 5, // 이미지 모서리 둥글게
    marginBottom: 20, // 이미지와 텍스트 간의 간격
  },
  creationCard: {
    borderRadius: 40,
    padding: 20,
    marginRight: 5, // 카드 간격 조정
    width: 145, // 창작 카드의 너비 조정
    height: 190, // 창작 카드의 높이 조정
    marginBottom : 0
  },
  cardContent: {
    flex: 1,
    paddingTop : 15,
    left : 12
 // 카드 내용이 하단 색상보다 위에 보이도록 설정
  },
  cardBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '36%', // 카드 하단 높이 설정
    backgroundColor: '#F7F8FC', // 하단 색상 설정
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  recommendedCardTitle: {
    fontSize: 20, // 제목 글씨 크기 증가
    fontWeight: 'bold',
    color: '#15202B', // 제목 색상 변경 (원하는 색상으로 수정 가능)
    marginBottom: 8,
  },
  recommendedCardDescription: {
    fontSize: 13, // 설명 글씨 크기 증가
    color: '#15202B', // 설명 색상 변경 (원하는 색상으로 수정 가능)
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff', // 카드 제목 색상
    marginBottom : 10
  },
  cardDescription: {
    fontSize: 12.5,
    color: '#fff', // 카드 설명 색상
  },
  creationText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#030303', // 글씨 색상 검정
    paddingHorizontal: 20, // 좌우 패딩 추가
    marginTop: 10, // 카드와의 간격 조정
    marginBottom : 10
  },
  entertainmentText: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#030303', // 글씨 색상 검정
    paddingHorizontal: 20, // 좌우 패딩 추가
    marginTop: 10, // 이전 섹션과의 간격 조정
    marginBottom: 10,
  },
  bottomBar: {
    position: 'absolute', // 하단 바를 절대 위치로 설정
    bottom: 75,
    left: 9,
    right: 7,
    flexDirection: 'row',
    justifyContent: 'center', // 가운데 정렬
    alignItems: 'center',
    height:110,
    backgroundColor: 'transparent', // 배경색 제거
    paddingVertical: 10, // 패딩 추가
  },
  circleButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F7F8FC', // 배경색 추가
    borderWidth: 2, // 테두리 추가
    borderColor: '#F7F8FC', // 테두리 색상 설정
    elevation: 0,
    marginHorizontal: 94, // 버튼 간격 조정
  },

  imageStyle: {
    width: 52,  // 적절한 너비로 설정
    height: 52, // 적절한 높이로 설정
    resizeMode: 'contain', // 이미지 비율 유지하며 축소
    marginBottom: 10, // 제목과 간격 추가
  },
  infoButton: {
    marginLeft: 'auto', // 오른쪽 끝으로 밀기
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: 300,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 20,
    alignItems: "center",
  },
  modalTitle : {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,

  },
  modalText: {
    fontSize: 18,
    marginBottom: 15,
  },
  closeButton: {
    marginTop: 5,
    backgroundColor: "#333",
    padding: 10,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  logoutText: {
    fontSize: 14,
    color: 'gray',
    textDecorationLine: 'underline', // 밑줄 추가
    marginBottom : 15
  },
});

export default HomeScreen;
