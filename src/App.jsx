// ══ APP SHELL — MOBILE-FIRST ══
// Mobile: TopBar + full-width content + BottomNav (fixed)
// Desktop: TopBar + Sidebar + content + RPanel

import { useState } from "react";
import { G, Fd, Fb } from "./styles/tokens";
import { useAuth }   from "./hooks/useAuth.jsx";

import TopBar        from "./components/TopBar";
import BottomNav     from "./components/BottomNav";
import Sidebar       from "./components/Sidebar";
import RPanel        from "./components/RPanel";

import FeedPage       from "./pages/FeedPage";
import SitrepPage     from "./pages/SitrepPage";
import SmokePitPage   from "./pages/SmokePitPage";
import MessagesPage   from "./pages/MessagesPage";
import GroupsPage     from "./pages/GroupsPage";
import MotorpoolPage  from "./pages/MotorpoolPage";
import EventsPage     from "./pages/EventsPage";
import DashboardPage  from "./pages/DashboardPage";
import WishesPage     from "./pages/WishesPage";
import JobsPage       from "./pages/JobsPage";
import ResourcesPage  from "./pages/ResourcesPage";
import HelpNowPage    from "./pages/HelpNowPage";
import ProfilePage    from "./pages/ProfilePage";
import SettingsPage   from "./pages/SettingsPage";
import VerifyPage     from "./pages/VerifyPage";
import GuidelinesPage from "./pages/GuidelinesPage";
import OnboardingPage from "./pages/OnboardingPage";
import WelcomePage    from "./pages/WelcomePage";
import AuthPage       from "./pages/AuthPage";

export default function App() {
  const { verified, loading, demoMode } = useAuth();
  const [screen,   setScreen]   = useState("welcome");
  const [authMode, setAuthMode] = useState("login");
  const [page,     setPage]     = useState("feed");
  const [sitrep]                = useState("managing");
  const missionDone = 2, missionTotal = 3;

  const goVerify = () => { setScreen("app"); setPage("verify"); };
  const goAuth   = m  => { setAuthMode(m); setScreen("auth"); };

  // Loading splash
  if (loading) return (
    <div style={{
      minHeight:"100dvh", background:G.bg, color:G.sub,
      display:"flex", alignItems:"center", justifyContent:"center",
      fontFamily:Fd, letterSpacing:3, fontSize:13,
    }}>
      STANDING BY…
    </div>
  );

  // Pre-app screens (full-screen, no chrome)
  if (screen === "onboarding")
    return <OnboardingPage onComplete={()=>{ setScreen("app"); setPage("feed"); }}/>;
  if (screen === "auth")
    return <AuthPage mode={authMode}
      onDone={()=>{ setScreen("app"); setPage("feed"); }}
      onSwitch={()=>setAuthMode(m=>m==="login"?"signup":"login")}
      onBack={()=>setScreen("welcome")}/>;
  if (screen === "welcome")
    return <WelcomePage onGoAuth={goAuth} onOnboard={()=>setScreen("onboarding")}/>;

  // Main app
  const props = { verified, onGoVerify: goVerify };
  const renderPage = () => {
    switch (page) {
      case "feed":       return <FeedPage      {...props} setPage={setPage}/>;
      case "sitrep":     return <SitrepPage/>;
      case "smokePit":   return <SmokePitPage  {...props}/>;
      case "messages":   return <MessagesPage  {...props}/>;
      case "groups":     return <GroupsPage    {...props}/>;
      case "motorpool":  return <MotorpoolPage {...props}/>;
      case "events":     return <EventsPage/>;
      case "dashboard":  return <DashboardPage {...props}/>;
      case "wishes":     return <WishesPage    {...props}/>;
      case "jobs":       return <JobsPage      {...props}/>;
      case "resources":  return <ResourcesPage/>;
      case "helpNow":    return <HelpNowPage/>;
      case "checkins":   return <SitrepPage/>;
      case "profile":    return <ProfilePage/>;
      case "settings":   return <SettingsPage/>;
      case "verify":     return <VerifyPage onVerified={()=>setPage("feed")}/>;
      case "guidelines": return <GuidelinesPage/>;
      default:           return <FeedPage {...props} setPage={setPage}/>;
    }
  };

  return (
    <div style={{
      minHeight:"100dvh", background:G.bg,
      color:G.text, fontFamily:Fb,
      display:"flex", flexDirection:"column",
    }}>
      <TopBar
        verified={verified}
        demoMode={demoMode}
        onVerify={goVerify}
        onNotifs={()=>{}}
      />

      {/* ── BODY ── */}
      <div style={{ display:"flex", flex:1, overflow:"hidden", position:"relative" }}>

        {/* Desktop sidebar — hidden on mobile via CSS */}
        <div className="desktop-only" style={{ flexShrink:0 }}>
          <Sidebar page={page} setPage={setPage} sitrep={sitrep}
            verified={verified} missionDone={missionDone} missionTotal={missionTotal}/>
        </div>

        {/* Main scroll area */}
        <main style={{
          flex:1,
          overflowY:"auto",
          overflowX:"hidden",
          WebkitOverflowScrolling:"touch",
          // On desktop, cap the feed width
          maxWidth:"100%",
        }}>
          {renderPage()}
        </main>

        {/* Desktop right panel — hidden on mobile */}
        <div className="desktop-only" style={{ flexShrink:0 }}>
          <RPanel setPage={setPage} verified={verified} onGoVerify={goVerify}/>
        </div>
      </div>

      {/* ── BOTTOM NAV — mobile only ── */}
      <div className="mobile-only">
        <BottomNav page={page} setPage={setPage} verified={verified}/>
      </div>
    </div>
  );
}
