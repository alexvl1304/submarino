import { useContext, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { AppContext } from '../../context/Context';

export default function PlayScreen() {

    const { state, dispatch } = useContext(AppContext);

    const tablero: tile[] = Array.from({ length: state.anchoTablero * state.anchoTablero }, (_, i) => ({ id: i.toString(), x: getX(i), y: getY(i) }));

    const rastro: tile[] = [];

    function getX(num: number) {
        return num % state.anchoTablero;
    }

    function getY(num: number) {
        return Math.floor(num / state.anchoTablero);
    }

    interface tile {
        x: number,
        y: number,
    }

    return (
        <View>
            <FlatList
                data={
                    tablero
                }
                keyExtractor={item => `${item.x}, ${item.y}`}
                numColumns={state.anchoTablero}
                key={state.anchoTablero}
                renderItem={({ item }) => (
                    <TouchableOpacity style={styles.button}>
                        <Text style={styles.text}>0</Text>
                    </TouchableOpacity>
                )}
                contentContainerStyle={styles.container}
            />
        </View>
    );
}

function TileContent() {
    return (
        <Text>

        </Text>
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
        backgroundColor: '#7c7c7cff',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 0,
    },
    text: {
        color: 'white',
        fontWeight: 'bold',
    },
});
