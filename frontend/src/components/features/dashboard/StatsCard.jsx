// client/src/components/features/dashboard/StatsCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const StatsCard = ({ title, value, trend, highlight, icon: IconComponent, link }) => {
  const cardClass = "bg-white p-6 rounded-xl shadow-lg transition duration-300 hover:shadow-xl border-t-4";
  const borderStyle = highlight ? "border-primary-blue" : "border-gray-200";

  const content = (
    <>
      <div className="flex justify-between items-start">
        <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</h3>
        {/* Placeholder for Icon (optional) */}
        <div className={`p-2 rounded-full ${highlight ? 'bg-primary-blue/10' : 'bg-gray-100'}`}>
          {/* Icon Here */}
        </div>
      </div>
      <div className="mt-4 text-3xl font-extrabold text-text-dark">{value}</div>
      <div className="mt-1 text-sm text-primary-green">{trend}</div>
    </>
  );

  return (
    <div className={`${cardClass} ${borderStyle}`}>
      {link ? <Link to={link}>{content}</Link> : content}
    </div>
  );
};

export default StatsCard;