import Card from "./projectCard";
import style from "./projectCard.module.css";
import EmptyDiv from "../common/emptyState";
import useProject from "../../hooks/useProjectHook";

export default function ProjectContainerRender() {
  const {projects,isLoading,error}=useProject();
  if(isLoading) return (<div>Loading....</div>);
  if(error) return (<div>Error:{error}</div>)
  return (
    <section className={style.projectSession}>
      <h2 className={style.projectContainerHeader}>Projects</h2>
      <div className={style.projectContainer}>
        {
          projects.length==0?(<EmptyDiv/>):(
            projects.map((project) => (
          <Card
          key={project.id}
            projectTitle={project.projectTitle}
            owner={project.owner}
            status={project.status}
          />
          )))
        }
        
       
      </div>
    </section>
  );
}