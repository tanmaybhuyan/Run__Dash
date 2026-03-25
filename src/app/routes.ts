import { createBrowserRouter } from "react-router";
import Root from "./Root";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Games from "./pages/Games";
import GameDetails from "./pages/GameDetails";
import ModeGames from "./pages/ModeGames";
import Leaderboard from "./pages/Leaderboard";
import PlayGame from "./pages/PlayGame";
import { PlayerProfile } from "./components/PlayerProfile";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "login", Component: Login },
      { path: "signup", Component: SignUp },
      { path: "games", Component: Games },
      { path: "games/:gameId", Component: GameDetails },
      { path: "mode/:mode", Component: ModeGames },
      { path: "leaderboard", Component: Leaderboard },
      { path: "play/:gameId", Component: PlayGame },
      { path: "profile", Component: PlayerProfile },
    ],
  },
]);