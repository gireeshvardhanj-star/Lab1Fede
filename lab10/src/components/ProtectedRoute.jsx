function ProtectedRoute({ isLoggedIn, children }) {

  if (!isLoggedIn) {
    return <h3>Please Login First</h3>;
  }

  return children;
}

export default ProtectedRoute;