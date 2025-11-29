import React from 'react';
import FinTrackChatUI from './components/FinTrackChatUI';

export default function App() {
  // pass logo path if you have one; otherwise the component renders a text logo
  return <FinTrackChatUI logoSrc={'/fintrack-logo.png'} />;
}
