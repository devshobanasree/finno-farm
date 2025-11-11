import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    redirectRoute: '/',
};

const redirectSlice = createSlice({
    name: 'redirectRoute',
    initialState,
    reducers: {
        setRoute: (state, action) => {
            return {
                ...state,
                redirectRoute: action.payload,
            };
        },
    },
});

export const {setRoute } = redirectSlice.actions;

export default redirectSlice.reducer;