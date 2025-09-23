import "../styles/Form.css";
import Page from "./Page.jsx";
import { useAuth } from "../AuthProvider.jsx";
import { useEffect } from "react";
import ErrorPage from "./ErrorPage.jsx";
import { useNavigate } from "react-router";

export default function LoginPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/");
    } else {
      logout();
    }
  });

  if (!user) {
    return;
  }

  return (
    <Page>
      <main className="main">
        <p>Logged out successfully!</p>
      </main>
    </Page>
  );
}
