export interface VoiceCommand {
  id: string;
  command: string;
  response: string;
  emergency: boolean;
}