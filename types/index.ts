export interface VideoInfo {
  id: string;
  title: string;
  duration: number;
  thumbnail: string;
  url: string;
  platform: "youtube" | "vimeo" | "dailymotion" | "other";
}

export interface DownloadOptions {
  quality: "low" | "medium" | "high" | "max";
  format: "mp4" | "webm" | "avi";
}

export interface DownloadResponse {
  success: boolean;
  message: string;
  downloadUrl?: string;
  error?: string;
}
