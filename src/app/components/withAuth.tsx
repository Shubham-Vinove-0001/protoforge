'use client';

import React, { FC, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/index';
import { useRouter } from 'next/navigation';

const withAuth = <P extends object>(Component: React.ComponentType<P>) => {
  const AuthHOC: FC<P> = (props) => {
    const router = useRouter();
    const { loginUsersDetails } = useSelector((state: RootState) => state.callAPIs);
    
    const [isLoading, setIsLoading] = useState(true);
    useEffect(() => {
      if (!loginUsersDetails?.email) {
        router.push("/login");
      } else {
        setIsLoading(false);
        return;
      }
    }, [loginUsersDetails, router]);
    if (isLoading) {
      return null;
    }
    return loginUsersDetails?.email ? <Component {...props} /> : null;
  };

  return AuthHOC;
};

export default withAuth;
