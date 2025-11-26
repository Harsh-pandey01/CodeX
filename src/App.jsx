import { Outlet } from "react-router";
import Header from "./component/Header";

function App() {
  return (
    <div className="h-fit min-h-screen text-text bg-secondry">
      <Header />
      <Outlet />
    </div>
  );
}

export default App;
