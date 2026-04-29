import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Vote, AlertCircle, CheckCircle2 } from 'lucide-react';
import axios from 'axios';
import AnimatedCard from '../components/common/AnimatedCard';

const MockVoting = () => {
  const { t, i18n } = useTranslation();
  
  const [voterId, setVoterId] = useState('');
  const [state, setState] = useState('');
  const [selectedParty, setSelectedParty] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [errorMsg, setErrorMsg] = useState('');
  const [results, setResults] = useState([]);

  const isHindi = i18n.language === 'hi';

  const parties = [
    { id: 'party_a', name: isHindi ? 'पार्टी ए' : 'Party A', symbol: '🅰️' },
    { id: 'party_b', name: isHindi ? 'पार्टी बी' : 'Party B', symbol: '🅱️' },
    { id: 'party_c', name: isHindi ? 'पार्टी सी' : 'Party C', symbol: '©️' },
    { id: 'nota', name: t('mock.nota'), symbol: '🚫' },
  ];

  const states = ["Delhi", "Maharashtra", "Karnataka", "Uttar Pradesh", "Other"];

  const fetchResults = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/vote/results');
      setResults(res.data);
    } catch (err) {
      console.error("Failed to fetch results");
    }
  };

  useEffect(() => {
    fetchResults();
  }, []);

  const handleVote = async (e) => {
    e.preventDefault();
    if (!voterId || !selectedParty || !state) return;

    setStatus('loading');
    try {
      await axios.post('http://localhost:5000/api/vote', {
        voterId,
        party: selectedParty,
        state
      });
      setStatus('success');
      fetchResults(); // Refresh results
    } catch (error) {
      setStatus('error');
      setErrorMsg(error.response?.data?.error || 'An error occurred while voting.');
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-8 flex flex-col lg:flex-row gap-8">
      
      {/* Voting Section */}
      <div className="w-full lg:w-2/3">
        <AnimatedCard>
          <div className="text-center mb-8">
            <div className="bg-orange-100 dark:bg-orange-900/30 p-4 rounded-full inline-block mb-4">
              <Vote className="w-8 h-8 text-orange-600 dark:text-orange-400" />
            </div>
            <h1 className="text-3xl font-bold mb-2">{t('mock.title')}</h1>
            <p className="text-gray-600 dark:text-gray-400">
              {isHindi 
                ? 'ईवीएम कैसे काम करती है, यह समझने के लिए मॉक वोटिंग का अनुभव लें।' 
                : 'Experience a mock voting session to understand how EVMs work.'}
            </p>
          </div>

          {status === 'success' ? (
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 p-8 rounded-xl text-center"
            >
              <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-green-800 dark:text-green-300 mb-2">
                {t('mock.success')}
              </h2>
              <button 
                onClick={() => {
                  setStatus('idle');
                  setVoterId('');
                  setSelectedParty('');
                }}
                className="mt-6 px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition-colors"
              >
                {isHindi ? 'एक और वोट डालें' : 'Cast Another Vote'}
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleVote} className="space-y-6">
              {status === 'error' && (
                <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-lg flex items-center">
                  <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                  <p>{errorMsg}</p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('mock.voterId')}
                  </label>
                  <input
                    type="text"
                    required
                    value={voterId}
                    onChange={(e) => setVoterId(e.target.value)}
                    placeholder="XYZ1234567"
                    className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:outline-none uppercase"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {isHindi ? 'राज्य' : 'State'}
                  </label>
                  <select
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  >
                    <option value="" disabled>{isHindi ? 'राज्य चुनें' : 'Select State'}</option>
                    {states.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                  {isHindi ? 'उम्मीदवार चुनें (EVM यूनिट)' : 'Select Candidate (Ballot Unit)'}
                </label>
                <div className="space-y-3 bg-gray-100 dark:bg-gray-900 p-4 md:p-6 rounded-xl border-4 border-gray-300 dark:border-gray-700 relative">
                  {/* EVM Indicator */}
                  <div className="absolute top-2 right-4 flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-gray-500">READY</span>
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                  </div>

                  {parties.map((party) => (
                    <div 
                      key={party.id}
                      className="flex justify-between items-center bg-white dark:bg-gray-800 p-3 md:p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
                    >
                      <div className="flex items-center space-x-4 w-1/2">
                        <span className="text-2xl">{party.symbol}</span>
                        <span className="font-bold text-lg">{party.name}</span>
                      </div>
                      
                      <div className="flex items-center space-x-6 w-1/2 justify-end">
                        {/* Fake button for visual EVM style */}
                        <div className="hidden md:block w-16 h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
                        <label className="relative flex items-center cursor-pointer">
                          <input
                            type="radio"
                            name="party"
                            value={party.id}
                            checked={selectedParty === party.id}
                            onChange={() => setSelectedParty(party.id)}
                            className="sr-only"
                          />
                          <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
                            selectedParty === party.id 
                              ? 'border-blue-500 bg-blue-500' 
                              : 'border-gray-400 bg-white dark:bg-gray-700'
                          }`}>
                            {selectedParty === party.id && <div className="w-3 h-3 rounded-full bg-white"></div>}
                          </div>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold text-xl shadow-lg transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:transform-none"
              >
                {status === 'loading' ? (isHindi ? 'प्रक्रिया हो रही है...' : 'Processing...') : t('mock.cast')}
              </button>
            </form>
          )}
        </AnimatedCard>
      </div>

      {/* Live Results Section */}
      <div className="w-full lg:w-1/3">
        <AnimatedCard className="h-full bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
          <h2 className="text-2xl font-bold mb-6 text-center border-b pb-4 dark:border-gray-700">
            {isHindi ? 'लाइव मॉक परिणाम' : 'Live Mock Results'}
          </h2>
          
          <div className="space-y-4">
            {results.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400">
                {isHindi ? 'अभी तक कोई वोट नहीं' : 'No votes cast yet.'}
              </p>
            ) : (
              results.map((result) => {
                const partyInfo = parties.find(p => p.id === result._id);
                const name = partyInfo ? partyInfo.name : result._id;
                
                return (
                  <div key={result._id} className="flex justify-between items-center bg-white dark:bg-gray-800 p-3 rounded-lg shadow-sm">
                    <span className="font-semibold">{name}</span>
                    <span className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 py-1 px-3 rounded-full font-bold">
                      {result.count}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </AnimatedCard>
      </div>

    </div>
  );
};

export default MockVoting;
