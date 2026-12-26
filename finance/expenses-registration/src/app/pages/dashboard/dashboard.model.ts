
export interface Permission {
  id: Number;
  name: string;
  role: 'admin' | 'super-supervisor' | 'supervisor';
}
