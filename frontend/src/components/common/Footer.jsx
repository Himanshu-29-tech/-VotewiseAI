import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <span className="font-bold text-xl text-purple-600 dark:text-purple-400">VoteWise</span>
          <span className="font-bold text-xl text-gray-800 dark:text-white ml-1">AI</span>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Empowering voters through education.</p>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">About</a>
          <a href="#" className="text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">Privacy Policy</a>
          <a href="#" className="text-gray-400 hover:text-purple-600 dark:hover:text-purple-400">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
