export interface Shot {
  id: string;
  scene: string;
  shotNumber: string;
  description: string;
  shotSize: string;
  movement: string;
  equipment: string;
  location: string;
  talent: string;
  duration: number;
  priority: 'Low' | 'Medium' | 'High';
  notes: string;
  status: 'Planned' | 'In Progress' | 'Done';
  shootDate?: Date;
  order: number;
}

export interface Shotlist {
  id: string;
  name: string;
  description: string;
  shots: Shot[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ShotlistTemplate {
  id: string;
  name: string;
  description: string;
  shots: Omit<Shot, 'id' | 'shootDate'>[];
  createdAt: Date;
}

export interface PlannerDay {
  date: Date;
  shots: Shot[];
  totalDuration: number;
  targetDuration: number;
}

export interface UndoRedoAction {
  type: 'create' | 'update' | 'delete' | 'reorder';
  entityType: 'shot' | 'shotlist';
  entityId: string;
  previousState?: any;
  newState?: any;
  timestamp: Date;
}
