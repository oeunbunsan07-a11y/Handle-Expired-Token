
import { jwtDecode, JwtPayload } from 'jwt-decode';

export const isTokenExpired = (token: string): boolean => {
    try {
        const decoded = jwtDecode<JwtPayload>(token);
        const currentTime = Date.now() / 1000;
        
        // If exp is missing, treat it as expired/invalid
        return decoded.exp ? decoded.exp < currentTime : true;
    } catch (error) {
        // If decoding fails, the token is invalid/expired
        return true; 
    }
}