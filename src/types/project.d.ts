export interface Project {
  id: number;
  user_id: number | null;
  title: string;
  thumbnail: string | null;
  width: number;
  height: number;
  canvas_json: string;
  created_at: string;
  updated_at: string;
}