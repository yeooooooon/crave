import React from 'react'; // 한 번만 선언합니다.
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Loginscreen from './src/screens/LoginScreen';
import SignupScreen from './src/screens/SignupScreen';
import HomeScreen from './src/screens/HomeScreen';
import SpellCheckerScreen from './src/screens/SpellCheckerScreen';
import TranslatorScreen from './src/screens/TranslatorScreen';
import DictionaryScreen from './src/screens/DictionaryScreen';
import SummaryScreen from './src/screens/SummaryScreen';
import TextTransformation from './src/screens/TextTransformation';
import Lyrics from './src/screens/Lyrics';
import TarotScreen from './src/screens/TarotScreen';
import Story from './src/screens/Story';
import StartScreen from './src/screens/StartScreen';
import Today_Fortune from './src/screens/Today_Fortune';
import Calorie from './src/screens/Calorie';
import Travel_Plan from './src/screens/Travel_Plan';
import Dream from './src/screens/Dream';
import Instagram_ID from './src/screens/Instagram_ID';
import Clothing_Store from './src/screens/Clothing_Store';
import Favorite from './src/screens/Favorite';
import SelfDevelopment from './src/screens/SelfDevelopment';
import DramaRecom from './src/screens/DramaRecom';
import MovieRecom from './src/screens/MovieRecom.js';
import MBTI_T_F from './src/screens/MBTI_T_F';
import SelectScreen from './src/screens/SelectScreen';
import Piano from './src/screens/Piano';
import SecondName from './src/screens/SecondName';
import ScenarioScreen from './src/screens/ScenarioScreen';
import Poem from './src/screens/Poem';
import MBTI_N_S from './src/screens/MBTI_N_S';
import BloodType from './src/screens/BloodType';
import Love from './src/screens/Love';
import BookRecommendation from './src/screens/BookRecommendation';
import Music from './src/screens/Music';
import Time from './src/screens/Time';
import Saju from './src/screens/Saju';
import Food from './src/screens/Food';
import Simtest from './src/screens/Simtest';
import Search from './src/screens/Search';




const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Start" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Start" component={StartScreen} />
        <Stack.Screen name="Select" component={SelectScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="SpellChecker" component={SpellCheckerScreen} />
        <Stack.Screen name="Translator" component={TranslatorScreen} />
        <Stack.Screen name="Dictionary" component={DictionaryScreen} />
        <Stack.Screen name="Story" component={Story} />
        <Stack.Screen name="Summary" component={SummaryScreen} />
        <Stack.Screen name="TextTransformation" component={TextTransformation} />
        <Stack.Screen name="Lyrics" component={Lyrics} />
        <Stack.Screen name="Tarot" component={TarotScreen} />
        <Stack.Screen name="Today_Fortune" component={Today_Fortune} />
        <Stack.Screen name="Calorie" component={Calorie} />
        <Stack.Screen name="Travel_Plan" component={Travel_Plan} />
        <Stack.Screen name="Dream" component={Dream} />
        <Stack.Screen name="Instagram_ID" component={Instagram_ID} />
        <Stack.Screen name="Clothing_Store" component={Clothing_Store} />
        <Stack.Screen name="Favorite" component={Favorite} />
        <Stack.Screen name="SelfDevelopment" component={SelfDevelopment} />
        <Stack.Screen name="DramaRecom" component={DramaRecom} />
        <Stack.Screen name="MovieRecom" component={MovieRecom} />
        <Stack.Screen name="MBTI_T_F" component={MBTI_T_F} />
        <Stack.Screen name="MBTI_N_S" component={MBTI_N_S} />
        <Stack.Screen name="Piano" component={Piano} />
        <Stack.Screen name="SecondName" component={SecondName} />
        <Stack.Screen name="Scenario" component={ScenarioScreen} />
        <Stack.Screen name="Poem" component={Poem} />
        <Stack.Screen name="BloodType" component={BloodType} />
        <Stack.Screen name="Love" component={Love} />
        <Stack.Screen name="BookRecommendation" component={BookRecommendation} />
        <Stack.Screen name="Music" component={Music} />
        <Stack.Screen name="Time" component={Time} />
        <Stack.Screen name="Saju" component={Saju} />
        <Stack.Screen name="Food" component={Food} />
        <Stack.Screen name="Simtest" component={Simtest} />
        <Stack.Screen name="Search" component={Search} />
        <Stack.Screen name="Login" component={Loginscreen} />
        <Stack.Screen name="Signup" component={SignupScreen} />


      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
