import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import SplashScreen from './src/screens/SplashScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import VerifyScreen from './src/screens/VerifyScreen';
import ExamBlueprintScreen from './src/screens/ExamBlueprintScreen';
import AcademicRecordScreen from './src/screens/AcademicRecordScreen';
import FinalVerificationScreen from './src/screens/FinalVerificationScreen';
import HomeScreen from './src/screens/HomeScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import NotificationSettingsScreen from './src/screens/NotificationSettingsScreen';
import SideMenuScreen from './src/screens/SideMenuScreen';
import ScheduleScreen from './src/screens/ScheduleScreen';
import ExpertGuidanceScreen from './src/screens/ExpertGuidanceScreen';
import ChooseExpertScreen from './src/screens/ChooseExpertScreen';
import SelectSlotScreen from './src/screens/SelectSlotScreen';
import SessionDetailsScreen from './src/screens/SessionDetailsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import DailyChallengeScreen from './src/screens/DailyChallengeScreen';
import PerformanceAnalysisScreen from './src/screens/PerformanceAnalysisScreen';
import DetailedAnalysisScreen from './src/screens/DetailedAnalysisScreen';
import PracticeHubScreen from './src/screens/PracticeHubScreen';
import DailyStudyPlanScreen from './src/screens/DailyStudyPlanScreen';
import AdaptiveRoutineScreen from './src/screens/AdaptiveRoutineScreen';
import TodayCaseScreen from './src/screens/TodayCaseScreen';
import FlashCardDetailScreen from './src/screens/FlashCardDetailScreen';
import LiveSchedulesScreen from './src/screens/LiveSchedulesScreen';
import HelpSupportScreen from './src/screens/HelpSupportScreen';
import TermsPrivacyScreen from './src/screens/TermsPrivacyScreen';
import UpgradeMembershipScreen from './src/screens/UpgradeMembershipScreen';
import LiveSessionViewScreen from './src/screens/LiveSessionViewScreen';
import MockExamScreen from './src/screens/MockExamScreen';
import CustomTestsScreen from './src/screens/CustomTestsScreen';
import CustomPracticeTestScreen from './src/screens/CustomPracticeTestScreen';
import CustomMockTestScreen from './src/screens/CustomMockTestScreen';
import AICoreSyncScreen from './src/screens/AICoreSyncScreen';
import SubjectSelectionScreen from './src/screens/SubjectSelectionScreen';
import SubjectTopicsScreen from './src/screens/SubjectTopicsScreen';
import PYQPracticeScreen from './src/screens/PYQPracticeScreen';
import ImageBasedPracticeScreen from './src/screens/ImageBasedPracticeScreen';
import RandomPracticeScreen from './src/screens/RandomPracticeScreen';
import AICoreScreen from './src/screens/AICoreScreen';
import StudyTrackerScreen from './src/screens/StudyTrackerScreen';


const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="Verify" component={VerifyScreen} />
        <Stack.Screen name="ExamBlueprint" component={ExamBlueprintScreen} />
        <Stack.Screen name="AcademicRecord" component={AcademicRecordScreen} />
        <Stack.Screen name="FinalVerification" component={FinalVerificationScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="NotificationSettings" component={NotificationSettingsScreen} />
        <Stack.Screen name="SideMenu" component={SideMenuScreen} />
        <Stack.Screen name="Schedule" component={ScheduleScreen} />
        <Stack.Screen name="ExpertGuidance" component={ExpertGuidanceScreen} />
        <Stack.Screen name="ChooseExpert" component={ChooseExpertScreen} />
        <Stack.Screen name="SelectSlot" component={SelectSlotScreen} />
        <Stack.Screen name="SessionDetails" component={SessionDetailsScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="DailyChallenge" component={DailyChallengeScreen} />
        <Stack.Screen name="PerformanceAnalysis" component={PerformanceAnalysisScreen} />
        <Stack.Screen name="DetailedAnalysis" component={DetailedAnalysisScreen} />
        <Stack.Screen name="PracticeHub" component={PracticeHubScreen} />
        <Stack.Screen name="DailyStudyPlan" component={DailyStudyPlanScreen} />
        <Stack.Screen name="AdaptiveRoutine" component={AdaptiveRoutineScreen} />
        <Stack.Screen name="TodayCase" component={TodayCaseScreen} />
        <Stack.Screen name="FlashCardDetail" component={FlashCardDetailScreen} />
        <Stack.Screen name="LiveSchedules" component={LiveSchedulesScreen} />
        <Stack.Screen name="HelpSupport" component={HelpSupportScreen} />
        <Stack.Screen name="TermsPrivacy" component={TermsPrivacyScreen} />
        <Stack.Screen name="UpgradeMembership" component={UpgradeMembershipScreen} />
        <Stack.Screen name="LiveSessionView" component={LiveSessionViewScreen} />
        <Stack.Screen name="MockExam" component={MockExamScreen} />
        <Stack.Screen name="CustomTests" component={CustomTestsScreen} />
        <Stack.Screen name="CustomPracticeTest" component={CustomPracticeTestScreen} />
        <Stack.Screen name="CustomMockTest" component={CustomMockTestScreen} />
        <Stack.Screen name="AICoreSync" component={AICoreSyncScreen} />
        <Stack.Screen name="SubjectSelection" component={SubjectSelectionScreen} />
        <Stack.Screen name="SubjectTopics" component={SubjectTopicsScreen} />
        <Stack.Screen name="PYQPractice" component={PYQPracticeScreen} />
        <Stack.Screen name="ImageBasedPractice" component={ImageBasedPracticeScreen} />
        <Stack.Screen name="RandomPractice" component={RandomPracticeScreen} />
        <Stack.Screen name="AICore" component={AICoreScreen} />
        <Stack.Screen name="StudyTracker" component={StudyTrackerScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
