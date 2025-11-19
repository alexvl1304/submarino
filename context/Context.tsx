import { create } from 'zustand'
import { Tablero } from '../src/tablero/Tablero'
import Coords from '../src/tablero/Coords'
import { ConfigTablero } from '../src/config/config'

type ContextTablero = {
    tablero: Tablero,
    init: (config: ConfigTablero) => void,
    disparar: (coords: Coords) => boolean,
}

const useTablero = create<ContextTablero>()((set) => ({
    tablero: new Tablero,
    init: (config) => set((state) => {
        state.tablero.init(config);
        return {};
    }),
    disparar: (coords) => set((state) => {
        state.tablero.init(config);
        return {};
    }),
}))

export default useTablero;


// import React, { createContext, ReactNode, useReducer } from 'react'
// import { Tablero } from '../src/tablero/Tablero';

// type State = {
//     tablero: Tablero
// };

// export enum Actions { "initTablero", "disparar" }

// export type Action = { type: Actions; payload: String }

// const initialState: State = {
//     tablero: new Tablero()
// };

// function reducer(state: State, action: Action): State {
//     switch (action.type) {
//         case Actions.initTablero: {
//             const config = action.payload.split(",");
//             state.tablero.init({ size: parseInt(config[0]) ?? 5, trail: parseInt(config[1]) ?? 5, revealedShots: parseInt(config[2]) ?? 5 });
//             return {...state};
//         }
//         case Actions.disparar:
//             state.tablero.disparar(action.payload);
//             return {...state};
//         default:
//             return state;
//     }
// }

// type AppContextProps = {
//     state: State;
//     dispatch: React.Dispatch<Action>;
// };

// export const AppContext = createContext<AppContextProps>({
//     state: initialState,
//     dispatch: () => null,
// });

// export const AppProvider = ({ children }: { children: ReactNode }) => {
//     const [state, dispatch] = useReducer(reducer, initialState);

//     return (
//         <AppContext.Provider value={{ state, dispatch }}>
//             {children}
//         </AppContext.Provider>
//     );
// };
