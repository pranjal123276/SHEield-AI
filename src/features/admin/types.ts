export interface Stat {
  title: string;
  value: string;
  color: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  status: string;
}

export interface Alert {
  id: number;
  location: string;
  time: string;
  status: string;
}