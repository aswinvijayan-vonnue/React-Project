import Card from "./projectCard";
import style from "./projectCard.module.css";

export default function projectContainerRender() {
  return (
    <section className={style.projectSession}>
      <h2 className={style.projectContainerHeader}>Projects</h2>
      <div className={style.projectContainer}>
        <Card projectTitle="Find My Dr" owner="Alwin" status="In Progress" />
        <Card projectTitle="Prisma-Project" owner="Akshay" status="Completed" />
        <Card projectTitle="React-Project" owner="Priya" status="In Progress" />
        <Card
          projectTitle="Backend- Assessment"
          owner="Rohan"
          status="In Progress"
        />
      </div>
    </section>
  );
}
