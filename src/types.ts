export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  displayName: string;
  phone: string | null;
  dateOfBirth: string | null;
  address: { street: string; city: string; postal: string; country: string } | null;
  hashedPassword: string;
  timezone: string;
}

export interface AgentMessage {
  role: string;
  content: string;
}

export interface ToolDef {
  name: string;
  description: string;
  execute: (args: Record<string, unknown>) => Promise<unknown>;
}
