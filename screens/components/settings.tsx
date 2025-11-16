import { useContext, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Actions, AppContext } from '../../context/Context';
import Slider from '@react-native-community/slider';

export default function SettingsScreen() {

    const { state, dispatch } = useContext(AppContext);
    const [tamano, onChangeTamano] = useState(state.tablero.size);
    const [rastro, onChangeRastro] = useState(state.tablero.trail);
    const [disparos, onChangeDisparos] = useState(state.tablero.revealedShots)

    return (
        <View>
            <Text style={styles.text}>
                Tamaño del tablero:
            </Text>
            <View style={styles.row}>
                <Slider
                    style={styles.deslizador}
                    minimumValue={3}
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
            </View>
            <Text style={styles.text}>
                Rastro del submarino:
            </Text>
            <View style={styles.row}>
                <Slider
                    style={styles.deslizador}
                    minimumValue={1}
                    maximumValue={20}
                    step={1}
                    value={rastro}
                    onValueChange={(value) => onChangeRastro(value)}
                    minimumTrackTintColor="#0a84ff"
                    maximumTrackTintColor="#aaa"
                    thumbTintColor="#0a84ff"
                />
                <Text style={{ fontSize: 18 }}>{
                    rastro + " casillas"
                }</Text>
            </View>
            <Text style={styles.text}>
                Casillas reveladas por disparos:
            </Text>
            <View style={styles.row}>
                <Slider
                    style={styles.deslizador}
                    minimumValue={1}
                    maximumValue={10}
                    step={1}
                    value={disparos}
                    onValueChange={(value) => onChangeDisparos(value)}
                    minimumTrackTintColor="#0a84ff"
                    maximumTrackTintColor="#aaa"
                    thumbTintColor="#0a84ff"
                />
                <Text style={{ fontSize: 18 }}>{
                    disparos + " casillas"
                }</Text>
                <TouchableOpacity style={[styles.button, { backgroundColor: (tamano == state.tablero.size && rastro == state.tablero.trail && disparos == state.tablero.revealedShots) ? "#b6b6b6ff" : "#378de2ff" }]}
                    onPress={() => dispatch({
                        type: Actions.initTablero,
                        payload: `${tamano},${rastro},${disparos}`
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
    row: {
        paddingTop: 20,
        alignItems: "center",
    },
    text: {
        marginTop: 15,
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
