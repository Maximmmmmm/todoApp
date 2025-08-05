import { createBrowserRouter, RouterProvider } from "react-router"
import TaskPage from "./pages/TaskPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import SharedTaskPage from "./pages/SharedTaskPage";
import { Provider } from "react-redux";
import "./index.css"
import "./firebase"
import { store } from "./store";
import { useAuthCheck } from "./hooks/useAuth";


const router = createBrowserRouter([
  { path: "/", Component: TaskPage },
  { path: "/shared", Component: SharedTaskPage },
  { path: "/login", Component: LoginPage },
  { path: "/register", Component: RegisterPage },
]);

function App() {
  return <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
}

export default App;