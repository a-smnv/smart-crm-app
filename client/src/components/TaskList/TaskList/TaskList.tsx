import {
  EmptyState,
  TaskGrid
} from "./TaskList.styles";
import type {DenormalizedTask} from '../../../types/crm.types'


import { useAppSelector } from "../../../app/hooks";
import { selectDenormalizedTasks } from "../../../features/crmSelectors";
import TaskCard from "../TaskCard/TaskCard";



function TaskList() {
  const tasks = useAppSelector(selectDenormalizedTasks);
  return (
    <>
      <TaskGrid>
        {tasks.map((task:DenormalizedTask) => (
      <TaskCard key={task.id } task={task}/> 
      ))}
      </TaskGrid>
      {tasks.length === 0 && (
        <EmptyState>Задач с таким тегом пока нет 🤷‍♂️</EmptyState>
      )}
    </>
  );
}

export default TaskList;
