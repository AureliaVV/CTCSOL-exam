import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Target, ArrowRight } from 'lucide-react';

interface StudyResourcesCardProps {
  className?: string;
}

export const StudyResourcesCard: React.FC<StudyResourcesCardProps> = ({ className = '' }) => {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate('/study-resources');
  };

  return (
    <div
      className={`bg-gradient-to-br from-purple-500 to-indigo-600 rounded-lg shadow-lg p-6 hover:shadow-xl transition-all duration-300 cursor-pointer ${className}`}
      onClick={handleCardClick}
    >
      <div className="flex items-start">
        <div className="bg-white bg-opacity-20 p-3 rounded-lg mr-4">
          <Target className="h-6 w-6 text-white" />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-2">2026年3月备考资源中心</h3>
          <p className="text-white text-opacity-90 mb-4">
            高频考点分析、模拟练习卷、知识点复习提纲
          </p>
          <div className="flex items-center text-white">
            <span className="text-sm font-medium">进入资源中心</span>
            <ArrowRight className="h-4 w-4 ml-2" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyResourcesCard;
