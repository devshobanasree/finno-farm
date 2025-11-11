import { PayloadAction } from '@reduxjs/toolkit';
import { UserState, SetUserPayload } from '../../types';

export const setUserReducer = (state: UserState, action: PayloadAction<SetUserPayload>) => {
  state.username = action.payload.username;
  state.mobileNo = action.payload.mobileNo;
};
