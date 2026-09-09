import styles from "./formComponent.module.css";
import { useState } from "react";
import type { IssueDataType } from "../issueCard/issueCardContainer";
import type { PriorityType } from "../layouts/mainBody/mainBody";
import type { IssueType } from "../../types/types";

interface FormRenderProp {
  setshowOverlay: (val: boolean) => void;
  handleCreate: (data: IssueDataType,isCreate:boolean) => void;
  ticket: IssueDataType | null;
}
type InputDataType = {
  title: string;
  assignee: string;
  dueDate: string;
  project: string;
  description: string;
};
export default function FormRender({
  handleCreate,
  setshowOverlay,
  ticket,
}: FormRenderProp) {
  const isEditMode = !!ticket;
  const [title, setTitle] = useState<string>(isEditMode ? ticket.title : "");
  const [priority, setPriority] = useState<PriorityType>(
    isEditMode ? (ticket.priority as PriorityType) : "MEDIUM",
  );
  const [assignee, setAssignee] = useState<string>(
    isEditMode ? ticket.assignee : "",
  );
  const [dueDate, setDueDate] = useState<string>(
    isEditMode ? ticket.dueDate : "",
  );
  const [project, setProject] = useState<string>(
    isEditMode ? ticket.project : "",
  );
  const [description, setDescription] = useState<string>(
    isEditMode ? ticket.description : "",
  );
  const [errors, setErrors] = useState<Record<string, string>>();
  const [isSubmitting, setSubmitting] = useState<boolean>(false);

  const handleClose = () => {
    let isDirty: boolean = false;
    if (
      title?.trim() ||
      assignee?.trim() ||
      dueDate?.trim() ||
      project?.trim() ||
      description?.trim()
    )
      isDirty = true;
    if (isDirty) {
      const confirmed = window.confirm(
        "You have unsaved changes. Discard them?",
      );
      if (!confirmed) return;
    }
    setshowOverlay(false);
  };
  const isValidDate = (date: string) => {
    const due = new Date(date);
    if (isNaN(due.getTime())) {
        return false
    };
    const today = new Date();
    const val = due.getTime() - today.getTime();
    if (val < 0) return false;
    return true;
  };
  const validateForm = (data: InputDataType) => {
    const newErrors: Record<string, string> = {};

    if (!data.title.trim()) newErrors.title = "Title is required";
    if (!data.project.trim()) newErrors.project = "Project field is required";
    if (!data.assignee.trim())
      newErrors.assignee = "Assignee field is required";
    if (!data.dueDate.trim()) {
      newErrors.dueDate = "Due date field is required";
    } else if (!isValidDate(data.dueDate))
      newErrors.dueDate = "Invalid date entry";
    if (!data.description.trim()) {
      newErrors.description = "Description field is required";
    } else if (data.description.length < 10)
      newErrors.description = "Required atleast 10 characters";
    return newErrors;
  };
  const issueSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    setSubmitting(true);
    e.preventDefault();
    const input: InputDataType = {
      title: title ? title : "",
      assignee: assignee ? assignee : "",
      dueDate: dueDate ? dueDate : "",
      project: project ? project : "",
      description: description ? description : "",
    };
    setErrors({});
    const newErrors = validateForm(input);
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSubmitting(false);
      return;
    }
    const newData: IssueDataType = {
      id: isEditMode ? ticket.id: String(Date.now()),
      priority: priority ? priority : "MEDIUM",
      status: isEditMode? ticket.status:"IN_PROGRESS" as IssueType,
      title: input.title,
      assignee: input.assignee,
      dueDate: input.dueDate,
      project: input.project,
      description: input.description,
    };
    handleCreate(newData,isEditMode);
    setSubmitting(false);
    setshowOverlay(false);
  };
  return (
    <div className={styles.overlayDiv}>
      <div className={styles.formContainer}>
        <div className={styles.closeDiv}>
          <button className={styles.closeButton} onClick={handleClose}>
            X
          </button>
        </div>
        <form aria-label="create-form" onSubmit={issueSubmit}>
          <label>
            Issue*
            <input
              type="text"
              name="title"
              required
              onChange={(e) => setTitle(e.target.value)}
              value={title}
            />
            {errors && errors.title && (
              <span className={styles.errorMsg}>{errors.title}</span>
            )}
          </label>
          <label>
            Project*
            <input
              type="text"
              required
              onChange={(e) => setProject(e.target.value)}
              value={project}
              readOnly={isEditMode}
            />
            {errors && errors.project && (
              <span className={styles.errorMsg}>{errors.project}</span>
            )}
          </label>
          <label>
            Assignee*
            <input
              type="text"
              required
              onChange={(e) => setAssignee(e.target.value)}
              value={assignee}
              readOnly={isEditMode}
            />
            {errors && errors.assignee && (
              <span className={styles.errorMsg}>{errors.assignee}</span>
            )}
          </label>
          <label>
            Due Date*
            <input
              type="date"
              required
              onChange={(e) => setDueDate(e.target.value)}
              value={dueDate}
            />
            {errors && errors.dueDate && (
              <span className={styles.errorMsg}>{errors.dueDate}</span>
            )}
          </label>
          <div className={styles.labelContainer}>
            <label htmlFor="priorityDiv">Priority</label>
            <select
              name="priority"
              id="priorityDiv"
              defaultValue={priority}
              onChange={(e) => setPriority(e.target.value as PriorityType)}
              required
            >
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>
          <div className={styles.labelContainer}>
            <textarea
              name="description"
              placeholder="Enter a brief description about the issue"
              onChange={(e) => setDescription(e.target.value)}
              value={description}
              required
            ></textarea>
          </div>
          {errors && errors.description && (
            <span className={styles.errorMsg}>{errors.description}</span>
          )}
          <button
            type="submit"
            className={styles.createButton}
            disabled={isSubmitting}
          >
            Add
          </button>
        </form>
      </div>
    </div>
  );
}
