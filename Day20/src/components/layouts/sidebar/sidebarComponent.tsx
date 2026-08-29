import style from './sidebarComponent.module.css';

export function SideBar(){
    return(
        <div className={style.sideBar}>
            <div className={style.navContainer}>
                <div className={style.nav}>Router 1</div>
                <div className={style.nav}>Router 2</div>
                <div className={style.nav}>Router 3</div>
            </div>

        </div>
    )
}