// import logo from './logo.svg';
import "./App.css";
import StudentCard from "./components/features/StudentCard";
import WithGreeting from "./components/features/WithGreeting";
import User from "./components/features/user";
import Button from "./components/features/button";
import Counter from "./components/features/counter";
import Effect from "./components/features/effect";
import UserEx from "./components/features/userex";

const EnhancedStudentCard = WithGreeting(StudentCard);

function App() {
  function submit(event) {
    event.preventDefault();
    alert("Form submitted!");
  }

  const details = {
    name: "Andre",
    email: "andre@example.com",
  };
  return (
    <div>
      <UserEx />
      <Effect />
      <Counter />
      <EnhancedStudentCard />
      <StudentCard name="Andre" category="Computer Science" age={20} />

      <User {...details} />
      <Button primary={true} /> 

      <form onSubmit={submit}>
        <input type="text" placeholder="Enter your name" />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
