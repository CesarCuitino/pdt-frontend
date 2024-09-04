import { User } from "@/modules/usuarios/domain/User";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
}

enum TOKEN {
  ACCESS = "pdt_access_token",
  REFRESH = "pdt_refresh_token",
}

const name = "user";
const initialState: UserState = {
  user: null,
  accessToken: null,
  refreshToken: null,
};

const slice = createSlice({
  name,
  initialState,
  reducers: {
    updateUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
    },
    setTokens(
      state,
      action: PayloadAction<{ accessToken: string; refreshToken: string }>
    ) {
      const { accessToken, refreshToken } = action.payload;
      state.accessToken = accessToken;
      state.refreshToken = refreshToken;

      // Almacenar los tokens en localStorage
      localStorage.setItem(TOKEN.ACCESS, accessToken);
      localStorage.setItem(TOKEN.REFRESH, refreshToken);
    },
    clearTokens(state) {
      state.accessToken = null;
      state.refreshToken = null;

      // Limpiar los tokens de localStorage
      localStorage.removeItem(TOKEN.ACCESS);
      localStorage.removeItem(TOKEN.REFRESH);
    },
  },
});

// Action creators are generated for each case reducer function
export const userActions = slice.actions;
export const userReducer = slice.reducer;

export default userReducer;
