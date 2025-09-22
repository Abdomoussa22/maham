"use client";

import { useEffect } from 'react';

export default function AuthSyncPage() {
  useEffect(() => {
    // Listen for token synchronization messages from parent window
    const handleMessage = (event: MessageEvent) => {
      const { type, token, userInfo, service, timestamp } = event.data;

      if (type === 'AUTH_TOKEN_SYNC' && token) {
        console.log(`[DASHBOARD AUTH-SYNC] Received token from ${service}:`, {
          hasToken: !!token,
          hasUserInfo: !!userInfo,
          timestamp
        });

        // Store token in localStorage
        localStorage.setItem('token', token);

        // Store user info if provided
        if (userInfo) {
          localStorage.setItem('userInfo', JSON.stringify(userInfo));
        }

        // Set cookie for this domain
        const cookieOptions = `auth-token=${token}; path=/; max-age=${7 * 24 * 60 * 60}; SameSite=Lax`;
        document.cookie = cookieOptions;

        // Dispatch storage event for local listeners
        window.dispatchEvent(new StorageEvent('storage', {
          key: 'token',
          newValue: token,
          storageArea: localStorage
        }));

        // Send confirmation back to parent
        event.source?.postMessage({
          type: 'AUTH_TOKEN_RECEIVED',
          service: 'dashboard',
          timestamp: Date.now()
        }, event.origin);
      }
    };

    window.addEventListener('message', handleMessage);

    // Signal that this page is ready to receive token updates
    if (window.parent !== window) {
      window.parent.postMessage({
        type: 'AUTH_SYNC_READY',
        service: 'dashboard',
        timestamp: Date.now()
      }, '*');
    }

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  return (
    <div style={{
      padding: '20px',
      textAlign: 'center',
      fontFamily: 'Arial, sans-serif',
      fontSize: '14px',
      color: '#666'
    }}>
      <h3>Authentication Sync</h3>
      <p>This page handles cross-origin authentication token synchronization.</p>
      <p>Service: <strong>Dashboard</strong></p>
      <div style={{ marginTop: '20px', fontSize: '12px' }}>
        Status: <span style={{ color: 'green' }}>Ready for token sync</span>
      </div>
    </div>
  );
}