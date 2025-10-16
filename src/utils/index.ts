export type DecodedToken = {
  userId: string;
  email: string;
  iat: number;
  exp: number;
};
export const getDecodedUserToken = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  const payload = token.split(".")[1];
  if (!payload) return null;

  try {
    const decoded = JSON.parse(atob(payload));
    return decoded as DecodedToken;
  } catch (err) {
    console.error("Invalid token", err);
    return null;
  }
};
