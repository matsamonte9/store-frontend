import { appState } from "../../globals.js";

export async function fetchCurrentUser() {
  try {
    const { data } = await axios.get('https://store-backend-production-0bea.up.railway.app/api/v1/auth/current-user', {
      withCredentials: true
    });
    appState.currentUser = data.user;
    return true;
  } catch (err) {
    console.error('Failed to fetch current user:', err);
    appState.currentUser = null;
    
    if (!window.location.pathname.includes('login.html')) {
      window.location.href = '/login.html';
    }
    return false;
  }
}