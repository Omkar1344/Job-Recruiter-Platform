import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ user, allowedRoles, children }) => {
  if (!user) return <Navigate to="/login" />; // Not logged in
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" />; // Not allowed
  return children;
};

export default ProtectedRoute;
