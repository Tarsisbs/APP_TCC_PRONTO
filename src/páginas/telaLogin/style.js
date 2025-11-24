import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        width: '100%'
    },

    container_login: {
        padding: '20px',
        marginTop: 200
    },

    background: {
        marginTop: -70,
        width: '100%',
        height: '100%'
    },

    title: {
        fontSize: 58,
        marginBottom: 20,
        textAlign: 'center',
        fontWeight: 'bold',
    },

    input: {
        borderWidth: 1,
        padding: 20,
        marginBottom: 12,
        borderRadius: 50,
        fontSize: 16
    },

    button: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#9a0101',
        borderRadius: 50,
        width: '100%',
        height: '17%',
        marginBottom: 15
    },

    buttonCriar: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        borderRadius: 50,
        width: '40%',
        height: '100%',
        marginBottom: 15
    },

    textoCriar1: {
        textAlign: 'center',
        fontSize: 17
    },

    textoCriar2: {
        color: '#9a0101',
        textAlign: 'center',
        fontSize: 17,
        width: 140
    },

    texto: {
        color: 'white',
        textAlign: 'center',
        fontSize: 17
    },

    criarConta: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'center',
        gap: 10
    },
});

export default styles;