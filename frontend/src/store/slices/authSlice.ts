import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AuthUser } from "@/types";

interface AuthState {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
}

const storedToken = localStorage.getItem("skillsphere_token");
const storedUserRaw = localStorage.getItem("skillsphere_user");

const initialState: AuthState = {
  user: storedUserRaw ? (JSON.parse(storedUserRaw) as AuthUser) : null,
  token: storedToken,
  isAuthenticated: Boolean(storedToken),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(
      state,
      action: PayloadAction<{ user: AuthUser; token: string }>
    ) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      localStorage.setItem("skillsphere_token", action.payload.token);
      localStorage.setItem("skillsphere_user", JSON.stringify(action.payload.user));
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem("skillsphere_token");
      localStorage.removeItem("skillsphere_user");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
