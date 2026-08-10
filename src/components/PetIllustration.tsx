import React from "react";

interface IllustrationProps {
  type: "dog" | "cat" | "rabbit" | "bird" | "hero";
  color?: string;
  className?: string;
  width?: number;
  height?: number;
}

export default function PetIllustration({
  type,
  color = "#ff6f59",
  className,
  width,
  height,
}: IllustrationProps) {
  const getIllustration = () => {
    switch (type) {
      case "dog":
        return (
          <svg
            viewBox="0 0 200 200"
            className={className}
            width={width}
            height={height}
            style={{ width: "100%", height: "100%" }}
          >
            <rect width="200" height="200" rx="30" fill={`${color}22`} />
            {/* Background shape */}
            <circle cx="100" cy="110" r="60" fill={`${color}44`} />
            {/* Ears */}
            <path d="M50 60c-5-10-25-10-20 20s15 40 20 20" fill="#4a3b32" />
            <path d="M150 60c5-10 25-10 20 20s-15 40-20 20" fill="#4a3b32" />
            {/* Head */}
            <ellipse cx="100" cy="95" rx="55" ry="45" fill="#8d6e63" />
            {/* Inner Ears */}
            <path d="M47 65c-3-7-15-7-12 15s10 25 12 10" fill="#ffab91" />
            <path d="M153 65c3-7 15-7 12 15s-10 25-12 10" fill="#ffab91" />
            {/* Face details */}
            <ellipse cx="75" cy="90" rx="15" ry="20" fill="#ffffff" />
            <ellipse cx="125" cy="90" rx="15" ry="20" fill="#ffffff" />
            <circle cx="75" cy="90" r="7" fill="#2d3748" />
            <circle cx="125" cy="90" r="7" fill="#2d3748" />
            <circle cx="72" cy="86" r="3" fill="#ffffff" />
            <circle cx="122" cy="86" r="3" fill="#ffffff" />
            {/* Snout */}
            <ellipse cx="100" cy="115" rx="25" ry="18" fill="#d7ccc8" />
            <path d="M100 102c-8 0-12 5-12 10 0 8 6 10 12 10s12-2 12-10c0-5-4-10-12-10z" fill="#2d3748" />
            {/* Nose highlight */}
            <ellipse cx="96" cy="107" rx="4" ry="2" fill="#ffffff" />
            {/* Mouth */}
            <path d="M88 120c3 6 12 6 12 0s9-6 12 0" fill="none" stroke="#2d3748" strokeWidth="3" strokeLinecap="round" />
            {/* Tongue */}
            <path d="M96 124c0 6 8 6 8 0z" fill="#ff8a80" />
            {/* Collar */}
            <path d="M60 137c0 10 80 10 80 0" fill="none" stroke={color} strokeWidth="8" strokeLinecap="round" />
            <circle cx="100" cy="147" r="10" fill="#ffd54f" />
          </svg>
        );

      case "cat":
        return (
          <svg
            viewBox="0 0 200 200"
            className={className}
            width={width}
            height={height}
            style={{ width: "100%", height: "100%" }}
          >
            <rect width="200" height="200" rx="30" fill={`${color}22`} />
            <circle cx="100" cy="110" r="60" fill={`${color}44`} />
            {/* Tail */}
            <path d="M140 140c20-10 30-40 25-50s-15-5-15 10-10 30-10 40z" fill="#b0bec5" />
            {/* Ears */}
            <polygon points="45,45 85,85 45,95" fill="#78909c" />
            <polygon points="155,45 115,85 155,95" fill="#78909c" />
            <polygon points="50,55 80,85 52,90" fill="#ffab91" />
            <polygon points="150,55 120,85 148,90" fill="#ffab91" />
            {/* Head */}
            <ellipse cx="100" cy="98" rx="55" ry="42" fill="#90a4ae" />
            {/* Eyes */}
            <ellipse cx="75" cy="95" rx="16" ry="12" fill="#e0f2f1" />
            <ellipse cx="125" cy="95" rx="16" ry="12" fill="#e0f2f1" />
            {/* Pupil */}
            <ellipse cx="75" cy="95" rx="5" ry="10" fill="#00695c" />
            <ellipse cx="125" cy="95" rx="5" ry="10" fill="#00695c" />
            {/* Highlights */}
            <circle cx="73" cy="92" r="3" fill="#ffffff" />
            <circle cx="123" cy="92" r="3" fill="#ffffff" />
            {/* Cheeks */}
            <circle cx="60" cy="110" r="8" fill="#ff8a80" opacity="0.3" />
            <circle cx="140" cy="110" r="8" fill="#ff8a80" opacity="0.3" />
            {/* Snout/Nose */}
            <polygon points="100,108 94,102 106,102" fill="#ff8a80" />
            <path d="M92 112c3 4 8 4 8 0s5-4 8 0" fill="none" stroke="#37474f" strokeWidth="2.5" strokeLinecap="round" />
            {/* Whiskers */}
            <line x1="45" y1="108" x2="25" y2="104" stroke="#eceff1" strokeWidth="3" strokeLinecap="round" />
            <line x1="45" y1="115" x2="20" y2="118" stroke="#eceff1" strokeWidth="3" strokeLinecap="round" />
            <line x1="155" y1="108" x2="175" y2="104" stroke="#eceff1" strokeWidth="3" strokeLinecap="round" />
            <line x1="155" y1="115" x2="180" y2="118" stroke="#eceff1" strokeWidth="3" strokeLinecap="round" />
          </svg>
        );

      case "rabbit":
        return (
          <svg
            viewBox="0 0 200 200"
            className={className}
            width={width}
            height={height}
            style={{ width: "100%", height: "100%" }}
          >
            <rect width="200" height="200" rx="30" fill={`${color}22`} />
            <circle cx="100" cy="115" r="55" fill={`${color}44`} />
            {/* Ears */}
            <path d="M65 25c-8 0-15 20-10 60s15 40 18 20c3-20-2-80-8-80z" fill="#cfd8dc" />
            <path d="M135 25c8 0 15 20 10 60s-15 40-18 20c-3-20 2-80 8-80z" fill="#cfd8dc" />
            {/* Inner Ears */}
            <path d="M65 35c-4 0-8 15-5 45s10 25 12 15c2-10-3-60-7-60z" fill="#ff8a80" opacity="0.5" />
            <path d="M135 35c4 0 8 15 5 45s-10 25-12 15c-2-10 3-60 7-60z" fill="#ff8a80" opacity="0.5" />
            {/* Head */}
            <ellipse cx="100" cy="110" rx="48" ry="42" fill="#b0bec5" />
            {/* Face */}
            <circle cx="75" cy="105" r="6" fill="#37474f" />
            <circle cx="125" cy="105" r="6" fill="#37474f" />
            <circle cx="73" cy="103" r="2" fill="#ffffff" />
            <circle cx="123" cy="103" r="2" fill="#ffffff" />
            <ellipse cx="100" cy="115" rx="5" ry="4" fill="#ff8a80" />
            {/* Mouth */}
            <path d="M94 122c3 3 6 3 6 0s3-3 6 0" fill="none" stroke="#37474f" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="62" cy="118" r="7" fill="#ff8a80" opacity="0.4" />
            <circle cx="138" cy="118" r="7" fill="#ff8a80" opacity="0.4" />
            {/* Teeth */}
            <rect x="97" y="123" width="6" height="5" fill="#ffffff" rx="1" />
          </svg>
        );

      case "bird":
        return (
          <svg
            viewBox="0 0 200 200"
            className={className}
            width={width}
            height={height}
            style={{ width: "100%", height: "100%" }}
          >
            <rect width="200" height="200" rx="30" fill={`${color}22`} />
            <circle cx="100" cy="110" r="55" fill={`${color}44`} />
            {/* Branch */}
            <line x1="30" y1="150" x2="170" y2="150" stroke="#78909c" strokeWidth="6" strokeLinecap="round" />
            <line x1="140" y1="150" x2="160" y2="135" stroke="#78909c" strokeWidth="4" strokeLinecap="round" />
            {/* Tail */}
            <path d="M50 120l-25 35 15 5 20-30z" fill="#4fc3f7" />
            {/* Body */}
            <ellipse cx="105" cy="110" rx="52" ry="40" fill="#29b6f6" />
            {/* Head */}
            <circle cx="135" cy="80" r="30" fill="#81d4fa" />
            {/* Eyes */}
            <circle cx="145" cy="76" r="5" fill="#263238" />
            <circle cx="143" cy="74" r="1.5" fill="#ffffff" />
            {/* Beak */}
            <polygon points="160,78 185,85 160,92" fill="#ffb74d" />
            {/* Wing */}
            <path d="M75 105c-5 10 5 35 30 25s20-25 15-30-25-10-45 5z" fill="#0288d1" />
            {/* Crest/Feather */}
            <path d="M125 55c0-10 10-15 15-5s-5 15-15 10z" fill="#0288d1" />
            {/* Feet */}
            <line x1="105" y1="145" x2="105" y2="151" stroke="#37474f" strokeWidth="3" />
            <line x1="125" y1="145" x2="125" y2="151" stroke="#37474f" strokeWidth="3" />
          </svg>
        );

      case "hero":
        return (
          <svg
            viewBox="0 0 500 500"
            className={className}
            width={width}
            height={height}
            style={{ width: "100%", height: "100%" }}
          >
            {/* Sun/Background Glow */}
            <circle cx="250" cy="200" r="160" fill={`${color}11`} />
            <circle cx="250" cy="200" r="110" fill={`${color}22`} />

            {/* Clouds */}
            <path d="M40 180c-5-15-25-15-30 0-10-5-20 5-15 15h60c5-10-5-20-15-15z" fill="#cbd5e1" opacity="0.3" />
            <path d="M440 120c-5-15-25-15-30 0-10-5-20 5-15 15h60c5-10-5-20-15-15z" fill="#cbd5e1" opacity="0.3" />

            {/* Tree silhouettes in bg */}
            <path d="M380 320l20-40 20 40z" fill="#a7f3d0" opacity="0.4" />
            <path d="M410 330l15-30 15 30z" fill="#a7f3d0" opacity="0.4" />

            {/* Ground circle */}
            <path d="M50 350c100 30 300 30 400 0v100H50z" fill="#34d399" opacity="0.1" />
            <path d="M20 370c120 40 340 40 460 0v80H20z" fill="#059669" opacity="0.15" />

            {/* Big Dog Sitting (Right) */}
            <g transform="translate(290, 200)">
              {/* Tail */}
              <path d="M120 140c10-5 25 10 20 25s-15 15-20 10z" fill="#d97706" />
              {/* Body */}
              <ellipse cx="60" cy="110" rx="45" ry="50" fill="#f59e0b" />
              {/* Chest */}
              <ellipse cx="45" cy="100" rx="25" ry="35" fill="#fef3c7" />
              {/* Head */}
              <circle cx="50" cy="50" r="35" fill="#f59e0b" />
              {/* Muzzle */}
              <ellipse cx="30" cy="55" rx="18" ry="12" fill="#fef3c7" />
              <circle cx="18" cy="50" r="4" fill="#1e293b" />
              {/* Eyes */}
              <circle cx="38" cy="40" r="3.5" fill="#1e293b" />
              {/* Ears */}
              <path d="M55 20c15 0 25 20 15 40s-20 10-15-40z" fill="#b45309" />
              {/* Legs */}
              <rect x="35" y="140" width="16" height="30" rx="8" fill="#d97706" />
              <rect x="70" y="140" width="16" height="30" rx="8" fill="#d97706" />
            </g>

            {/* Cute Cat Sitting (Left) */}
            <g transform="translate(100, 240)">
              {/* Tail */}
              <path d="M-20 90c0-20 15-40 20-40s5 15-5 40z" fill="#94a3b8" />
              {/* Body */}
              <ellipse cx="40" cy="80" rx="30" ry="38" fill="#cbd5e1" />
              {/* Head */}
              <circle cx="40" cy="35" r="24" fill="#cbd5e1" />
              {/* Ears */}
              <polygon points="22,18 36,30 20,34" fill="#64748b" />
              <polygon points="58,18 44,30 60,34" fill="#64748b" />
              {/* Eyes */}
              <ellipse cx="32" cy="32" rx="4" ry="6" fill="#2ec4b6" />
              <ellipse cx="48" cy="32" rx="4" ry="6" fill="#2ec4b6" />
              <circle cx="32" cy="32" r="1.5" fill="#1e293b" />
              <circle cx="48" cy="32" r="1.5" fill="#1e293b" />
              {/* Nose */}
              <polygon points="40,41 37,38 43,38" fill="#ff8a80" />
              {/* Paws */}
              <rect x="25" y="110" width="12" height="15" rx="6" fill="#94a3b8" />
              <rect x="43" y="110" width="12" height="15" rx="6" fill="#94a3b8" />
            </g>

            {/* Hearts floating above them */}
            <path
              d="M245 130c-15-20-40 0-20 25l20 20 20-20c20-25-5-45-20-25z"
              fill={color}
              className="animate-float"
              style={{ animationDelay: "1s" }}
            />
            <path
              d="M190 190c-8-10-20 0-10 12l10 10 10-10c10-12-2-22-10-12z"
              fill="#fbbf24"
              className="animate-float"
              style={{ animationDelay: "0.2s" }}
            />
            <path
              d="M310 180c-8-10-20 0-10 12l10 10 10-10c10-12-2-22-10-12z"
              fill="#fbbf24"
              className="animate-float"
              style={{ animationDelay: "1.8s" }}
            />
          </svg>
        );

      default:
        return null;
    }
  };

  return <div style={{ display: "flex", justifyContent: "center", alignItems: "center", width: "100%", height: "100%" }}>{getIllustration()}</div>;
}
