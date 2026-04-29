import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  UserPlus, ShieldCheck, FileSignature, Mic, 
  Vote, Calculator, Trophy, Landmark 
} from 'lucide-react';
import AnimatedCard from '../components/common/AnimatedCard';

const ElectionTimeline = () => {
  const { t, i18n } = useTranslation();

  const isHindi = i18n.language === 'hi';

  const steps = [
    {
      id: 1,
      title: isHindi ? 'मतदाता पंजीकरण' : 'Voter Registration',
      desc: isHindi ? 'नागरिक खुद को मतदाता के रूप में पंजीकृत करते हैं।' : 'Citizens register themselves as voters on the electoral roll.',
      icon: <UserPlus className="w-6 h-6 text-blue-500" />
    },
    {
      id: 2,
      title: isHindi ? 'मतदाता सत्यापन' : 'Voter Verification',
      desc: isHindi ? 'अंतिम मतदाता सूची प्रकाशित करने से पहले विवरण सत्यापित किए जाते हैं।' : 'Details are verified before publishing the final electoral roll.',
      icon: <ShieldCheck className="w-6 h-6 text-indigo-500" />
    },
    {
      id: 3,
      title: isHindi ? 'उम्मीदवार नामांकन' : 'Candidate Nomination',
      desc: isHindi ? 'राजनीतिक दल और निर्दलीय उम्मीदवार अपना नामांकन दाखिल करते हैं।' : 'Political parties and independent candidates file their nominations.',
      icon: <FileSignature className="w-6 h-6 text-purple-500" />
    },
    {
      id: 4,
      title: isHindi ? 'प्रचार अभियान' : 'Campaigning',
      desc: isHindi ? 'उम्मीदवार जनता के सामने अपनी नीतियां और वादे पेश करते हैं।' : 'Candidates present their policies and promises to the public.',
      icon: <Mic className="w-6 h-6 text-pink-500" />
    },
    {
      id: 5,
      title: isHindi ? 'मतदान का दिन' : 'Voting Day',
      desc: isHindi ? 'मतदाता ईवीएम (EVM) के माध्यम से अपना वोट डालते हैं।' : 'Voters cast their vote through Electronic Voting Machines (EVMs).',
      icon: <Vote className="w-6 h-6 text-red-500" />
    },
    {
      id: 6,
      title: isHindi ? 'मतगणना' : 'Vote Counting',
      desc: isHindi ? 'ईवीएम को खोला जाता है और वोटों की गिनती की जाती है।' : 'EVMs are opened and votes are officially counted.',
      icon: <Calculator className="w-6 h-6 text-orange-500" />
    },
    {
      id: 7,
      title: isHindi ? 'परिणाम घोषणा' : 'Result Declaration',
      desc: isHindi ? 'चुनाव आयोग आधिकारिक तौर पर विजेताओं की घोषणा करता है।' : 'The Election Commission officially declares the winners.',
      icon: <Trophy className="w-6 h-6 text-yellow-500" />
    },
    {
      id: 8,
      title: isHindi ? 'सरकार का गठन' : 'Government Formation',
      desc: isHindi ? 'बहुमत वाली पार्टी सरकार बनाती है।' : 'The party or coalition with a majority forms the government.',
      icon: <Landmark className="w-6 h-6 text-green-500" />
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">{t('home.timelineFeature')}</h1>
        <p className="text-gray-600 dark:text-gray-400 text-lg">
          {t('home.timelineDesc')}
        </p>
      </div>

      <div className="relative border-l-4 border-purple-500 dark:border-purple-700 ml-6 md:ml-0 md:mx-auto w-full md:w-3/4">
        {steps.map((step, index) => (
          <motion.div 
            key={step.id}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="mb-10 ml-10 relative"
          >
            {/* Step Circle */}
            <div className="absolute -left-[3.5rem] top-1/2 -translate-y-1/2 w-12 h-12 bg-white dark:bg-gray-800 rounded-full border-4 border-purple-500 dark:border-purple-700 flex items-center justify-center shadow-md">
              <span className="font-bold text-gray-800 dark:text-white">{step.id}</span>
            </div>

            <AnimatedCard className="w-full">
              <div className="flex items-start space-x-4">
                <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-full flex-shrink-0">
                  {step.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">{step.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </AnimatedCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ElectionTimeline;
