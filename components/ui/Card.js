import { Dimensions, StyleSheet, View } from "react-native";
import Colors from "../../constants/colors";

function Card({ children }) {
    return <View style={styles.card}>{children}</View>
}

export default Card;

const deviceWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
    card: {
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: deviceWidth < 380 ? 80 : 36,
        marginHorizontal: 24,
        borderRadius: 8,
        elevation: 4,   //it is for box shadow only applicable in android
        shadowColor: 'black',   //box shadow for ios
        shadowOffset: { width: 0, height: 2 },   //box shadow for ios
        shadowRadius: 6,    //box shadow for ios
        shadowOpacity: 0.25,    //box shadow for ios
        padding: 16,
        backgroundColor: Colors.primary800,
    },
});