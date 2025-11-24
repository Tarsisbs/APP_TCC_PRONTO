import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20
    },

    background: {
        marginTop: -70,
        width: '100%',
        height: '100%'
    },

    container_cadastro: {
        padding: '20px',
        marginTop: 300
    },

    title: {
        fontSize: 48,
        marginBottom: 20,
        textAlign: 'center',
        fontWeight: 'bold',
    },

    input: {
        borderWidth: 1,
        padding: 20,
        marginBottom: 12,
        borderRadius: 50,
        fontSize: 16,
    },

    irLogin: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'baseline',
        justifyContent: 'center'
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

    buttonLogin: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        borderRadius: 50,
        width: '40%',
        height: '100%',
        marginBottom: 15
    },

    textoLogin1: {
        textAlign: 'center',
        fontSize: 17
    },

    textoLogin2: {
        color: '#9a0101',
        textAlign: 'center',
        fontSize: 17
    },

    texto: {
        color: 'white',
        textAlign: 'center',
        fontSize: 17
    },
});

export default styles;