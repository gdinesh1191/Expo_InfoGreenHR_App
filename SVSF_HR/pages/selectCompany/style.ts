import { scaleFont } from "@/constants/ScaleFont";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',

    },
    modalBackground: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    companyList: {
        marginTop: 30,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
        width: '100%',
        paddingHorizontal: 20,
    },
    title: {
        fontSize: scaleFont(20),
        fontWeight: 'bold',
        color: '#000'
    },
    companyItem: {
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 15,
        padding: 20,
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: '#fff',
        width: '45%',
        aspectRatio: 1,
        backgroundColor: "#f0fdf4",
        borderRadius: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,

    },
    btn: {
        backgroundColor: "#009333",
        width: 180,
        padding: 6,
        justifyContent: "center",
        alignSelf: "center",
        borderRadius: 12,
        marginTop: 30
    },
    arrowIcon: {
        width: 60,
        height: 60,
        resizeMode: 'contain',
    },
    arrowIcon2: {
        width: 70,
        height: 70,
        resizeMode: 'contain',
    },
    btnText: {
        textAlign: "center",
        color: "#fff",
        fontSize: scaleFont(20),
        fontFamily: "Poppins-Light",
    },
    companyText: {
        textAlign: "center",
        color: "#000000",
        fontSize: scaleFont(16),
        fontFamily: "Poppins-Light",
        fontWeight: "bold",
    },
});
