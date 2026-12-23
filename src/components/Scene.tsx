const stars = [
  [905, 118, 2], [980, 330, 1.5], [1040, 80, 2], [1330, 110, 2], [1420, 300, 1.5], [1500, 90, 2.5], [1300, 360, 2], [1545, 250, 1.5],
];

/** The made-up video: a camp under the moon, in flat navy layers. Layers drift with the pointer in the hero. */
export function Scene() {
  return (
    <svg className="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <rect x="-80" width="1760" height="900" fill="#1a2946" />
      <g className="layer l1" fill="#dfe7f3">
        {stars.map(([x, y, r]) => <circle key={x} className="star" cx={x} cy={y} r={r} />)}
        <path className="meteor" d="M1560 40 L1250 215" pathLength="1" fill="none" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
        <circle cx="1180" cy="236" r="66" fill="#f8fafc" />
        <circle cx="1160" cy="218" r="11" fill="#dfe7f3" />
        <circle cx="1202" cy="258" r="16" fill="#dfe7f3" />
      </g>
      <path className="layer l2" fill="#2c4068" d="M-80 560 C60 430 170 500 320 440 C470 380 560 520 720 500 C900 470 960 330 1120 380 C1290 430 1400 520 1680 400 V940 H-80Z" />
      <path className="layer l3" fill="#22345a" d="M-80 660 C140 540 260 620 460 580 C660 540 780 650 980 600 C1180 550 1340 590 1680 530 V940 H-80Z" />
      <g className="layer l4">
        <path fill="#172644" d="M-80 760 C160 670 380 740 620 706 C860 672 1060 748 1680 660 V940 H-80Z" />
        <path fill="#f8fafc" d="M724 712 L782 618 L840 710Z" />
        <path fill="#c3cfe2" d="M782 618 L840 710 L800 711Z" />
        <path fill="#0b1220" d="M768 712 L782 660 L797 711Z" />
        <path className="lamp" fill="#c3cfe2" d="M774 711 L782 682 L791 711Z" />
      </g>
      <path className="layer l5" fill="#0f1a30" d="M-80 830 C240 770 520 832 880 796 C1160 768 1380 806 1680 776 V940 H-80Z" />
    </svg>
  );
}
