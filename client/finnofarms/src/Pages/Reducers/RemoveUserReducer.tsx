import { UserState } from '../../types';

export const removeUserReducer = (state: UserState) => {
  state.username = null;
  state.mobileNo = null;
};
