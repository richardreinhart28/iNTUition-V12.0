import React, { createContext, useState, useCallback } from 'react';

export const AccessibilityContext = createContext();

export const AccessibilityProvider = ({ children }) => {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('a11y-settings');
    return saved ? JSON.parse(saved) : {
      speechEnabled: false,
      textToSpeechEnabled: false,
      voiceInputEnabled: false,
      wakeWordEnabled: false, // NEW: wake word detection
      theme: 'light', // 'light', 'dark', 'high-contrast', 'dyslexia'
      fontSize: 'medium', // 'small', 'medium', 'large', 'extra-large'
      keyboardHintsEnabled: true,
      speechRate: 1.0,
    };
  });

  const updateSettings = useCallback((newSettings) => {
    setSettings(prev => {
      const updated = { ...prev, ...newSettings };
      localStorage.setItem('a11y-settings', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const toggleSpeech = useCallback(() => {
    updateSettings({ speechEnabled: !settings.speechEnabled });
  }, [settings.speechEnabled, updateSettings]);

  const toggleTextToSpeech = useCallback(() => {
    updateSettings({ textToSpeechEnabled: !settings.textToSpeechEnabled });
  }, [settings.textToSpeechEnabled, updateSettings]);

  const toggleVoiceInput = useCallback(() => {
    updateSettings({ voiceInputEnabled: !settings.voiceInputEnabled });
  }, [settings.voiceInputEnabled, updateSettings]);

  const toggleWakeWord = useCallback(() => {
    updateSettings({ wakeWordEnabled: !settings.wakeWordEnabled });
  }, [settings.wakeWordEnabled, updateSettings]);

  const changeTheme = useCallback((theme) => {
    updateSettings({ theme });
  }, [updateSettings]);

  const changeFontSize = useCallback((fontSize) => {
    updateSettings({ fontSize });
  }, [updateSettings]);

  const changeSpeechRate = useCallback((rate) => {
    updateSettings({ speechRate: rate });
  }, [updateSettings]);

  const speak = useCallback((text) => {
    if (!settings.textToSpeechEnabled) return;
    
    if ('speechSynthesis' in window) {
      // Cancel any ongoing speech
      window.speechSynthesis.cancel();
      
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = settings.speechRate;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      
      window.speechSynthesis.speak(utterance);
    }
  }, [settings.textToSpeechEnabled, settings.speechRate]);

  const value = {
    settings,
    updateSettings,
    toggleSpeech,
    toggleTextToSpeech,
    toggleVoiceInput,
    toggleWakeWord,
    changeTheme,
    changeFontSize,
    changeSpeechRate,
    speak,
  };

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = React.useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
};
