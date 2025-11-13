export interface User {
  id: number;
  username: string;
  email?: string;
}

export interface Mitigation {
  id: string; // UUID
  report: number | null; // ID du rapport lié
  action_type: 'block_ip' | 'block_domain' | 'quarantine' | 'alert' | 'investigate';
  target_value: string;
  aws_resource_id: string;
  aws_region: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  initiated_by: User;
  description: string;
  error_message: string;
  created_at: string; // ISO 8601
  completed_at: string | null;
}