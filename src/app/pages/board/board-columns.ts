import { TaskStatus } from '../../shared/interfaces/task';

/**
 * Represents a single column configuration on the board.
 */
export interface BoardColumn {
  title: string;
  status: TaskStatus;
}

/** Columns of the board in display order. */
export const BOARD_COLUMNS: BoardColumn[] = [
  { title: 'To do', status: 'todo' },
  { title: 'In progress', status: 'in-progress' },
  { title: 'Await feedback', status: 'await-feedback' },
  { title: 'Done', status: 'done' },
];