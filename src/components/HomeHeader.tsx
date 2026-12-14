import { StyleSheet, Text, View } from 'react-native';
import { colors, globalStyles } from '@/styles/global';

export default function HomeHeader() {
    const currentDate = new Date().toLocaleDateString('de', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        timeZone: 'Europe/Berlin',
    });

    return (
        <View style={globalStyles.header}>
            <Text style={styles.date}>{currentDate}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    date: {
        fontSize: 14,
        color: colors.textSecondary,
        marginTop: 4,
        marginBottom: 30,
    },
});