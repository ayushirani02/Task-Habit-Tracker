import { FaArrowUp } from "react-icons/fa";

function StatCard({
  title,
  value,
  increase,
  icon,
  iconClass,
}) {
  return (
    <div className="stat-card">

      <div className="stat-card-top">

        <div className={`stat-icon ${iconClass}`}>
          {icon}
        </div>

        <div className="stat-increase">
          <FaArrowUp />
          <span>{increase}</span>
        </div>

      </div>

      <div className="stat-value">
        {value}
      </div>

      <div className="stat-title">
        {title}
      </div>

    </div>
  );
}

export default StatCard;