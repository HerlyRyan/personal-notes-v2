import { Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import React from "react";
import NotFound from "./pages/NotFound";
import DetailPage from "./pages/DetailPage";
import AddNote from "./pages/AddNote";
import ActiveNotes from "./pages/ActiveNotes";
import ArchiveNotes from "./pages/ArchiveNotes";
import { getAccessToken, getUserLogged, putAccessToken } from "./utils/api";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import GuestNavBar from "./components/GuestNavbar";

function NotesApp() {
  const [authUser, setAuthUser] = React.useState(null);
  const [initialization, setInitialization] = React.useState(true);

  async function fetchUser() {
    const accessToken = getAccessToken();
    if (!accessToken) {
      setInitialization(false);
      return;
    }

    try {
      const { data } = await getUserLogged();
      setAuthUser(data);
    } catch (e) {
      alert(e);
      setAuthUser(null);
    } finally {
      setInitialization(false);
    }
  }

  async function onLoginSuccess({ accessToken }) {
    putAccessToken(accessToken);
    await fetchUser();
  }

  React.useEffect(() => {
    fetchUser();
  }, []);

  function onLogout() {
    setAuthUser(null);

    putAccessToken("");
  }

  return (
    <div className="max-w-full flex flex-col">
      {initialization ? null : authUser === null ? (
        <>
          <GuestNavBar />
          <main>
            <Routes>
              <Route
                path="/*"
                element={<LoginPage loginSuccess={onLoginSuccess} />}
              />
              <Route path="/register" element={<RegisterPage />} />
            </Routes>
          </main>
        </>
      ) : (
        <>
          <NavBar name={authUser.name} logout={onLogout} />
          <main>
            <Routes>
              <Route path="/" element={<ActiveNotes />} />
              <Route path="/archive" element={<ArchiveNotes />} />
              <Route path="/add" element={<AddNote />} />
              <Route path="*" element={<NotFound />} />
              <Route path="/notes/:id" element={<DetailPage />} />
            </Routes>
          </main>
        </>
      )}
    </div>
  );
}

export default NotesApp;
