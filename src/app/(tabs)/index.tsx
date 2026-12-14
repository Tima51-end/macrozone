import { globalStyles } from '@/styles/global';
import { ScrollView, Text } from 'react-native';
import MacroGrid from '@/components/MacroGrid';
import HomeHeader from '@/components/HomeHeader';
import RecentMeals from '@/components/RecentMeals';

export default function HomeScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>MacroZone</Text>
      <HomeHeader />
      <MacroGrid />
      <RecentMeals/>
    </ScrollView>
  );
}