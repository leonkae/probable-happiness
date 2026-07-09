function WithGreeting(Component) {
  return function EnhancedComponent() {
    return (
      <>
        <h1>Welcome to React</h1>
        <Component />
      </>
    );
  };
}

export default WithGreeting
