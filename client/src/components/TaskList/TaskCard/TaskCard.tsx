import { CardContainer, StatusSelect, TaskAssignee, TaskCreatedDate, TaskDescription, TaskFooter, TaskPoints, TaskTag, TaskTags, TaskTitle } from "./TaskCard.styles";
import { formatTaskDate } from "../../../utils/formatDate";
import type{ TaskCardProps } from "../../../types/crm.types";
import {useUpdateTaskStatusMutation}from '../../../services/crmApi';
import { TASK_STATUSES, type TaskStatus } from '../../../constants/TaskStatuses';

function TaskCard({task}:TaskCardProps) {
    const [updateTaskStatus, {isLoading:isUpdating}]=useUpdateTaskStatusMutation()
    const handleStatusChange = async (newStatus: TaskStatus) => {
  try{
await updateTaskStatus({id:task.id, status:newStatus}).unwrap()
}catch(error){
    console.error("Не удалось обновить статус", error)
}};
    return (
        <CardContainer key={task.id} $inProgress={task.status === "in_progress"}>
            <StatusSelect
            $status= {task.status}
  value={task.status}
  disabled={isUpdating}
  onChange={(e) => handleStatusChange(e.target.value as TaskStatus)}
>
    {TASK_STATUSES.map((status)=>
    <option key={status.value} value={status.value}>{status.label}</option>
    )}

</StatusSelect>

            <TaskTitle>{task.title}</TaskTitle>
            <TaskDescription>{task.description}</TaskDescription>
            <TaskCreatedDate>{formatTaskDate(task.createdAt)}</TaskCreatedDate>
            <TaskTags>
                {task.labels.map((l) => (
                    <TaskTag key={l}>#{l}</TaskTag>
                ))}
            </TaskTags>

            <TaskFooter>
                <TaskAssignee>👤 {task.assignedName}</TaskAssignee>
                <TaskPoints>🔥 Points: {task.points}</TaskPoints>
            </TaskFooter>
        </CardContainer>
    );
}

export default TaskCard;