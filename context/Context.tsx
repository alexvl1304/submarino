import React, { createContext, ReactNode, useReducer } from 'react'

type State = {
    anchoTablero: number
};

export enum Actions { "setAncho" }

export type Action = { type: Actions; payload: String }

const initialState: State = {
    anchoTablero: 5
};

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case Actions.setAncho:
            return { ...state, anchoTablero: parseInt(action.payload.toString()) ?? 1 };
        default:
            return state;
    }
}

type AppContextProps = {
    state: State;
    dispatch: React.Dispatch<Action>;
};

export const AppContext = createContext<AppContextProps>({
    state: initialState,
    dispatch: () => null,
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <AppContext.Provider value={{ state, dispatch }}>
            {children}
        </AppContext.Provider>
    );
};
