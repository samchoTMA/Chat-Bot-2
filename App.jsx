import React, { useState } from 'react';

export default function App() {
  const [step, setStep] = useState('start');
  const [userInput, setUserInput] = useState('');
  const [business, setBusiness] = useState('');
  const [mediaPreference, setMediaPreference] = useState('');
  const [budget, setBudget] = useState('');
  const [extraInfo, setExtraInfo] = useState('');
  const [plan, setPlan] = useState(null);

  const mediaOptions = [
    'Billboards',
    'Radio Ads',
    'Social Media Ads',
    'Connected TV',
    'Newspaper Ads',
    'Metro Ads'
  ];

  const handleNext = () => {
    if (step === 'start') {
      if (userInput === 'rates') setStep('media-rates');
      else if (userInput === 'suggestions') setStep('business');
    } else if (step === 'business') setStep('media-pref');
    else if (step === 'media-pref') setStep('budget');
    else if (step === 'budget') setStep('extra');
    else if (step === 'extra') {
      setPlan({
        business,
        mediaPreference,
        budget,
        extraInfo,
        suggestion: mediaOptions.slice(0, 2)
      });
      setStep('plan');
    }
  };

  return (
    <div style={{ maxWidth: 500, background: 'white', padding: 20, borderRadius: 12, boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <h2>🧑‍💻 The Media Ant Chatbot</h2>

      {step === 'start' && (
        <div>
          <p>Hi! How can I help you today?</p>
          <button onClick={() => { setUserInput('rates'); handleNext(); }}>🔎 I need to check best rates</button>
          <button onClick={() => { setUserInput('suggestions'); handleNext(); }}>💡 I need suggestions for advertising</button>
        </div>
      )}

      {step === 'media-rates' && (
        <div>
          <p>Which media are you looking for?</p>
          <ul>
            {mediaOptions.map((m) => (
              <li key={m}>
                {m} <button>Add to Bag</button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {step === 'business' && (
        <div>
          <p>Tell me about your business:</p>
          <input value={business} onChange={(e) => setBusiness(e.target.value)} placeholder="e.g. Restaurant, Edtech Startup" />
          <button onClick={handleNext}>Next</button>
        </div>
      )}

      {step === 'media-pref' && (
        <div>
          <p>Do you have any media type in mind?</p>
          <input value={mediaPreference} onChange={(e) => setMediaPreference(e.target.value)} placeholder="e.g. Social Media, Radio" />
          <button onClick={handleNext}>Next</button>
        </div>
      )}

      {step === 'budget' && (
        <div>
          <p>What is your maximum budget?</p>
          <input value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="e.g. ₹2,00,000" />
          <button onClick={handleNext}>Next</button>
        </div>
      )}

      {step === 'extra' && (
        <div>
          <p>Anything else you would like to share?</p>
          <input value={extraInfo} onChange={(e) => setExtraInfo(e.target.value)} placeholder="Optional" />
          <button onClick={handleNext}>See Plan</button>
        </div>
      )}

      {step === 'plan' && plan && (
        <div>
          <h3>📋 Suggested Plan</h3>
          <p><b>Business:</b> {plan.business}</p>
          <p><b>Preferred Media:</b> {plan.mediaPreference || 'Not specified'}</p>
          <p><b>Budget:</b> {plan.budget}</p>
          <p><b>Extra Info:</b> {plan.extraInfo || 'None'}</p>
          <p><b>Suggested Options:</b> {plan.suggestion.join(', ')}</p>
          <button>📞 Request a Callback</button>
          <button>✅ Book this Package</button>
        </div>
      )}
    </div>
  );
}
