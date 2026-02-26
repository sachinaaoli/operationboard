import RoleSwitcher from "./components/RoleSwitcher";
import SupervisorView from "./components/SupervisorView";
import OperatorView from "./components/OperatorView";
import { useRequests } from "./context/RequestContext";

function App() {
  const { role } = useRequests();

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <RoleSwitcher />
      {role === "SUPERVISOR" ? (
        <SupervisorView />
      ) : (
        <OperatorView />
      )}
    </div>
  );
}

export default App;