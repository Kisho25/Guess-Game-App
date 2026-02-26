import { View, Text, StyleSheet } from 'react-native';
import Colors from '../../constants/colors';
function NumberContainer({ children }) {
    return (
        <View style={styles.container}>
            <Text style={styles.numberText}>{children}</Text>
        </View>
    )
}

export default NumberContainer;

const styles = StyleSheet.create({
    container: {
        borderWidth: 4,
        borderColor: Colors.accent500,
        padding: 24,
        margin: 24,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        marginTop: 36
    },
    numberText: {
        fontSize: 36,
        // fontWeight: 'bold',
        color: Colors.accent500,
        fontFamily: 'open-sans-bold'
    }
});