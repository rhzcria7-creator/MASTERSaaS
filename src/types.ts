export interface Task {
  id: string;
  leadId: number;
  title: string;
  completed: boolean;
  dueDate: string;
  assignedTo: string;
}
