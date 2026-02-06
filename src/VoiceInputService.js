export class VoiceInputService {
  constructor(onResult, onError) {
    this.onResult = onResult;
    this.onError = onError;
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      this.onError('Speech Recognition API not supported in this browser');
      return;
    }
    
    this.recognition = new SpeechRecognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.lang = 'en-US';
    
    this.recognition.onstart = () => {
      console.log('Voice input started');
    };
    
    this.recognition.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      this.onResult(transcript, event.results[event.results.length - 1].isFinal);
    };
    
    this.recognition.onerror = (event) => {
      this.onError(`Speech recognition error: ${event.error}`);
    };
    
    this.recognition.onend = () => {
      console.log('Voice input ended');
    };
    
    this.isListening = false;
  }
  
  start() {
    if (!this.recognition) return;
    try {
      this.isListening = true;
      this.recognition.start();
    } catch (e) {
      console.log('Recognition already started or error:', e.message);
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

// Natural language parsing for voice commands
export const parseVoiceCommand = (transcript) => {
  const lower = transcript.toLowerCase().trim();
  
  // Add task commands
  if (lower.includes('add task') || lower.includes('new task')) {
    return { action: 'add', data: lower.replace(/add task|new task/gi, '').trim() };
  }
  
  // Mark as completed
  if (lower.includes('mark') && (lower.includes('complete') || lower.includes('done'))) {
    return { action: 'markComplete', data: lower.replace(/mark.*complete|mark.*done/gi, '').trim() };
  }
  
  // Delete commands
  if (lower.includes('delete') || lower.includes('remove')) {
    return { action: 'delete', data: lower.replace(/delete|remove/gi, '').trim() };
  }
  
  // Filter commands
  if (lower.includes('show') || lower.includes('filter')) {
    if (lower.includes('all')) return { action: 'filter', data: ['Not Started', 'In Progress', 'Completed'] };
    if (lower.includes('completed')) return { action: 'filter', data: ['Completed'] };
    if (lower.includes('progress') || lower.includes('in progress')) return { action: 'filter', data: ['In Progress'] };
    if (lower.includes('not started')) return { action: 'filter', data: ['Not Started'] };
  }
  
  // Undo commands
  if (lower.includes('undo') || lower.includes('go back') || lower.includes('revert')) {
    return { action: 'undo', data: null };
  }
  
  // Redo commands
  if (lower.includes('redo') || lower.includes('repeat')) {
    return { action: 'redo', data: null };
  }
  
  // Generic addition
  if (lower.length > 2) {
    return { action: 'add', data: lower };
  }
  
  return { action: 'unknown', data: transcript };
};
