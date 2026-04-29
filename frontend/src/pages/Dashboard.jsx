import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import AnimatedCard from '../components/common/AnimatedCard';
import { MessageSquare, Map, CheckCircle, Vote, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { t } = useTranslation();

  const tools = [
    { name: t('nav.chat'), path: '/chat', icon: <MessageSquare className="w-6 h-6" />, color: 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300' },
    { name: t('nav.timeline'), path: '/timeline', icon: <Map className="w-6 h-6" />, color: 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300' },
    { name: t('nav.eligibility'), path: '/eligibility', icon: <CheckCircle className="w-6 h-6" />, color: 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300' },
    { name: t('nav.vote'), path: '/mock-vote', icon: <Vote className="w-6 h-6" />, color: 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300' },
    { name: t('nav.faq'), path: '/faq', icon: <HelpCircle className="w-6 h-6" />, color: 'bg-teal-100 text-teal-600 dark:bg-teal-900 dark:text-teal-300' },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto py-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center md:text-left"
      >
        <h1 className="text-4xl font-bold mb-2">{t('nav.dashboard')}</h1>
        <p className="text-gray-600 dark:text-gray-400">Welcome to your central hub for election education.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tools.map((tool, index) => (
          <Link key={index} to={tool.path}>
            <AnimatedCard delay={index * 0.1} className="flex items-center space-x-4 hover:shadow-xl cursor-pointer">
              <div className={`p-4 rounded-full ${tool.color}`}>
                {tool.icon}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{tool.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Explore tool →</p>
              </div>
            </AnimatedCard>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
