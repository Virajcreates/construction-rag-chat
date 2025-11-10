const CONFIG = {
  N8N_BASE_URL: process.env.REACT_APP_N8N_BASE_URL,
  N8N_WORKFLOW_ID: process.env.REACT_APP_N8N_WORKFLOW_ID,
  APP_TITLE: process.env.REACT_APP_APP_TITLE,
  APP_SUBTITLE: process.env.REACT_APP_APP_SUBTITLE,
  FILE_PROCESSING_TIMEOUT: process.env.REACT_APP_FILE_PROCESSING_TIMEOUT,
  SUPPORTED_LANGUAGES: process.env.REACT_APP_SUPPORTED_LANGUAGES?.split(","),
  get CHAT_ENDPOINT() {
    return `${this.N8N_BASE_URL}/webhook/${this.N8N_WORKFLOW_ID}/chat`;
  },
  get STREAM_ENDPOINT() {
    return `${this.N8N_BASE_URL}/webhook/${this.N8N_WORKFLOW_ID}/chat/stream`;
  }
};

export default CONFIG;

