"use client";

import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onFinish: () => void;
}

export default function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((old) => {
        if (old >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onFinish(); // hide loader
          }, 300);
          return 100;
        }
        return old + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="loader-container">
      <div className="bee">🐝</div>

      <div className="bar">
        <div className="fill" style={{ width: `${progress}%` }} />
      </div>

      <p className="text">Loading StudyBeeHub...</p>

      <style jsx>{`
        .loader-container {
          position: fixed;
          inset: 0;
          background: #fff8dc;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }

        .bee {
          font-size: 50px;
          animation: fly 1s infinite ease-in-out;
        }

        @keyframes fly {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        .bar {
          width: 200px;
          height: 10px;
          background: #eee;
          border-radius: 20px;
          margin-top: 20px;
          overflow: hidden;
        }

        .fill {
          height: 100%;
          background: #f5c542;
          transition: width 0.2s ease;
        }

        .text {
          margin-top: 10px;
          font-size: 14px;
          color: #333;
        }
      `}</style>
    </div>
  );
}