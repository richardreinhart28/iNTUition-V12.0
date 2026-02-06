// Wake Word Detection Service - Detects "inferno" or "hello inferno" to trigger voice input

export class WakeWordDetection {
  constructor(onWakeWordDetected, onStatusChange) {
    this.onWakeWordDetected = onWakeWordDetected;
    this.onStatusChange = onStatusChange;
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      console.error('Speech Recognition API not supported');
      this.onStatusChange({ status: 'error', message: 'Speech Recognition not supported' });
      return;
    }
    
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = true; // Keep listening continuously
    this.recognition.interimResults = true;
    this.recognition.lang = 'en-US';
    
    this.isListening = false;
    this.wakeWords = ['inferno'];
    this.wakeWordPhrases = ['hello inferno', 'inferno'];
    this.confidence = 0.6; // 60% confidence threshold for wake word
    
    this.setupEventHandlers();
  }
  
  setupEventHandlers() {
    this.recognition.onstart = () => {
      console.log('🎤 Wake word detection started');
      this.isListening = true;
      this.onStatusChange({ status: 'listening', message: '🎤 Listening for "Inferno"...' });
    };
    
    this.recognition.onresult = (event) => {
      let interimTranscript = '';
      let finalTranscript = '';
      
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript.toLowerCase().trim();
        const isFinal = event.results[i].isFinal;
        
        console.log(`[${isFinal ? 'FINAL' : 'INTERIM'}] "${transcript}"`);
        
        if (isFinal) {
          finalTranscript += transcript + ' ';
        } else {
          interimTranscript += transcript;
        }
      }
      
      // Check for wake word in final transcript
      if (finalTranscript) {
        const cleanTranscript = finalTranscript.trim();
        console.log('Checking for wake word in:', cleanTranscript);
        
        if (this.checkWakeWord(cleanTranscript)) {
          console.log('✅ WAKE WORD DETECTED!', cleanTranscript);
          this.onStatusChange({ status: 'detected', message: '✅ Wake word detected! Starting voice input...' });
          this.onWakeWordDetected(cleanTranscript);
        } else {
          console.log('❌ No wake word found in:', cleanTranscript);
        }
      }
      
      // Show interim results for user feedback
      if (interimTranscript) {
        this.onStatusChange({ status: 'interim', message: `Hearing: "${interimTranscript}"` });
      }
    };
    
    this.recognition.onerror = (event) => {
      console.error('❌ Wake word recognition error:', event.error);
      this.onStatusChange({ status: 'error', message: `Error: ${event.error}` });
      // Restart listening after error
      setTimeout(() => {
        if (this.isListening) {
          console.log('Restarting wake word detection...');
          this.start();
        }
      }, 1000);
    };
    
    this.recognition.onend = () => {
      console.log('Wake word recognition ended');
      if (this.isListening) {
        console.log('Restarting wake word detection...');
        setTimeout(() => this.start(), 500);
      }
    };
  }
  
  checkWakeWord(transcript) {
    // Direct word matching first
    const words = transcript.split(/\s+/);
    
    console.log(`🔍 Checking wake word. Transcript: "${transcript}", Words: [${words.join(', ')}]`);
    
    // Check phrase matches (e.g., "hello inferno")
    for (const phrase of this.wakeWordPhrases) {
      if (transcript.includes(phrase)) {
        console.log(`✅ PHRASE MATCH: "${phrase}" found in "${transcript}"`);
        return true;
      }
    }
    
    // Check individual wake words (e.g., "inferno")
    for (const wakeWord of this.wakeWords) {
      // Exact word match
      if (words.includes(wakeWord)) {
        console.log(`✅ EXACT WORD MATCH: "${wakeWord}" found in [${words.join(', ')}]`);
        return true;
      }
      
      // Fuzzy match for pronunciation variations (e.g., "infirno", "inferno" with accent)
      for (const word of words) {
        const similarity = this.calculateSimilarity(word, wakeWord);
        if (similarity >= this.confidence) {
          console.log(`✅ FUZZY MATCH: "${word}" ≈ "${wakeWord}" (${(similarity * 100).toFixed(0)}%)`);
          return true;
        }
      }
    }
    
    console.log(`❌ No wake word detected in: "${transcript}"`);
    return false;
  }
  
  // Levenshtein distance-based similarity
  calculateSimilarity(str1, str2) {
    const len1 = str1.length;
    const len2 = str2.length;
    const matrix = [];
    
    for (let i = 0; i <= len2; i++) {
      matrix[i] = [i];
    }
    
    for (let j = 0; j <= len1; j++) {
      matrix[0][j] = j;
    }
    
    for (let i = 1; i <= len2; i++) {
      for (let j = 1; j <= len1; j++) {
        if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
          matrix[i][j] = matrix[i - 1][j - 1];
        } else {
          matrix[i][j] = Math.min(
            matrix[i - 1][j - 1] + 1,
            matrix[i][j - 1] + 1,
            matrix[i - 1][j] + 1
          );
        }
      }
    }
    
    const distance = matrix[len2][len1];
    const maxLen = Math.max(len1, len2);
    return 1 - distance / maxLen;
  }
  
  start() {
    if (!this.recognition) {
      console.error('❌ Speech Recognition not available');
      return;
    }
    
    if (this.isListening) {
      console.log('⚠️ Already listening, not starting again');
      return;
    }
    
    try {
      console.log('▶️ Starting wake word recognition...');
      this.isListening = true;
      this.recognition.start();
    } catch (e) {
      console.error('❌ Error starting recognition:', e.message);
      // If already started, just continue
      if (e.message.includes('already started')) {
        this.isListening = true;
      } else {
        this.isListening = false;
      }
    }
  }
  
  stop() {
    if (!this.recognition) return;
    try {
      this.isListening = false;
      this.recognition.stop();
    } catch (e) {
      console.log('Error stopping recognition:', e.message);
    }
  }
  
  abort() {
    if (!this.recognition) return;
    this.isListening = false;
    this.recognition.abort();
  }
}
