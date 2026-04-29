import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MessageSquare, Map, CheckCircle, Vote } from 'lucide-react';
import AnimatedCard from '../components/common/AnimatedCard';

const Home = () => {
  const { t } = useTranslation();

  const features = [
    {
      title: t('home.chatFeature'),
      description: t('home.chatDesc'),
      icon: <MessageSquare className="w-8 h-8 text-purple-500" />,
      path: '/chat'
    },
    {
      title: t('home.timelineFeature'),
      description: t('home.timelineDesc'),
      icon: <Map className="w-8 h-8 text-blue-500" />,
      path: '/timeline'
    },
    {
      title: t('eligibility.title'),
      description: t('eligibility.title'), // Will reuse translation
      icon: <CheckCircle className="w-8 h-8 text-green-500" />,
      path: '/eligibility'
    },
    {
      title: t('home.mockFeature'),
      description: t('home.mockDesc'),
      icon: <Vote className="w-8 h-8 text-orange-500" />,
      path: '/mock-vote'
    }
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full text-center py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
            {t('home.title')}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-10">
            {t('home.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link
              to="/dashboard"
              className="px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              {t('home.getStarted')}
            </Link>
            <Link
              to="/timeline"
              className="px-8 py-4 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-full font-bold text-lg shadow-md hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
            >
              {t('home.timelineFeature')}
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="w-full py-16">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          {t('home.features')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Link to={feature.path} key={index} className="block h-full">
              <AnimatedCard delay={index * 0.1} className="h-full flex flex-col items-center text-center hover:border-purple-500 dark:hover:border-purple-400 cursor-pointer">
                <div className="mb-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-full">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </AnimatedCard>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
