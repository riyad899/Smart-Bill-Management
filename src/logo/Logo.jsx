

import React from 'react';
import { Link } from 'react-router';
import logoImg from '../../Images/logo 1.png';

export const Logo = () => {
  return (
    <Link to="/">
      <img src={logoImg} alt="Logo" className="h-10 w-auto" />
    </Link>
  );
};
