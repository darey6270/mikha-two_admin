import { FaUser } from "react-icons/fa";

const StatCard = ({ title, value }) => (
  <div className="bg-white shadow-md rounded-lg p-6 w-full max-w-xs flex items-center space-x-4">
    <div className="bg-purple-500 text-white p-3 rounded-full">
      <FaUser size={24} />
    </div>
    <div>
      <p className="text-gray-500 text-sm font-medium">{title}</p>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
    </div>
  </div>
);

const StatsDashboard = () => {
  const stats = [
    { title: "Reports Submitted", value: 284 },
    { title: "Accounts Suspended", value: 14 },
    { title: "Accounts Banned", value: 14 },
  ];

  return (
    <div className="grid lg:grid-cols-3 gap-4 justify-center">
      {stats.map((stat, index) => (
        <StatCard key={index} title={stat.title} value={stat.value} />
      ))}
    </div>
  );
};

export default StatsDashboard;
