import React, { useState, useEffect } from 'react';
import { useAccessibility } from './AccessibilityContext';
import { VoiceInputService, parseVoiceCommand } from './VoiceInputService';
import { WakeWordDetection } from './WakeWordDetection';
import './AccessibilityPanel.css';

const AccessibilityPanel = ({ onVoiceCommand }) => {
  const {
    settings,
    toggleTextToSpeech,
    toggleVoiceInput,
    toggleWakeWord,
    changeTheme,
    changeFontSize,
    changeSpeechRate,
    speak,
  } = useAccessibility();

  const [voiceService, setVoiceService] = useState(null);
  const [wakeWordService, setWakeWordService] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [wakeWordStatus, setWakeWordStatus] = useState('');
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  // Initialize wake word detection when enabled
  useEffect(() => {
    if (!settings.wakeWordEnabled) {
      if (wakeWordService) {
        console.log('Stopping wake word detection');
        wakeWordService.abort();
        setWakeWordService(null);
        setWakeWordStatus('');
      }
      return;
    }

    if (wakeWordService) {
      console.log('Wake word service already initialized');
      return; // Already initialized
    }

    console.log('🚀 Initializing wake word detection service...');
    const service = new WakeWordDetection(
      (transcript) => {
        console.log('🎤 WAKE WORD DETECTED! Activating voice input...');
        console.log('Wake word transcript:', transcript);
        
        // Stop wake word detection while we listen for commands
        service.stop();
        
        // Announce listening
        speak('Inferno activated. Listening for your command');
        
        // Start voice input to capture the actual command
        const voiceService = new VoiceInputService(
          (voiceTranscript, isFinal) => {
            console.log(`🔊 Voice input [${isFinal ? 'FINAL' : 'INTERIM'}]: ${voiceTranscript}`);
            setVoiceTranscript(voiceTranscript);
            if (isFinal) {
              const command = parseVoiceCommand(voiceTranscript);
              console.log('✅ Parsed command:', command);
              speak(`Command: ${command.action}`);
              onVoiceCommand(command);
              setIsListening(false);
              setVoiceTranscript('');
              
              // Restart wake word detection after command completes
              if (settings.wakeWordEnabled && service) {
                console.log('♻️ Restarting wake word detection after command');
                setTimeout(() => {
                  console.log('Starting wake word detection again...');
                  service.start();
                }, 800);
              }
            }
          },
          (error) => {
            console.error('❌ Voice input error:', error);
            speak(`Error: ${error}`);
            setIsListening(false);
            setVoiceTranscript('');
            
            // Restart wake word detection after error
            if (settings.wakeWordEnabled && service) {
              setTimeout(() => {
                console.log('Restarting wake word detection after error');
                service.start();
              }, 800);
            }
          }
        );
        setVoiceService(voiceService);
        voiceService.start();
        setIsListening(true);
      },
      (statusUpdate) => {
        console.log('📊 Wake word status:', statusUpdate);
        setWakeWordStatus(statusUpdate.message);
      }
    );
    
    console.log('▶️ Starting wake word detection...');
    service.start();
    setWakeWordService(service);
    
    // Cleanup on unmount
    return () => {
      if (service) {
        console.log('Cleaning up wake word service');
        service.abort();
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.wakeWordEnabled, speak, onVoiceCommand]);
  // Note: wakeWordService is intentionally excluded from dependencies to avoid recreating it

  const startVoiceInput = () => {
    if (isListening) return;

    const service = new VoiceInputService(
      (transcript, isFinal) => {
        setVoiceTranscript(transcript);
        if (isFinal) {
          const command = parseVoiceCommand(transcript);
          speak(`Command recognized: ${command.action}`);
          onVoiceCommand(command);
          setIsListening(false);
          setVoiceTranscript('');
          
          // Restart wake word detection if enabled
          if (settings.wakeWordEnabled && wakeWordService) {
            setTimeout(() => {
              wakeWordService.start();
            }, 500);
          }
        }
      },
      (error) => {
        speak(`Voice input error: ${error}`);
        setIsListening(false);
      }
    );

    setVoiceService(service);
    service.start();
    setIsListening(true);
    if (!settings.wakeWordEnabled) {
      speak('Listening for voice commands');
    }
  };

  const handleVoiceInput = () => {
    if (isListening) {
      voiceService.stop();
      setIsListening(false);
      return;
    }
    startVoiceInput();
  };

  const handleThemeChange = (e) => {
    const newTheme = e.target.value;
    changeTheme(newTheme);
    speak(`Theme changed to ${newTheme}`);
  };

  const handleFontSizeChange = (e) => {
    const newSize = e.target.value;
    changeFontSize(newSize);
    speak(`Font size changed to ${newSize}`);
  };

  const handleSpeechRateChange = (e) => {
    const rate = parseFloat(e.target.value);
    changeSpeechRate(rate);
  };

  const handleTextToSpeechToggle = () => {
    toggleTextToSpeech();
    const newState = !settings.textToSpeechEnabled;
    if (newState) {
      speak('Text to speech enabled');
    }
  };

  const handleVoiceInputToggle = () => {
    toggleVoiceInput();
    const newState = !settings.voiceInputEnabled;
    if (newState && settings.textToSpeechEnabled) {
      speak('Voice input enabled');
    }
  };

  const handleWakeWordToggle = () => {
    toggleWakeWord();
    const newState = !settings.wakeWordEnabled;
    if (newState && settings.textToSpeechEnabled) {
      speak('Wake word detection enabled. Say "hello inferno" to start');
    }
  };

  return (
    <>
      <button
        className="accessibility-toggle"
        onClick={() => setIsPanelOpen(!isPanelOpen)}
        aria-label="Toggle accessibility panel"
        title="Accessibility Settings (Alt+A)"
      >
        ♿
      </button>

      {isPanelOpen && (
        <div className="accessibility-panel" role="region" aria-label="Accessibility Settings">
          <button
            className="close-panel"
            onClick={() => setIsPanelOpen(false)}
            aria-label="Close accessibility panel"
          >
            ✕
          </button>

          <h3>Accessibility Settings</h3>

          {/* Theme Selection */}
          <div className="a11y-setting">
            <label htmlFor="theme-select">Visual Theme:</label>
            <select
              id="theme-select"
              value={settings.theme}
              onChange={handleThemeChange}
              aria-label="Select visual theme"
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="high-contrast">High Contrast</option>
              <option value="dyslexia">Dyslexia-Friendly</option>
            </select>
          </div>

          {/* Font Size Selection */}
          <div className="a11y-setting">
            <label htmlFor="font-size-select">Font Size:</label>
            <select
              id="font-size-select"
              value={settings.fontSize}
              onChange={handleFontSizeChange}
              aria-label="Select font size"
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
              <option value="extra-large">Extra Large</option>
            </select>
          </div>

          {/* Text-to-Speech Toggle */}
          <div className="a11y-setting">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.textToSpeechEnabled}
                onChange={handleTextToSpeechToggle}
                aria-label="Toggle text to speech"
              />
              <span>Text-to-Speech</span>
            </label>
          </div>

          {/* Speech Rate Slider */}
          {settings.textToSpeechEnabled && (
            <div className="a11y-setting">
              <label htmlFor="speech-rate">Speech Rate:</label>
              <input
                id="speech-rate"
                type="range"
                min="0.5"
                max="2"
                step="0.1"
                value={settings.speechRate}
                onChange={handleSpeechRateChange}
                aria-label="Adjust speech rate"
              />
              <span>{settings.speechRate.toFixed(1)}x</span>
            </div>
          )}

          {/* Voice Input Toggle */}
          <div className="a11y-setting">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.voiceInputEnabled}
                onChange={handleVoiceInputToggle}
                aria-label="Toggle voice input"
              />
              <span>Voice Input</span>
            </label>
          </div>

          {/* Wake Word Detection Toggle */}
          <div className="a11y-setting">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.wakeWordEnabled}
                onChange={handleWakeWordToggle}
                aria-label="Toggle wake word detection"
              />
              <span>Wake Word Detection (Say "Hello Inferno")</span>
            </label>
          </div>

          {/* Wake Word Status */}
          {settings.wakeWordEnabled && (
            <div className="a11y-setting">
              <div
                className={`wake-word-status ${wakeWordStatus.includes('Error') ? 'error' : 'active'}`}
                role="status"
                aria-live="polite"
                aria-atomic="true"
              >
                <span className="status-indicator">🎤</span>
                {wakeWordStatus || 'Listening for "Inferno"...'}
              </div>
            </div>
          )}

          {/* Voice Control Button */}
          {settings.voiceInputEnabled && !settings.wakeWordEnabled && (
            <div className="a11y-setting">
              <button
                className={`voice-button ${isListening ? 'listening' : ''}`}
                onClick={handleVoiceInput}
                aria-label={isListening ? 'Stop listening' : 'Start voice input'}
                aria-pressed={isListening}
              >
                {isListening ? '🎤 Listening...' : '🎤 Start Voice Input'}
              </button>
              {voiceTranscript && (
                <div
                  className="voice-transcript"
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  You said: "{voiceTranscript}"
                </div>
              )}
            </div>
          )}

          <div className="a11y-info">
            <p>
              <strong>Keyboard Shortcuts:</strong><br />
              Alt+A: Toggle this panel<br />
              Tab: Navigate elements<br />
              Enter: Activate button<br />
              Esc: Close dialogs
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default AccessibilityPanel;
