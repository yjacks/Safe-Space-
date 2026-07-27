import { useEffect, useRef, useState } from 'react';
import { IOSDevice } from './components/IOSDevice.jsx';
import { OUTER_BG, DEVICE_BG, NAVY } from './theme.js';
import { candidates, chatSeed } from './data.js';
import { Onboarding } from './screens/Onboarding.jsx';
import { Discovery } from './screens/Discovery.jsx';
import { Matched } from './screens/Matched.jsx';
import { Conversation } from './screens/Conversation.jsx';
import { StageProgress } from './screens/StageProgress.jsx';
import { Settings } from './screens/Settings.jsx';
import { Reveal } from './screens/Reveal.jsx';

// Flow behavior — mirrors the tweakable props on the original Claude Design prototype.
const REQUIRE_MUTUAL_CONSENT = true;
const CONSENT_DELAY_MS = 1600;

export default function App() {
  const [screen, setScreen] = useState('onboarding');
  const [avatarColor, setAvatarColor] = useState(NAVY);
  const [avatarShape, setAvatarShape] = useState('circle');
  const [avatarPattern, setAvatarPattern] = useState('none');
  const [interests, setInterests] = useState(['Hiking', 'Live music']);
  const [values, setValues] = useState('');
  const [lookingFor, setLookingFor] = useState('');
  const [faithEnabled, setFaithEnabled] = useState(false);
  const [trustLevel, setTrustLevel] = useState(1);
  const [matchName, setMatchName] = useState('Jordan');
  const [matchHandle, setMatchHandle] = useState('jordan.hikes');
  const [chatMessages, setChatMessages] = useState(chatSeed);
  const [safetyModalOpen, setSafetyModalOpen] = useState(false);
  const [consentWaiting, setConsentWaiting] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [pausedOpen, setPausedOpen] = useState(false);

  const consentTimer = useRef(null);
  useEffect(() => () => clearTimeout(consentTimer.current), []);

  const myAvatar = { color: avatarColor, shape: avatarShape, pattern: avatarPattern };
  const matchCandidate = candidates.find((c) => c.name === matchName) || candidates[0];
  const theirAvatar = { color: matchCandidate.color, shape: matchCandidate.shape, pattern: matchCandidate.pattern };

  function toggleInterest(label) {
    setInterests((prev) => (prev.includes(label) ? prev.filter((i) => i !== label) : [...prev, label]));
  }

  function startMatch(cand) {
    setMatchName(cand.name);
    setMatchHandle(cand.handle);
    setScreen('matched');
  }

  function addStarter(text) {
    setChatMessages((prev) => [...prev, { from: 'me', text }]);
  }

  function completeAdvance() {
    setSafetyModalOpen(false);
    setConsentWaiting(false);
    setTrustLevel((prev) => {
      if (prev < 4) return prev + 1;
      setScreen('reveal');
      return prev;
    });
  }

  function confirmSafety() {
    if (!REQUIRE_MUTUAL_CONSENT) {
      completeAdvance();
      return;
    }
    setSafetyModalOpen(false);
    setConsentWaiting(true);
    clearTimeout(consentTimer.current);
    consentTimer.current = setTimeout(completeAdvance, CONSENT_DELAY_MS);
  }

  function resetJourney() {
    setScreen('discovery');
    setTrustLevel(1);
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        padding: '40px 20px',
        background: OUTER_BG,
        minHeight: '100vh',
        boxSizing: 'border-box',
        fontFamily: "'Manrope',sans-serif",
      }}
    >
      <IOSDevice width={402} height={874}>
        <div style={{ width: '100%', height: '100%', position: 'relative', background: DEVICE_BG, overflow: 'hidden' }}>
          {screen === 'onboarding' && (
            <Onboarding
              avatarColor={avatarColor}
              avatarShape={avatarShape}
              avatarPattern={avatarPattern}
              interests={interests}
              values={values}
              lookingFor={lookingFor}
              onSelectColor={setAvatarColor}
              onSelectShape={setAvatarShape}
              onSelectPattern={setAvatarPattern}
              onToggleInterest={toggleInterest}
              onValuesChange={(e) => setValues(e.target.value)}
              onLookingForChange={(e) => setLookingFor(e.target.value)}
              onEnter={() => setScreen('discovery')}
            />
          )}

          {screen === 'discovery' && <Discovery onOpenSettings={() => setScreen('settings')} onConnect={startMatch} />}

          {screen === 'matched' && (
            <Matched
              matchName={matchName}
              myAvatar={myAvatar}
              theirAvatar={theirAvatar}
              onStartConversation={() => setScreen('conversation')}
              onBackToDiscovery={() => setScreen('discovery')}
            />
          )}

          {screen === 'conversation' && (
            <Conversation
              matchName={matchName}
              theirAvatar={theirAvatar}
              trustLevel={trustLevel}
              chatMessages={chatMessages}
              onBack={() => setScreen('discovery')}
              onOpenProgress={() => setScreen('stageprogress')}
              onUseStarter={addStarter}
            />
          )}

          {screen === 'stageprogress' && (
            <StageProgress
              trustLevel={trustLevel}
              matchName={matchName}
              safetyModalOpen={safetyModalOpen}
              consentWaiting={consentWaiting}
              reportOpen={reportOpen}
              pausedOpen={pausedOpen}
              onBack={() => setScreen('conversation')}
              onRequestAdvance={() => setSafetyModalOpen(true)}
              onConfirmSafety={confirmSafety}
              onPauseConvo={() => {
                setSafetyModalOpen(false);
                setPausedOpen(true);
              }}
              onReportConcern={() => {
                setSafetyModalOpen(false);
                setReportOpen(true);
              }}
              onCloseReport={() => setReportOpen(false)}
              onResumeConvo={() => setPausedOpen(false)}
            />
          )}

          {screen === 'settings' && (
            <Settings faithEnabled={faithEnabled} onBack={() => setScreen('discovery')} onToggleFaith={() => setFaithEnabled((v) => !v)} />
          )}

          {screen === 'reveal' && (
            <Reveal
              matchName={matchName}
              matchHandle={matchHandle}
              myAvatar={myAvatar}
              theirAvatar={theirAvatar}
              onKeepChatting={() => setScreen('conversation')}
              onExploreMore={resetJourney}
            />
          )}
        </div>
      </IOSDevice>
    </div>
  );
}
