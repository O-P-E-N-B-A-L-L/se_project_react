import "./SideBar.css";
import avatar from "../../assets/avatar.png";

export default function SideBar() {
  const username = "Terrence Tegegne";

  return (
    <aside className="sidebar">
      <div className="sidebar__user-container">
        <img className="sidebar__avatar" src={avatar} alt="Your Avatar" />
        <p className="sidebar__username">{username}</p>
      </div>
    </aside>
  );
}
