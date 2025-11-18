import { useContext } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Actions, AppContext } from '../../context/Context';

export default function PlayScreen() {

    const { state, dispatch } = useContext(AppContext);

    const tablero = Array.from({ length: state.tablero.size * state.tablero.size }, (_, i) => ({ id: i.toString(), x: getX(i), y: getY(i) }));

    function getX(num: number) {
        return num % state.tablero.size;
    }

    function getY(num: number) {
        return Math.floor(num / state.tablero.size);
    }

    return (
        <View>
            <FlatList
                data={
                    tablero
                }
                keyExtractor={item => item.id}
                numColumns={state.tablero.size}
                key={state.tablero.size}
                renderItem={({ item }) => (
                    <TouchableOpacity style={[styles.button,
                    { backgroundColor: (state.tablero.coordsEnDisparos(item)) ? "#378de2ff" : "#888888ff" }]}
                        onPress={() => {
                            if (!state.tablero.tableroFinalizado) {
                                dispatch({
                                    type: Actions.disparar,
                                    payload: `${item.x},${item.y}`
                                })
                            }
                        }}
                    >
                        <Text style={[styles.text, { fontSize: 30 - state.tablero.size }]}>
                            {(state.tablero.tableroFinalizado && state.tablero.coordsDeSubamrino(item)) ? "🚢" :
                                (!state.tablero.coordsEnDisparos(item)) ? "👆" :
                                    (!state.tablero.coordsEnRastro(item)) ? "" :
                                        state.tablero.coordsRastro.findIndex(c => c.x == item.x && c.y == item.y) + 1}
                        </Text>
                    </TouchableOpacity>
                )}
                contentContainerStyle={styles.container}
            />
            <TouchableOpacity style={[styles.restartButton, { backgroundColor: "#378de2ff" }]}
                onPress={() => dispatch({
                    type: Actions.initTablero,
                    payload: `${state.tablero.size},${state.tablero.trail},${state.tablero.revealedShots}`
                })}>
                <Text style={{ fontSize: 18 }}>Reiniciar Juego</Text>
            </TouchableOpacity>
            <Text style={[styles.centerText, {
                color: (state.tablero.tableroFinalizado) ?
                    "green" : "black"
            }]}>{(state.tablero.tableroFinalizado) ?
                `Has ganado con un total de ${state.tablero.totalDeDisparos} disparos` :
                `Total de disparos: ${state.tablero.totalDeDisparos}`}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    button: {
        flex: 1,
        margin: 1,
        aspectRatio: 1,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 0,
    },
    restartButton: {
        alignSelf: "center",
        width: "60%",
        height: 55,
        backgroundColor: "#378de2ff",
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 20
    },
    centerText: {
        alignSelf: "center",
        justifyContent: "center",
        alignItems: "center",
        marginTop: 20,
        fontSize: 20
    },
    text: {
        color: 'white',
        fontWeight: 'bold',
    },
});
