import { useContext, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Actions, AppContext } from '../../context/Context';
import Slider from '@react-native-community/slider';

export default function SettingsScreen() {

    const { state, dispatch } = useContext(AppContext);
    const [tamano, onChangeTamano] = useState(state.anchoTablero);

    return (
        <View style={styles.view}>
            <Text style={styles.text}>
                Tamaño del tablero:
            </Text>
            <View style={styles.row}>
                <Slider
                    style={styles.deslizador}
                    minimumValue={2}
                    maximumValue={10}
                    step={1}
                    value={tamano}
                    onValueChange={(value) => onChangeTamano(value)}
                    minimumTrackTintColor="#0a84ff"
                    maximumTrackTintColor="#aaa"
                    thumbTintColor="#0a84ff"
                />
                <Text style={{ fontSize: 18 }}>{
                    tamano + " casillas"
                }</Text>
                {/* <Button
                    title="Aplicar"
                    onPress={() => dispatch({
                        type: Actions.setAncho,
                        payload: tamano.toString()
                    })}
                ></Button> */}
                <TouchableOpacity style={[styles.button, { backgroundColor: (tamano == state.anchoTablero) ? "#b6b6b6ff" : "#378de2ff" }]}
                    onPress={() => dispatch({
                        type: Actions.setAncho,
                        payload: tamano.toString()
                    })}>
                    <Text style={{ fontSize: 18 }}>Aplicar</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    deslizador: {
        width: "75%"
    },
    view: {
        paddingTop: 20,
    },
    row: {
        paddingTop: 20,
        alignItems: "center",
    },
    text: {
        fontSize: 18,
        marginLeft: 15
    },
    button: {
        marginTop: 10,
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 5,
        backgroundColor: "#378de2ff",
    },
});
