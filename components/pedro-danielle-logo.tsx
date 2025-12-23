export function PedroDanielleLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 800 300" className={className} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <filter id="brush-texture">
          <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" />
          <feDisplacementMap in="SourceGraphic" scale="8" />
        </filter>
        <filter id="text-glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d="M 150 80 
           C 180 60, 220 50, 280 55
           C 340 60, 400 65, 480 70
           C 560 75, 620 85, 660 100
           C 680 110, 690 130, 685 150
           C 680 170, 670 190, 650 210
           C 630 230, 600 240, 560 245
           C 500 252, 420 255, 340 250
           C 260 245, 200 235, 160 220
           C 140 210, 125 195, 120 175
           C 115 155, 120 130, 135 105
           C 142 95, 145 88, 150 80 Z"
        fill="#0f0f0f"
        opacity="0.95"
        filter="url(#brush-texture)"
      />

      <path
        d="M 180 90
           C 200 75, 250 70, 320 75
           C 390 80, 460 88, 530 95
           C 580 100, 620 108, 645 125
           C 655 135, 658 145, 655 158
           C 650 175, 635 190, 610 205
           C 580 222, 530 232, 470 237
           C 400 242, 320 240, 250 232
           C 200 226, 170 215, 155 198
           C 145 185, 142 168, 148 150
           C 152 138, 165 115, 180 90 Z"
        fill="#1a1a1a"
        opacity="0.6"
        filter="url(#brush-texture)"
      />

      <text
        x="400"
        y="140"
        fontFamily="'Brush Script MT', 'Lucida Handwriting', cursive"
        fontSize="90"
        fontWeight="400"
        fontStyle="italic"
        fill="#FFFFFF"
        textAnchor="middle"
        letterSpacing="-2"
        filter="url(#text-glow)"
      >
        Pedro &
      </text>

      <text
        x="400"
        y="215"
        fontFamily="'Brush Script MT', 'Lucida Handwriting', cursive"
        fontSize="95"
        fontWeight="400"
        fontStyle="italic"
        fill="#FFFFFF"
        textAnchor="middle"
        letterSpacing="-2"
        filter="url(#text-glow)"
      >
        Danielle
      </text>
    </svg>
  )
}
