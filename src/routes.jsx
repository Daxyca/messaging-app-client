import HomePage from "./pages/HomePage.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import LogoutPage from "./pages/LogoutPage.jsx";
import MessagesPage from "./pages/MessagesPage.jsx";
import ConversationPage from "./pages/ConversationPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";

const routes = [
  {
    path: "/",
    element: <HomePage />,
    errorElement: <ErrorPage />,
  },
  {
    path: "register",
    element: <RegisterPage />,
  },
  {
    path: "login",
    element: <LoginPage />,
  },
  {
    path: "logout",
    element: <LogoutPage />,
  },
  {
    path: "messages",
    element: <MessagesPage />,
  },
  {
    path: "messages/:userId",
    element: <ConversationPage />,
  },
  {
    path: "profile",
    element: <ProfilePage />,
  },
];

export default routes;
