import style from "./mainBody.module.css";
import { SideBar } from "../sidebar/sidebarComponent";
import { IssueCardContainer } from "../../issueCard/issueCardContainer";
import ProjectSession from "../../projectCard/projectCardContainer";
export function MainBody() {
  return (
    <div className={style.main}>
      <SideBar />
      <div className={style.centralMain}>
        <ProjectSession />
        <IssueCardContainer />
      </div>
    </div>
  );
}
