import React from 'react';

export const BackgroundVideo: React.FC = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-black">
      {/* 
        Placeholder for future video. 
        User requested a blank black background for now.
      */}
      <div className="absolute inset-0 bg-black" />
    </div>
  );
};
