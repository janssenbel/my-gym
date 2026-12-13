import React, { useState } from 'react';
import { Dumbbell } from 'lucide-react';
import type { ExerciseDiagramKey } from '../data/workoutGuides';

interface ExerciseDiagramProps {
  diagramKey: ExerciseDiagramKey;
  title?: string;
  compact?: boolean;
  className?: string;
}

/**
 * Clean, high-contrast anatomical instructional SVG diagrams for every
 * main workout movement, pre-workout warm-up, and post-workout cooldown stretch.
 * Uses slate figure geometry, purple active-muscle highlights, and violet motion arrows.
 */
export const ExerciseDiagram: React.FC<ExerciseDiagramProps> = ({
  diagramKey,
  title,
  compact = false,
  className = '',
}) => {
  const renderScene = () => {
    switch (diagramKey) {
      case 'flat-press':
        return (
          <>
            {/* Bench */}
            <rect x="26" y="88" width="124" height="9" rx="3" fill="#475569" />
            <rect x="40" y="97" width="8" height="24" rx="2" fill="#64748b" />
            <rect x="130" y="97" width="8" height="24" rx="2" fill="#64748b" />
            {/* Athlete lying flat */}
            <circle cx="48" cy="79" r="9" fill="#334155" />
            <path d="M58 83 L112 83" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            {/* Active Chest Highlight */}
            <ellipse cx="78" cy="80" rx="13" ry="6" fill="#9333ea" opacity="0.85" />
            {/* Legs planted */}
            <path d="M112 84 L138 84 L148 118" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Pressed Arms + Dumbbells */}
            <path d="M74 80 L74 44" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
            <path d="M88 80 L88 44" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
            <rect x="61" y="34" width="40" height="8" rx="3" fill="#1e293b" />
            <rect x="65" y="31" width="6" height="14" rx="2" fill="#7c3aed" />
            <rect x="91" y="31" width="6" height="14" rx="2" fill="#7c3aed" />
            {/* Motion Arrows */}
            <path d="M52 64 L52 40" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M110 64 L110 40" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'incline-fly':
        return (
          <>
            {/* 30 deg Incline Bench */}
            <path d="M36 96 L96 64 L136 92" stroke="#475569" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <line x1="56" y1="88" x2="56" y2="120" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
            <line x1="120" y1="86" x2="120" y2="120" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
            {/* Athlete on Incline */}
            <circle cx="52" cy="70" r="8.5" fill="#334155" />
            <path d="M58 76 L96 60" stroke="#1e293b" strokeWidth="10" strokeLinecap="round" />
            {/* Upper Chest Highlight */}
            <ellipse cx="70" cy="69" rx="11" ry="5.5" transform="rotate(-24 70 69)" fill="#9333ea" opacity="0.88" />
            <path d="M96 66 L128 88 L142 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Arms sweeping upward */}
            <path d="M72 68 L84 36" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" />
            <rect x="74" y="29" width="22" height="7" rx="3" fill="#7c3aed" />
            {/* Arc Arrow */}
            <path d="M54 44 Q74 20 100 32" stroke="#7c3aed" strokeWidth="2.5" fill="none" strokeDasharray="4 3" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'shoulder-press':
        return (
          <>
            {/* Seated Bench */}
            <rect x="70" y="42" width="9" height="48" rx="3" fill="#64748b" />
            <rect x="70" y="86" width="44" height="8" rx="3" fill="#475569" />
            <line x1="80" y1="94" x2="80" y2="120" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
            <line x1="106" y1="94" x2="106" y2="120" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
            {/* Seated Athlete */}
            <circle cx="90" cy="40" r="8.5" fill="#334155" />
            <path d="M88 50 L88 83" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            {/* Front Delt Highlight */}
            <circle cx="88" cy="54" r="7" fill="#9333ea" opacity="0.88" />
            <path d="M90 83 L116 83 L122 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Arms Pressing Overhead */}
            <path d="M88 54 L66 44 L66 20" stroke="#475569" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M92 54 L114 44 L114 20" stroke="#475569" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="55" y="14" width="22" height="6" rx="2.5" fill="#7c3aed" />
            <rect x="103" y="14" width="22" height="6" rx="2.5" fill="#7c3aed" />
            {/* Arrows */}
            <path d="M52 46 L52 22" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M128 46 L128 22" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'lateral-raise':
        return (
          <>
            {/* Standing Athlete Front View */}
            <circle cx="90" cy="24" r="9" fill="#334155" />
            <path d="M77 38 L103 38 L99 76 L81 76 Z" fill="#1e293b" rx="4" />
            {/* Side Delts Highlight */}
            <ellipse cx="74" cy="41" rx="6" ry="5" fill="#9333ea" opacity="0.9" />
            <ellipse cx="106" cy="41" rx="6" ry="5" fill="#9333ea" opacity="0.9" />
            {/* Legs */}
            <path d="M84 76 L82 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M96 76 L98 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            {/* Raised Arms + Dumbbells */}
            <path d="M74 41 L36 44" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M106 41 L144 44" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" />
            <rect x="26" y="39" width="12" height="10" rx="2.5" fill="#7c3aed" />
            <rect x="142" y="39" width="12" height="10" rx="2.5" fill="#7c3aed" />
            {/* Curved Upward Arrows */}
            <path d="M54 74 Q36 66 34 52" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
            <path d="M126 74 Q144 66 146 52" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'leg-extension':
        return (
          <>
            {/* Machine Frame */}
            <rect x="34" y="42" width="10" height="50" rx="3" fill="#64748b" />
            <rect x="38" y="84" width="56" height="9" rx="3" fill="#475569" />
            <line x1="48" y1="93" x2="48" y2="122" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
            <line x1="88" y1="93" x2="88" y2="122" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
            {/* Pivot & Roller */}
            <circle cx="92" cy="88" r="6" fill="#334155" />
            <line x1="92" y1="88" x2="140" y2="74" stroke="#64748b" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="140" cy="74" r="8" fill="#1e293b" />
            {/* Seated Athlete */}
            <circle cx="56" cy="36" r="8.5" fill="#334155" />
            <path d="M56 46 L56 80" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            <path d="M56 54 L72 78" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" />
            {/* Extended Leg + Quad Highlight */}
            <path d="M56 80 L94 80 L144 76" stroke="#334155" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="77" cy="77" rx="14" ry="5.5" fill="#9333ea" opacity="0.9" />
            {/* Extension Arc Arrow */}
            <path d="M114 114 Q134 106 144 88" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'cable-crunch':
        return (
          <>
            {/* Cable Pulley Column */}
            <rect x="142" y="10" width="9" height="112" rx="2" fill="#64748b" />
            <circle cx="138" cy="18" r="5" fill="#334155" />
            <line x1="138" y1="18" x2="96" y2="56" stroke="#94a3b8" strokeWidth="2" strokeDasharray="3 2" />
            {/* Kneeling Mat */}
            <rect x="34" y="114" width="92" height="6" rx="3" fill="#cbd5e1" />
            {/* Athlete Kneeling & Flexing Spine */}
            <path d="M52 114 L74 114 L74 82" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M74 82 Q82 54 104 62" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" fill="none" />
            {/* Abs Highlight */}
            <ellipse cx="86" cy="73" rx="10" ry="6" transform="rotate(-35 86 73)" fill="#9333ea" opacity="0.9" />
            <circle cx="110" cy="68" r="8.5" fill="#334155" />
            <path d="M96 58 L108 58" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" />
            {/* Crunch Down Arrow */}
            <path d="M118 44 Q124 66 112 86" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'overhead-extension':
        return (
          <>
            {/* Standing Athlete Side View */}
            <circle cx="92" cy="34" r="8.5" fill="#334155" />
            <path d="M88 44 L86 84" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            <path d="M86 84 L82 120" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M88 84 L96 120" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
            {/* Overhead Arm Extending */}
            <path d="M88 48 L88 22 L114 16" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Triceps Long Head Highlight */}
            <ellipse cx="84" cy="33" rx="4.5" ry="9" fill="#9333ea" opacity="0.92" />
            {/* Cable/Dumbbell */}
            <rect x="110" y="10" width="12" height="12" rx="3" fill="#7c3aed" />
            {/* Arc Arrow */}
            <path d="M68 24 Q88 4 114 8" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'pushdown':
        return (
          <>
            {/* Cable Column */}
            <rect x="140" y="10" width="9" height="112" rx="2" fill="#64748b" />
            <circle cx="136" cy="18" r="5" fill="#334155" />
            <line x1="136" y1="18" x2="112" y2="82" stroke="#94a3b8" strokeWidth="2" />
            {/* Athlete Standing Facing Cable */}
            <circle cx="76" cy="28" r="8.5" fill="#334155" />
            <path d="M76 38 L78 82" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            <path d="M78 82 L72 120" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M80 82 L88 120" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
            {/* Upper Arm Pinned + Forearm Driving Down */}
            <path d="M78 44 L86 64 L112 82" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="80" cy="54" rx="4.5" ry="9" transform="rotate(-18 80 54)" fill="#9333ea" opacity="0.92" />
            <line x1="106" y1="82" x2="120" y2="82" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" />
            {/* Pushdown Arrow */}
            <path d="M120 48 Q128 66 122 86" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'lat-pulldown':
        return (
          <>
            {/* Machine Frame & Top Cable */}
            <rect x="136" y="10" width="8" height="112" rx="2" fill="#64748b" />
            <line x1="90" y1="10" x2="140" y2="10" stroke="#64748b" strokeWidth="5" />
            <line x1="90" y1="12" x2="90" y2="34" stroke="#94a3b8" strokeWidth="2" />
            {/* Seat & Knee Pad */}
            <rect x="64" y="88" width="44" height="8" rx="3" fill="#475569" />
            <rect x="94" y="72" width="18" height="9" rx="4" fill="#334155" />
            {/* Athlete Seated Pulling Bar */}
            <circle cx="86" cy="44" r="8.5" fill="#334155" />
            <path d="M84 54 L82 86" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            {/* Lat Highlight */}
            <ellipse cx="78" cy="68" rx="5.5" ry="12" fill="#9333ea" opacity="0.9" />
            <path d="M84 86 L110 86 L114 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Pulldown Bar & Arms */}
            <line x1="56" y1="34" x2="124" y2="34" stroke="#7c3aed" strokeWidth="5" strokeLinecap="round" />
            <path d="M80 54 L62 46 L62 34" stroke="#475569" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M90 54 L114 46 L114 34" stroke="#475569" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Pull Down Arrows */}
            <path d="M46 28 L46 54" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M128 28 L128 54" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'close-grip-row':
        return (
          <>
            {/* Cable Bench & Pulley */}
            <rect x="28" y="88" width="68" height="8" rx="3" fill="#475569" />
            <rect x="138" y="64" width="10" height="58" rx="2" fill="#64748b" />
            <circle cx="136" cy="74" r="5.5" fill="#334155" />
            <line x1="134" y1="74" x2="96" y2="74" stroke="#94a3b8" strokeWidth="2" />
            {/* Seated Athlete */}
            <circle cx="62" cy="40" r="8.5" fill="#334155" />
            <path d="M62 50 L62 84" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            {/* Mid-Back / Lat Highlight */}
            <ellipse cx="57" cy="66" rx="5.5" ry="12" fill="#9333ea" opacity="0.9" />
            <path d="M64 84 L106 86 L132 104" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Arm Pulling Close to Torso */}
            <path d="M64 56 L48 74 L94 74" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <rect x="92" y="68" width="8" height="12" rx="2" fill="#7c3aed" />
            {/* Pull Back Arrow */}
            <path d="M116 58 L84 58" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'kelso-shrug':
        return (
          <>
            {/* Chest-Supported Incline Pad */}
            <path d="M56 106 L104 54" stroke="#475569" strokeWidth="10" strokeLinecap="round" />
            <line x1="78" y1="84" x2="78" y2="120" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
            {/* Athlete Leaning Chest on Pad */}
            <circle cx="110" cy="44" r="8.5" fill="#334155" />
            <path d="M102 52 L66 86" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            {/* Traps + Rhomboids Highlight */}
            <ellipse cx="90" cy="59" rx="11" ry="6" transform="rotate(-40 90 59)" fill="#9333ea" opacity="0.92" />
            <path d="M66 86 L50 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            {/* Arms Pulling Shoulder Blades Back */}
            <path d="M92 60 L108 92" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" />
            <rect x="100" y="90" width="18" height="8" rx="3" fill="#7c3aed" />
            {/* Scapular Retraction Arrow */}
            <path d="M126 78 L108 60" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'rear-delt-fly':
        return (
          <>
            {/* Hinged Torso Top-Back View */}
            <circle cx="90" cy="28" r="9" fill="#334155" />
            <path d="M76 42 L104 42 L98 78 L82 78 Z" fill="#1e293b" />
            {/* Rear Delts Highlight */}
            <ellipse cx="75" cy="45" rx="6.5" ry="5" fill="#9333ea" opacity="0.92" />
            <ellipse cx="105" cy="45" rx="6.5" ry="5" fill="#9333ea" opacity="0.92" />
            <path d="M84 78 L80 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M96 78 L100 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            {/* Wide Sweep Arms */}
            <path d="M75 45 L38 50" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            <path d="M105 45 L142 50" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            <rect x="28" y="45" width="11" height="10" rx="2.5" fill="#7c3aed" />
            <rect x="141" y="45" width="11" height="10" rx="2.5" fill="#7c3aed" />
            {/* Sweep Arrows */}
            <path d="M62 74 Q42 68 36 58" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
            <path d="M118 74 Q138 68 144 58" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'bicep-curl':
      case 'hammer-curl':
        return (
          <>
            {/* Standing Athlete Side View */}
            <circle cx="86" cy="24" r="8.5" fill="#334155" />
            <path d="M84 34 L84 80" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            <path d="M84 80 L78 120" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M86 80 L94 120" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
            {/* Upper Arm Pinned + Forearm Curling Up */}
            <path d="M84 42 L84 68 L112 52" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Bicep / Forearm Highlight */}
            {diagramKey === 'bicep-curl' ? (
              <ellipse cx="89" cy="54" rx="5" ry="9" fill="#9333ea" opacity="0.92" />
            ) : (
              <ellipse cx="100" cy="60" rx="9" ry="4.5" transform="rotate(-28 100 60)" fill="#9333ea" opacity="0.92" />
            )}
            <rect x="108" y="44" width="13" height="11" rx="3" fill="#7c3aed" />
            {/* Curl Up Arc Arrow */}
            <path d="M108 86 Q128 74 122 56" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'hamstring-curl':
        return (
          <>
            {/* Lying Curl Bench */}
            <rect x="28" y="82" width="114" height="9" rx="3" fill="#475569" />
            <line x1="42" y1="91" x2="42" y2="120" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
            <line x1="128" y1="91" x2="128" y2="120" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
            {/* Athlete Lying Face Down */}
            <circle cx="44" cy="70" r="8" fill="#334155" />
            <path d="M52 76 L96 76" stroke="#1e293b" strokeWidth="10" strokeLinecap="round" />
            {/* Thigh + Curling Lower Leg */}
            <path d="M96 76 L132 76 L116 42" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Hamstring Highlight */}
            <ellipse cx="114" cy="72" rx="13" ry="5" fill="#9333ea" opacity="0.92" />
            {/* Roller Pad */}
            <circle cx="122" cy="48" r="7" fill="#7c3aed" />
            {/* Curl Arc Arrow */}
            <path d="M148 76 Q148 52 132 42" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'rdl':
        return (
          <>
            {/* Hinged Athlete Holding Barbell */}
            <circle cx="126" cy="48" r="8.5" fill="#334155" />
            <path d="M118 54 L76 62" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            {/* Glute + Hamstring Highlight */}
            <ellipse cx="74" cy="68" rx="9" ry="7" fill="#9333ea" opacity="0.9" />
            <ellipse cx="78" cy="86" rx="5.5" ry="12" fill="#9333ea" opacity="0.85" />
            {/* Legs Slightly Unlocked */}
            <path d="M76 64 L82 92 L78 120" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Arms Hanging Vertically Holding Barbell */}
            <path d="M110 56 L108 98" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" />
            <circle cx="108" cy="100" r="11" fill="#1e293b" stroke="#7c3aed" strokeWidth="3" />
            {/* Hip Hinge Backward & Upward Arrows */}
            <path d="M64 56 L46 56" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M134 74 L134 94" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'toe-press':
        return (
          <>
            {/* Raised Calf Block */}
            <rect x="64" y="106" width="44" height="14" rx="2.5" fill="#475569" />
            {/* Standing Athlete Raising Onto Toes */}
            <circle cx="90" cy="22" r="8.5" fill="#334155" />
            <path d="M90 32 L90 70" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            <path d="M90 70 L90 100 L102 106" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Calf Highlight */}
            <ellipse cx="85" cy="90" rx="5.5" ry="11" fill="#9333ea" opacity="0.92" />
            {/* Vertical Up/Down Arrows */}
            <path d="M116 98 L116 74" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M56 80 L56 104" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'back-extension':
        return (
          <>
            {/* 45 Degree Back Extension Bench */}
            <path d="M46 116 L102 72" stroke="#64748b" strokeWidth="7" strokeLinecap="round" />
            <rect x="88" y="66" width="18" height="12" rx="4" fill="#334155" />
            <rect x="40" y="108" width="18" height="10" rx="3" fill="#475569" />
            {/* Athlete Hinged & Extending */}
            <path d="M50 108 L92 74" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
            <path d="M92 74 L132 50" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            {/* Erectors + Glute Highlight */}
            <ellipse cx="106" cy="64" rx="12" ry="5.5" transform="rotate(-30 106 64)" fill="#9333ea" opacity="0.92" />
            <circle cx="140" cy="44" r="8" fill="#334155" />
            <path d="M122 58 L118 74" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            {/* Upward Extension Arc */}
            <path d="M144 82 Q152 66 146 54" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      // PRE-WORKOUT WARM-UP MOVEMENTS
      case 'arm-circles':
      case 'arm-swings':
        return (
          <>
            <circle cx="90" cy="26" r="9" fill="#334155" />
            <path d="M78 40 L102 40 L98 76 L82 76 Z" fill="#1e293b" />
            <ellipse cx="75" cy="43" rx="6" ry="5" fill="#9333ea" opacity="0.9" />
            <ellipse cx="105" cy="43" rx="6" ry="5" fill="#9333ea" opacity="0.9" />
            <path d="M84 76 L82 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M96 76 L98 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M75 43 L36 43" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            <path d="M105 43 L144 43" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            {diagramKey === 'arm-circles' ? (
              <>
                <path d="M46 28 A15 15 0 1 1 36 52" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
                <path d="M134 28 A15 15 0 1 0 144 52" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
              </>
            ) : (
              <>
                <path d="M44 58 Q90 74 136 58" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
                <path d="M136 28 Q90 14 44 28" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
              </>
            )}
          </>
        );

      case 'band-pull-aparts':
        return (
          <>
            <circle cx="90" cy="26" r="9" fill="#334155" />
            <path d="M78 40 L102 40 L98 76 L82 76 Z" fill="#1e293b" />
            <path d="M84 76 L82 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M96 76 L98 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M76 44 L40 44" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            <path d="M104 44 L140 44" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            {/* Resistance Band */}
            <line x1="36" y1="44" x2="144" y2="44" stroke="#9333ea" strokeWidth="4" strokeLinecap="round" />
            <path d="M62 32 L34 32" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M118 32 L146 32" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'scapular-pushups':
        return (
          <>
            <rect x="24" y="108" width="132" height="6" rx="3" fill="#cbd5e1" />
            {/* High Plank */}
            <circle cx="132" cy="58" r="8" fill="#334155" />
            <path d="M124 66 L44 96" stroke="#1e293b" strokeWidth="10" strokeLinecap="round" />
            {/* Scapular Highlight */}
            <ellipse cx="110" cy="68" rx="10" ry="6" transform="rotate(-18 110 68)" fill="#9333ea" opacity="0.92" />
            <path d="M116 68 L116 108" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M44 96 L38 108" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
            {/* Up/Down Scapula Protraction Arrows */}
            <path d="M104 54 L104 38" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M90 86 L90 100" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'bodyweight-squats':
        return (
          <>
            {/* Squat Position Side View */}
            <circle cx="104" cy="40" r="8.5" fill="#334155" />
            <path d="M98 50 L74 82" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            <path d="M74 82 L106 84 L96 118" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Quad Highlight */}
            <ellipse cx="92" cy="80" rx="11" ry="5" fill="#9333ea" opacity="0.9" />
            {/* Arms Forward for Balance */}
            <path d="M94 56 L128 54" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            {/* Vertical Squat Arrows */}
            <path d="M54 62 L54 92" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M138 92 L138 62" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'shoulder-rotations':
        return (
          <>
            <circle cx="90" cy="28" r="9" fill="#334155" />
            <path d="M78 42 L102 42 L98 78 L82 78 Z" fill="#1e293b" />
            <ellipse cx="75" cy="45" rx="6" ry="5" fill="#9333ea" opacity="0.9" />
            <ellipse cx="105" cy="45" rx="6" ry="5" fill="#9333ea" opacity="0.9" />
            <path d="M84 78 L82 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M96 78 L98 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            {/* 90-90 Arms */}
            <path d="M75 45 L52 45 L52 24" stroke="#475569" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M105 45 L128 45 L128 24" stroke="#475569" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Rotation Arcs */}
            <path d="M40 30 Q34 46 44 62" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
            <path d="M140 30 Q146 46 136 62" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'thoracic-rotations':
        return (
          <>
            <rect x="28" y="110" width="124" height="6" rx="3" fill="#cbd5e1" />
            {/* Quadruped Twist */}
            <path d="M56 110 L76 110 L76 80" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M76 80 L114 76" stroke="#1e293b" strokeWidth="10.5" strokeLinecap="round" />
            {/* Thoracic Spine Highlight */}
            <ellipse cx="100" cy="76" rx="11" ry="6" fill="#9333ea" opacity="0.9" />
            <path d="M114 78 L114 110" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            <circle cx="126" cy="68" r="8" fill="#334155" />
            {/* Rotating Arm Opening Upward */}
            <path d="M110 74 L98 40" stroke="#7c3aed" strokeWidth="6" strokeLinecap="round" />
            <path d="M84 58 Q84 36 108 32" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'cat-cow':
        return (
          <>
            <rect x="24" y="108" width="132" height="6" rx="3" fill="#cbd5e1" />
            {/* Tabletop Cat Arch */}
            <path d="M50 108 L68 108 L68 78" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M120 78 L120 108" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M68 78 Q94 52 120 78" stroke="#1e293b" strokeWidth="10.5" strokeLinecap="round" fill="none" />
            <path d="M74 71 Q94 56 114 71" stroke="#9333ea" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.9" />
            <circle cx="130" cy="84" r="8" fill="#334155" />
            {/* Up & Down Spinal Wave Arrows */}
            <path d="M94 46 L94 30" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M94 74 L94 92" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'bird-dog':
        return (
          <>
            <rect x="24" y="108" width="132" height="6" rx="3" fill="#cbd5e1" />
            {/* Supporting Knee & Hand */}
            <path d="M74 108 L86 108 L86 74" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M114 74 L114 108" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            {/* Flat Torso + Core Highlight */}
            <path d="M84 74 L118 74" stroke="#1e293b" strokeWidth="10" strokeLinecap="round" />
            <ellipse cx="100" cy="74" rx="11" ry="5.5" fill="#9333ea" opacity="0.9" />
            <circle cx="128" cy="70" r="8" fill="#334155" />
            {/* Extended Opposite Arm & Leg */}
            <path d="M84 74 L36 68" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M118 72 L156 68" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            <path d="M58 58 L36 58" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M134 58 L156 58" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'glute-bridges':
        return (
          <>
            <rect x="20" y="110" width="140" height="6" rx="3" fill="#cbd5e1" />
            {/* Bridge Posture */}
            <circle cx="42" cy="102" r="8" fill="#334155" />
            <path d="M50 104 L98 72 L124 72 L134 110" stroke="#1e293b" strokeWidth="9.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M58 106 L104 106" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
            {/* Glute Highlight */}
            <ellipse cx="96" cy="76" rx="11" ry="6.5" fill="#9333ea" opacity="0.92" />
            {/* Hip Drive Up Arrow */}
            <path d="M96 98 L96 84" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M96 62 L96 46" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'hip-hinge':
        return (
          <>
            {/* Bodyweight Hip Hinge */}
            <circle cx="128" cy="48" r="8.5" fill="#334155" />
            <path d="M120 54 L76 64" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            <path d="M76 64 L82 92 L78 120" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M106 58 L92 86" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="76" cy="70" rx="8" ry="6.5" fill="#9333ea" opacity="0.9" />
            <path d="M66 64 L44 64" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      // POST-WORKOUT COOLDOWN STRETCHES
      case 'doorway-chest-stretch':
        return (
          <>
            {/* Door Frame */}
            <path d="M44 120 L44 14 L136 14 L136 120" stroke="#64748b" strokeWidth="6" fill="none" />
            {/* Athlete Leaning Gently Forward */}
            <circle cx="90" cy="34" r="8.5" fill="#334155" />
            <path d="M78 46 L102 46 L98 80 L82 80 Z" fill="#1e293b" />
            <ellipse cx="90" cy="54" rx="11" ry="6" fill="#9333ea" opacity="0.92" />
            <path d="M84 80 L80 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M96 80 L102 118" stroke="#475569" strokeWidth="7" strokeLinecap="round" />
            {/* Forearms on Frame */}
            <path d="M78 50 L48 50 L48 28" stroke="#475569" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M102 50 L132 50 L132 28" stroke="#475569" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M76 62 L56 62" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
            <path d="M104 62 L124 62" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'overhead-triceps-stretch':
        return (
          <>
            <circle cx="90" cy="36" r="8.5" fill="#334155" />
            <path d="M78 48 L102 48 L98 84 L82 84 Z" fill="#1e293b" />
            <path d="M84 84 L82 120" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M96 84 L98 120" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            {/* Bent Overhead Arm + Assisting Hand */}
            <path d="M78 52 L72 22 L92 30" stroke="#475569" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M102 52 L106 24 L78 22" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="73" cy="36" rx="4.5" ry="9" fill="#9333ea" opacity="0.92" />
            <path d="M58 28 L58 46" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'cross-body-shoulder-stretch':
        return (
          <>
            <circle cx="90" cy="28" r="9" fill="#334155" />
            <path d="M78 42 L102 42 L98 80 L82 80 Z" fill="#1e293b" />
            <path d="M84 80 L82 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M96 80 L98 118" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            {/* Stretched Arm Across Chest */}
            <path d="M76 46 L126 48" stroke="#475569" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M104 48 L104 68 L98 48" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="76" cy="46" rx="6.5" ry="5.5" fill="#9333ea" opacity="0.92" />
            <path d="M104 36 L128 36" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'standing-quad-stretch':
        return (
          <>
            <circle cx="88" cy="24" r="8.5" fill="#334155" />
            <path d="M88 34 L88 76" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            {/* Standing Leg */}
            <path d="M90 76 L92 120" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            {/* Bent Back Leg + Hand Holding Ankle */}
            <path d="M86 76 L80 104 L62 84" stroke="#475569" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M84 44 L64 80" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
            <ellipse cx="83" cy="91" rx="5.5" ry="11" fill="#9333ea" opacity="0.92" />
            <path d="M52 96 L52 72" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'abdominal-stretch':
        return (
          <>
            <rect x="20" y="108" width="140" height="6" rx="3" fill="#cbd5e1" />
            {/* Gentle Cobra / Sphinx Lift */}
            <path d="M36 106 L94 106 Q116 104 126 70" stroke="#1e293b" strokeWidth="10" strokeLinecap="round" fill="none" />
            <ellipse cx="110" cy="96" rx="13" ry="5.5" transform="rotate(-24 110 96)" fill="#9333ea" opacity="0.9" />
            <circle cx="132" cy="58" r="8" fill="#334155" />
            <path d="M120 78 L126 108" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            <path d="M144 74 Q148 58 140 46" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'childs-pose':
        return (
          <>
            <rect x="20" y="108" width="140" height="6" rx="3" fill="#cbd5e1" />
            {/* Folded Knees & Hips Back */}
            <path d="M44 106 L74 106 L54 84" stroke="#334155" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Long Stretched Back & Extended Arms */}
            <path d="M54 84 Q80 72 106 96" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" fill="none" />
            <ellipse cx="80" cy="80" rx="14" ry="5.5" transform="rotate(14 80 80)" fill="#9333ea" opacity="0.9" />
            <circle cx="110" cy="98" r="7.5" fill="#334155" />
            <path d="M104 94 L148 106" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            <path d="M114 82 L144 92" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'seated-hamstring-stretch':
        return (
          <>
            <rect x="20" y="108" width="140" height="6" rx="3" fill="#cbd5e1" />
            {/* Seated Forward Fold */}
            <path d="M54 104 L138 104" stroke="#334155" strokeWidth="8.5" strokeLinecap="round" />
            <ellipse cx="96" cy="106" rx="18" ry="4.5" fill="#9333ea" opacity="0.92" />
            <path d="M54 104 L88 68" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            <circle cx="96" cy="58" r="8" fill="#334155" />
            <path d="M84 72 L134 98" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            <path d="M106 66 L130 82" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'figure-four-stretch':
        return (
          <>
            <rect x="20" y="110" width="140" height="6" rx="3" fill="#cbd5e1" />
            {/* Supine Glute Stretch */}
            <circle cx="38" cy="100" r="8" fill="#334155" />
            <path d="M46 104 L94 104" stroke="#1e293b" strokeWidth="10" strokeLinecap="round" />
            {/* Raised Leg + Crossed Figure-Four Leg */}
            <path d="M94 104 L112 70 L144 72" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M92 100 L82 68 L112 76" stroke="#475569" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="90" cy="96" rx="9" ry="6.5" fill="#9333ea" opacity="0.92" />
            <path d="M62 100 L96 76" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
            <path d="M104 54 L84 54" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'hip-flexor-stretch':
        return (
          <>
            <rect x="24" y="110" width="132" height="6" rx="3" fill="#cbd5e1" />
            {/* Half-Kneeling Lunge */}
            <circle cx="92" cy="28" r="8.5" fill="#334155" />
            <path d="M92 38 L90 78" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            {/* Back Kneeling Leg + Front Planted Leg */}
            <path d="M90 78 L66 108 L44 108" stroke="#334155" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M92 78 L124 80 L124 110" stroke="#475569" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Hip Flexor Highlight */}
            <ellipse cx="88" cy="84" rx="7" ry="10" transform="rotate(20 88 84)" fill="#9333ea" opacity="0.92" />
            <path d="M104 66 L124 66" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'standing-calf-stretch':
        return (
          <>
            {/* Wall */}
            <rect x="140" y="16" width="10" height="106" rx="2" fill="#94a3b8" />
            {/* Leaning Athlete Pushing Wall */}
            <circle cx="104" cy="30" r="8.5" fill="#334155" />
            <path d="M100 40 L84 78" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" />
            <path d="M96 46 L138 46" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
            {/* Back Straight Leg (Stretched Calf) + Front Bent Leg */}
            <path d="M84 78 L46 118" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
            <path d="M86 78 L112 88 L112 118" stroke="#475569" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <ellipse cx="62" cy="100" rx="5.5" ry="11" transform="rotate(42 62 100)" fill="#9333ea" opacity="0.92" />
            <path d="M40 94 L30 108" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrowViolet)" />
          </>
        );

      case 'overhead-lat-stretch':
      default:
        return (
          <>
            {/* Side-Bending Overhead Lat Stretch */}
            <circle cx="96" cy="32" r="8.5" fill="#334155" />
            <path d="M92 42 Q80 60 88 80" stroke="#1e293b" strokeWidth="11" strokeLinecap="round" fill="none" />
            <ellipse cx="80" cy="60" rx="5.5" ry="13" fill="#9333ea" opacity="0.92" />
            <path d="M86 80 L80 120" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            <path d="M90 80 L98 120" stroke="#334155" strokeWidth="7.5" strokeLinecap="round" />
            {/* Overhead Arm Arching Sideways */}
            <path d="M84 46 Q80 14 114 20" stroke="#475569" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M100 48 L114 20" stroke="#64748b" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M64 36 Q78 14 106 12" stroke="#7c3aed" strokeWidth="2.5" fill="none" markerEnd="url(#arrowViolet)" />
          </>
        );
    }
  };

  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-gradient-to-br from-white via-purple-50/40 to-white dark:from-slate-900 dark:via-purple-950/20 dark:to-slate-900 border border-purple-200/70 dark:border-purple-900/50 flex items-center justify-center ${
        compact ? 'h-24 w-32 shrink-0' : 'w-full aspect-[3/2]'
      } ${className}`}
      role="img"
      aria-label={title ? `Illustration: ${title}` : 'Workout exercise illustration'}
    >
      <svg
        viewBox="0 0 180 132"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <marker
            id="arrowViolet"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#7c3aed" />
          </marker>
        </defs>
        {/* Subtle studio floor line */}
        <line
          x1="16"
          y1="122"
          x2="164"
          y2="122"
          stroke="#e2e8f0"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {renderScene()}
      </svg>
    </div>
  );
};

interface GuideSheetImageProps {
  src: string;
  alt: string;
  caption?: string;
}

export const GuideSheetImage: React.FC<GuideSheetImageProps> = ({
  src,
  alt,
  caption,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full aspect-video rounded-xl bg-gradient-to-br from-purple-50 via-white to-violet-50 dark:from-purple-950/30 dark:via-slate-900 dark:to-violet-950/30 border border-purple-200/70 dark:border-purple-900/50 flex flex-col items-center justify-center gap-2 p-4 text-center">
        <Dumbbell className="w-7 h-7 text-purple-600 dark:text-purple-400" />
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {caption || alt}
        </span>
      </div>
    );
  }

  return (
    <figure className="space-y-1.5">
      <div className="w-full overflow-hidden rounded-xl border border-purple-200/80 dark:border-purple-900/60 bg-white shadow-2xs">
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-auto object-contain block"
        />
      </div>
      {caption && (
        <figcaption className="text-[11px] text-slate-500 dark:text-slate-400">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
