import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import AnimatedCard from '../components/common/AnimatedCard';

const EligibilityChecker = () => {
  const { t, i18n } = useTranslation();
  
  const [age, setAge] = useState('');
  const [isCitizen, setIsCitizen] = useState(true);
  const [state, setState] = useState('');
  const [result, setResult] = useState(null); // null, 'eligible', 'not_eligible'

  const states = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", 
    "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", 
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", 
    "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Delhi", "Puducherry"
  ];

  const handleCheck = (e) => {
    e.preventDefault();
    if (!age || !state) return;
    
    if (parseInt(age) >= 18 && isCitizen) {
      setResult('eligible');
    } else {
      setResult('not_eligible');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto py-12">
      <AnimatedCard>
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">{t('eligibility.title')}</h1>
          <p className="text-gray-600 dark:text-gray-400">
            {i18n.language === 'en' ? 'Find out if you can participate in the upcoming elections.' : 'जानें कि क्या आप आगामी चुनावों में भाग ले सकते हैं।'}
          </p>
        </div>

        <form onSubmit={handleCheck} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('eligibility.age')}
            </label>
            <input
              type="number"
              min="1"
              max="120"
              required
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
              placeholder="e.g. 21"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('eligibility.citizen')}
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  checked={isCitizen === true}
                  onChange={() => setIsCitizen(true)}
                  className="text-purple-600 focus:ring-purple-500"
                />
                <span className="text-gray-900 dark:text-white">{i18n.language === 'en' ? 'Yes' : 'हाँ'}</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  checked={isCitizen === false}
                  onChange={() => setIsCitizen(false)}
                  className="text-purple-600 focus:ring-purple-500"
                />
                <span className="text-gray-900 dark:text-white">{i18n.language === 'en' ? 'No' : 'नहीं'}</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {t('eligibility.state')}
            </label>
            <select
              required
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
            >
              <option value="" disabled>{i18n.language === 'en' ? 'Select your state' : 'अपना राज्य चुनें'}</option>
              {states.map((s, idx) => (
                <option key={idx} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-bold text-lg shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800"
          >
            {t('eligibility.check')}
          </button>
        </form>

        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`mt-8 p-6 rounded-xl border flex flex-col items-center text-center ${
              result === 'eligible' 
                ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800 text-green-800 dark:text-green-300' 
                : 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800 text-red-800 dark:text-red-300'
            }`}
          >
            {result === 'eligible' ? (
              <CheckCircle2 className="w-16 h-16 mb-4 text-green-500" />
            ) : (
              <XCircle className="w-16 h-16 mb-4 text-red-500" />
            )}
            <h3 className="text-2xl font-bold mb-2">
              {result === 'eligible' ? t('eligibility.eligible') : t('eligibility.notEligible')}
            </h3>
            <p>
              {result === 'eligible' 
                ? (i18n.language === 'en' ? 'You meet the minimum requirements to register and vote in India.' : 'आप भारत में पंजीकरण और मतदान के लिए न्यूनतम आवश्यकताओं को पूरा करते हैं।')
                : (i18n.language === 'en' ? 'You must be an Indian citizen and at least 18 years old to vote.' : 'वोट देने के लिए आपका भारतीय नागरिक होना और कम से कम 18 वर्ष का होना आवश्यक है।')}
            </p>
          </motion.div>
        )}
      </AnimatedCard>
    </div>
  );
};

export default EligibilityChecker;
