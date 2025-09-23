import { useEffect, useState } from "react";
import { useAuth } from "../AuthProvider.jsx";
import Page from "./Page.jsx";
import { Link } from "react-router";

export default function ProfilePage() {
  return (
    <Page>
      <main className="main">
        <ProfileContent profile={{}} />
      </main>
    </Page>
  );
}

function ProfileContent() {
  const { user } = useAuth();
  const [profile, setProfile] = useState({});

  useEffect(() => {
    if (!user) {
      return;
    }
    const getProfile = async () => {
      try {
        const endpoint = import.meta.env.VITE_API_URL + "/profile";
        const res = await fetch(endpoint, {
          credentials: "include",
        });
        const data = await res.json();
        if (data.get) {
          setProfile(data.profile);
        }
      } catch (err) {
        console.error(err);
      }
    };
    getProfile();
  }, [user]);

  if (!user) {
    return;
  }

  return (
    <>
      <Link to="/">Go back to home</Link>
      <h2 className="home-heading">Profile</h2>
      <p>displayName: {profile.displayName}</p>
      <p>firstName: {profile.firstName}</p>
      <p>lastName: {profile.lastName}</p>
      <p>birthDate: {profile.birthDate}</p>
      <p>bio: {profile.bio}</p>
      <p>sexAtBirth: {profile.sexAtBirth}</p>
      <p>location: {profile.location}</p>
    </>
  );
}
