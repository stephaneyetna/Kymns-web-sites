import React from 'react';
import AutomationHero from '../components/automation/AutomationHero';
import AutomationServices from '../components/automation/AutomationServices';
import AutomationPricing from '../components/automation/AutomationPricing';
import AutomationUseCases from '../components/automation/AutomationUseCases';
import AutomationCTA from '../components/automation/AutomationCTA';

function AutomationSuite() {
  return (
    <div className="automation-suite">
      <AutomationHero />
      <AutomationServices />
      <AutomationUseCases />
      <AutomationPricing />
      <AutomationCTA />
    </div>
  );
}

export default AutomationSuite;