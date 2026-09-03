import Card from "./projectCard";
import style from "./projectCard.module.css";
import { useEffect, useState } from "react";
import type { ProjectRenderType } from "../../types/types";
import { getAllProjects } from "../../api/projectApi";
import EmptyDiv from "../common/emptyState";

export default function ProjectContainerRender() {
  const [projects, setprojects] = useState<ProjectRenderType[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    getAllProjects(controller.signal)
      .then(setprojects)
      .catch((err) => {
        if (err.name === "AbortError") return;
        console.log(err);
      });
    return () => controller.abort();
  }, []);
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