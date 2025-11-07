import React from 'react';
import { SvgIcon } from '@mui/material';

const VibeLogo = (props) => (
  <SvgIcon {...props} viewBox="0 0 100 100">
    <path
      d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm0 10c22.1 0 40 17.9 40 40S72.1 90 50 90 10 72.1 10 50s17.9-40 40-40z"
      fill="currentColor"
    />
    <path
      d="M65 35c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm-30 0c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm15 20c-8.3 0-15 2.2-15 5s6.7 5 15 5 15-2.2 15-5-6.7-5-15-5z"
      fill="currentColor"
    />
  </SvgIcon>
);

export default VibeLogo;