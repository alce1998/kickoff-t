import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import Game from "@/pages/Game";
import GameSelection from "@/pages/GameSelection";
import CarriereSetup from "@/pages/CarriereSetup";
import CarriereAllenamento from "@/pages/CarriereAllenamento";
import CarriereSfida from "@/pages/CarriereSfida";
import LinkGame from "@/pages/LinkGame";
import ProgressioneGame from "@/pages/ProgressioneGame";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import CookiePolicy from "@/pages/CookiePolicy";
import Profilo from "@/pages/Profilo";
import Amici from "@/pages/Amici";
import Sfide from "@/pages/Sfide";
import ChallengeGame from "@/pages/ChallengeGame";
import Matchmaking from "@/pages/Matchmaking";
import Leaderboard from "@/pages/Leaderboard";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { CookieBanner } from "./components/CookieBanner";
import { UsernameOnboardingModal } from "./components/UsernameOnboardingModal";
import { MatchGuardProvider } from "./contexts/MatchGuardContext";
import ConfermaUsername from "@/pages/ConfermaUsername";
import AaronsZurkowskiSetup from "@/pages/AaronsZurkowskiSetup";
import AaronsZurkowskiGame from "@/pages/AaronsZurkowskiGame";
import FootsterSetup from "@/pages/FootsterSetup";
import FootsterGame from "@/pages/FootsterGame";
import DreamTeamGame from "@/pages/DreamTeamGame";
import DreamTeamMultiplayer from "@/pages/DreamTeamMultiplayer";
import Trofei from "@/pages/Trofei";
import { useEffect, useState } from "react";
import { useAuth } from "./_core/hooks/useAuth";
import { trpc } from "./lib/trpc";

function Router() {
  const [location] = useLocation();
  
  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return (
    <Switch>
      <Route path={"/"} component={GameSelection} />
      <Route path={"/formazioni"} component={Game} />
      <Route path={"/carriere"} component={CarriereSetup} />
      <Route path={"/carriere/maratona"} component={CarriereAllenamento} />
      <Route path={"/carriere/sfida"} component={CarriereSfida} />
      <Route path={"/link"} component={LinkGame} />
      <Route path={"/progressione"} component={ProgressioneGame} />
      <Route path={"/progressione/gol-totali"} component={() => { if (typeof window !== 'undefined') window.location.replace('/progressione?mode=gol-totali'); return null; }} />
      <Route path={"/progressione/presenze-totali"} component={() => { if (typeof window !== 'undefined') window.location.replace('/progressione?mode=presenze-totali'); return null; }} />
      <Route path={"/privacy"} component={PrivacyPolicy} />
      <Route path={"/cookie-policy"} component={CookiePolicy} />
      <Route path={"/profilo"} component={Profilo} />
      <Route path={"/amici"} component={Amici} />
      <Route path={"/sfide"} component={Sfide} />
      <Route path={"/sfida/:id"} component={ChallengeGame} />
      <Route path={"/matchmaking"} component={Matchmaking} />
      <Route path={"/classifiche"} component={Leaderboard} />
      <Route path={"/conferma-username/:token"} component={ConfermaUsername} />
      <Route path={"/aarons-zurkowski"} component={AaronsZurkowskiSetup} />
      <Route path={"/aarons-zurkowski/gioco"} component={AaronsZurkowskiGame} />
      <Route path={"/footster"} component={FootsterSetup} />
      <Route path={"/footster/game"} component={FootsterGame} />
      <Route path={"/dream-team"} component={DreamTeamGame} />
      <Route path={"/dream-team/multiplayer"} component={DreamTeamMultiplayer} />
      <Route path={"/trofei"} component={Trofei} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function FiguTriviaButton() {
  return (
    <a
      href="https://figutrivia.vercel.app"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Vai a FiguTrivia – Album Figurine Serie A"
      title="Vai a FiguTrivia – Album Figurine Serie A"
      className="fixed bottom-6 left-6 z-50 flex items-center justify-center w-12 h-12 rounded-full bg-amber-400 hover:bg-amber-300 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] border-2 border-black transition-transform hover:scale-110 hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 select-none"
    >
      <span className="w-6 h-7 bg-black text-amber-400 border border-black flex flex-col items-center justify-center font-display font-black text-[10px] leading-none shadow-[1px_1px_0px_0px_rgba(255,255,255,0.6)]">
        <span>FT</span>
        <span className="w-4 h-[2px] bg-amber-400 mt-0.5" />
      </span>
    </a>
  );
}

function UsernameGuard() {
  const { user, isAuthenticated } = useAuth({});
  const utils = trpc.useUtils();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const recordDailyLogin = trpc.achievements.recordDailyLogin.useMutation();

  useEffect(() => {
    if (isAuthenticated && user && !user.username) {
      setShowOnboarding(true);
    }
    // Record daily login for Habitué achievement
    if (isAuthenticated && user) {
      recordDailyLogin.mutate();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated, user?.id]);

  const handleUsernameSet = async () => {
    await utils.auth.me.invalidate();
    setShowOnboarding(false);
  };

  return (
    <UsernameOnboardingModal
      isOpen={showOnboarding}
      onComplete={handleUsernameSet}
    />
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <TooltipProvider>
          <MatchGuardProvider>
            <Toaster />
            <CookieBanner />
            <FiguTriviaButton />
            <UsernameGuard />
            <Router />
          </MatchGuardProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
