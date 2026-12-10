import { forwardRef } from 'react';
import Svg, { Path, Circle, G, Ellipse, Defs, ClipPath, Rect } from 'react-native-svg';
import { jsx, jsxs } from 'react/jsx-runtime';

// src/icons/activity.tsx
var IconBase = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    children,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      Svg,
      {
        ref,
        xmlns: "http://www.w3.org/2000/svg",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: color,
        strokeWidth,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        ...props,
        children
      }
    );
  }
);
IconBase.displayName = "IconBase";
var Activity = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M3 12h2.42a.1.1 0 0 0 .1-.08l2.4-9.57c.02-.1.16-.1.18 0l5.81 19.37c.03.09.16.1.2 0l3.62-9.66a.1.1 0 0 1 .09-.06H21" })
      }
    );
  }
);
Activity.displayName = "Activity";
var Alert = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 8v4" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 16, r: 0.5 })
        ]
      }
    );
  }
);
Alert.displayName = "Alert";
var Anchor = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 4, r: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 6v16" }),
          /* @__PURE__ */ jsx(Path, { d: "m5 13-1.93-.96a.05.05 0 0 0-.07.04 9 9 0 0 0 18 0 .05.05 0 0 0-.07-.04L19 13" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 11h5.5" })
        ]
      }
    );
  }
);
Anchor.displayName = "Anchor";
var Angry = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 16c1.77-2.67 6.23-2.67 8 0" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 7 2 1" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 8 2-1" }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 11, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 16, cy: 11, r: 0.5 })
        ]
      }
    );
  }
);
Angry.displayName = "Angry";
var Annoyed = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 15h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 9h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 9h2" })
        ]
      }
    );
  }
);
Annoyed.displayName = "Annoyed";
var Anvil = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5.36 21h13.28c.2 0 .36-.16.36-.36 0-2.01-1.63-3.64-3.64-3.64H8.64C6.63 17 5 18.63 5 20.64c0 .2.16.36.36.36Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M7.71 12h6.67C18.58 12 22 8.59 22 4.38a.4.4 0 0 0-.38-.38H8a1 1 0 0 0-1 1v6.29c0 .39.32.71.71.71Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.17 10A4.17 4.17 0 0 1 2 5.83c0-.46.37-.83.83-.83H6a1 1 0 0 1 1 1v3.17c0 .46-.37.83-.83.83Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 12v5" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 12v5" })
        ]
      }
    );
  }
);
Anvil.displayName = "Anvil";
var AreaChart = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 3v16c0 1.1.9 2 2 2h16" }),
          /* @__PURE__ */ jsx(Path, { d: "m7.3 11.7 2.56-2.56a.2.2 0 0 1 .28 0l3.23 3.23a.2.2 0 0 0 .27.02l5.03-4.12a.2.2 0 0 1 .33.15V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-3.59a1 1 0 0 1 .3-.7Z" })
        ]
      }
    );
  }
);
AreaChart.displayName = "AreaChart";
var ArrowDownFromLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m6 15 5.8 5.87c.1.17.29.17.4 0L18 15" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 19V7" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 3h14" })
        ]
      }
    );
  }
);
ArrowDownFromLine.displayName = "ArrowDownFromLine";
var ArrowDownLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M17 17H7.5a.5.5 0 0 1-.5-.5V7" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 8-9 9" })
        ]
      }
    );
  }
);
ArrowDownLeft.displayName = "ArrowDownLeft";
var ArrowDownRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 17h9.5a.5.5 0 0 0 .5-.5V7" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 8 9 9" })
        ]
      }
    );
  }
);
ArrowDownRight.displayName = "ArrowDownRight";
var ArrowDownToLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m6 11 5.8 5.87c.1.17.29.17.4 0L18 11" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 15V3" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 21h14" })
        ]
      }
    );
  }
);
ArrowDownToLine.displayName = "ArrowDownToLine";
var ArrowDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m6 13 5.8 5.87c.1.17.29.17.4 0L18 13" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 17V5" })
        ]
      }
    );
  }
);
ArrowDown.displayName = "ArrowDown";
var ArrowLeftFromLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m9 7-5.87 5.8c-.17.1-.17.29 0 .4L9 19" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 13h12" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 6v14" })
        ]
      }
    );
  }
);
ArrowLeftFromLine.displayName = "ArrowLeftFromLine";
var ArrowLeftToLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m13 6-5.87 5.8c-.17.1-.17.29 0 .4L13 18" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 12h12" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 5v14" })
        ]
      }
    );
  }
);
ArrowLeftToLine.displayName = "ArrowLeftToLine";
var ArrowLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12 5-6.65 6.65a.5.5 0 0 0 0 .7L12 19" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 12h13" })
        ]
      }
    );
  }
);
ArrowLeft.displayName = "ArrowLeft";
var ArrowRightFromLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 12h12" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 5v14" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 6 5.85 5.65c.2.2.2.5 0 .7L15 18" })
        ]
      }
    );
  }
);
ArrowRightFromLine.displayName = "ArrowRightFromLine";
var ArrowRightToLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 12.05h12" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 5v14" }),
          /* @__PURE__ */ jsx(Path, { d: "m11 6 5.65 5.65c.2.2.2.5 0 .7L11 18" })
        ]
      }
    );
  }
);
ArrowRightToLine.displayName = "ArrowRightToLine";
var ArrowRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12 5 6.85 6.65c.2.2.2.5 0 .7L12 19" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 12H5" })
        ]
      }
    );
  }
);
ArrowRight.displayName = "ArrowRight";
var ArrowUpFromLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m6 9 5.65-5.85c.2-.2.5-.2.7 0L18 9" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 3.8V17" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 21h14" })
        ]
      }
    );
  }
);
ArrowUpFromLine.displayName = "ArrowUpFromLine";
var ArrowUpLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m8 8 9 9" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 17V7.5c0-.28.22-.5.5-.5H17" })
        ]
      }
    );
  }
);
ArrowUpLeft.displayName = "ArrowUpLeft";
var ArrowUpRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 7h9.5c.28 0 .5.22.5.5V17" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 17 9-9" })
        ]
      }
    );
  }
);
ArrowUpRight.displayName = "ArrowUpRight";
var ArrowUpToLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m5 13 5.65-5.85c.2-.2.5-.2.7 0L17 13" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 8v13.2" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 3h14" })
        ]
      }
    );
  }
);
ArrowUpToLine.displayName = "ArrowUpToLine";
var Atom = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsxs(G, { clipPath: "url(#a)", children: [
            /* @__PURE__ */ jsx(Ellipse, { cx: 12.18, cy: 12.18, rx: 5.98, ry: 11.25, transform: "rotate(-45 12.18 12.18)" }),
            /* @__PURE__ */ jsx(Ellipse, { cx: 5.98, cy: 11.25, rx: 5.98, ry: 11.25, transform: "rotate(45 1.98 33.64)scale(-1 1)" }),
            /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 1 })
          ] }),
          /* @__PURE__ */ jsx(Defs, { children: /* @__PURE__ */ jsx(ClipPath, { id: "a", children: /* @__PURE__ */ jsx(Rect, { width: 24, height: 24 }) }) })
        ]
      }
    );
  }
);
Atom.displayName = "Atom";
var Axe = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21.96 6.7a15 15 0 0 1-5.34 7.24l-.77-2a4 4 0 0 0-1.38-1.8L9.27 6.3c-.38-.28-.45-.83-.15-1.23l2.13-2.9c.3-.4.84-.5 1.22-.23l5.2 3.82q.95.7 2.14.78l2.14.14q.02 0 .01.02Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.55 10.37 7.61 19.8c-.77 1.05-2.1 1.36-3 .7-.89-.65-.99-2.02-.22-3.07L11.33 8" })
        ]
      }
    );
  }
);
Axe.displayName = "Axe";
var Backpack = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6 22h12a2 2 0 0 0 2-2v-9a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v9c0 1.1.9 2 2 2Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 22v-6a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 10h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 18h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 6V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v2" })
        ]
      }
    );
  }
);
Backpack.displayName = "Backpack";
var Badge = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "m8.54 4.13-.97.02a3.5 3.5 0 0 0-3.42 3.42l-.02.97a.5.5 0 0 1-.14.34l-.67.7a3.5 3.5 0 0 0 0 4.84l.67.7a.5.5 0 0 1 .14.34l.02.97a3.5 3.5 0 0 0 3.42 3.42l.97.02a.5.5 0 0 1 .34.14l.7.67a3.5 3.5 0 0 0 4.84 0l.7-.67a.5.5 0 0 1 .34-.14l.97-.02a3.5 3.5 0 0 0 3.42-3.42l.02-.97a.5.5 0 0 1 .14-.34l.67-.7a3.5 3.5 0 0 0 0-4.84l-.67-.7a.5.5 0 0 1-.14-.34l-.02-.97a3.5 3.5 0 0 0-3.42-3.42l-.97-.02a.5.5 0 0 1-.34-.14l-.7-.67a3.5 3.5 0 0 0-4.84 0l-.7.67a.5.5 0 0 1-.34.14Z" })
      }
    );
  }
);
Badge.displayName = "Badge";
var Banana = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M11.74 21.58c-1.38.26-4.27-.21-6.17-.7-.92-.24-1.4-1.16-1.2-2.08.17-.81.81-1.44 1.62-1.59C13.84 15.76 14.5 14.17 15.5 5V2.5c0-.28.22-.5.5-.5h2.5c.28 0 .5.22.5.5v2.33c.4.76 1.5 1.74 1.7 2.87.66 3.65-.23 7.6-2.58 10.47-1.44 1.75-3.3 2.83-6.38 3.41Z" })
      }
    );
  }
);
Banana.displayName = "Banana";
var BarChart = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 3v17a1 1 0 0 0 1 1h17" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 6h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 11h12" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 16h8" })
        ]
      }
    );
  }
);
BarChart.displayName = "BarChart";
var BarcodeRead = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M8.4 4H5a2 2 0 0 0-2 2v3.33M15.6 4H19a2 2 0 0 1 2 2v3.33M8.4 20H5a2 2 0 0 1-2-2v-3.33M15.6 20H19a2 2 0 0 0 2-2v-3.33" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 7v2m0 8v-5" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 7v2m0 8v-5" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 7v2m0 8v-5" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 7v2m0 8v-5" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 7v2m0 8v-5" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 12h14" })
        ]
      }
    );
  }
);
BarcodeRead.displayName = "BarcodeRead";
var Barcode = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 5v14" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 5v14" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 5v14" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 5v14" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 5v14" })
        ]
      }
    );
  }
);
Barcode.displayName = "Barcode";
var Baseline = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 20h16" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 16 12.02 4.04a.02.02 0 0 0-.04 0L6 16" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 12h8" })
        ]
      }
    );
  }
);
Baseline.displayName = "Baseline";
var BatteryCharging = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6 6H4a2 2 0 0 0-2 2v8c0 1.1.9 2 2 2h2m8-12h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 10v4" }),
          /* @__PURE__ */ jsx(Path, { d: "m11 8-2.94 3.92q-.03.06.04.08h3.8q.07.02.04.08L9 16" })
        ]
      }
    );
  }
);
BatteryCharging.displayName = "BatteryCharging";
var BatteryLow = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 12, x: 2, y: 6, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M22 10v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 10v4" })
        ]
      }
    );
  }
);
BatteryLow.displayName = "BatteryLow";
var BatteryMedium = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 12, x: 2, y: 6, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M22 10v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 10v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 10v4" })
        ]
      }
    );
  }
);
BatteryMedium.displayName = "BatteryMedium";
var BatteryWarning = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6 6H4a2 2 0 0 0-2 2v8c0 1.1.9 2 2 2h2m8-12h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 10v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 7v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M10.01 17z" })
        ]
      }
    );
  }
);
BatteryWarning.displayName = "BatteryWarning";
var Battery = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 12, x: 2, y: 6, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M22 10v4" })
        ]
      }
    );
  }
);
Battery.displayName = "Battery";
var Beaker = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6 4v15c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V4" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 14h12" }),
          /* @__PURE__ */ jsx(Path, { d: "M4.5 3h15" })
        ]
      }
    );
  }
);
Beaker.displayName = "Beaker";
var BeanOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7.07 16.97 9.2 19.1a7 7 0 0 0 9.9 0l.53-.53a6.25 6.25 0 0 0 0-8.84 1 1 0 0 0-.42-.24l-2.57-.68a2 2 0 0 1-.81-.44" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.31 4.42a6.24 6.24 0 0 0-8.83 0l-.53.53A7 7 0 0 0 4.22 14" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 11.46A4 4 0 0 0 18.46 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 8a4 4 0 0 1 3-3.87" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 2 2 22" })
        ]
      }
    );
  }
);
BeanOff.displayName = "BeanOff";
var Bean = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m19.2 9.48-2.57-.68a2 2 0 0 1-1.42-1.43l-.65-2.53a1 1 0 0 0-.25-.42 6.24 6.24 0 0 0-8.83 0l-.53.53a7 7 0 0 0 0 9.9l4.24 4.24a7 7 0 0 0 9.9 0l.53-.53a6.25 6.25 0 0 0 0-8.84 1 1 0 0 0-.42-.24Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M18.46 10A4 4 0 1 1 14 4.13" })
        ]
      }
    );
  }
);
Bean.displayName = "Bean";
var Beer = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M17 8v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8" }),
          /* @__PURE__ */ jsx(Path, { d: "m14.95 7.43.39.14A2 2 0 0 0 18 5.64V5.2c0-1.25-1.1-2.21-2.3-2.02l-1.3.2c-.57.1-1.15-.07-1.6-.45l-.51-.44a2 2 0 0 0-2.58 0l-.51.44c-.45.38-1.03.55-1.6.46l-1.3-.2c-1.2-.2-2.3.76-2.3 2v.46a2 2 0 0 0 2.66 1.93l.4-.14c.6-.22 1.27-.18 1.85.1 1.33.63 2.85.63 4.18 0a2.4 2.4 0 0 1 1.86-.1Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 11h1a3 3 0 1 1 0 6h-1z" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 12v5" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 12v5" })
        ]
      }
    );
  }
);
Beer.displayName = "Beer";
var BellOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9 3.81A6 6 0 0 1 12 3c3.44 0 6.22 2.95 6.22 6.59V13" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.5 6.5a7 7 0 0 0-.72 3.09v3.82q0 .88-.38 1.68l-1.02 2.17q-.38.8-.38 1.69V19h15" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 22h4" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
BellOff.displayName = "BellOff";
var BellRing = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5.78 9.59C5.78 5.95 8.56 3 12 3s6.22 2.95 6.22 6.59v3.82q0 .89.38 1.68l1.02 2.17q.38.8.38 1.69V19H4v-.05q0-.89.38-1.69L5.4 15.1q.38-.8.38-1.68z" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 22h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 8c.17-.83.5-3.5 3-6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 2c.83.83 2.6 3.2 3 6" })
        ]
      }
    );
  }
);
BellRing.displayName = "BellRing";
var Bell = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5.78 9.59C5.78 5.95 8.56 3 12 3s6.22 2.95 6.22 6.59v3.82q0 .89.38 1.68l1.02 2.17q.38.8.38 1.69V19H4v-.05q0-.89.38-1.69L5.4 15.1q.38-.8.38-1.68z" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 22h4" })
        ]
      }
    );
  }
);
Bell.displayName = "Bell";
var Binoculars = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3.6 11.91-1.2 1.55a2 2 0 0 0-.4 1.22V19c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V8a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v2.7a2 2 0 0 1-.4 1.21Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 16h20" }),
          /* @__PURE__ */ jsx(Path, { d: "m20.4 11.91 1.2 1.55a2 2 0 0 1 .4 1.22V19a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2.7a2 2 0 0 0 .4 1.21Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 10h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 7V5a2 2 0 1 0-4 0v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 7V5a2 2 0 1 0-4 0v2" })
        ]
      }
    );
  }
);
Binoculars.displayName = "Binoculars";
var Bird = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m2 20 1.41-2m0 0 9.4-13.33A3.95 3.95 0 0 1 20 6.95V10a8 8 0 0 1-8 8z" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 18a6 6 0 0 0 4-10.47" }),
          /* @__PURE__ */ jsx(Path, { d: "m20 7 1.92.48q.03.01 0 .04L20 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 18v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 18v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 7H16" })
        ]
      }
    );
  }
);
Bird.displayName = "Bird";
var Bitcoin = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m10.11 2.79-2.2 17.86" }),
          /* @__PURE__ */ jsx(Path, { d: "m7.85 4.5 5.46.67a3.5 3.5 0 1 1-.85 6.95L7 11.45" }),
          /* @__PURE__ */ jsx(Path, { d: "m7.07 11.46 5.46.67a3.5 3.5 0 0 1-.86 6.94l-5.45-.67" }),
          /* @__PURE__ */ jsx(Path, { d: "m14.09 3.23-.25 1.99M11.9 21.1l.25-1.98" })
        ]
      }
    );
  }
);
Bitcoin.displayName = "Bitcoin";
var Blend = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 15, cy: 9, r: 7 }),
          /* @__PURE__ */ jsx(Circle, { cx: 9, cy: 15, r: 7 })
        ]
      }
    );
  }
);
Blend.displayName = "Blend";
var Blocks = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 14h8m-8 0v7a1 1 0 0 0 1 1h7m-8-8V7a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v7m0 0h7a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-7m0-8v8" }),
          /* @__PURE__ */ jsx(Rect, { width: 8, height: 8, x: 14, y: 2, rx: 1 })
        ]
      }
    );
  }
);
Blocks.displayName = "Blocks";
var BluetoothConnected = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 12V2.12q.02-.08.09-.03l4.87 4.87q.03.04 0 .08zm0 0v9.88q.02.08.09.03l4.87-4.87a.05.05 0 0 0 0-.08zm0 0L7 7m5 5-5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 12h3" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12h3" })
        ]
      }
    );
  }
);
BluetoothConnected.displayName = "BluetoothConnected";
var BluetoothOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12 12-5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 9 1.96-1.96a.05.05 0 0 0 0-.08L12.1 2.1a.05.05 0 0 0-.09.03V6" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v9.88q.02.08.09.03L17 17" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
BluetoothOff.displayName = "BluetoothOff";
var BluetoothSearching = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 12V2.12q.02-.08.09-.03l4.87 4.87q.03.04 0 .08zm0 0v9.88q.02.08.09.03l4.87-4.87a.05.05 0 0 0 0-.08zm0 0L7 7m5 5-5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 9a5 5 0 0 1 0 6" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 12.01z" })
        ]
      }
    );
  }
);
BluetoothSearching.displayName = "BluetoothSearching";
var Bluetooth = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M12 12V2.12q.02-.08.09-.03l4.87 4.87q.03.04 0 .08zm0 0v9.88q.02.08.09.03l4.87-4.87a.05.05 0 0 0 0-.08zm0 0L7 7m5 5-5 5" })
      }
    );
  }
);
Bluetooth.displayName = "Bluetooth";
var Bolt = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 8.18a2 2 0 0 1 1.03-1.75l7-3.89a2 2 0 0 1 1.94 0l7 3.89A2 2 0 0 1 21 8.18v7.64a2 2 0 0 1-1.03 1.75l-7 3.89a2 2 0 0 1-1.94 0l-7-3.89A2 2 0 0 1 3 15.82z" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 4 })
        ]
      }
    );
  }
);
Bolt.displayName = "Bolt";
var Bomb = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsxs(G, { clipPath: "url(#a)", children: [
            /* @__PURE__ */ jsx(Circle, { cx: 9.21, cy: 15.11, r: 7 }),
            /* @__PURE__ */ jsx(Path, { d: "m11 9.16 2.22-3.33a1 1 0 0 1 1.38-.28l1.67 1.11a1 1 0 0 1 .28 1.39l-2.22 3.33" }),
            /* @__PURE__ */ jsx(Path, { d: "m16 6 .25-.33a3.26 3.26 0 0 1 5.66 3.07l-.47 1.28" })
          ] }),
          /* @__PURE__ */ jsx(Defs, { children: /* @__PURE__ */ jsx(ClipPath, { id: "a", children: /* @__PURE__ */ jsx(Rect, { width: 24, height: 24 }) }) })
        ]
      }
    );
  }
);
Bomb.displayName = "Bomb";
var BookBookmark = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 17H6.5A2.5 2.5 0 0 0 4 19.5M20 17v4a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 19.5M20 17V3a1 1 0 0 0-1-1H7a3 3 0 0 0-3 3v14.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v6.92q-.01.06-.07.04l-2.9-1.45h-.05l-2.9 1.45a.05.05 0 0 1-.08-.04V2" })
        ]
      }
    );
  }
);
BookBookmark.displayName = "BookBookmark";
var BookCopy = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 20.25V10.1C3 8.94 3.92 8 5.06 8H6M3 20.25c0 .97.77 1.75 1.72 1.75h8.6a.7.7 0 0 0 .68-.7V20m-11 .25c0-.97.77-1.75 1.72-1.75H7.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 12.5h-9.28c-.95 0-1.72.78-1.72 1.75m11-1.75v2.8c0 .39-.3.7-.69.7h-8.6c-.94 0-1.71-.78-1.71-1.75m11-1.75V2.7a.7.7 0 0 0-.69-.7h-8.25C10.92 2 10 2.94 10 4.1v10.15" })
        ]
      }
    );
  }
);
BookCopy.displayName = "BookCopy";
var BookOpenCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M22 16v1.15c0 1.12-.9 2.03-2 2.03h-2.05c-1.92 0-3.8.57-5.4 1.65a1 1 0 0 1-1.1 0 9.7 9.7 0 0 0-5.4-1.65H4c-1.1 0-2-.9-2-2.03V5.02C2 3.91 2.9 3 4 3h2.05c1.92 0 3.8.58 5.4 1.66.34.22.76.22 1.1 0A9.7 9.7 0 0 1 17.94 3H20c1.1 0 2 .9 2 2.02v1.04" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 5v15" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 12.08 2.46 1.97q.04.03.07 0L22 10.08" })
        ]
      }
    );
  }
);
BookOpenCheck.displayName = "BookOpenCheck";
var BookOpenText = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M17.95 19.18H20c1.1 0 2-.9 2-2.03V5.02C22 3.91 21.1 3 20 3h-2.05c-1.92 0-3.8.58-5.4 1.66a1 1 0 0 1-1.1 0A9.7 9.7 0 0 0 6.06 3H4c-1.1 0-2 .9-2 2.02v12.13c0 1.12.9 2.03 2 2.03h2.05c1.92 0 3.8.57 5.4 1.65.34.23.76.23 1.1 0a9.7 9.7 0 0 1 5.4-1.65Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 5v15" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 9h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 9h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 13h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 13h2" })
        ]
      }
    );
  }
);
BookOpenText.displayName = "BookOpenText";
var BookOpen = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M17.95 19.18H20c1.1 0 2-.9 2-2.03V5.02C22 3.91 21.1 3 20 3h-2.05c-1.92 0-3.8.58-5.4 1.66a1 1 0 0 1-1.1 0A9.7 9.7 0 0 0 6.06 3H4c-1.1 0-2 .9-2 2.02v12.13c0 1.12.9 2.03 2 2.03h2.05c1.92 0 3.8.57 5.4 1.65.34.23.76.23 1.1 0a9.7 9.7 0 0 1 5.4-1.65Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 5v15" })
        ]
      }
    );
  }
);
BookOpen.displayName = "BookOpen";
var BookUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 17H6.5A2.5 2.5 0 0 0 4 19.5M20 17v4a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 19.5M20 17V3a1 1 0 0 0-1-1H7a3 3 0 0 0-3 3v14.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 7v6" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 10 2.96-2.96a.05.05 0 0 1 .08 0L15 10" })
        ]
      }
    );
  }
);
BookUp.displayName = "BookUp";
var Book = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M20 17H6.5A2.5 2.5 0 0 0 4 19.5M20 17v4a1 1 0 0 1-1 1H6.5A2.5 2.5 0 0 1 4 19.5M20 17V3a1 1 0 0 0-1-1H7a3 3 0 0 0-3 3v14.5" })
      }
    );
  }
);
Book.displayName = "Book";
var BookmarkCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 10 1.86 1.86q.14.12.28 0L15 8" })
        ]
      }
    );
  }
);
BookmarkCheck.displayName = "BookmarkCheck";
var BookmarkMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 11h6" })
        ]
      }
    );
  }
);
BookmarkMinus.displayName = "BookmarkMinus";
var BookmarkPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 11h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 8v6" })
        ]
      }
    );
  }
);
BookmarkPlus.displayName = "BookmarkPlus";
var BookmarkX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12.52 18.09 4.96 3a1 1 0 0 0 1.52-.86V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v16.23a1 1 0 0 0 1.52.86l4.96-3a1 1 0 0 1 1.04 0" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 7-6 6" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 7 6 6" })
        ]
      }
    );
  }
);
BookmarkX.displayName = "BookmarkX";
var Bookmark = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M5 4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v16.23a1 1 0 0 1-1.52.86l-4.96-3a1 1 0 0 0-1.04 0l-4.96 3A1 1 0 0 1 5 20.23z" })
      }
    );
  }
);
Bookmark.displayName = "Bookmark";
var BoomBox = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 20, height: 12, x: 2, y: 9, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M20 9V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 8v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 8v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 8v1" }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 15, r: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 16, cy: 15, r: 2 })
        ]
      }
    );
  }
);
BoomBox.displayName = "BoomBox";
var BotOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 20H6a2 2 0 0 1-2-2v-8c0-1.1.9-2 2-2h2m5.5 0H18a2 2 0 0 1 2 2v4.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 6V4.05a.1.1 0 0 0-.05-.05H10" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 13v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 14h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 14h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
BotOff.displayName = "BotOff";
var BotSmile = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 9c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.04a2 2 0 0 0-1.56.75l-1.01 1.26a.5.5 0 0 1-.78 0l-1-1.26A2 2 0 0 0 9.03 19H7a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 16H4a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 16h1a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 3v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 3h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.5 14.5c-.52.6-1.4 1-2.5 1q-1.79.01-2.5-1" }),
          /* @__PURE__ */ jsx(Circle, { cx: 9, cy: 11, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 15, cy: 11, r: 0.5 })
        ]
      }
    );
  }
);
BotSmile.displayName = "BotSmile";
var Bot = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 12, x: 4, y: 8, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 8V4.05a.1.1 0 0 0-.05-.05H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 13v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 13v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 14h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 14h-2" })
        ]
      }
    );
  }
);
Bot.displayName = "Bot";
var Box = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v9.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m12.49 2.27 8 4.44a1 1 0 0 1 .51.88v8.82a1 1 0 0 1-.51.88l-8 4.44a1 1 0 0 1-.98 0l-8-4.44A1 1 0 0 1 3 16.4V7.6c0-.36.2-.7.51-.88l8-4.44a1 1 0 0 1 .98 0Z" })
        ]
      }
    );
  }
);
Box.displayName = "Box";
var Boxes = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m7.5 5 4.26 1.96q.24.07.48 0L16.5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "m12.5 14 4.26 1.96q.24.07.48 0L21.5 14" }),
          /* @__PURE__ */ jsx(Path, { d: "m2.5 14 4.26 1.96q.24.07.48 0L11.5 14" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 7v11.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 16v5" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 16v5" }),
          /* @__PURE__ */ jsx(Path, { d: "m12.48 2.27 4 2.2a1 1 0 0 1 .52.87v4.32a1 1 0 0 1-.52.87l-4 2.2a1 1 0 0 1-.96 0l-4-2.2A1 1 0 0 1 7 9.66V5.34c0-.36.2-.7.52-.87l4-2.2a1 1 0 0 1 .96 0" }),
          /* @__PURE__ */ jsx(Path, { d: "m7.48 11.27 4 2.2a1 1 0 0 1 .52.87v4.32a1 1 0 0 1-.52.87l-4 2.2a1 1 0 0 1-.96 0l-4-2.2a1 1 0 0 1-.52-.87v-4.32c0-.36.2-.7.52-.87l4-2.2a1 1 0 0 1 .96 0" }),
          /* @__PURE__ */ jsx(Path, { d: "m17.48 11.27 4 2.2a1 1 0 0 1 .52.87v4.32a1 1 0 0 1-.52.87l-4 2.2a1 1 0 0 1-.96 0l-4-2.2a1 1 0 0 1-.52-.87v-4.32c0-.36.2-.7.52-.87l4-2.2a1 1 0 0 1 .96 0" })
        ]
      }
    );
  }
);
Boxes.displayName = "Boxes";
var Braces = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M16 3h1a2 2 0 0 1 2 2v4.76a2 2 0 0 0 1.1 1.8l.54.26a.2.2 0 0 1 0 .36l-.53.27A2 2 0 0 0 19 14.24V19a2 2 0 0 1-2 2h-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 21H7a2 2 0 0 1-2-2v-4.76a2 2 0 0 0-1.1-1.8l-.54-.26a.2.2 0 0 1 0-.36l.53-.27A2 2 0 0 0 5 9.76V5c0-1.1.9-2 2-2h1" })
        ]
      }
    );
  }
);
Braces.displayName = "Braces";
var BrainCircuit = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 4c.27-1.17 1.3-2 2.5-2h1.59c.5 0 .91.4.91.91V21.1c0 .5-.4.91-.91.91H9.5c-1.2 0-2.24-.83-2.51-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 4c-.27-1.17-1.3-2-2.5-2h-1.6a.9.9 0 0 0-.91.91V21.1c0 .5.4.91.91.91h1.58c1.2 0 2.24-.83 2.51-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 15a3 3 0 1 1 0-6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 15a3 3 0 1 0 0-6" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v5a4 4 0 0 0 4-4v-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 12a1 1 0 1 0 0-2 1 1 0 0 0 0 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 12h3" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 17c0 1.1.9 2 2 2h1v-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 7a1 1 0 0 0-1-1h-2v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 15c.67 1.33 1.2 4.2-2 5" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 4c1.33.33 3.6 1.8 2 5" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 4c-1.33.33-3.6 1.8-2 5" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 15c-.67 1.33-1.2 4.2 2 5" })
        ]
      }
    );
  }
);
BrainCircuit.displayName = "BrainCircuit";
var BrainCog = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 18.5c0 1.8-1.64 3.5-3.67 3.5h-.1a4 4 0 0 1-3.39-1.7l-.42-.7c-.15-.25-.58-.25-.73 0l-.43.7A4 4 0 0 1 7.88 22h-.1c-2.04 0-4.29-1.5-3.68-4" }),
          /* @__PURE__ */ jsx(Path, { d: "m10.24 8.14.3.64" }),
          /* @__PURE__ */ jsx(Path, { d: "m13.76 15.86-.3-.64" }),
          /* @__PURE__ */ jsx(Path, { d: "m8.78 13.46-.64.3" }),
          /* @__PURE__ */ jsx(Path, { d: "m15.86 10.24-.64.3" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 5.5C18 3.7 16.77 2 15.25 2h-.08c-1.08 0-2.06.66-2.54 1.7l-.32.7a.3.3 0 0 1-.55 0l-.31-.7A2.8 2.8 0 0 0 8.9 2h-.08C7.3 2 5.62 3.5 6.08 6" }),
          /* @__PURE__ */ jsx(Path, { d: "M3.91 10C1.71 11.24.64 16.86 5 18" }),
          /* @__PURE__ */ jsx(Path, { d: "M20.09 10c2.19 1.24 3.27 6.86-1.09 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M3.7 10.6a3.5 3.5 0 0 1 3.26-5.57" }),
          /* @__PURE__ */ jsx(Path, { d: "M20.26 10.6A3.5 3.5 0 0 0 17 5.03" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "m13.4 8.25-.34.94" }),
          /* @__PURE__ */ jsx(Path, { d: "m14.8 13.06.95.34" }),
          /* @__PURE__ */ jsx(Path, { d: "m9.2 10.94-.95-.34" }),
          /* @__PURE__ */ jsx(Path, { d: "m10.94 14.8-.34.95" })
        ]
      }
    );
  }
);
BrainCog.displayName = "BrainCog";
var BrickWall = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M3 9h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 15h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 3v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 15v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 3v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 9v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 15v6" })
        ]
      }
    );
  }
);
BrickWall.displayName = "BrickWall";
var BriefcaseConveyorBelt = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M18.4 6H5.6C4.72 6 4 6.58 4 7.29v6.42c0 .71.72 1.29 1.6 1.29h12.8c.88 0 1.6-.58 1.6-1.29V7.3c0-.72-.72-1.3-1.6-1.3" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 15V3.44C8 2.64 8.9 2 10 2h4c1.1 0 2 .65 2 1.44V15" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 19h16" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 19v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 19v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 19v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 19v2" })
        ]
      }
    );
  }
);
BriefcaseConveyorBelt.displayName = "BriefcaseConveyorBelt";
var BriefcaseMedical = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 20, height: 14, x: 2, y: 6, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 6V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 6v14" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 6v14" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 11v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 13h4" })
        ]
      }
    );
  }
);
BriefcaseMedical.displayName = "BriefcaseMedical";
var Briefcase = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 20, height: 14, x: 2, y: 6, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 20V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v16" })
        ]
      }
    );
  }
);
Briefcase.displayName = "Briefcase";
var Brush = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m2.25 21.32 2.5-6.67A1 1 0 0 1 5.7 14h12.62a1 1 0 0 1 .93.65l2.5 6.67a.5.5 0 0 1-.46.68H2.72a.5.5 0 0 1-.47-.68" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 14a2 2 0 1 1 0-4h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 10h4a2 2 0 1 1 0 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 10V4a2 2 0 1 1 4 0v6" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 22 1-4" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 22-1-4" })
        ]
      }
    );
  }
);
Brush.displayName = "Brush";
var BugOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M18 12.5V10a3 3 0 0 0-3-3h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 17.32A6 6 0 0 1 6 14v-4a3 3 0 0 1 1.34-2.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 5v1a3 3 0 0 0 3 3m15-4v1a3 3 0 0 1-3 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 21v-1a3 3 0 0 1 3-3" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 2 1.5 1.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.5 3.5 16 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 13h3m12.5 0H21" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v8" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 7V6a3 3 0 0 0-5.24-2" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
BugOff.displayName = "BugOff";
var BugPlay = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M18 10a3 3 0 0 0-3-3H9a3 3 0 0 0-3 3v4a6 6 0 0 0 4 5.66" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 5v1a3 3 0 0 0 3 3m15-4v1a3 3 0 0 1-3 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 21v-1a3 3 0 0 1 3-3" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 2 1.5 1.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.5 3.5 16 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 13h3" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 7V6a3 3 0 1 0-6 0v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M20.87 16.31 15 13.48a.7.7 0 0 0-1 .63v6.6a.7.7 0 0 0 1.08.6l5.87-3.78a.7.7 0 0 0-.08-1.22Z" })
        ]
      }
    );
  }
);
BugPlay.displayName = "BugPlay";
var Bug = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 20a6 6 0 0 1-6-6v-4a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4a6 6 0 0 1-6 6Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 5v1a3 3 0 0 0 3 3m15-4v1a3 3 0 0 1-3 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 21v-1a3 3 0 0 1 3-3m15 4v-1a3 3 0 0 0-3-3" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 2 1.5 1.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.5 3.5 16 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 13h3m12 0h3" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 11v9" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 7V6a3 3 0 1 0-6 0v1" })
        ]
      }
    );
  }
);
Bug.displayName = "Bug";
var Building = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 20, x: 4, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 6H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 10H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 14H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 6H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 10H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 14H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 6H16" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 10H16" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 14H16" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 22v-3a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3" })
        ]
      }
    );
  }
);
Building.displayName = "Building";
var Cable = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 10h2a2 2 0 0 0 2-2V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2c0 1.1.9 2 2 2Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 14h2a2 2 0 0 1 2 2v2a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-2c0-1.1.9-2 2-2Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 3v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 21v-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 3v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 21v-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 10v7.5a3.5 3.5 0 1 0 7 0v-11a3.5 3.5 0 1 1 7 0V14" })
        ]
      }
    );
  }
);
Cable.displayName = "Cable";
var CakeSlice = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m10.5 5.55 3.04-2.22c.29-.2.66-.25.97-.09 3.2 1.6 5.87 5.19 6.45 7.57q.04.2.04.39V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-7.98a2 2 0 0 1 .82-1.62L7 8.1" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 13h13" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 17h13" }),
          /* @__PURE__ */ jsx(Circle, { cx: 9, cy: 7, r: 2 })
        ]
      }
    );
  }
);
CakeSlice.displayName = "CakeSlice";
var Calculator2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 6h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 14H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 14H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 18H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 18H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 14H16" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 18H16" })
        ]
      }
    );
  }
);
Calculator2.displayName = "Calculator2";
var Calculator = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 20, x: 4, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 6h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 10H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 14H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 14H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 18H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 14v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 18H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 10H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 10H16" })
        ]
      }
    );
  }
);
Calculator.displayName = "Calculator";
var CalendarCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M19 4H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 10h18" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 16.4 1.93 1.54q.07.05.13 0L15 14" })
        ]
      }
    );
  }
);
CalendarCheck.displayName = "CalendarCheck";
var CalendarClock = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 10h8" }),
          /* @__PURE__ */ jsx(Circle, { cx: 17, cy: 17, r: 5 }),
          /* @__PURE__ */ jsx(Path, { d: "M17 15v2.51l1.5.99" })
        ]
      }
    );
  }
);
CalendarClock.displayName = "CalendarClock";
var CalendarDays = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M19 4H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 10h18" }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 14, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 18, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 18, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 16, cy: 18, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 14, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 16, cy: 14, r: 0.5 })
        ]
      }
    );
  }
);
CalendarDays.displayName = "CalendarDays";
var CalendarHeart = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 10h18" }),
          /* @__PURE__ */ jsx(Path, { d: "m18.07 16.6.42.48h.02l.42-.48c1.1-1.25 3.07-.42 3.07 1.3 0 .53-.22 1.05-.6 1.4l-2.83 2.67a.1.1 0 0 1-.14 0l-2.83-2.66c-.38-.36-.6-.88-.6-1.42 0-1.71 1.97-2.54 3.07-1.29" })
        ]
      }
    );
  }
);
CalendarHeart.displayName = "CalendarHeart";
var CalendarMinus2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 10h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 16h4" })
        ]
      }
    );
  }
);
CalendarMinus2.displayName = "CalendarMinus2";
var CalendarMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 15V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 10h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 19h6" })
        ]
      }
    );
  }
);
CalendarMinus.displayName = "CalendarMinus";
var CalendarPlus2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 10h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 16h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 14v4" })
        ]
      }
    );
  }
);
CalendarPlus2.displayName = "CalendarPlus2";
var CalendarPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 12V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 10h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 19h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 16v6" })
        ]
      }
    );
  }
);
CalendarPlus.displayName = "CalendarPlus";
var CalendarRange = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 9h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M7.01 13H7" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.01 17H17" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 13h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 17h6" })
        ]
      }
    );
  }
);
CalendarRange.displayName = "CalendarRange";
var CalendarSearch = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 9h18" }),
          /* @__PURE__ */ jsx(Circle, { cx: 18, cy: 17, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M20.5 19.5 22 21" })
        ]
      }
    );
  }
);
CalendarSearch.displayName = "CalendarSearch";
var CalendarX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M19 4H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 10h18" }),
          /* @__PURE__ */ jsx(Path, { d: "m10 14 4 4" }),
          /* @__PURE__ */ jsx(Path, { d: "m10 18 4-4" })
        ]
      }
    );
  }
);
CalendarX.displayName = "CalendarX";
var Calendar = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 4, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 10h18" })
        ]
      }
    );
  }
);
Calendar.displayName = "Calendar";
var Candy = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6.86 21.85a4.2 4.2 0 0 0-2.32-1.18l-1-.16a.1.1 0 0 1-.04-.05l-.1-.86a4 4 0 0 0-1.13-2.33c-.25-.26-.06-.68.3-.68l4.1.03a1 1 0 0 1 1 1l-.1 3.96c0 .36-.45.53-.71.27Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 8.5v9" }),
          /* @__PURE__ */ jsx(Rect, { width: 8.42, height: 12.61, rx: 4.21, transform: "matrix(.7071 .7071 -.72774 .68586 13.61 4.7)" }),
          /* @__PURE__ */ jsx(Path, { d: "M21.73 6.73A4 4 0 0 1 20.6 4.4l-.1-.86a.1.1 0 0 0-.04-.05l-1-.16a4.2 4.2 0 0 1-2.32-1.18c-.26-.26-.7-.09-.72.27l-.1 3.95a1 1 0 0 0 1.01 1.01l4.1.03c.36 0 .55-.42.3-.68Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 6.5v9" })
        ]
      }
    );
  }
);
Candy.displayName = "Candy";
var Cannabis = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12.01 2.01C10.1 3.98 9.82 7.36 9.97 8.9q0 0 0 0 .05.14.03.1C8.97 7.85 5.79 6 3.05 6a.1.1 0 0 0-.05.05c.11 2.65 2.68 4.87 3.92 5.9q.02.04-.02.05A6.1 6.1 0 0 0 2 14.95q0 .05.03.07c1 .5 2.97.97 5.9.98q.03.01.02.05C6.5 18.48 6.97 18.03 6 20.93q0 .06.05.07c.71-.04 4.44-.58 5.9-2.96a.03.03 0 0 1 .06 0c1.46 2.38 5.32 3.03 6.03 3.07q.06-.01.05-.07c-.96-2.9-.63-2.56-2.08-5q-.01-.03.02-.04c2.93 0 4.9-.49 5.9-.98a.1.1 0 0 0 .02-.07A6.1 6.1 0 0 0 17.08 12q-.05-.02-.02-.05c1.25-.9 3.74-3.15 3.98-5.87a.1.1 0 0 0-.05-.05c-2.66-.14-5.77 1.79-6.93 2.91a.03.03 0 0 1-.05-.02c.12-1.6-.06-5-1.93-6.9a.1.1 0 0 0-.07 0Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 18.5V22" })
        ]
      }
    );
  }
);
Cannabis.displayName = "Cannabis";
var CaptionsOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 15.5V7a2 2 0 0 0-2-2h-8.5M19 19H5a2 2 0 0 1-2-2V7c0-1.1.9-2 2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 11h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.5 11h.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 15h4" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
CaptionsOff.displayName = "CaptionsOff";
var Captions = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 11h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 15h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 11h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 15h4" })
        ]
      }
    );
  }
);
Captions.displayName = "Captions";
var CarFront = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 8, x: 3, y: 10, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "m19 10-1.5-3.74A2 2 0 0 0 15.65 5h-7.3A2 2 0 0 0 6.5 6.26L5 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 10 3 7" }),
          /* @__PURE__ */ jsx(Path, { d: "m19 10 2-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 18v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 18v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M7.01 14H7" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.01 14H17" })
        ]
      }
    );
  }
);
CarFront.displayName = "CarFront";
var CarTaxiFront = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 8, x: 3, y: 10, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "m19 10-1.5-3.74A2 2 0 0 0 15.65 5h-7.3A2 2 0 0 0 6.5 6.26L5 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 10 3 7" }),
          /* @__PURE__ */ jsx(Path, { d: "m19 10 2-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 18v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 18v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M7.01 14H7" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.01 14H17" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 2h4" })
        ]
      }
    );
  }
);
CarTaxiFront.displayName = "CarTaxiFront";
var Caravan = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8c0 1.1.9 2 2 2h2m12 0h-8m8 0h3a1 1 0 0 0 1-1v-1" }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 19, r: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M14 19v-9a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v9" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2" })
        ]
      }
    );
  }
);
Caravan.displayName = "Caravan";
var Carrot = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3.75 21.68 10.2-5.07a5.1 5.1 0 0 0 1.3-8.14 4.94 4.94 0 0 0-8 1.42L2.4 20.32c-.4.87.5 1.78 1.35 1.36Z" }),
          /* @__PURE__ */ jsx(Path, { d: "m15.38 8.6 4.36-.9a2.06 2.06 0 0 1 2.45 2.24c-.16 1.6-2 2.4-3.27 1.42zm0 0L12.8 5.3a2.08 2.08 0 0 1 1.48-3.38 2.1 2.1 0 0 1 2.12 2.6z" }),
          /* @__PURE__ */ jsx(Path, { d: "m6 14 1.5 1.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 16-2-2.5" })
        ]
      }
    );
  }
);
Carrot.displayName = "Carrot";
var CassetteTape = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 20h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 12h8" }),
          /* @__PURE__ */ jsx(Path, { d: "m6 20 .81-3.24a1 1 0 0 1 .97-.76h8.44a1 1 0 0 1 .97.76L18 20" })
        ]
      }
    );
  }
);
CassetteTape.displayName = "CassetteTape";
var Castle = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 11h20M2 11v8c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-8M2 11V9m20 2V9" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 5h12M6 5v6h12V5M6 5V3m12 2V3" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 5V3" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 5V3" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 21v-3a3 3 0 1 0-6 0v3" })
        ]
      }
    );
  }
);
Castle.displayName = "Castle";
var Cat = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3.97 10.25-.85-6.02c-.07-.5.24-.97.74-1.01 1.45-.12 3.85.2 6.11 2.12q.03.03.06 0c.53-.32 2-.75 3.94.01h.05c1.08-1.08 3.7-2.84 6.25-2.22.44.1.69.55.62 1l-.86 6.16q-.02.22.03.42c3.68 14.2-20.73 13.24-16.15.04q.1-.25.05-.5Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 13H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 13H16" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 17h2" })
        ]
      }
    );
  }
);
Cat.displayName = "Cat";
var CctvOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m2.1 9.14.93.38V9.5l.02-.02zM4.8 4.89a1 1 0 0 0-.59-1.27c-.52-.2-1.1.07-1.3.59l.95.34zm-1.62 7.17-.4.91zm12.65 3.91a1 1 0 0 0-.52-1.3c-.5-.22-1.1.01-1.32.52l.92.4zm-2.5.28.41-.91zM2.12 9.14l.94.34 1.74-4.59-.94-.34-.94-.34-1.74 4.58zm1.06 2.92.4-.92c-.54-.23-.85-.9-.54-1.62l-.92-.38-.92-.4a3.15 3.15 0 0 0 1.58 4.23zm11.73 3.52-.92-.4a.3.3 0 0 1-.14.15q-.1.02-.1 0l-.41.92-.4.92a2.24 2.24 0 0 0 2.89-1.2zm-1.57.67.4-.92-10.17-4.2-.4.93-.38.92 10.16 4.2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M10.9 3.8c-.5-.22-1.1 0-1.32.51-.22.5 0 1.1.51 1.31l.41-.91zm6.35 3.8-.4.91zm.52 1.46-.92-.39zm-2 2.05c-.21.5.02 1.09.53 1.3.5.22 1.1-.01 1.32-.52l-.92-.39zM10.5 4.7l-.4.91 6.74 2.9.4-.92.41-.92-6.74-2.89zm7.27 4.35-.92-.39-1.07 2.44.92.39.92.4 1.07-2.45zm-.52-1.46-.4.91v.01l.02.02q.01.04-.02.13l.92.4.92.38c.46-1.03.07-2.3-1.04-2.77z" }),
          /* @__PURE__ */ jsx(Path, { d: "m20.34 14.5 1.6-3.62-.01-.02-5.1.34" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 21v-4" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 19h3.35a1 1 0 0 0 .91-.6L8 14.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M7.01 8.5H7" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
CctvOff.displayName = "CctvOff";
var Cctv = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3.17 12.06-.4.91zM2.1 9.14l.92.38V9.5l.02-.02zm12.79 6.44.92.4zm-1.57.67.4-.91zm3.92-8.65-.4.91zm.52 1.46-.92-.39zM7 3.2l.4-.91zM3.85 4.55l-.92-.39-.01.02-.01.03zM6.99 3.2l-.4.92 10.25 4.4.4-.92.41-.92L7.4 2.28zm10.78 5.86-.92-.39-2.87 6.52.92.4.92.38 2.87-6.52zm-4.44 7.2.4-.93-10.17-4.2-.4.93-.38.92 10.16 4.2zM2.1 9.13l.94.34 1.74-4.59-.94-.34-.94-.34-1.74 4.58zm1.06 2.92.4-.92c-.54-.23-.85-.9-.54-1.62l-.92-.38-.92-.4a3.15 3.15 0 0 0 1.58 4.23zm11.73 3.52-.92-.4a.3.3 0 0 1-.14.15q-.1.02-.1 0l-.41.92-.4.92a2.24 2.24 0 0 0 2.89-1.2zm2.35-7.98-.4.91v.01l.02.02q.01.04-.02.13l.92.4.92.38c.46-1.03.07-2.3-1.04-2.77zM6.99 3.2l.4-.91a3.47 3.47 0 0 0-4.46 1.87l.92.39.92.39c.34-.78 1.2-1.09 1.81-.82z" }),
          /* @__PURE__ */ jsx(Path, { d: "m15.9 13.33 3.22 3.88h.02l2.8-6.33-.01-.02-5.1.34" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 21v-4" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 19h3.35a1 1 0 0 0 .91-.6L8 14.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M7.01 8.5H7" })
        ]
      }
    );
  }
);
Cctv.displayName = "Cctv";
var ChartCandlestick = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 3v16c0 1.1.9 2 2 2h16" }),
          /* @__PURE__ */ jsx(Rect, { width: 4, height: 6, x: 7, y: 9, rx: 1 }),
          /* @__PURE__ */ jsx(Rect, { width: 4, height: 8, x: 15, y: 5, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M17 5V3" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 13v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 15v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 9V5" })
        ]
      }
    );
  }
);
ChartCandlestick.displayName = "ChartCandlestick";
var ChartGantt = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 3v16c0 1.1.9 2 2 2h16" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 6h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 11h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 16h6" })
        ]
      }
    );
  }
);
ChartGantt.displayName = "ChartGantt";
var ChartLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 3v16c0 1.1.9 2 2 2h16" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 13 3.53-3.98h.03l4.7 4.96h.03L20 8" })
        ]
      }
    );
  }
);
ChartLine.displayName = "ChartLine";
var ChartNetwork = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 3v16c0 1.1.9 2 2 2h16" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 6, r: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 16, cy: 12, r: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 9, cy: 15, r: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "m20 4-6 1.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m13 8 1.5 2.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 13-3 1" })
        ]
      }
    );
  }
);
ChartNetwork.displayName = "ChartNetwork";
var ChartQuadrant = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 3v16c0 1.1.9 2 2 2h16" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 3v18" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12h18" }),
          /* @__PURE__ */ jsx(Circle, { cx: 7.5, cy: 7.5, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 17.5, cy: 5.5, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 7.5, cy: 16.5, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 19.5, cy: 16.5, r: 0.5 })
        ]
      }
    );
  }
);
ChartQuadrant.displayName = "ChartQuadrant";
var ChartScatter = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 3v16c0 1.1.9 2 2 2h16" }),
          /* @__PURE__ */ jsx(Circle, { cx: 18.5, cy: 5.5, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 7.5, cy: 16.5, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12.5, cy: 11.5, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 17.5, cy: 15.5, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 7.5, cy: 7.5, r: 0.5 })
        ]
      }
    );
  }
);
ChartScatter.displayName = "ChartScatter";
var ChartSpline = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 3v16c0 1.1.9 2 2 2h16" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 16c0-2.5 1.5-10.5 6-5 2.92 3.57 5.33-3.17 5-6" })
        ]
      }
    );
  }
);
ChartSpline.displayName = "ChartSpline";
var ChatBubbleLeftRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M18 7.9V5.57A1.6 1.6 0 0 0 16.4 4H3.6C2.72 4 2 4.7 2 5.57v11.04c0 .32.37.5.64.31l2.94-2.14q.42-.3.95-.3H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 17.67H9.4c-.77 0-1.4-.65-1.4-1.45V9.45C8 8.65 8.63 8 9.4 8h11.2c.77 0 1.4.65 1.4 1.45v10.19c0 .3-.33.47-.56.29l-2.57-1.98a1.4 1.4 0 0 0-.83-.28z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 11h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 14h4" })
        ]
      }
    );
  }
);
ChatBubbleLeftRight.displayName = "ChatBubbleLeftRight";
var Chat = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v9.3a2 2 0 0 1-2 2H7.66a2 2 0 0 0-1.19.4L2.8 20.4A.5.5 0 0 1 2 20z" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 8h11" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 13h9" })
        ]
      }
    );
  }
);
Chat.displayName = "Chat";
var CheckCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m2 11.61 5.28 5.24c.2.2.55.2.75 0L19 5.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m22 9-7.65 8.12a.5.5 0 0 1-.71.02L13 16.5" })
        ]
      }
    );
  }
);
CheckCheck.displayName = "CheckCheck";
var Check = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "m4 11.61 5.28 5.24c.2.2.55.2.75 0L20 6" })
      }
    );
  }
);
Check.displayName = "Check";
var ChefHat = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5.63 11.88A4.2 4.2 0 0 1 3 8a4 4 0 0 1 4-4h1.21q.28-.02.44-.24a4.06 4.06 0 0 1 6.7 0q.16.23.44.24H17a4 4 0 0 1 4 4c0 1.73-1.1 3.3-2.63 3.88a.6.6 0 0 0-.37.5V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6.61a.6.6 0 0 0-.37-.5Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 16h12" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 11v5" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 11v5" })
        ]
      }
    );
  }
);
ChefHat.displayName = "ChefHat";
var Cherry = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6.99 13.59c-6.72-3.36-6.55 8.83-.1 8.4h.21c6.46.43 6.63-11.76-.09-8.4z" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 13.5C8.67 12 12 7.6 12 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 13.5C16.33 10.33 14 5 12 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M21.98 7C17.5 8 13.02 4.53 12 2.03l.01-.03c4.48-.98 8.96 2.5 9.97 4.99z" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.99 13.59c-6.72-3.36-6.55 8.83-.1 8.4h.21c6.46.43 6.63-11.76-.09-8.4z" })
        ]
      }
    );
  }
);
Cherry.displayName = "Cherry";
var ChevronDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "m6 9 5.65 5.65c.2.2.5.2.7 0L18 9" })
      }
    );
  }
);
ChevronDown.displayName = "ChevronDown";
var ChevronLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "m15 6-5.85 5.65c-.2.2-.2.5 0 .7L15 18" })
      }
    );
  }
);
ChevronLeft.displayName = "ChevronLeft";
var ChevronRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "m9 6 5.85 5.65c.2.2.2.5 0 .7L9 18" })
      }
    );
  }
);
ChevronRight.displayName = "ChevronRight";
var ChevronUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "m6 15 5.65-5.65c.2-.2.5-.2.7 0L18 15" })
      }
    );
  }
);
ChevronUp.displayName = "ChevronUp";
var ChevronsDownUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m7 4 4.7 4.87a.4.4 0 0 0 .6 0L17 4" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 20 4.65-4.65c.2-.2.5-.2.7 0L17 20" })
        ]
      }
    );
  }
);
ChevronsDownUp.displayName = "ChevronsDownUp";
var ChevronsDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m7 6 4.7 4.87a.4.4 0 0 0 .6 0L17 6" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 13 4.7 4.87a.4.4 0 0 0 .6 0L17 13" })
        ]
      }
    );
  }
);
ChevronsDown.displayName = "ChevronsDown";
var ChevronsLeftRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m15 7 4.87 4.7a.4.4 0 0 1 0 .6L15 17" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 7-4.87 4.7a.4.4 0 0 0 0 .6L9 17" })
        ]
      }
    );
  }
);
ChevronsLeftRight.displayName = "ChevronsLeftRight";
var ChevronsLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m18 7-4.87 4.7a.4.4 0 0 0 0 .6L18 17" }),
          /* @__PURE__ */ jsx(Path, { d: "m11 7-4.87 4.7a.4.4 0 0 0 0 .6L11 17" })
        ]
      }
    );
  }
);
ChevronsLeft.displayName = "ChevronsLeft";
var ChevronsRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m6 7 4.87 4.7a.4.4 0 0 1 0 .6L6 17" }),
          /* @__PURE__ */ jsx(Path, { d: "m13 7 4.87 4.7a.4.4 0 0 1 0 .6L13 17" })
        ]
      }
    );
  }
);
ChevronsRight.displayName = "ChevronsRight";
var ChevronsUpDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m7 9 4.65-4.65c.2-.2.5-.2.7 0L17 9" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 15 4.65 4.65c.2.2.5.2.7 0L17 15" })
        ]
      }
    );
  }
);
ChevronsUpDown.displayName = "ChevronsUpDown";
var ChevronsUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m7 11 4.65-4.65c.2-.2.5-.2.7 0L17 11" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 18 4.65-4.65c.2-.2.5-.2.7 0L17 18" })
        ]
      }
    );
  }
);
ChevronsUp.displayName = "ChevronsUp";
var CigaretteOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21.5 16a.5.5 0 0 0 .5-.5V13a1 1 0 0 0-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 3c0 3 2.5 3.5 3 6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 3c0 3 2.5 3.5 3 6" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 12v4" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
CigaretteOff.displayName = "CigaretteOff";
var Cigarette = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 12a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 3c0 3 2.5 3.5 3 6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 3c0 3 2.5 3.5 3 6" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 12v4" })
        ]
      }
    );
  }
);
Cigarette.displayName = "Cigarette";
var CircleArrowDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m8 12 3.87 3.91c.07.12.19.12.26 0L16 12" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 15V8" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 })
        ]
      }
    );
  }
);
CircleArrowDown.displayName = "CircleArrowDown";
var CircleArrowLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12 8-3.91 3.87c-.12.07-.12.19 0 .26L12 16" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 12h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20" })
        ]
      }
    );
  }
);
CircleArrowLeft.displayName = "CircleArrowLeft";
var CircleArrowOutUpLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3 3 8 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 8V2.5c0-.28.22-.5.5-.5H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 12A10 10 0 1 0 12 2" })
        ]
      }
    );
  }
);
CircleArrowOutUpLeft.displayName = "CircleArrowOutUpLeft";
var CircleArrowOutUpRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M16 2h5.5c.28 0 .5.22.5.5V8" }),
          /* @__PURE__ */ jsx(Path, { d: "m13 11 8-8" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 12A10 10 0 1 1 12 2" })
        ]
      }
    );
  }
);
CircleArrowOutUpRight.displayName = "CircleArrowOutUpRight";
var CircleArrowRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12 8 3.91 3.87c.12.07.12.19 0 .26L12 16" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 12H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20" })
        ]
      }
    );
  }
);
CircleArrowRight.displayName = "CircleArrowRight";
var CircleArrowUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m8 12 3.87-3.91c.07-.12.19-.12.26 0L16 12" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 9v7" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0" })
        ]
      }
    );
  }
);
CircleArrowUp.displayName = "CircleArrowUp";
var CircleCheckBig = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21.54 9A10 10 0 1 1 15 2.46" }),
          /* @__PURE__ */ jsx(Path, { d: "m9.5 10.5 2.23 1.85a1 1 0 0 0 1.44-.23L21 3" })
        ]
      }
    );
  }
);
CircleCheckBig.displayName = "CircleCheckBig";
var CircleCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "m9 13 1.73 1.35a1 1 0 0 0 1.44-.23L15 10" })
        ]
      }
    );
  }
);
CircleCheck.displayName = "CircleCheck";
var CircleChevronDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m8 10 3.76 3.9c.13.13.35.13.48 0L16 10" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 })
        ]
      }
    );
  }
);
CircleChevronDown.displayName = "CircleChevronDown";
var CircleChevronLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m14 16-3.65-3.65a.5.5 0 0 1 0-.7L14 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20" })
        ]
      }
    );
  }
);
CircleChevronLeft.displayName = "CircleChevronLeft";
var CircleChevronRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m10 16 3.65-3.65a.5.5 0 0 0 0-.7L10 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20" })
        ]
      }
    );
  }
);
CircleChevronRight.displayName = "CircleChevronRight";
var CircleChevronUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m8 14 3.65-3.65c.2-.2.5-.2.7 0L16 14" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20" })
        ]
      }
    );
  }
);
CircleChevronUp.displayName = "CircleChevronUp";
var CircleDollarSign = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 6v12" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" })
        ]
      }
    );
  }
);
CircleDollarSign.displayName = "CircleDollarSign";
var CircleDotDashed = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21.81 10.05a10 10 0 0 1 0 3.9m-1.5-7.5a10 10 0 0 0-2.75-2.77m-3.6-1.49a10 10 0 0 0-3.91 0m-3.6 1.5q-1.66 1.1-2.77 2.75m-1.49 3.6a10 10 0 0 0 0 3.91m1.5 3.6a10 10 0 0 0 2.75 2.77m3.6 1.49a10 10 0 0 0 3.91 0m3.6-1.5a10 10 0 0 0 2.77-2.75" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 1 })
        ]
      }
    );
  }
);
CircleDotDashed.displayName = "CircleDotDashed";
var CircleDot = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 1 })
        ]
      }
    );
  }
);
CircleDot.displayName = "CircleDot";
var CircleEqual = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M7 10h10" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 14h10" })
        ]
      }
    );
  }
);
CircleEqual.displayName = "CircleEqual";
var CircleFadingArrowUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 18a10 10 0 0 0-8-16" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 20.66a10 10 0 0 1-7 1.14" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 20a10 10 0 0 1-2.66-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M2.05 13a10 10 0 0 1 .15-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 6q.46-.6 1-1.14" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 8v8" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 12 3.96-3.96a.05.05 0 0 1 .08 0L16 12" })
        ]
      }
    );
  }
);
CircleFadingArrowUp.displayName = "CircleFadingArrowUp";
var CircleFadingPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 18a10 10 0 0 0-8-16" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 20.66a10 10 0 0 1-7 1.14" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 20a10 10 0 0 1-2.66-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M2.05 13a10 10 0 0 1 .15-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 6q.46-.6 1-1.14" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 8v8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 12h8" })
        ]
      }
    );
  }
);
CircleFadingPlus.displayName = "CircleFadingPlus";
var CircleGauge = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M15 2.46A10 10 0 1 0 21.54 9" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "m13.5 10.5 5-5" })
        ]
      }
    );
  }
);
CircleGauge.displayName = "CircleGauge";
var CircleLetterC = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M14.65 15a4 4 0 1 1 0-6" })
        ]
      }
    );
  }
);
CircleLetterC.displayName = "CircleLetterC";
var CircleLetterPOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 4.86a10 10 0 0 1 14.18 14.1" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.13 21.5A10 10 0 0 1 2 12a10 10 0 0 1 .46-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 8.5c0-.28.22-.5.5-.5H13a2 2 0 1 1 0 4h-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 15v1" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
CircleLetterPOff.displayName = "CircleLetterPOff";
var CircleLetterP = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M9 12V8.5c0-.28.22-.5.5-.5H13a2 2 0 1 1 0 4zm0 0v4" })
        ]
      }
    );
  }
);
CircleLetterP.displayName = "CircleLetterP";
var CircleMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 12h8" })
        ]
      }
    );
  }
);
CircleMinus.displayName = "CircleMinus";
var CirclePause = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M10 15V9" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 15V9" })
        ]
      }
    );
  }
);
CirclePause.displayName = "CirclePause";
var CirclePercent = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "m15 9-6 6" }),
          /* @__PURE__ */ jsx(Path, { d: "M9.01 9H9" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.01 15H15" })
        ]
      }
    );
  }
);
CirclePercent.displayName = "CirclePercent";
var CirclePile = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 5, r: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 19, r: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 12, r: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 4, cy: 19, r: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 16, cy: 12, r: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 20, cy: 19, r: 2 })
        ]
      }
    );
  }
);
CirclePile.displayName = "CirclePile";
var CirclePlay = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M9 8.8v6.4a1 1 0 0 0 1.53.84l5.11-3.2a1 1 0 0 0 0-1.69l-5.11-3.2A1 1 0 0 0 9 8.8Z" })
        ]
      }
    );
  }
);
CirclePlay.displayName = "CirclePlay";
var CirclePlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 8v8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 12h8" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 })
        ]
      }
    );
  }
);
CirclePlus.displayName = "CirclePlus";
var CirclePower = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 9a5 5 0 1 0 8 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 11V7" })
        ]
      }
    );
  }
);
CirclePower.displayName = "CirclePower";
var CircleQuestionMark = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M9 9c.89-3.1 5.85-2.16 5.45 1.11-.11.92-1.06 1.4-1.76 1.99q-.4.32-.69.9" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 17H12" })
        ]
      }
    );
  }
);
CircleQuestionMark.displayName = "CircleQuestionMark";
var CircleSlash2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M2 22 22 2" })
        ]
      }
    );
  }
);
CircleSlash2.displayName = "CircleSlash2";
var CircleSlash = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "m15 9-6 6" })
        ]
      }
    );
  }
);
CircleSlash.displayName = "CircleSlash";
var CircleUser = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 20c0-2.76-2.69-5-6-5s-6 2.24-6 5" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 })
        ]
      }
    );
  }
);
CircleUser.displayName = "CircleUser";
var CircleX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "m9 9 6 6" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 9-6 6" })
        ]
      }
    );
  }
);
CircleX.displayName = "CircleX";
var Circle41 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 })
      }
    );
  }
);
Circle41.displayName = "Circle";
var Citrus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M8.07 4.34a8.21 8.21 0 0 0 11.57 11.57" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.2 22c2.77 0 5.32-1.09 7.37-2.66a.5.5 0 0 0 .04-.73L5.38 2.38a.5.5 0 0 0-.72.04A12 12 0 0 0 2 9.88C2 16.58 7.46 22 14.2 22Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.5 10H12a2 2 0 0 1 2 2v5.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M13.5 10.5 9 15" })
        ]
      }
    );
  }
);
Citrus.displayName = "Citrus";
var Clapperboard = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 11v8c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-8" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 11h18" }),
          /* @__PURE__ */ jsx(Path, { d: "m3 11 17-5" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 6 3 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.5 4.5 15 7" }),
          /* @__PURE__ */ jsx(Path, { d: "m3 11-.53-2.14a2 2 0 0 1 1.37-2.4L17 2.59a2 2 0 0 1 2.5 1.43L20 6" })
        ]
      }
    );
  }
);
Clapperboard.displayName = "Clapperboard";
var ClipboardCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" }),
          /* @__PURE__ */ jsx(Rect, { width: 8, height: 4, x: 8, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "m9 14.12 1.98 1.98q.14.12.28 0L15 12" })
        ]
      }
    );
  }
);
ClipboardCheck.displayName = "ClipboardCheck";
var ClipboardCopy = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 10V6a2 2 0 0 0-2-2h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 14h-8" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 18-3.99-3.96a.05.05 0 0 1 0-.08L15 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2v-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" })
        ]
      }
    );
  }
);
ClipboardCopy.displayName = "ClipboardCopy";
var ClipboardList = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" }),
          /* @__PURE__ */ jsx(Rect, { width: 8, height: 4, x: 8, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 18h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 14h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 10h4" }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 18, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 14, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 10, r: 0.5 })
        ]
      }
    );
  }
);
ClipboardList.displayName = "ClipboardList";
var ClipboardPaste = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 8V6a2 2 0 0 0-2-2h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 14h8" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 18 3.99-3.96a.05.05 0 0 0 0-.08L16 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" })
        ]
      }
    );
  }
);
ClipboardPaste.displayName = "ClipboardPaste";
var ClipboardPenLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M19.73 5A2 2 0 0 0 18 4h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 18h1" }),
          /* @__PURE__ */ jsx(Path, { d: "m13 17.98.82-3.3a1 1 0 0 1 .24-.4l4.72-4.73a1.89 1.89 0 1 1 2.67 2.67l-4.72 4.72a1 1 0 0 1-.42.24l-3.29.82q-.02 0-.02-.02Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" })
        ]
      }
    );
  }
);
ClipboardPenLine.displayName = "ClipboardPenLine";
var ClipboardPen = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 8V6a2 2 0 0 0-2-2h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h1.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m11.5 21.97.93-3.7a1 1 0 0 1 .27-.47l5.3-5.3a2.12 2.12 0 0 1 3 3l-5.3 5.3a1 1 0 0 1-.47.27l-3.7.92z" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" })
        ]
      }
    );
  }
);
ClipboardPen.displayName = "ClipboardPen";
var ClipboardPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 2h-4a2 2 0 1 0 0 4h4a2 2 0 1 0 0-4" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 11v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 14h6" })
        ]
      }
    );
  }
);
ClipboardPlus.displayName = "ClipboardPlus";
var ClipboardType = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 12.5v-1.45q0-.05.05-.05h5.9q.05 0 .05.05v1.45" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 6h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 11v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 17h2" })
        ]
      }
    );
  }
);
ClipboardType.displayName = "ClipboardType";
var ClipboardX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 2h-4a2 2 0 1 0 0 4h4a2 2 0 1 0 0-4" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 11 6 6" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 17 6-6" })
        ]
      }
    );
  }
);
ClipboardX.displayName = "ClipboardX";
var Clipboard = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M8 4H6a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" }),
          /* @__PURE__ */ jsx(Rect, { width: 8, height: 4, x: 8, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 10h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 14h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 18h5" })
        ]
      }
    );
  }
);
Clipboard.displayName = "Clipboard";
var ClockArrowLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M22 12a10 10 0 1 0-10 10" }),
          /* @__PURE__ */ jsx(Path, { d: "m18 13-3.91 3.9c-.12.05-.12.15 0 .2L18 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 17h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 6v5l1 1" })
        ]
      }
    );
  }
);
ClockArrowLeft.displayName = "ClockArrowLeft";
var CloudCog = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6 15c-1.67-.1-3-1.53-3-3.27a3.23 3.23 0 0 1 3.18-3.29c0-3 2.37-5.44 5.3-5.44a5.3 5.3 0 0 1 4.86 3.3l.42-.03A4.3 4.3 0 0 1 21 10.64" }),
          /* @__PURE__ */ jsx(Circle, { cx: 14, cy: 15, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M11 15h-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 15h1" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 11v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 18v1" }),
          /* @__PURE__ */ jsx(Path, { d: "m17 12-.5.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m11.5 17.5-.5.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M11.5 12.5 11 12" }),
          /* @__PURE__ */ jsx(Path, { d: "m16.5 17.5.5.5" })
        ]
      }
    );
  }
);
CloudCog.displayName = "CloudCog";
var CloudDownload = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 14.45c.62-.76 1-1.74 1-2.81a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 4a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 12.73c0 .94.38 1.78 1 2.38" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 20v-7" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 17 2.96 2.96q.04.03.08 0L15 17" })
        ]
      }
    );
  }
);
CloudDownload.displayName = "CloudDownload";
var CloudDrizzle = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 15v-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 20v-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 22v-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 19v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M13.01 17 13 16" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 14v1" })
        ]
      }
    );
  }
);
CloudDrizzle.displayName = "CloudDrizzle";
var CloudFog = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 17h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 21h8" })
        ]
      }
    );
  }
);
CloudFog.displayName = "CloudFog";
var CloudHail = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 15v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 16v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 15v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M9.01 21z" }),
          /* @__PURE__ */ jsx(Path, { d: "M13.01 22z" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.01 21H17" })
        ]
      }
    );
  }
);
CloudHail.displayName = "CloudHail";
var CloudLightning = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12.5 13-2.45 3.71q-.03.07.04.08h3.81q.07.02.04.08L11 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 16.81c1.74-.54 3-2.2 3-4.17a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73C3 15.53 4.42 17 6.18 17" })
        ]
      }
    );
  }
);
CloudLightning.displayName = "CloudLightning";
var CloudMoonRain = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 20.96a2.46 2.46 0 0 1 .47-4.88 4.12 4.12 0 0 1 7.9-1.61l.34-.02A3.28 3.28 0 0 1 16.74 19" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 19v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 20v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M18.5 12.3a5.5 5.5 0 0 0 1.77-3.12c.13-.61-.45-1.09-1.08-1.04-3.77.3-4.29-1.85-4.28-3.53 0-.61-.5-1.13-1.08-.94a5 5 0 0 0-3.4 4.31" })
        ]
      }
    );
  }
);
CloudMoonRain.displayName = "CloudMoonRain";
var CloudMoon = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.59 12a4.1 4.1 0 0 1 3.79 2.47l.33-.02a3.28 3.28 0 1 1 0 6.55H5.47A2.46 2.46 0 0 1 3 18.55a2.46 2.46 0 0 1 2.47-2.47A4.1 4.1 0 0 1 9.6 12Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M18.5 12.3a5.5 5.5 0 0 0 1.77-3.12c.13-.61-.45-1.09-1.08-1.04-3.77.3-4.29-1.85-4.28-3.53 0-.61-.5-1.13-1.08-.94a5 5 0 0 0-3.4 4.31" })
        ]
      }
    );
  }
);
CloudMoon.displayName = "CloudMoon";
var CloudOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20.79 15q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 6" }),
          /* @__PURE__ */ jsx(Path, { d: "M7.37 8a5.5 5.5 0 0 0-1.2 3.45A3.23 3.23 0 0 0 3 14.73C3 16.53 4.42 18 6.18 18H18" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
CloudOff.displayName = "CloudOff";
var CloudRainWind = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04" }),
          /* @__PURE__ */ jsx(Path, { d: "M9.76 15 8 19.68" }),
          /* @__PURE__ */ jsx(Path, { d: "m13.53 16.24-1.76 4.68" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.76 15 16 19.68" })
        ]
      }
    );
  }
);
CloudRainWind.displayName = "CloudRainWind";
var CloudRain = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 15v5" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 17v5" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 15v5" })
        ]
      }
    );
  }
);
CloudRain.displayName = "CloudRain";
var CloudSnow = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsxs(G, { clipPath: "url(#a)", children: [
            /* @__PURE__ */ jsx(Path, { d: "M20.79 14q.21-.65.21-1.36a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 5a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 13.73c0 1.38.83 2.56 2 3.04" }),
            /* @__PURE__ */ jsx(Path, { d: "M9.01 16z" }),
            /* @__PURE__ */ jsx(Path, { d: "M9.01 20z" }),
            /* @__PURE__ */ jsx(Path, { d: "M13.01 21z" }),
            /* @__PURE__ */ jsx(Path, { d: "M17.01 20H17" }),
            /* @__PURE__ */ jsx(Path, { d: "M13.01 17z" }),
            /* @__PURE__ */ jsx(Path, { d: "M17.01 16H17" })
          ] }),
          /* @__PURE__ */ jsx(Defs, { children: /* @__PURE__ */ jsx(ClipPath, { id: "a", children: /* @__PURE__ */ jsx(Rect, { width: 24, height: 24 }) }) })
        ]
      }
    );
  }
);
CloudSnow.displayName = "CloudSnow";
var CloudSunRain = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M16.74 19q.26-.6.26-1.27a3.3 3.3 0 0 0-3.63-3.27 4.12 4.12 0 0 0-7.9 1.63A2.46 2.46 0 0 0 5 20.95" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 19v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 20v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 8.11A4 4 0 0 1 15.81 11" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v2.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.5 5.5 19 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 9.5h2.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.5 5.5 6.5 4" })
        ]
      }
    );
  }
);
CloudSunRain.displayName = "CloudSunRain";
var CloudSun = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.59 12a4.1 4.1 0 0 1 3.79 2.47l.33-.02a3.28 3.28 0 1 1 0 6.55H5.47A2.46 2.46 0 0 1 3 18.55a2.46 2.46 0 0 1 2.47-2.47A4.1 4.1 0 0 1 9.6 12Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 8.11A4 4 0 0 1 15.81 11" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v2.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.5 5.5 19 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 9.5h2.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.5 5.5 6.5 4" })
        ]
      }
    );
  }
);
CloudSun.displayName = "CloudSun";
var CloudUpload = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 14.45c.62-.76 1-1.74 1-2.81a4.3 4.3 0 0 0-4.67-4.35A5.3 5.3 0 0 0 11.47 4a5.4 5.4 0 0 0-5.3 5.45A3.23 3.23 0 0 0 3 12.73c0 .94.38 1.78 1 2.38" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 14v7" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 17 2.96-2.96a.05.05 0 0 1 .08 0L15 17" })
        ]
      }
    );
  }
);
CloudUpload.displayName = "CloudUpload";
var Cloud = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M11.47 6a5.3 5.3 0 0 1 4.87 3.3l.42-.03A4.3 4.3 0 0 1 21 13.64 4.3 4.3 0 0 1 16.76 18H6.18A3.23 3.23 0 0 1 3 14.73a3.23 3.23 0 0 1 3.18-3.29c0-3 2.37-5.44 5.3-5.44Z" })
      }
    );
  }
);
Cloud.displayName = "Cloud";
var Clover = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7.8 3.8a2.67 2.67 0 0 1 3.82 0l.37.38H12l.37-.37a2.67 2.67 0 0 1 3.83 0 2.9 2.9 0 0 1-.01 3.98 2.9 2.9 0 0 1 4 0 2.67 2.67 0 0 1 0 3.83l-.38.37V12l.37.37a2.67 2.67 0 0 1 0 3.83 2.96 2.96 0 0 1-4.03 0 2.9 2.9 0 0 1 .05 3.98 2.67 2.67 0 0 1-3.83 0l-.37-.37H12l-.37.37a2.67 2.67 0 0 1-3.83 0 2.9 2.9 0 0 1 0-3.98 2.9 2.9 0 0 1-3.98 0 2.67 2.67 0 0 1 0-3.83l.37-.37V12l-.37-.37a2.67 2.67 0 0 1 0-3.83 2.9 2.9 0 0 1 3.98 0 2.9 2.9 0 0 1 0-3.98Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 22 16.5 7.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m7.5 7.5 9 9" })
        ]
      }
    );
  }
);
Clover.displayName = "Clover";
var Club = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 14a5.8 5.8 0 0 1 4-5.51V8a6 6 0 1 1 12 0v.49l.01.01A5.8 5.8 0 0 1 22 14a6 6 0 0 1-10.01 4.48A6 6 0 0 1 2 14Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 18.5V22" })
        ]
      }
    );
  }
);
Club.displayName = "Club";
var CodeXml = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m18 8 3.86 3.86a.2.2 0 0 1 0 .28L18 16" }),
          /* @__PURE__ */ jsx(Path, { d: "m6 8-3.86 3.86a.2.2 0 0 0 0 .28L6 16" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 4-4 16" })
        ]
      }
    );
  }
);
CodeXml.displayName = "CodeXml";
var Code = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m16 6 5.86 5.86a.2.2 0 0 1 0 .28L16 18" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 6-5.86 5.86a.2.2 0 0 0 0 .28L8 18" })
        ]
      }
    );
  }
);
Code.displayName = "Code";
var CoffeeBean = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M17.66 17.66c-3.9 3.9-9.6 4.54-12.73 1.41s-2.5-8.82 1.41-12.73c3.9-3.9 9.6-4.54 12.73-1.41s2.5 8.82-1.41 12.73Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M19.07 4.94c-2 .6-6.57 1.99-7.08 7.07-.49 4.99-5.06 6.48-7.07 7.07" })
        ]
      }
    );
  }
);
CoffeeBean.displayName = "CoffeeBean";
var Cog = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 8 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 20v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 12h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 12h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19.07 4.93 18 6" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 15-4.07 4.07" }),
          /* @__PURE__ */ jsx(Path, { d: "M4.93 4.93 9 9" }),
          /* @__PURE__ */ jsx(Path, { d: "m18 18 1.07 1.07" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 4 }),
          /* @__PURE__ */ jsx(Path, { d: "m15.83 2.76-.39.93M8.17 21.24l.39-.93" }),
          /* @__PURE__ */ jsx(Path, { d: "m21.24 8.17-.92.39" }),
          /* @__PURE__ */ jsx(Path, { d: "m3.69 15.44-.93.39" }),
          /* @__PURE__ */ jsx(Path, { d: "m21.24 15.83-.93-.39" }),
          /* @__PURE__ */ jsx(Path, { d: "m3.69 8.56-.93-.39" }),
          /* @__PURE__ */ jsx(Path, { d: "m15.83 21.24-.39-.93" }),
          /* @__PURE__ */ jsx(Path, { d: "m8.56 3.69-.39-.93" })
        ]
      }
    );
  }
);
Cog.displayName = "Cog";
var Coin = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 8 }),
          /* @__PURE__ */ jsx(Path, { d: "M11 9h.8q.18.02.2.2V15" })
        ]
      }
    );
  }
);
Coin.displayName = "Coin";
var ColumnChartPlainIncreasing = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 21v-6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 3v18" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 21V9" })
        ]
      }
    );
  }
);
ColumnChartPlainIncreasing.displayName = "ColumnChartPlainIncreasing";
var ColumnChart = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 3v17a1 1 0 0 0 1 1h17" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 17v-4" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 5v12" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 17V9" })
        ]
      }
    );
  }
);
ColumnChart.displayName = "ColumnChart";
var Columns2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 3v18" })
        ]
      }
    );
  }
);
Columns2.displayName = "Columns2";
var Columns3 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M9 3v18" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 3v18" })
        ]
      }
    );
  }
);
Columns3.displayName = "Columns3";
var Combine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 7, x: 3, y: 3, rx: 1 }),
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 7, x: 14, y: 14, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M3 14v2c0 1.1.9 2 2 2h5" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 15 2.99 2.99V18L7 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 3a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1" })
        ]
      }
    );
  }
);
Combine.displayName = "Combine";
var Command = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M9 9H6a3 3 0 1 1 3-3zm0 0h6M9 9v9a3 3 0 1 1-3-3h12a3 3 0 1 1-3 3V9m0 0h3a3 3 0 1 0-3-3z" })
      }
    );
  }
);
Command.displayName = "Command";
var Compass = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "m13.05 14.32-4.67 1.55a.2.2 0 0 1-.25-.25l1.55-4.67a2 2 0 0 1 1.27-1.27l4.67-1.55c.16-.06.3.1.25.25l-1.55 4.67a2 2 0 0 1-1.27 1.27" })
        ]
      }
    );
  }
);
Compass.displayName = "Compass";
var Component = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12.68 2.7 2.16 2.16a1 1 0 0 1 0 1.42l-2.16 2.16a1 1 0 0 1-1.42 0L9.11 6.28a1 1 0 0 1 0-1.42l2.15-2.15a1 1 0 0 1 1.42 0Z" }),
          /* @__PURE__ */ jsx(Path, { d: "m6.28 9.16 2.16 2.16a1 1 0 0 1 0 1.42l-2.16 2.15a1 1 0 0 1-1.42 0l-2.15-2.15a1 1 0 0 1 0-1.42l2.15-2.16a1 1 0 0 1 1.42 0" }),
          /* @__PURE__ */ jsx(Path, { d: "m19.14 9.1 2.15 2.16a1 1 0 0 1 0 1.42l-2.15 2.16a1 1 0 0 1-1.42 0l-2.16-2.16a1 1 0 0 1 0-1.42l2.16-2.15a1 1 0 0 1 1.42 0Z" }),
          /* @__PURE__ */ jsx(Path, { d: "m12.74 15.56 2.15 2.16a1 1 0 0 1 0 1.42l-2.15 2.15a1 1 0 0 1-1.42 0l-2.16-2.15a1 1 0 0 1 0-1.42l2.16-2.16a1 1 0 0 1 1.42 0" })
        ]
      }
    );
  }
);
Component.displayName = "Component";
var Computer = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 20, height: 8, x: 2, y: 14, rx: 2 }),
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 12, x: 4, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 6h1" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.01 18H6" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 18h6" })
        ]
      }
    );
  }
);
Computer.displayName = "Computer";
var ConciergeBell = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 20h18a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 16a8 8 0 1 1 16 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 8V4" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 4h4" })
        ]
      }
    );
  }
);
ConciergeBell.displayName = "ConciergeBell";
var Cone = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Ellipse, { cx: 12, cy: 19, rx: 9, ry: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "m3 19 8.11-16.43a.98.98 0 0 1 1.78 0L21 19" })
        ]
      }
    );
  }
);
Cone.displayName = "Cone";
var Construction = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 20, height: 8, x: 2, y: 6, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M7 3v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 14v7" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 3v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 14v7" }),
          /* @__PURE__ */ jsx(Path, { d: "M2.5 6.5 10 14" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 6 8 8" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 6 7.5 7.5" })
        ]
      }
    );
  }
);
Construction.displayName = "Construction";
var ContactRound = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 11, r: 4 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 21a6 6 0 0 0-12 0" })
        ]
      }
    );
  }
);
ContactRound.displayName = "ContactRound";
var Contact = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 10, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M7 21v-2c0-1.1.9-2 2-2h6a2 2 0 0 1 2 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v2" })
        ]
      }
    );
  }
);
Contact.displayName = "Contact";
var Cookie = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21.93 13.55A10.06 10.06 0 0 1 12 22 10 10 0 0 1 2 12c0-5 3.66-9.18 8.45-9.93.3-.05.55.19.58.48A5 5 0 0 0 16 7h.02c.53 0 .98.47.98 1a5 5 0 0 0 4.45 4.97c.3.03.53.29.48.58Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 8H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 14H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 17H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M22.01 8H22" }),
          /* @__PURE__ */ jsx(Path, { d: "M21.01 3H21" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 2H16" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 12H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 16H16" })
        ]
      }
    );
  }
);
Cookie.displayName = "Cookie";
var CookingPot = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 12v8c0 1.1.9 2 2 2h12a2 2 0 0 0 2-2v-8" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 12h20" }),
          /* @__PURE__ */ jsx(Path, { d: "m4 8 16-4" }),
          /* @__PURE__ */ jsx(Path, { d: "m8.69 5.96-.24-.98a2 2 0 0 1 1.48-2.4l1.95-.47a2 2 0 0 1 2.4 1.47l.24.98" })
        ]
      }
    );
  }
);
CookingPot.displayName = "CookingPot";
var CopyCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 8H10a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "m12 15.12 1.98 1.98q.14.12.28 0L18 13" })
        ]
      }
    );
  }
);
CopyCheck.displayName = "CopyCheck";
var CopyMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10c0-1.1.9-2 2-2Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 15h6" })
        ]
      }
    );
  }
);
CopyMinus.displayName = "CopyMinus";
var CopyPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10c0-1.1.9-2 2-2Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 15h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 12v6" })
        ]
      }
    );
  }
);
CopyPlus.displayName = "CopyPlus";
var CopySlash = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10c0-1.1.9-2 2-2Z" }),
          /* @__PURE__ */ jsx(Path, { d: "m12 18 6-6" })
        ]
      }
    );
  }
);
CopySlash.displayName = "CopySlash";
var CopyX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 8H10a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V10a2 2 0 0 0-2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "m12 12 6 6" }),
          /* @__PURE__ */ jsx(Path, { d: "m12 18 6-6" })
        ]
      }
    );
  }
);
CopyX.displayName = "CopyX";
var Copy = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 16a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2" }),
          /* @__PURE__ */ jsx(Rect, { width: 14, height: 14, x: 8, y: 8, rx: 2 })
        ]
      }
    );
  }
);
Copy.displayName = "Copy";
var CornerDownLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 4v7a4 4 0 0 1-4 4H4" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 10-4.96 4.96a.05.05 0 0 0 0 .08L9 20" })
        ]
      }
    );
  }
);
CornerDownLeft.displayName = "CornerDownLeft";
var CornerDownRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4v7a4 4 0 0 0 4 4h12" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 10 4.96 4.96q.03.04 0 .08L15 20" })
        ]
      }
    );
  }
);
CornerDownRight.displayName = "CornerDownRight";
var CornerLeftDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 4h-7a4 4 0 0 0-4 4v12" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 15-4.96 4.96a.05.05 0 0 1-.08 0L4 15" })
        ]
      }
    );
  }
);
CornerLeftDown.displayName = "CornerLeftDown";
var CornerLeftUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 20h-7a4 4 0 0 1-4-4V4" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 9 9.04 4.04a.05.05 0 0 0-.08 0L4 9" })
        ]
      }
    );
  }
);
CornerLeftUp.displayName = "CornerLeftUp";
var CornerRightDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4h7a4 4 0 0 1 4 4v12" }),
          /* @__PURE__ */ jsx(Path, { d: "m10 15 4.96 4.96q.04.03.08 0L20 15" })
        ]
      }
    );
  }
);
CornerRightDown.displayName = "CornerRightDown";
var CornerRightUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 20h7a4 4 0 0 0 4-4V4" }),
          /* @__PURE__ */ jsx(Path, { d: "m10 9 4.96-4.96a.05.05 0 0 1 .08 0L20 9" })
        ]
      }
    );
  }
);
CornerRightUp.displayName = "CornerRightUp";
var CornerUpLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 20v-7a4 4 0 0 0-4-4H4" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 14 4.04 9.04a.05.05 0 0 1 0-.08L9 4" })
        ]
      }
    );
  }
);
CornerUpLeft.displayName = "CornerUpLeft";
var CornerUpRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 20v-7a4 4 0 0 1 4-4h12" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 14 4.96-4.96a.05.05 0 0 0 0-.08L15 4" })
        ]
      }
    );
  }
);
CornerUpRight.displayName = "CornerUpRight";
var Cpu2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 8h1a1 1 0 0 1 1 1v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 14v1a1 1 0 0 1-1 1h-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 16H9a1 1 0 0 1-1-1v-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 8H9a1 1 0 0 0-1 1v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 7h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 12h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 17h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 7H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 12H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 17H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 20v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 20v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 20v2" })
        ]
      }
    );
  }
);
Cpu2.displayName = "Cpu2";
var CpuAi = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 16, x: 4, y: 4, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M7 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 7h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 12h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 17h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 7H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 12H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 17H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 20v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 20v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 20v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 15v-4a2 2 0 1 0-4 0v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 13h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 9v6" })
        ]
      }
    );
  }
);
CpuAi.displayName = "CpuAi";
var Cpu = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 16, x: 4, y: 4, rx: 2 }),
          /* @__PURE__ */ jsx(Rect, { width: 8, height: 8, x: 8, y: 8, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M7 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 7h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 12h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 17h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 7H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 12H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 17H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 20v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 20v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 20v2" })
        ]
      }
    );
  }
);
Cpu.displayName = "Cpu";
var CreativeCommons = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M10 14.83a3 3 0 1 1 0-5.66" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 14.83a3 3 0 1 1 0-5.66" })
        ]
      }
    );
  }
);
CreativeCommons.displayName = "CreativeCommons";
var CreditCardDisabled = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 10v7c0 1.1.9 2 2 2h7m-9-9V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v3M2 10h20m0 0v1" }),
          /* @__PURE__ */ jsx(Circle, { cx: 18, cy: 17, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "m16 16 4 2" })
        ]
      }
    );
  }
);
CreditCardDisabled.displayName = "CreditCardDisabled";
var CreditCardPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 10v7c0 1.1.9 2 2 2h7m-9-9V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v3M2 10h20m0 0v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 18h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 15v6" })
        ]
      }
    );
  }
);
CreditCardPlus.displayName = "CreditCardPlus";
var CreditCard = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M2 10v7c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-7M2 10V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v3M2 10h20" })
      }
    );
  }
);
CreditCard.displayName = "CreditCard";
var Croissant = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m18.72 6.8-.82.58-.03-.04-.02-.05zm-2.53-4.4.81-.58.03.04.03.05zm-.28-.15-.03 1zm2.26 5.73.6.8zm-2.27 1.8-.6-.8c.42-.32.75-.6 1.1-.88s.71-.58 1.17-.92l.6.8.6.8c-.42.3-.75.58-1.1.86-.34.28-.7.58-1.17.93zm2.82-2.98-.87.5-2.53-4.4.87-.5.87-.5 2.52 4.4zm-2.53-4.4-.81.59q.18.25.5.26l.03-1 .02-1c.43.02.82.23 1.07.57zm-.28-.15-.03 1a10 10 0 0 0-4.88.9l-.46-.89-.45-.89a12 12 0 0 1 5.84-1.11zm2.26 5.73-.6-.8.27-.24.02-.03-.02.05-.02.13q0 .08.03.17t.05.12l.82-.58.8-.59a1.5 1.5 0 0 1 .05 1.74 3 3 0 0 1-.8.83z" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.58 3.9a1 1 0 1 1-1.02-1.72l.51.86zm1.6 4.54a1 1 0 0 1-.72-1.86l.36.93zm-2.11-5.4-.51-.86c2.16-1.28 4.48-.55 5.4 1.11a3 3 0 0 1 .06 2.86 5 5 0 0 1-2.83 2.29l-.37-.93-.36-.93c1.09-.43 1.58-.94 1.77-1.32.18-.36.15-.7-.01-1-.33-.59-1.36-1.12-2.64-.36z" }),
          /* @__PURE__ */ jsx(Path, { d: "m10.19 18.22.33-.94-.05-.02-.05-.01zm-4.94-1.15-.33.94.05.02.05.01zm-.23-.23.95-.31zm6.15.52.94.34zm1.07-2.69-.93-.35-.54 1.32c-.17.41-.35.84-.54 1.38l.94.34.94.34c.18-.49.34-.88.51-1.29s.36-.84.56-1.38zm-2.05 3.55.23-.97-4.94-1.16-.23.98-.23.97 4.94 1.15zm-4.94-1.15.33-.95q.28.1.4.41l-.96.31-.95.31c.13.4.45.72.85.86zm-.23-.23.95-.31a10 10 0 0 1-.53-4.93l-.99-.17-.98-.18c-.37 2-.06 3.88.6 5.9zm6.15.52-.94-.34-.16.33-.01.02.03-.03.12-.06a.5.5 0 0 1 .31 0l-.33.94-.33.94a1.5 1.5 0 0 0 1.68-.45c.3-.32.47-.74.57-1z" }),
          /* @__PURE__ */ jsx(Path, { d: "m3.4 10.61-.43.91zm9.76 4.5.42-.9zm3.34-4.4.77-.64zm-6.88-8.1.77-.65zm-1.01-.2-.46-.9zM2.94 9.37l.93.35zm13.42 4.84-.78-.63zM3.39 10.6l-.42.91 9.77 4.5.42-.9.42-.9L3.81 9.7zm13.11.1.77-.64-6.88-8.1-.77.64-.76.64 6.88 8.11zm-7.9-8.3-.45-.9C6.37 2.42 3.62 4.73 2 9.01l.94.36.93.35c1.44-3.8 3.84-5.74 5.2-6.42zm1.02.2.77-.65a1.8 1.8 0 0 0-2.24-.45l.46.9.45.89h-.11l-.1-.05zm6.74 11.6.78.63c1.12-1.38 1.29-3.4.13-4.77l-.77.64-.76.65c.43.5.47 1.44-.16 2.22zm-3.2.9-.42.92c1.54.7 3.34.11 4.4-1.2l-.78-.62-.78-.63c-.59.73-1.44.89-2 .63zm-9.77-4.5.42-.9.04.02.01.03.01-.04-.93-.35L2 9.02c-.36.95 0 2.05.97 2.5z" }),
          /* @__PURE__ */ jsx(Path, { d: "M7.07 18a1 1 0 0 0-1.92-.56l.96.29zm4.83.2a1 1 0 1 0-2-.16l1 .08zm-5.8-.47-.95-.28c-.71 2.42.7 4.43 2.55 4.85.94.21 1.97 0 2.79-.74q1.21-1.11 1.41-3.36l-1-.08-1-.09c-.1 1.17-.45 1.77-.76 2.06q-.46.4-1 .26c-.7-.16-1.47-1-1.07-2.34z" })
        ]
      }
    );
  }
);
Croissant.displayName = "Croissant";
var Crosshair = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 18v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 12h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 12h4" })
        ]
      }
    );
  }
);
Crosshair.displayName = "Crosshair";
var Crown3 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m11.86 7.08-3.01 5.28a.16.16 0 0 1-.23.06L4.25 9.5a.16.16 0 0 0-.24.18l2.17 8.7c.09.37.41.62.78.62h10.08c.37 0 .7-.25.78-.61L20 9.68a.16.16 0 0 0-.24-.18l-4.37 2.92a.16.16 0 0 1-.23-.06l-3-5.28a.16.16 0 0 0-.29 0Z" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 5, r: 1 }),
          /* @__PURE__ */ jsx(Circle, { cx: 21, cy: 8, r: 1 }),
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 8, r: 1 })
        ]
      }
    );
  }
);
Crown3.displayName = "Crown3";
var Crown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2.13 5.5a.2.2 0 0 1 .3-.21l5.4 3.6c.09.06.22.02.28-.08l3.72-6.5a.2.2 0 0 1 .34 0l3.72 6.5c.06.1.2.14.29.07l5.39-3.6a.2.2 0 0 1 .3.22L19.2 16.24a1 1 0 0 1-.97.76H5.78a1 1 0 0 1-.97-.76z" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 21h14" })
        ]
      }
    );
  }
);
Crown.displayName = "Crown";
var Cuboid = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 10.08v5.95c0 .71.36 1.37.94 1.75l6.04 3.9c.63.41 1.42.43 2.06.04l9.97-6.02c.61-.37.99-1.05.99-1.78V7.97c0-.71-.36-1.37-.94-1.75l-6.04-3.9a1.9 1.9 0 0 0-2.06-.04L2.99 8.3C2.38 8.67 2 9.35 2 10.08Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 13.5v8" }),
          /* @__PURE__ */ jsx(Path, { d: "m2.5 9 7 4.2a1 1 0 0 0 1 .01L21.5 7" })
        ]
      }
    );
  }
);
Cuboid.displayName = "Cuboid";
var Currency = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 8 }),
          /* @__PURE__ */ jsx(Path, { d: "m3 3 3 3" }),
          /* @__PURE__ */ jsx(Path, { d: "m21 21-3-3" }),
          /* @__PURE__ */ jsx(Path, { d: "m3 21 3-3" }),
          /* @__PURE__ */ jsx(Path, { d: "m21 3-3 3" })
        ]
      }
    );
  }
);
Currency.displayName = "Currency";
var Cylinder = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Ellipse, { cx: 12, cy: 5, rx: 9, ry: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" })
        ]
      }
    );
  }
);
Cylinder.displayName = "Cylinder";
var Dam = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 21h3.88a1 1 0 0 0 1-1.11l-1.78-16a1 1 0 0 0-1-.89H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 18H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 14H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 10H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 6H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M11.54 13.5c1.22.8 3.32 1.64 5.46.36 1.21-.73 2.5-1.5 5 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 18.77c1.25.7 3.1 1.22 5 .09 1.21-.73 2.5-1.5 5 0" })
        ]
      }
    );
  }
);
Dam.displayName = "Dam";
var DatabaseBackup = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Ellipse, { cx: 12, cy: 5, rx: 9, ry: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M8.5 14.76C5.27 14.31 3 13.24 3 12" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 10V5" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 21.93c-4-.3-7-1.5-7-2.93V5" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.54 16a4 4 0 1 1 .46 4.65" }),
          /* @__PURE__ */ jsx(Path, { d: "m14.5 12-.45 3.57a.5.5 0 0 0 .36.55l3.09.88" })
        ]
      }
    );
  }
);
DatabaseBackup.displayName = "DatabaseBackup";
var DatabaseSearch = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 5c0 1.66-4.03 3-9 3S3 6.66 3 5s4.03-3 9-3 9 1.34 9 3Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M11.5 15C6.76 14.9 3 13.6 3 12" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 22c-4.97 0-9-1.34-9-3V5" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 11.5V5" }),
          /* @__PURE__ */ jsx(Circle, { cx: 18, cy: 18, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "m22 22-1.5-1.5" })
        ]
      }
    );
  }
);
DatabaseSearch.displayName = "DatabaseSearch";
var DatabaseZap = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Ellipse, { cx: 12, cy: 5, rx: 9, ry: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M15 14.83q-1.42.17-3 .17c-4.97 0-9-1.34-9-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 9V5" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 21.93q-.96.06-2 .07c-4.97 0-9-1.34-9-3V5" }),
          /* @__PURE__ */ jsx(Path, { d: "m20.5 14-2.45 3.71q-.02.07.04.08h3.81q.07.02.04.08L19 22" })
        ]
      }
    );
  }
);
DatabaseZap.displayName = "DatabaseZap";
var Database = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Ellipse, { cx: 12, cy: 5, rx: 9, ry: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M21 12c0 1.66-4.03 3-9 3s-9-1.34-9-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" })
        ]
      }
    );
  }
);
Database.displayName = "Database";
var Delete = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m2.33 12.74 6.4 5.73c.38.34.87.53 1.38.53h9.84c1.13 0 2.05-.9 2.05-2V7c0-1.1-.92-2-2.05-2h-9.84c-.5 0-1 .19-1.38.53l-6.4 5.73a.98.98 0 0 0 0 1.48Z" }),
          /* @__PURE__ */ jsx(Path, { d: "m12 9 6 6" }),
          /* @__PURE__ */ jsx(Path, { d: "m18 9-6 6" })
        ]
      }
    );
  }
);
Delete.displayName = "Delete";
var Dessert = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10 3.2c-3.77.68-6.76 3.18-7.64 6.37-.25.93-.4 1.9-.34 2.87.05.92.73 1.72 1.62 1.94a2 2 0 0 0 2.48-1.94V12a2 2 0 1 1 4 0v4a2 2 0 1 0 4 0v-4a2 2 0 1 1 4 0v.44a2 2 0 0 0 2.49 1.94 2.1 2.1 0 0 0 1.6-1.94q.04-.72-.09-1.44c-.27-3.92-3.68-7.13-8.12-7.85" }),
          /* @__PURE__ */ jsx(Path, { d: "M4.08 14A6 6 0 0 0 4 15c0 3.87 3.58 7 8 7s8-3.13 8-7q0-.5-.08-1" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 4, r: 2 })
        ]
      }
    );
  }
);
Dessert.displayName = "Dessert";
var Diameter = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6 4a10 10 0 0 1 14 14" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 20A10 10 0 0 1 4 6" }),
          /* @__PURE__ */ jsx(Circle, { cx: 5, cy: 5, r: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 19, cy: 19, r: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "m6.5 6.5 11 11" })
        ]
      }
    );
  }
);
Diameter.displayName = "Diameter";
var DiamondMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 12h8" })
        ]
      }
    );
  }
);
DiamondMinus.displayName = "DiamondMinus";
var DiamondPercent = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z" }),
          /* @__PURE__ */ jsx(Path, { d: "m9.53 14.48 4.94-4.95" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.5 14.5h.01" }),
          /* @__PURE__ */ jsx(Path, { d: "M9.51 9.5H9.5" })
        ]
      }
    );
  }
);
DiamondPercent.displayName = "DiamondPercent";
var DiamondPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 12h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 8v8" })
        ]
      }
    );
  }
);
DiamondPlus.displayName = "DiamondPlus";
var Diamond = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "m2.58 10.61 8.03-8.03a1.97 1.97 0 0 1 2.78 0l8.03 8.03c.77.77.77 2.01 0 2.78l-8.03 8.03c-.77.77-2.01.77-2.78 0L2.58 13.4a1.97 1.97 0 0 1 0-2.78Z" })
      }
    );
  }
);
Diamond.displayName = "Diamond";
var Diff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 21h14" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 10h14" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 3v14" })
        ]
      }
    );
  }
);
Diff.displayName = "Diff";
var Disc = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 2 })
        ]
      }
    );
  }
);
Disc.displayName = "Disc";
var Divide = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 12h14" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 7, r: 1 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 17, r: 1 })
        ]
      }
    );
  }
);
Divide.displayName = "Divide";
var Dna = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsxs(G, { clipPath: "url(#a)", children: [
            /* @__PURE__ */ jsx(Path, { d: "M1.36 12.35c-.48.25-.69.87-.46 1.38s.8.72 1.29.46l-.42-.92zM12 12l.23-1zm10.61-.33c.5-.24.72-.85.5-1.37a.93.93 0 0 0-1.27-.5l.39.93zm-20.84 1.6.42.92c1.36-.72 2.5-1.29 3.91-1.55 1.4-.27 3.14-.24 5.67.37L12 12l.23-1c-2.7-.66-4.7-.72-6.43-.4a15 15 0 0 0-4.44 1.75zM12 12l-.23 1c3.03.74 5.16.72 6.86.33 1.67-.39 2.91-1.14 3.98-1.66l-.38-.94-.39-.94c-1.25.61-2.18 1.2-3.58 1.52-1.36.32-3.19.37-6.03-.32z" }),
            /* @__PURE__ */ jsx(Path, { d: "M15.72 1.28a.93.93 0 0 1 1.37-.02c.37.4.37 1.05-.01 1.46L16.4 2zm-2 6.71c-.16.55-.7.85-1.22.68-.5-.17-.78-.75-.6-1.29l.91.3zM16.4 2l.68.72c-1.47 1.58-2.6 2.87-3.35 5.27l-.92-.3-.92-.31c.9-2.88 2.32-4.47 3.83-6.1z" }),
            /* @__PURE__ */ jsx(Path, { d: "M10.17 16.34c.18-.54.74-.83 1.24-.65s.77.77.58 1.3l-.9-.32zM8.3 22.7a.93.93 0 0 1-1.36.07 1.1 1.1 0 0 1-.04-1.45l.7.69zm2.78-6.02L12 17c-1 3-2.53 4.37-3.69 5.7l-.7-.7-.7-.7c1.27-1.45 2.44-2.45 3.27-4.96z" }),
            /* @__PURE__ */ jsx(Path, { d: "M14.3 6.27a.92.92 0 0 0-1.35-.22c-.44.33-.55.98-.24 1.44l.8-.61zm-.72 2.53c.31.46.91.56 1.35.22s.54-.98.24-1.44l-.8.6zm-.08-1.92-.79.6.87 1.32.8-.61.79-.61-.88-1.31z" }),
            /* @__PURE__ */ jsx(Path, { d: "M17.5 11.07a.92.92 0 0 0-1.35-.22c-.44.33-.54.98-.23 1.44l.79-.61zm-1 2.1c.3.45.9.55 1.35.21.43-.33.54-.98.23-1.44l-.79.61zm.2-1.5-.78.62.58.87.79-.6.8-.62-.59-.87z" }),
            /* @__PURE__ */ jsx(Path, { d: "M7.8 11.28a.92.92 0 0 0-1.35-.23c-.44.34-.55.99-.24 1.45l.8-.61zm-1.3 1.65c.3.46.91.56 1.35.22.44-.33.54-.98.23-1.44l-.79.61zM7 11.9l-.8.6.3.44.8-.6.78-.62-.29-.43z" }),
            /* @__PURE__ */ jsx(Path, { d: "M10.42 15.2a.92.92 0 0 0-1.35-.22c-.44.34-.54.98-.24 1.44l.8-.6zm-.71 2.53c.3.46.9.56 1.34.22.44-.33.55-.98.24-1.44l-.8.61zm-.09-1.92-.79.61.88 1.31.79-.6.79-.62-.87-1.3z" }),
            /* @__PURE__ */ jsx(Path, { d: "M16.67 2.45a.92.92 0 0 0-1.35-.22c-.44.34-.54.98-.23 1.44l.79-.6zm.46 4.28c.3.46.9.56 1.34.22s.55-.98.24-1.44l-.8.6zm-1.25-3.67-.8.61 2.05 3.06.79-.61.79-.61-2.04-3.06z" }),
            /* @__PURE__ */ jsx(Path, { d: "M21.33 9.44A.92.92 0 0 0 20 9.2c-.44.34-.55.99-.24 1.45l.8-.61zm-1 2.09c.3.46.91.56 1.35.22s.54-.98.24-1.44l-.8.6zm.21-1.48-.8.6.6.88.78-.61.8-.61-.59-.87z" }),
            /* @__PURE__ */ jsx(Path, { d: "M6.58 16.84a.92.92 0 0 0-1.34-.23c-.44.34-.55.99-.24 1.45l.8-.61zm.46 4.27c.3.46.9.56 1.35.22.43-.33.54-.98.23-1.44l-.79.61zm-3.08-8.2a.92.92 0 0 0-1.35-.22c-.43.33-.54.98-.23 1.44l.79-.61zm-1.3 1.65c.31.46.92.56 1.35.23s.55-.99.24-1.45l-.8.61zm3.13 2.89-.8.6 2.05 3.06.8-.6.78-.62-2.04-3.05zm-2.62-3.93-.8.6.3.44.79-.6.8-.62-.3-.43z" })
          ] }),
          /* @__PURE__ */ jsx(Defs, { children: /* @__PURE__ */ jsx(ClipPath, { id: "a", children: /* @__PURE__ */ jsx(Rect, { width: 24, height: 24 }) }) })
        ]
      }
    );
  }
);
Dna.displayName = "Dna";
var DollarSign = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M11 3v18" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 6H9a3 3 0 0 0 0 6h4.36" }),
          /* @__PURE__ */ jsx(Path, { d: "M9.45 12H13a3 3 0 1 1 0 6H7" })
        ]
      }
    );
  }
);
DollarSign.displayName = "DollarSign";
var Download = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 15v4c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-4" }),
          /* @__PURE__ */ jsx(Path, { d: "m6 10 5.3 5.3a1 1 0 0 0 1.4 0L18 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 3v11" })
        ]
      }
    );
  }
);
Download.displayName = "Download";
var DraftBook = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 18v2c0 1.1.9 2 2 2h13.86M4 18h15.86M4 18V4c0-1.1.9-2 2-2h12a2 2 0 0 1 2 2v13.86q-.01.13-.14.14m.14 4h-.14m0-4-.58.54a2 2 0 0 0 0 2.92l.58.54" }),
          /* @__PURE__ */ jsx(Path, { d: "M9.6 14H12m2.4 0H12m0 0V6m0 0H8.5a.5.5 0 0 0-.5.5v1.28M12 6h3.5c.28 0 .5.22.5.5v1.28" })
        ]
      }
    );
  }
);
DraftBook.displayName = "DraftBook";
var DraftingCompass = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 5, r: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M11 7 3 21" }),
          /* @__PURE__ */ jsx(Path, { d: "m13 7 1.71 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M19.1 17.68 21 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 12.14a9.97 9.97 0 0 1-14 0" })
        ]
      }
    );
  }
);
DraftingCompass.displayName = "DraftingCompass";
var EarOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6.32 6.5q-.15.45-.22.93L6 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.18 16.7a2 2 0 0 0-.25.64l-.2 1A4.54 4.54 0 0 1 11.28 22h-.12A4.4 4.4 0 0 1 7 19" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 3.03A6.5 6.5 0 0 1 19 8.5v.62q0 1.64-.5 3.18" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 6.06q.24-.06.5-.06C13.88 6 15 7.34 15 9" }),
          /* @__PURE__ */ jsx(Path, { d: "M11.95 12c-.17.65-.74 1.33-1.95 2" })
        ]
      }
    );
  }
);
EarOff.displayName = "EarOff";
var Ear = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m6 8 .1-.57A6.5 6.5 0 0 1 19 8.5v.62c0 1.88-.51 3.73-1.48 5.35l-1.34 2.23a2 2 0 0 0-.25.64l-.2 1A4.54 4.54 0 0 1 11.28 22h-.12A4.4 4.4 0 0 1 7 19" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 9c0-1.66 1.12-3 2.5-3S15 7.34 15 9" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 9c1.5.83 3.62 3 0 5" })
        ]
      }
    );
  }
);
Ear.displayName = "Ear";
var Equal = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 15h14" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 9h14" })
        ]
      }
    );
  }
);
Equal.displayName = "Equal";
var Equalizer = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 10v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 10v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 6v12" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 5v13" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 3v17.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 8v8" })
        ]
      }
    );
  }
);
Equalizer.displayName = "Equalizer";
var Eraser = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M22 21h-9m0 0H8.46a1 1 0 0 1-.76-.35L2.6 14.7a1 1 0 0 1 .05-1.35L13.3 2.7a1 1 0 0 1 1.42 0l7.12 7.12a1 1 0 0 1 .03 1.38z" }),
          /* @__PURE__ */ jsx(Path, { d: "M5.64 10.59 14 19" })
        ]
      }
    );
  }
);
Eraser.displayName = "Eraser";
var Euro = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M19 5.07a8 8 0 1 0 0 13.86" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 9h11" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 14h8" })
        ]
      }
    );
  }
);
Euro.displayName = "Euro";
var ExternalLink = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M18 13v7.58c0 .23-.19.42-.42.42H3.42a.4.4 0 0 1-.42-.42V6.42c0-.23.19-.42.42-.42H11" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 3h5.5c.28 0 .5.22.5.5V9" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 14 20 4" })
        ]
      }
    );
  }
);
ExternalLink.displayName = "ExternalLink";
var EyeClosed = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 8c0 3.31-4.03 6-9 6s-9-2.69-9-6" }),
          /* @__PURE__ */ jsx(Path, { d: "m5 12-3 3" }),
          /* @__PURE__ */ jsx(Path, { d: "m19 12 3 3" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 14-1 4" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 14 1 4" })
        ]
      }
    );
  }
);
EyeClosed.displayName = "EyeClosed";
var Eye = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M2 12C5 6.72 13.2-.68 22 12" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 12.02c-3 5.29-11.2 12.68-20 0" })
        ]
      }
    );
  }
);
Eye.displayName = "Eye";
var FastForward = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M11.3 10.6a1.8 1.8 0 0 1 0 2.8L4.45 19c-.98.8-2.45.1-2.45-1.17V6.17A1.5 1.5 0 0 1 4.45 5z" }),
          /* @__PURE__ */ jsx(Path, { d: "M21.58 10.84c.73.6.73 1.72 0 2.32L14.45 19c-.98.8-2.45.1-2.45-1.17V6.17A1.5 1.5 0 0 1 14.45 5z" })
        ]
      }
    );
  }
);
FastForward.displayName = "FastForward";
var FileCheck2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 13V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 19.08 2.46 1.97q.04.03.07 0L20 17.08" })
        ]
      }
    );
  }
);
FileCheck2.displayName = "FileCheck2";
var FileCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 15 2.46 1.97q.04.02.07 0L15 13" })
        ]
      }
    );
  }
);
FileCheck.displayName = "FileCheck";
var FileClock = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M16 22h2a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 14v1.97q0 .04.02.04L9.5 17" }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 16, r: 6 })
        ]
      }
    );
  }
);
FileClock.displayName = "FileClock";
var FileCodeCorner = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M14 22h4a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v9" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v5c0 1.1.9 2 2 2h5" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 17 2.24 2.5q0 0 0 0L8 22" }),
          /* @__PURE__ */ jsx(Path, { d: "m4.25 17-2.24 2.5q0 0 0 0L4.25 22" })
        ]
      }
    );
  }
);
FileCodeCorner.displayName = "FileCodeCorner";
var FileCode = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v5c0 1.1.9 2 2 2h5" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 13 2.24 2.5q0 0 0 0L14 18" }),
          /* @__PURE__ */ jsx(Path, { d: "m10.25 13-2.24 2.5q0 0 0 0l2.24 2.5" })
        ]
      }
    );
  }
);
FileCode.displayName = "FileCode";
var FileDiff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4c0-1.1.9-2 2-2h8.17a2 2 0 0 1 1.42.59L19.4 6.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 7v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 10h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 17h6" })
        ]
      }
    );
  }
);
FileDiff.displayName = "FileDiff";
var FileInput = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 14h10" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 11 2.96 2.96q.03.04 0 .08L9 17" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 10V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2" })
        ]
      }
    );
  }
);
FileInput.displayName = "FileInput";
var FileJson2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M13 22h5a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v7" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 15a1 1 0 0 1 1 1v1.28a1 1 0 0 0 .43.82l.51.36q.04.04 0 .08l-.51.36a1 1 0 0 0-.43.82V21a1 1 0 0 1-1 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 15a1 1 0 0 0-1 1v1.28a1 1 0 0 1-.43.82l-.51.36a.05.05 0 0 0 0 .08l.51.36a1 1 0 0 1 .43.82V21a1 1 0 0 0 1 1" })
        ]
      }
    );
  }
);
FileJson2.displayName = "FileJson2";
var FileJson = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 12a1 1 0 0 1 1 1v.87c0 .33.17.63.45.8l.48.29q.04.04 0 .08l-.48.29a1 1 0 0 0-.45.8V17a1 1 0 0 1-1 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 12a1 1 0 0 0-1 1v.87c0 .33-.17.63-.45.8l-.48.29a.05.05 0 0 0 0 .08l.48.29c.28.17.45.47.45.8V17a1 1 0 0 0 1 1" })
        ]
      }
    );
  }
);
FileJson.displayName = "FileJson";
var FileLock = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M14 22h4a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v5" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Rect, { width: 8, height: 5, x: 2, y: 17, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 17v-2a2 2 0 1 0-4 0v2" })
        ]
      }
    );
  }
);
FileLock.displayName = "FileLock";
var FileMinus2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M18 22H6a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V14" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 18h6" })
        ]
      }
    );
  }
);
FileMinus2.displayName = "FileMinus2";
var FileMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 15h6" })
        ]
      }
    );
  }
);
FileMinus.displayName = "FileMinus";
var FileOutput = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4.27 21c.34.6.99 1 1.73 1h12a2 2 0 0 0 2-2V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 14H2" }),
          /* @__PURE__ */ jsx(Path, { d: "m5 11-2.96 2.96a.05.05 0 0 0 0 .08L5 17" })
        ]
      }
    );
  }
);
FileOutput.displayName = "FileOutput";
var FilePlus2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 13V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 16v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 19h6" })
        ]
      }
    );
  }
);
FilePlus2.displayName = "FilePlus2";
var FilePlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 15h6" })
        ]
      }
    );
  }
);
FilePlus.displayName = "FilePlus";
var FileQuestionMark = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 10c.42-1.17 1.57-2 2.91-2C13.61 8 15 9.34 15 11s-2 2.5-3.09 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 18z" })
        ]
      }
    );
  }
);
FileQuestionMark.displayName = "FileQuestionMark";
var FileSearch2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 12V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Circle, { cx: 15, cy: 17, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M17.5 19.5 20 22" })
        ]
      }
    );
  }
);
FileSearch2.displayName = "FileSearch2";
var FileSymlink = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 11V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3c0-1.1.9-2 2-2h4" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 12 2.96 2.96q.03.04 0 .08L8 18" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 3v5a1 1 0 0 0 1 1h5" })
        ]
      }
    );
  }
);
FileSymlink.displayName = "FileSymlink";
var FileText = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v5c0 1.1.9 2 2 2h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 10h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 14h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 18h8" })
        ]
      }
    );
  }
);
FileText.displayName = "FileText";
var FileVolume = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 10V4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2h-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v5c0 1.1.9 2 2 2h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 19.07v-3.14a1 1 0 0 1 1-1h1.4a1 1 0 0 0 .66-.25l1.11-.96a.5.5 0 0 1 .83.38v6.94a.5.5 0 0 1-.79.41l-1.73-1.2a1 1 0 0 0-.57-.18H4a1 1 0 0 1-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M11.99 14.53c.76.79 1.82 2.98.02 5.5" })
        ]
      }
    );
  }
);
FileVolume.displayName = "FileVolume";
var FileX2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 13V8.83a2 2 0 0 0-.59-1.42L14.6 2.6a2 2 0 0 0-1.43-.6H6a2 2 0 0 0-2 2v16c0 1.1.9 2 2 2h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 22 5-5" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 17 5 5" })
        ]
      }
    );
  }
);
FileX2.displayName = "FileX2";
var FileX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v4.29c0 .94.9 1.71 2 1.71h5" }),
          /* @__PURE__ */ jsx(Path, { d: "m9.5 17.5 5-5" }),
          /* @__PURE__ */ jsx(Path, { d: "m9.5 12.5 5 5" })
        ]
      }
    );
  }
);
FileX.displayName = "FileX";
var File = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4c0-1.1.9-2 2-2h7.17a2 2 0 0 1 1.42.59L19.4 7.4a2 2 0 0 1 .6 1.43V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 2v5c0 1.1.9 2 2 2h5" })
        ]
      }
    );
  }
);
File.displayName = "File";
var Film = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M7 3v18M17 3v18" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 16.5h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 7.5h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 7.5h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 16.5h4" })
        ]
      }
    );
  }
);
Film.displayName = "Film";
var FingerPrint = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 6c-1.61-2.43-4.87-4-8-4C7.03 2 2 5 2 12" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 16v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M21.5 10c.5 1.5.5 5 .5 7" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.78 10.5q.21.75.22 1.5v8" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 6.87A5.7 5.7 0 0 0 12 6a6.1 6.1 0 0 0-5.11 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 13v7" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 22v-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 22v-5m-4-2v-3a2 2 0 1 1 4 0v1" })
        ]
      }
    );
  }
);
FingerPrint.displayName = "FingerPrint";
var Flame = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M5 15c0-1.27.4-1.97 1-3v.01a2.56 2.56 0 0 0 3.63 1.72c.51-.26.88-.76 1-1.32.2-.88-.1-1.7-.4-2.6l-.01-.03c-.77-2.2-.99-5.19 1.7-6.74q.07-.03.08.04c.08 2.19 3.28 6.07 5.36 8.26q.64.65 1.09 1.46c.34.66.55 1.28.55 2.2a7 7 0 1 1-14 0Z" })
      }
    );
  }
);
Flame.displayName = "Flame";
var FlaskConicalOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m9.35 9.5-4.92 9.91A1.8 1.8 0 0 0 6.03 22h11.24a3 3 0 0 0 2.6-1.5l.13-.22" }),
          /* @__PURE__ */ jsx(Path, { d: "m14.45 9.1-.14-.27A3 3 0 0 1 14 7.5V2" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 4.5V2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M7.5 15H15" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
FlaskConicalOff.displayName = "FlaskConicalOff";
var FlaskConical = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10 2v5.5a3 3 0 0 1-.31 1.33L4.43 19.41A1.8 1.8 0 0 0 6.03 22h11.94a1.8 1.8 0 0 0 1.6-2.59L14.31 8.83A3 3 0 0 1 14 7.5V2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 2h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M7.5 15h9" })
        ]
      }
    );
  }
);
FlaskConical.displayName = "FlaskConical";
var FolderCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 13.08 2.46 1.97q.04.03.07 0L15 11.08" })
        ]
      }
    );
  }
);
FolderCheck.displayName = "FolderCheck";
var FolderDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 15v-5" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 13 2.96 2.96q.04.03.08 0L15 13" })
        ]
      }
    );
  }
);
FolderDown.displayName = "FolderDown";
var FolderHeart = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h5.17a2 2 0 0 1 1.42.59L12.4 5.4a2 2 0 0 0 1.42.59H20a2 2 0 0 1 2 2v3" }),
          /* @__PURE__ */ jsx(Path, { d: "m17.51 15.7.47.56h.04l.47-.55c1.25-1.47 3.51-.5 3.51 1.5 0 .63-.25 1.23-.68 1.65l-3.24 3.1a.1.1 0 0 1-.16 0l-3.24-3.1A2.3 2.3 0 0 1 14 17.2c0-2 2.26-2.97 3.51-1.5" })
        ]
      }
    );
  }
);
FolderHeart.displayName = "FolderHeart";
var FolderLock = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h5.17a2 2 0 0 1 1.42.59L12.4 5.4a2 2 0 0 0 1.42.59H20a2 2 0 0 1 2 2v2" }),
          /* @__PURE__ */ jsx(Rect, { width: 8, height: 5, x: 14, y: 17, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M20 17v-2a2 2 0 1 0-4 0v2" })
        ]
      }
    );
  }
);
FolderLock.displayName = "FolderLock";
var FolderMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 13h6" })
        ]
      }
    );
  }
);
FolderMinus.displayName = "FolderMinus";
var FolderOpen = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M20 10V8a2 2 0 0 0-2-2h-4.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h14.36a2 2 0 0 0 1.96-1.6l1.44-7.2a1 1 0 0 0-.98-1.2zm0 0H10a2 2 0 0 0-1.6.8L6 14" })
      }
    );
  }
);
FolderOpen.displayName = "FolderOpen";
var FolderPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 10v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 13h6" })
        ]
      }
    );
  }
);
FolderPlus.displayName = "FolderPlus";
var FolderRoot = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 20v-5" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 13, r: 2 })
        ]
      }
    );
  }
);
FolderRoot.displayName = "FolderRoot";
var FolderSearch2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10 20H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h5.17a2 2 0 0 1 1.42.59L12.4 5.4a2 2 0 0 0 1.42.59H20a2 2 0 0 1 2 2v4" }),
          /* @__PURE__ */ jsx(Circle, { cx: 16, cy: 16, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M18.5 18.5 21 21" })
        ]
      }
    );
  }
);
FolderSearch2.displayName = "FolderSearch2";
var FolderSearch = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3" }),
          /* @__PURE__ */ jsx(Circle, { cx: 11.5, cy: 12.5, r: 2.5 }),
          /* @__PURE__ */ jsx(Path, { d: "m14 15 1 1" })
        ]
      }
    );
  }
);
FolderSearch.displayName = "FolderSearch";
var FolderUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 11v5" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 13 2.96-2.96a.05.05 0 0 1 .08 0L15 13" })
        ]
      }
    );
  }
);
FolderUp.displayName = "FolderUp";
var FolderX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3" }),
          /* @__PURE__ */ jsx(Path, { d: "m9.5 15.5 5-5" }),
          /* @__PURE__ */ jsx(Path, { d: "m14.5 15.5-5-5" })
        ]
      }
    );
  }
);
FolderX.displayName = "FolderX";
var Folder = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M9.17 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-6.17a2 2 0 0 1-1.42-.59L10.6 3.6A2 2 0 0 0 9.17 3" })
      }
    );
  }
);
Folder.displayName = "Folder";
var Frown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 10, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 16, cy: 10, r: 0.5 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 16a4.6 4.6 0 0 1 8 0" })
        ]
      }
    );
  }
);
Frown.displayName = "Frown";
var GalleryHorizontal = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 3v18" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 3v18" }),
          /* @__PURE__ */ jsx(Rect, { width: 12, height: 18, x: 6, y: 3, rx: 2 })
        ]
      }
    );
  }
);
GalleryHorizontal.displayName = "GalleryHorizontal";
var GalleryVertical = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2.99 2h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M3.01 22h18" }),
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 12, x: 3, y: 6, rx: 2 })
        ]
      }
    );
  }
);
GalleryVertical.displayName = "GalleryVertical";
var Gem = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12.02 21.98h-.04L2.02 9.03A.02.02 0 0 1 2.04 9h19.92q.03 0 .02.03z" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 9 3.4-5.1A2 2 0 0 1 7.08 3h9.86a2 2 0 0 1 1.66.9L22 9" }),
          /* @__PURE__ */ jsx(Path, { d: "M10.67 3 8.32 8.3a2 2 0 0 0-.07 1.44L12 21" }),
          /* @__PURE__ */ jsx(Path, { d: "m13.33 3 2.36 5.3a2 2 0 0 1 .06 1.44L12 21" })
        ]
      }
    );
  }
);
Gem.displayName = "Gem";
var GenericLayout = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M3 9h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 9v12" })
        ]
      }
    );
  }
);
GenericLayout.displayName = "GenericLayout";
var Gift = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 10, x: 4, y: 11, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M5.5 11H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 7v14" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 7 5.85 4.85A1.67 1.67 0 0 1 7.03 2h.42q.55 0 1.04.25l.34.16c.76.38 1.38 1 1.76 1.76L12 7" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 7 2.15-2.15A1.67 1.67 0 0 0 16.97 2h-.42q-.55 0-1.04.25l-.34.16c-.76.38-1.38 1-1.76 1.76L12 7" })
        ]
      }
    );
  }
);
Gift.displayName = "Gift";
var GitBranchMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 6c-3.33-.33-9.8 1-9 9" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 3v12" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 18h6" })
        ]
      }
    );
  }
);
GitBranchMinus.displayName = "GitBranchMinus";
var GitBranchPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 6c-3.33-.33-9.8 1-9 9" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 3v12" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 15v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 18h6" })
        ]
      }
    );
  }
);
GitBranchPlus.displayName = "GitBranchPlus";
var GitBranch = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 6, cy: 18, r: 3 }),
          /* @__PURE__ */ jsx(Circle, { cx: 18, cy: 6, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M15 6c-3.33-.33-9.8 1-9 9" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 3v12" })
        ]
      }
    );
  }
);
GitBranch.displayName = "GitBranch";
var GitCommitHorizontal = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M9 12H3" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 12h6" })
        ]
      }
    );
  }
);
GitCommitHorizontal.displayName = "GitCommitHorizontal";
var GitCommitVertical = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 9V3" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 15v6" })
        ]
      }
    );
  }
);
GitCommitVertical.displayName = "GitCommitVertical";
var GitCompareArrows = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 3, r: 3, transform: "matrix(1 0 0 -1 2 8)" }),
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 3, r: 3, transform: "matrix(1 0 0 -1 16 22)" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 16V9a2 2 0 0 0-2-2h-5" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 8v7c0 1.1.9 2 2 2h5" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 14 2.96 2.96q.03.04 0 .08L9 20" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.98 10 12 7.04a.05.05 0 0 1 0-.08L14.98 4" })
        ]
      }
    );
  }
);
GitCompareArrows.displayName = "GitCompareArrows";
var GitCompare = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 3, r: 3, transform: "matrix(1 0 0 -1 3 9)" }),
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 3, r: 3, transform: "matrix(1 0 0 -1 15 21)" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 15V8a2 2 0 0 0-2-2h-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 9v7c0 1.1.9 2 2 2h3" })
        ]
      }
    );
  }
);
GitCompare.displayName = "GitCompare";
var GitFork = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 3, r: 3, transform: "matrix(1 0 0 -1 3 9)" }),
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 3, r: 3, transform: "matrix(1 0 0 -1 15 9)" }),
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 3, r: 3, transform: "matrix(1 0 0 -1 9 21)" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 9v2a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V9" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 15v-3" })
        ]
      }
    );
  }
);
GitFork.displayName = "GitFork";
var GitMerge = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 3, r: 3, transform: "matrix(1 0 0 -1 3 9)" }),
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 3, r: 3, transform: "matrix(1 0 0 -1 15 21)" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 18c-3.33.33-9.8-1-9-9" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 21V9" })
        ]
      }
    );
  }
);
GitMerge.displayName = "GitMerge";
var GitPullRequest = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 3, r: 3, transform: "matrix(1 0 0 -1 3 9)" }),
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 3, r: 3, transform: "matrix(1 0 0 -1 15 21)" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 21V9" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 15V8a2 2 0 0 0-2-2h-3" })
        ]
      }
    );
  }
);
GitPullRequest.displayName = "GitPullRequest";
var GlobeCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M11 2.05A10 10 0 1 0 22 12" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 12h20" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 2.31C9.27 3.43 8 7.34 8 12c0 5.52 1.8 10 4 10s4-4.48 4-10" }),
          /* @__PURE__ */ jsx(Path, { d: "m13 6 2.62 1.75c.21.14.5.1.67-.1L20 3" })
        ]
      }
    );
  }
);
GlobeCheck.displayName = "GlobeCheck";
var GlobeLock = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21.8 14A10 10 0 1 1 11 2.05" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 12h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 2.31C9.27 3.43 8 7.34 8 12c0 5.52 1.8 10 4 10 1.64 0 3.38-3.47 4-7" }),
          /* @__PURE__ */ jsx(Rect, { width: 8, height: 5, x: 13, y: 6, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M15 5V4a2 2 0 1 1 4 0v1" })
        ]
      }
    );
  }
);
GlobeLock.displayName = "GlobeLock";
var GlobeOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21.17 16q.81-1.85.83-4A10 10 0 0 0 8 2.83" }),
          /* @__PURE__ */ jsx(Path, { d: "M4.86 5A10 10 0 0 0 19 19.14" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 12h10" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 12h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.98 11c-.1-2.52-.62-4.74-1.36-6.36C13.76 2.7 12.76 2 12 2s-1.75.71-2.62 2.64" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.2 9Q8 10.42 8 12c0 2.93.54 5.53 1.38 7.36C10.25 21.3 11.25 22 12 22s1.75-.71 2.63-2.64c.42-.93.77-2.08 1.01-3.36" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
GlobeOff.displayName = "GlobeOff";
var GlobeX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M11 2.05A10 10 0 1 0 22 12" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 12h20" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 2.31C9.27 3.43 8 7.34 8 12c0 5.52 1.8 10 4 10s4-4.48 4-10" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 3 5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 8 5-5" })
        ]
      }
    );
  }
);
GlobeX.displayName = "GlobeX";
var Globe = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M2 12h20" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2c.75 0 1.75.71 2.63 2.64A18 18 0 0 1 16 12c0 2.93-.54 5.53-1.37 7.36C13.75 21.3 12.75 22 12 22s-1.75-.71-2.62-2.64A18 18 0 0 1 8 12c0-2.93.54-5.53 1.38-7.36C10.25 2.7 11.25 2 12 2" })
        ]
      }
    );
  }
);
Globe.displayName = "Globe";
var GraduationCap = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M22 16v-5.5m0 0-8.77 3.95a3 3 0 0 1-2.46 0L2.46 10.7a.77.77 0 0 1 0-1.42l8.3-3.74a3 3 0 0 1 2.47 0L21.1 9.1c.55.25.91.8.91 1.41Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 13v2.8c0 .74.3 1.25.95 1.68a9 9 0 0 0 9.94.04c.73-.46 1.11-.9 1.11-1.72V13" })
        ]
      }
    );
  }
);
GraduationCap.displayName = "GraduationCap";
var Grid2x2Plus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 3v18" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 16v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 19h6" })
        ]
      }
    );
  }
);
Grid2x2Plus.displayName = "Grid2x2Plus";
var Grid2x2X = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 3v18" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 16 6 5" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 21 6-5" })
        ]
      }
    );
  }
);
Grid2x2X.displayName = "Grid2x2X";
var Grid2x2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 3v18" })
        ]
      }
    );
  }
);
Grid2x2.displayName = "Grid2x2";
var Grid3x3Plus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v8" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 3v18" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 3v12" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 9h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 15h12" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 16v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 19h6" })
        ]
      }
    );
  }
);
Grid3x3Plus.displayName = "Grid3x3Plus";
var Grid3x3 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 3v18" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 3v18" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 9h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 15h18" })
        ]
      }
    );
  }
);
Grid3x3.displayName = "Grid3x3";
var Hammer = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12.5 7.5-8.15 9a2.12 2.12 0 0 0 3.15 2.85L16 10" }),
          /* @__PURE__ */ jsx(Path, { d: "m19.6 11.88-2.5-1.97a.8.8 0 0 0-1.07.07.8.8 0 0 1-1.1.04l-2.3-1.99a.76.76 0 0 1-.05-1.11c.25-.25.3-.64.05-.88-1.2-1.18-3.84-1.63-5.58-2.33q0 0 0 0c5.97-3.43 9.4-.31 11.08 1.8.2.26.12.63-.17.8a.27.27 0 0 0-.04.44l3.58 2.91M18.7 13 22 9" })
        ]
      }
    );
  }
);
Hammer.displayName = "Hammer";
var Handbag = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20.25 21H3.75a1.5 1.5 0 0 1-1.48-1.73L3.74 9.7A2 2 0 0 1 5.72 8h12.56a2 2 0 0 1 1.98 1.7l1.47 9.57A1.5 1.5 0 0 1 20.25 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 12V6a4 4 0 0 0-8 0v6" })
        ]
      }
    );
  }
);
Handbag.displayName = "Handbag";
var Hashtag = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 9h16" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 15h16" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 21 3-18" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 21 3-18" })
        ]
      }
    );
  }
);
Hashtag.displayName = "Hashtag";
var HatGlasses = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m19 11-.68-6.15a2 2 0 0 0-2.89-1.57L14.02 4a2 2 0 0 1-1.1.2L9 3.8H7.74a2 2 0 0 0-1.98 1.72L5 11" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 11h20" }),
          /* @__PURE__ */ jsx(Circle, { cx: 7, cy: 18, r: 3 }),
          /* @__PURE__ */ jsx(Circle, { cx: 17, cy: 18, r: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M10 18.5c.5-.83 2-2 4 0" })
        ]
      }
    );
  }
);
HatGlasses.displayName = "HatGlasses";
var Headphones = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M3 13.59V19c0 1.1.9 2 2 2h1a2 2 0 0 0 2-2v-3.41a2 2 0 0 0-2-2zm0 0V12a9 9 0 0 1 18 0v1.59m0 0V19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3.41c0-1.1.9-2 2-2z" })
      }
    );
  }
);
Headphones.displayName = "Headphones";
var HeartCrack = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m11.96 7.7-1.19-1.28a5.07 5.07 0 1 0-7.06 7.25l8.1 7.16c.1.1.27.1.38 0l8.1-7.16a5.07 5.07 0 1 0-7.06-7.25L12.04 7.7z" }),
          /* @__PURE__ */ jsx(Path, { d: "m12 8-1 1.98.02.03 1.96.98v.03l-1.97 1.97V13L13 15" })
        ]
      }
    );
  }
);
HeartCrack.displayName = "HeartCrack";
var HeartOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m16.73 16.82-4.54 4.01c-.1.1-.27.1-.38 0l-8.1-7.16A5.07 5.07 0 0 1 5 5.25" }),
          /* @__PURE__ */ jsx(Path, { d: "m19 14.81 1.29-1.14a5.07 5.07 0 1 0-7.06-7.25L12.04 7.7h-.08l-1.19-1.27a5 5 0 0 0-1.27-1" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
HeartOff.displayName = "HeartOff";
var Heart = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(G, { clipPath: "url(#a)", children: /* @__PURE__ */ jsx(Path, { d: "m11.96 7.7-1.19-1.28a5.07 5.07 0 1 0-7.06 7.25l8.1 7.16c.1.1.27.1.38 0l8.1-7.16a5.07 5.07 0 1 0-7.06-7.25L12.04 7.7z" }) }),
          /* @__PURE__ */ jsx(Defs, { children: /* @__PURE__ */ jsx(ClipPath, { id: "a", children: /* @__PURE__ */ jsx(Rect, { width: 24, height: 24 }) }) })
        ]
      }
    );
  }
);
Heart.displayName = "Heart";
var Home = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 9.47a1 1 0 0 1 .36-.77l8-6.67a1 1 0 0 1 1.28 0l8 6.67a1 1 0 0 1 .36.77V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 21v-7a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v7" })
        ]
      }
    );
  }
);
Home.displayName = "Home";
var Hotel = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 20, x: 4, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 7H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.01 11H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 7H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 11H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 7H16" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.01 11H16" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 15v7m-4 0v-7" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 15c.75-.87 3.5-1.73 6 0" })
        ]
      }
    );
  }
);
Hotel.displayName = "Hotel";
var ImageMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M11 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-8" }),
          /* @__PURE__ */ jsx(Path, { d: "m6 21 8.13-8.13a2 2 0 0 1 2.04-.48L21 14" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 5h6" })
        ]
      }
    );
  }
);
ImageMinus.displayName = "ImageMinus";
var ImageOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 15V5a2 2 0 0 0-2-2H9" }),
          /* @__PURE__ */ jsx(Path, { d: "M20.32 20.5A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .5-1.32" }),
          /* @__PURE__ */ jsx(Path, { d: "m6 21 7-7" }),
          /* @__PURE__ */ jsx(Path, { d: "m18 12 3 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M10.73 10a2 2 0 1 1-3.05-2.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
ImageOff.displayName = "ImageOff";
var ImagePlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-7" }),
          /* @__PURE__ */ jsx(Path, { d: "m6 21 8.13-8.13a2 2 0 0 1 2.04-.48L21 14" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 2v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 5h6" })
        ]
      }
    );
  }
);
ImagePlus.displayName = "ImagePlus";
var Image = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "m6 21 8.13-8.13a2 2 0 0 1 2.04-.48L21 14" }),
          /* @__PURE__ */ jsx(Circle, { cx: 9, cy: 9, r: 2 })
        ]
      }
    );
  }
);
Image.displayName = "Image";
var Images = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 14, height: 14, x: 8, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "m11 16 4.98-4.87a2 2 0 0 1 1.8-.53l4.22.84" }),
          /* @__PURE__ */ jsx(Circle, { cx: 13, cy: 7, r: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M3.47 8C2.66 8 2 8.66 2 9.47V20c0 1.1.9 2 2 2h10.44c.86 0 1.56-.7 1.56-1.56" })
        ]
      }
    );
  }
);
Images.displayName = "Images";
var Infinity = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M12 12 7.73 8.73C5.32 6.88 2 8.77 2 12s3.08 4.97 5.5 3.12zm0 0 4.5-3.27C18.92 6.88 22 8.77 22 12s-3.32 5.12-5.73 3.27z" })
      }
    );
  }
);
Infinity.displayName = "Infinity";
var Info = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v4" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 8, r: 0.5 })
        ]
      }
    );
  }
);
Info.displayName = "Info";
var KeyRound = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10 8q0 1.2.45 2.28c.18.43.1.95-.24 1.26L2.33 18.7a1 1 0 0 0-.33.74V21a1 1 0 0 0 1 1h2.98Q6 22 6 21.98v-1.96q0-.02.02-.02h2.96Q9 20 9 19.98v-2.96q0-.02.02-.02h1.53a1 1 0 0 0 .75-.33l2.25-2.51c.27-.3.7-.4 1.1-.31A6.02 6.02 0 0 0 22 8a6 6 0 0 0-12 0" }),
          /* @__PURE__ */ jsx(Circle, { cx: 16.5, cy: 7.5, r: 0.5 })
        ]
      }
    );
  }
);
KeyRound.displayName = "KeyRound";
var Key = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 7.5, cy: 15.5, r: 5.5 }),
          /* @__PURE__ */ jsx(Path, { d: "M11.5 11.5 20 2" }),
          /* @__PURE__ */ jsx(Path, { d: "m18.64 4.1 2.18 1.84a1 1 0 0 1 .08 1.45l-2.27 2.44a1 1 0 0 1-1.35.1l-1.99-1.55" })
        ]
      }
    );
  }
);
Key.displayName = "Key";
var Laptop = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4.22 12V7c0-1.1.9-2 2-2h11.56a2 2 0 0 1 2 2v8.74a1 1 0 0 0 .12.49l1.44 2.58a.8.8 0 0 1-.7 1.19H3.36a.8.8 0 0 1-.7-1.19l1.44-2.58a1 1 0 0 0 .12-.49z" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 16h14" })
        ]
      }
    );
  }
);
Laptop.displayName = "Laptop";
var LaughWink = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 9.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.93 14.14c-2.45 5.15-7.41 5.15-9.86 0a.1.1 0 0 1 .09-.14h9.68a.1.1 0 0 1 .1.14Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 9c.6-.94 1.69-1.68 3 0" })
        ]
      }
    );
  }
);
LaughWink.displayName = "LaughWink";
var Laugh = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.93 14.14c-2.45 5.15-7.41 5.15-9.86 0a.1.1 0 0 1 .09-.14h9.68a.1.1 0 0 1 .1.14Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" })
        ]
      }
    );
  }
);
Laugh.displayName = "Laugh";
var Layers = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3.25 6.37 7.86-3.92a2 2 0 0 1 1.78 0l7.86 3.92a.7.7 0 0 1 0 1.26l-7.86 3.92a2 2 0 0 1-1.78 0L3.25 7.63a.7.7 0 0 1 0-1.26" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 12v.17c0 .28.16.53.42.64l8.78 3.84a2 2 0 0 0 1.6 0l8.78-3.84a.7.7 0 0 0 .42-.64V12" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 17v.17c0 .28.16.53.42.64l8.78 3.84a2 2 0 0 0 1.6 0l8.78-3.84a.7.7 0 0 0 .42-.64V17" })
        ]
      }
    );
  }
);
Layers.displayName = "Layers";
var LayoutDashboard = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 9, x: 3, y: 3, rx: 0.5 }),
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 9, x: 14, y: 12, rx: 0.5 }),
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 5, x: 3, y: 16, rx: 0.5 }),
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 5, x: 14, y: 3, rx: 0.5 })
        ]
      }
    );
  }
);
LayoutDashboard.displayName = "LayoutDashboard";
var LayoutGrid = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 7, x: 3, y: 3, rx: 0.5 }),
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 7, x: 14, y: 3, rx: 0.5 }),
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 7, x: 3, y: 14, rx: 0.5 }),
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 7, x: 14, y: 14, rx: 0.5 })
        ]
      }
    );
  }
);
LayoutGrid.displayName = "LayoutGrid";
var LayoutKanban = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 4h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 4h6" }),
          /* @__PURE__ */ jsx(Rect, { width: 6, height: 12, x: 4, y: 8, rx: 2 }),
          /* @__PURE__ */ jsx(Rect, { width: 6, height: 6, x: 14, y: 8, rx: 2 })
        ]
      }
    );
  }
);
LayoutKanban.displayName = "LayoutKanban";
var LayoutList = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 7, x: 3, y: 3, rx: 1 }),
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 7, x: 3, y: 14, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M14 20h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 15h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 9h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 4h7" })
        ]
      }
    );
  }
);
LayoutList.displayName = "LayoutList";
var LayoutPanelLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 3h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 14h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1" }),
          /* @__PURE__ */ jsx(Rect, { width: 7, height: 18, x: 3, y: 3, rx: 1 })
        ]
      }
    );
  }
);
LayoutPanelLeft.displayName = "LayoutPanelLeft";
var LayoutPanelRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9 3H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 14H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 3h-5a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1" })
        ]
      }
    );
  }
);
LayoutPanelRight.displayName = "LayoutPanelRight";
var LayoutPanelTop = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9 14H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 14h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1" }),
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 7, x: 3, y: 3, rx: 1 })
        ]
      }
    );
  }
);
LayoutPanelTop.displayName = "LayoutPanelTop";
var LayoutTemplate = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10.71 14H4.3c-.72 0-1.3.45-1.3 1v5c0 .55.58 1 1.29 1h6.42c.71 0 1.29-.45 1.29-1v-5c0-.55-.58-1-1.29-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M20.29 14H16.7c-.39 0-.71.45-.71 1v5c0 .55.32 1 .71 1h3.58c.39 0 .71-.45.71-1v-5c0-.55-.32-1-.71-1Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 3H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1" })
        ]
      }
    );
  }
);
LayoutTemplate.displayName = "LayoutTemplate";
var Leaf = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsxs(G, { clipPath: "url(#a)", children: [
            /* @__PURE__ */ jsx(Path, { d: "M5.77 16.89C4.38 11.07 5.28.16 19.88 2.77q.04 0 .04.04c2.6 14.6-8.3 15.5-14.12 14.11z" }),
            /* @__PURE__ */ jsx(Path, { d: "M5 21.5c.5-7.5 6-10 6-10" })
          ] }),
          /* @__PURE__ */ jsx(Defs, { children: /* @__PURE__ */ jsx(ClipPath, { id: "a", children: /* @__PURE__ */ jsx(Rect, { width: 24, height: 24 }) }) })
        ]
      }
    );
  }
);
Leaf.displayName = "Leaf";
var Link2Off = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M17 17a5 5 0 0 0 0-10h-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 17H7A5 5 0 0 1 7 7" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 12h5" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
Link2Off.displayName = "Link2Off";
var Link2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M8 7H7a5 5 0 0 0 0 10h1m8-10h1a5 5 0 0 1 0 10h-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 12h9" })
        ]
      }
    );
  }
);
Link2.displayName = "Link2";
var LinkOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m16 15 3.75-3.72a4.99 4.99 0 1 0-7.04-7.06" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 9-3.75 3.72a4.99 4.99 0 1 0 7.04 7.06" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
LinkOff.displayName = "LinkOff";
var Link = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12.7 4.22a5 5 0 0 1 7.08 7.07l-2.83 2.83a5 5 0 0 1-7.07 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M11.3 19.78a5 5 0 1 1-7.08-7.07l2.83-2.83a5 5 0 0 1 7.07 0" })
        ]
      }
    );
  }
);
Link.displayName = "Link";
var ListChevronsDownUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m14 19 3.25-2.9a.4.4 0 0 1 .5 0L21 19" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 5h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 19h7" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 5 3.25 2.9c.14.13.36.13.5 0L21 5" })
        ]
      }
    );
  }
);
ListChevronsDownUp.displayName = "ListChevronsDownUp";
var ListChevronsUpDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m14 8 3.25-2.9a.4.4 0 0 1 .5 0L21 8" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 16 3.25 2.9c.14.13.36.13.5 0L21 16" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 5h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 19h7" })
        ]
      }
    );
  }
);
ListChevronsUpDown.displayName = "ListChevronsUpDown";
var ListFilter = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 5h20" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 12h12" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 19h4" })
        ]
      }
    );
  }
);
ListFilter.displayName = "ListFilter";
var ListOrdered = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M13 5h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 12h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 19h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M4.5 4h1c.28 0 .5.22.5.5V10m0 0H4.5M6 10h1.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m4.5 15.29.63-.54a1.63 1.63 0 1 1 2.12 2.47L6 18.29l-.97.83a.5.5 0 0 0 .32.88H9" })
        ]
      }
    );
  }
);
ListOrdered.displayName = "ListOrdered";
var ListTodo = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M13 5h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 12h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 19h8" }),
          /* @__PURE__ */ jsx(Rect, { width: 6, height: 6, x: 3, y: 4, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "m3 18 1.65 1.65c.2.2.5.2.7 0L9 16" })
        ]
      }
    );
  }
);
ListTodo.displayName = "ListTodo";
var List = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 5, r: 1 }),
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 12, r: 1 }),
          /* @__PURE__ */ jsx(Circle, { cx: 3, cy: 19, r: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 5h13" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 12h13" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 19h13" })
        ]
      }
    );
  }
);
List.displayName = "List";
var LockCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 13v-1a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 11V7a5 5 0 0 1 10 0v4" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 19.12 1.98 1.98q.14.12.28 0L21 17" })
        ]
      }
    );
  }
);
LockCheck.displayName = "LockCheck";
var LockKeyhole = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 10H4c-.55 0-1 .49-1 1.1v9.8c0 .61.45 1.1 1 1.1h16c.55 0 1-.49 1-1.1v-9.8c0-.61-.45-1.1-1-1.1" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 10V6.44C7 4 9.24 2 12 2s5 1.99 5 4.44V10" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 16, r: 1 })
        ]
      }
    );
  }
);
LockKeyhole.displayName = "LockKeyhole";
var LockOpenKeyhole = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 10H4c-.55 0-1 .49-1 1.1v9.8c0 .61.45 1.1 1 1.1h16c.55 0 1-.49 1-1.1v-9.8c0-.61-.45-1.1-1-1.1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.87 5c-.52-1.87-2.5-3-4.87-3-2.76 0-5 1.99-5 4.44V10" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 17a1 1 0 1 0 0-2 1 1 0 0 0 0 2" })
        ]
      }
    );
  }
);
LockOpenKeyhole.displayName = "LockOpenKeyhole";
var LockOpen = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 11H4a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 6a5.1 5.1 0 0 0-5-4 5 5 0 0 0-5 5v4" })
        ]
      }
    );
  }
);
LockOpen.displayName = "LockOpen";
var LockSquare = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M16.44 11H7.56a.55.55 0 0 0-.56.55v4.9c0 .3.25.55.56.55h8.88c.31 0 .56-.24.56-.55v-4.9c0-.3-.25-.55-.56-.55" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 11V9.22C10 8 10.9 7 12 7s2 1 2 2.22V11" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 21H5a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" })
        ]
      }
    );
  }
);
LockSquare.displayName = "LockSquare";
var Lock = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 11, x: 3, y: 11, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M7 11V7a5 5 0 0 1 10 0v4" })
        ]
      }
    );
  }
);
Lock.displayName = "Lock";
var LogIn = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" }),
          /* @__PURE__ */ jsx(Path, { d: "m10 7 5.08 4.23a1 1 0 0 1 0 1.54L10 17" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12h11" })
        ]
      }
    );
  }
);
LogIn.displayName = "LogIn";
var LogOut = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9 21H5a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h4" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 7 5.08 4.23a1 1 0 0 1 0 1.54L16 17" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 12h11" })
        ]
      }
    );
  }
);
LogOut.displayName = "LogOut";
var MailCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 19 2.99 2 .02-.01L22 17" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8" })
        ]
      }
    );
  }
);
MailCheck.displayName = "MailCheck";
var MailMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 19h6" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8" })
        ]
      }
    );
  }
);
MailMinus.displayName = "MailMinus";
var MailOpen = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 10.9a2 2 0 0 1 .66-1.5l8-7.2a2 2 0 0 1 2.68 0l8 7.2a2 2 0 0 1 .66 1.5V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "m3 10 7.9 5.26a2 2 0 0 0 2.2 0L21 10" })
        ]
      }
    );
  }
);
MailOpen.displayName = "MailOpen";
var MailPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 20H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 16v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 19h6" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8" })
        ]
      }
    );
  }
);
MailPlus.displayName = "MailPlus";
var MailX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M13 20H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v7" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8" }),
          /* @__PURE__ */ jsx(Path, { d: "m17 17 4 4" }),
          /* @__PURE__ */ jsx(Path, { d: "m17 21 4-4" })
        ]
      }
    );
  }
);
MailX.displayName = "MailX";
var Mail = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 18V6c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 8 9.1 4.55a2 2 0 0 0 1.8 0L22 8" })
        ]
      }
    );
  }
);
Mail.displayName = "Mail";
var MapPinCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12.04 21.93 5.79-9.64a6.8 6.8 0 1 0-11.66 0l5.79 9.64q.04.05.08 0" }),
          /* @__PURE__ */ jsx(Path, { d: "m10 9.5 1.56 1.46q.04.03.07 0L14 8" })
        ]
      }
    );
  }
);
MapPinCheck.displayName = "MapPinCheck";
var MapPin = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12.04 21.93 5.79-9.64a6.8 6.8 0 1 0-11.66 0l5.79 9.64q.04.05.08 0" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 9, r: 2 })
        ]
      }
    );
  }
);
MapPin.displayName = "MapPin";
var MapPinned = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12.04 12.94 3.2-5.03a3.84 3.84 0 1 0-6.48 0l3.2 5.03q.04.04.08 0" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 5.5, r: 0.5 }),
          /* @__PURE__ */ jsx(Path, { d: "m3 21 5.19-1.78a2 2 0 0 1 1.27-.01l4.83 1.59a2 2 0 0 0 1.25 0L21 19" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 11v8" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 14v7" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 11v8" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 14v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 10.5 3 14" }),
          /* @__PURE__ */ jsx(Path, { d: "m13 12.5 1.19.82a2 2 0 0 0 2.05.13L21 11" })
        ]
      }
    );
  }
);
MapPinned.displayName = "MapPinned";
var Map = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3 8 4.74-3.26a2 2 0 0 1 2.2-.04l4.12 2.6a2 2 0 0 0 2.2-.04L21 4" }),
          /* @__PURE__ */ jsx(Path, { d: "m3 20 4.93-2.54a2 2 0 0 1 1.8-.01l4.3 2.11a2 2 0 0 0 1.77 0L21 17" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 4v13" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 8v12" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 5v12" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 8v11" })
        ]
      }
    );
  }
);
Map.displayName = "Map";
var MehBlank = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" })
        ]
      }
    );
  }
);
MehBlank.displayName = "MehBlank";
var Meh = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 15h10" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" })
        ]
      }
    );
  }
);
Meh.displayName = "Meh";
var MenuHorizontal = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 5, cy: 12, r: 1 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 1 }),
          /* @__PURE__ */ jsx(Circle, { cx: 19, cy: 12, r: 1 })
        ]
      }
    );
  }
);
MenuHorizontal.displayName = "MenuHorizontal";
var MenuVertical = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 2, height: 2, x: 11, y: 4, rx: 1 }),
          /* @__PURE__ */ jsx(Rect, { width: 2, height: 2, x: 11, y: 11, rx: 1 }),
          /* @__PURE__ */ jsx(Rect, { width: 2, height: 2, x: 11, y: 18, rx: 1 })
        ]
      }
    );
  }
);
MenuVertical.displayName = "MenuVertical";
var Menu = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 5h15" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 12h15" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 19h15" })
        ]
      }
    );
  }
);
Menu.displayName = "Menu";
var MessageSquareMore = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M14 19h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16.6c0 .16.19.26.32.16L5.2 19.6A3 3 0 0 1 7 19z" }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 10, r: 1 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 10, r: 1 }),
          /* @__PURE__ */ jsx(Circle, { cx: 16, cy: 10, r: 1 })
        ]
      }
    );
  }
);
MessageSquareMore.displayName = "MessageSquareMore";
var MessageSquarePlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 5c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a3 3 0 0 0-1.8.6l-2.88 2.16A.2.2 0 0 1 2 21.6z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 8v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 11h6" })
        ]
      }
    );
  }
);
MessageSquarePlus.displayName = "MessageSquarePlus";
var MessageSquareText = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 5c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a3 3 0 0 0-1.8.6l-2.88 2.16A.2.2 0 0 1 2 21.6z" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 7h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 15h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 11h10" })
        ]
      }
    );
  }
);
MessageSquareText.displayName = "MessageSquareText";
var MessageSquare = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M2 5c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a3 3 0 0 0-1.8.6l-2.88 2.16A.2.2 0 0 1 2 21.6z" })
      }
    );
  }
);
MessageSquare.displayName = "MessageSquare";
var MicOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.17 4A3 3 0 0 1 15 5v5" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 14.24A3 3 0 0 1 9 12V9" }),
          /* @__PURE__ */ jsx(Path, { d: "M18.84 13.5q.16-.73.16-1.5v-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 10v2a7 7 0 0 0 7 7m4-1.25A7 7 0 0 1 12 19m0 0v3" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
MicOff.displayName = "MicOff";
var MicVintage = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9 12a3 3 0 1 0 6 0V5a3 3 0 1 0-6 0m0 7V8.5M9 12h2M9 5v3.5M9 5h2M9 8.5h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 10v2a7 7 0 0 0 7 7m0 0a7 7 0 0 0 7-7v-2m-7 9v3" })
        ]
      }
    );
  }
);
MicVintage.displayName = "MicVintage";
var Mic = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 6, height: 13, x: 9, y: 2, rx: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M5 10v2a7 7 0 0 0 7 7m7-9v2a7 7 0 0 1-7 7m0 0v3" })
        ]
      }
    );
  }
);
Mic.displayName = "Mic";
var Minus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M5 12h14" })
      }
    );
  }
);
Minus.displayName = "Minus";
var MonitorPc = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10 5H3.4C2.63 5 2 5.64 2 6.43v7.14c0 .79.63 1.43 1.4 1.43H10" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 16v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 19h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 7h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 11h8" }),
          /* @__PURE__ */ jsx(Rect, { width: 8, height: 18, x: 14, y: 3, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M18.01 17H18" })
        ]
      }
    );
  }
);
MonitorPc.displayName = "MonitorPc";
var Monitor = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 20, height: 14, x: 2, y: 3, rx: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 17v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 21h8" })
        ]
      }
    );
  }
);
Monitor.displayName = "Monitor";
var MoonStar = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 21c4.57 0 7.92-3.38 8.82-7.8.12-.62-.4-1.14-1.03-1.12-8.53.34-8.45-4.73-7.98-7.92.09-.6-.38-1.16-.99-1.08A9 9 0 0 0 12 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M19.54 3.26a1 1 0 0 0 .95.7h1.73l-1.4 1.01a1 1 0 0 0-.37 1.12L21 7.74l-1.4-1.02a1 1 0 0 0-1.18 0l-1.4 1.02.54-1.65a1 1 0 0 0-.37-1.12l-1.4-1.01h1.73a1 1 0 0 0 .95-.7L19 1.62z" })
        ]
      }
    );
  }
);
MoonStar.displayName = "MoonStar";
var Moon = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M12 21c4.57 0 7.92-3.38 8.82-7.8.12-.62-.4-1.14-1.03-1.12-8.53.34-8.45-4.73-7.98-7.92.09-.6-.38-1.16-.99-1.08A9 9 0 0 0 12 21" })
      }
    );
  }
);
Moon.displayName = "Moon";
var MousePointer = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.95 19.88 3.05 3.1a.05.05 0 0 1 .06-.06l16.77 6.9c.04.02.04.08 0 .1l-6.43 2.13a2 2 0 0 0-1.27 1.27l-2.14 6.42a.05.05 0 0 1-.1 0Z" }),
          /* @__PURE__ */ jsx(Path, { d: "m13 13 6 6" })
        ]
      }
    );
  }
);
MousePointer.displayName = "MousePointer";
var Navigation2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M11.98 2.04h.04l7.96 18.92q0 .03-.02.02l-7.6-2.85a1 1 0 0 0-.71 0l-7.6 2.85a.02.02 0 0 1-.03-.02z" })
      }
    );
  }
);
Navigation2.displayName = "Navigation2";
var Navigation = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(G, { clipPath: "url(#a)", children: /* @__PURE__ */ jsx(Path, { d: "M21.96 2.02q.03-.01.02.02l-7.96 18.91q-.01.03-.04 0l-2.84-7.58a1 1 0 0 0-.5-.55l-7.6-3.8a.02.02 0 0 1 0-.04z" }) }),
          /* @__PURE__ */ jsx(Defs, { children: /* @__PURE__ */ jsx(ClipPath, { id: "a", children: /* @__PURE__ */ jsx(Rect, { width: 24, height: 24 }) }) })
        ]
      }
    );
  }
);
Navigation.displayName = "Navigation";
var Notification = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 9a7 7 0 0 1 14 0v4.06a4 4 0 0 0 .42 1.78l1.16 2.32a4 4 0 0 1 .42 1.78V19H3v-.06a4 4 0 0 1 .42-1.78l1.16-2.32A4 4 0 0 0 5 13.06z" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 22h4" })
        ]
      }
    );
  }
);
Notification.displayName = "Notification";
var Nut = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 10c0 3.2 1.53 6.22 4.1 8.1l2.9 2.11M19 10c0 3.2-1.53 6.22-4.1 8.1L12 20.21m0 0V21" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 3v1m0 0H8a5 5 0 0 0-5 5v.27c0 .36.35.61.7.5L6 9q0 0 0 0l2 1q0 0 0 0l2-1q0 0 0 0l2 1q0 0 0 0l2-1q0 0 0 0l2 1q0 0 0 0l2-1q0 0 0 0l2.3.77c.35.11.7-.14.7-.5V9a5 5 0 0 0-5-5z" })
        ]
      }
    );
  }
);
Nut.displayName = "Nut";
var PackageCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m15.38 20.13-1.13.62-1.28.71a2 2 0 0 1-1.94 0l-7-3.89A2 2 0 0 1 3 15.82V8.18a2 2 0 0 1 1.03-1.75l7-3.89a2 2 0 0 1 1.94 0l7 3.89A2 2 0 0 1 21 8.18V11" }),
          /* @__PURE__ */ jsx(Path, { d: "m17 16 1.84 1.84a.2.2 0 0 0 .3-.02L22 14" }),
          /* @__PURE__ */ jsx(Path, { d: "m3.5 7.5 7.56 4a2 2 0 0 0 1.88 0l7.56-4" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v9" }),
          /* @__PURE__ */ jsx(Path, { d: "m8.5 4.5 8 5" })
        ]
      }
    );
  }
);
PackageCheck.displayName = "PackageCheck";
var PackageMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v9.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 13V7.59a1 1 0 0 0-.51-.88l-8-4.44a1 1 0 0 0-.98 0l-8 4.44A1 1 0 0 0 3 7.6v8.82c0 .36.2.7.51.88l8 4.44a1 1 0 0 0 .98 0l2.01-1.12" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 17h6" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 5 8.5 4.5" })
        ]
      }
    );
  }
);
PackageMinus.displayName = "PackageMinus";
var PackageOpen = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 12v8" }),
          /* @__PURE__ */ jsx(Path, { d: "M19.79 12.32V16a1 1 0 0 1-.5.86l-7 4.17a1 1 0 0 1-1.02 0l-7-4.17a1 1 0 0 1-.48-.86v-3.67" }),
          /* @__PURE__ */ jsx(Path, { d: "M2.95 3.96 5.5 2.57a4.7 4.7 0 0 1 4.55.05l11.08 6.33a1.3 1.3 0 0 1 .01 2.25l-3.2 1.86a4.3 4.3 0 0 1-4.33.02L2.92 6.97a1.72 1.72 0 0 1 .03-3.01" }),
          /* @__PURE__ */ jsx(Path, { d: "m2.86 11.48 2.52 1.45c1.4.8 3.13.83 4.55.06L21.16 6.9a1.3 1.3 0 0 0 .06-2.25l-3.15-1.94a4.3 4.3 0 0 0-4.34-.11L2.9 8.47a1.72 1.72 0 0 0-.04 3.01" })
        ]
      }
    );
  }
);
PackageOpen.displayName = "PackageOpen";
var PackagePlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v9.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 10V7.59a1 1 0 0 0-.51-.88l-8-4.44a1 1 0 0 0-.98 0l-8 4.44A1 1 0 0 0 3 7.6v8.82c0 .36.2.7.51.88l8 4.44a1 1 0 0 0 .98 0l2.01-1.12" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 17h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 14v6" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 5 8.5 4.5" })
        ]
      }
    );
  }
);
PackagePlus.displayName = "PackagePlus";
var PackageX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v9.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m13.25 21.3-.76.43a1 1 0 0 1-.98 0l-8-4.44A1 1 0 0 1 3 16.4V7.6c0-.36.2-.7.51-.88l8-4.44a1 1 0 0 1 .98 0l8 4.44a1 1 0 0 1 .51.88V10" }),
          /* @__PURE__ */ jsx(Path, { d: "m16.5 14.5 5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "m21.5 14.5-5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 5 8.5 4.5" })
        ]
      }
    );
  }
);
PackageX.displayName = "PackageX";
var Package = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m3.5 7.5 8.1 4.32a1 1 0 0 0 .8 0l8.1-4.32" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v9.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m12.49 2.27 8 4.44a1 1 0 0 1 .51.88v8.82a1 1 0 0 1-.51.88l-8 4.44a1 1 0 0 1-.98 0l-8-4.44A1 1 0 0 1 3 16.4V7.6c0-.36.2-.7.51-.88l8-4.44a1 1 0 0 1 .98 0Z" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 5 8.5 4.5" })
        ]
      }
    );
  }
);
Package.displayName = "Package";
var PaintBucket = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m10 5 2.3-2.3a1 1 0 0 1 1.4 0l6.95 6.95c.2.2.2.5 0 .7l-8.03 8.03a3 3 0 0 1-4.24 0l-3.76-3.76a3 3 0 0 1 0-4.24L7 8" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 3.5 3 3" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 12.5h14.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M19.98 15.06q.01-.03.04 0l1.35 4.04a1.44 1.44 0 1 1-2.74 0z" })
        ]
      }
    );
  }
);
PaintBucket.displayName = "PaintBucket";
var Paperclip = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M10 6.21v9.58a2 2 0 0 0 4 0V6a4 4 0 0 0-8 0v10a6 6 0 0 0 12 0V6.21" })
      }
    );
  }
);
Paperclip.displayName = "Paperclip";
var PartyPopper = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsxs(G, { clipPath: "url(#a)", children: [
            /* @__PURE__ */ jsx(Ellipse, { cx: 1.89, cy: 4.71, rx: 1.89, ry: 4.71, transform: "rotate(-45.41 16.77 -.87)skewX(.16)" }),
            /* @__PURE__ */ jsx(Path, { d: "m2.41 21.59.93.37zm5.46-10.87a1 1 0 0 0-1.86-.74l.93.36zm6.2 7.14a1 1 0 1 0-.78-1.84l.39.92zm-11.6 3.8.4.91zm-.06-.07.93.37 4.53-11.24-.93-.38-.93-.37-4.53 11.25zm11.27-4.65-.4-.92-11.2 4.71.4.92.39.92 11.2-4.7zM2.4 21.6l-.93-.37c-.35.86.53 1.72 1.39 1.35l-.4-.92-.38-.92a.95.95 0 0 1 1.25 1.23z" }),
            /* @__PURE__ */ jsx(Path, { d: "M14.5 9.5c-.13-.83.68-2 2.82-2 .9 0 2.18-.5 2.18-2.5 0-.83.9-2.6 2.5-3" }),
            /* @__PURE__ */ jsx(Path, { d: "M10 6c0-.56-.2-1.73 1-2s1-1.44 1-2" }),
            /* @__PURE__ */ jsx(Path, { d: "M18.02 16.06c.56 0 1.74.2 2-1 .27-1.2 1.45-1 2-1" }),
            /* @__PURE__ */ jsx(Path, { d: "M21 20h.01" }),
            /* @__PURE__ */ jsx(Path, { d: "M16 2h.01" }),
            /* @__PURE__ */ jsx(Path, { d: "M22 10h.01" }),
            /* @__PURE__ */ jsx(Path, { d: "M4 2h.01" })
          ] }),
          /* @__PURE__ */ jsx(Defs, { children: /* @__PURE__ */ jsx(ClipPath, { id: "a", children: /* @__PURE__ */ jsx(Rect, { width: 24, height: 24 }) }) })
        ]
      }
    );
  }
);
PartyPopper.displayName = "PartyPopper";
var PauseCircle = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10 9v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 9v6" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 })
        ]
      }
    );
  }
);
PauseCircle.displayName = "PauseCircle";
var PauseSquare = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M10 9v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 9v6" })
        ]
      }
    );
  }
);
PauseSquare.displayName = "PauseSquare";
var Pause = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 5, height: 18, x: 5, y: 3, rx: 0.5 }),
          /* @__PURE__ */ jsx(Rect, { width: 5, height: 18, x: 14, y: 3, rx: 0.5 })
        ]
      }
    );
  }
);
Pause.displayName = "Pause";
var PcCase = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 14, height: 20, x: 5, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M9 6h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 10h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.01 14.02 15 14" })
        ]
      }
    );
  }
);
PcCase.displayName = "PcCase";
var PenLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsxs(G, { clipPath: "url(#a)", children: [
            /* @__PURE__ */ jsx(Path, { d: "m8.21 20.06 12.9-13.65a2.74 2.74 0 1 0-3.97-3.76L4.19 16.35a1 1 0 0 0-.19.28l-2.27 5.03a.5.5 0 0 0 .63.67l5.47-2.01a1 1 0 0 0 .38-.26" }),
            /* @__PURE__ */ jsx(Path, { d: "M12 21h9" })
          ] }),
          /* @__PURE__ */ jsx(Defs, { children: /* @__PURE__ */ jsx(ClipPath, { id: "a", children: /* @__PURE__ */ jsx(Rect, { width: 24, height: 24 }) }) })
        ]
      }
    );
  }
);
PenLine.displayName = "PenLine";
var PenTool = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10.73 16.34 6.1 14.33a1 1 0 0 1-.57-.68L2.8 2.85l.02-.02 10.82 2.69a1 1 0 0 1 .67.56l2.07 4.6" }),
          /* @__PURE__ */ jsx(Rect, { width: 10, height: 4, x: 10.66, y: 17.68, rx: 1, transform: "rotate(-45.78 10.66 17.68)" }),
          /* @__PURE__ */ jsx(Path, { d: "m3.53 3.53 4.5 4.5" }),
          /* @__PURE__ */ jsx(Circle, { cx: 8.53, cy: 8.53, r: 0.5 })
        ]
      }
    );
  }
);
PenTool.displayName = "PenTool";
var Pencil = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m8.21 20.06 12.9-13.65a2.74 2.74 0 1 0-3.97-3.76L4.19 16.35a1 1 0 0 0-.19.28l-2.27 5.03a.5.5 0 0 0 .63.67l5.47-2.01a1 1 0 0 0 .38-.26" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.5 4.5 19 8" })
        ]
      }
    );
  }
);
Pencil.displayName = "Pencil";
var Percent = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 19 19 5" }),
          /* @__PURE__ */ jsx(Circle, { cx: 7, cy: 7, r: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 17, cy: 17, r: 2 })
        ]
      }
    );
  }
);
Percent.displayName = "Percent";
var PhoneCall = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7.5 2.5H3.3a.95.95 0 0 0-.95.8C1.3 10.14 4.98 20.1 20.91 21.9a1 1 0 0 0 1.09-1v-5a1 1 0 0 0-.91-1l-4.26-.38a1 1 0 0 0-.61.14l-2.13 1.28a.2.2 0 0 1-.18 0 18.5 18.5 0 0 1-6.53-5.45l-.29-.38a.2.2 0 0 1 0-.24l1.21-1.6a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 6c2.59-.52 5 1.46 5 4.1v.9" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 2h1a7 7 0 0 1 7 7v2" })
        ]
      }
    );
  }
);
PhoneCall.displayName = "PhoneCall";
var PhoneForward = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7.36 2H3.13a1 1 0 0 0-.96.82C1.1 9.89 4.82 20.15 20.9 21.99a1 1 0 0 0 1.1-1v-5.16c0-.53-.4-.98-.92-1.03l-4.3-.4a1 1 0 0 0-.61.15L14 15.86a.2.2 0 0 1-.18.01 19 19 0 0 1-6.6-5.62l-.28-.39a.2.2 0 0 1 0-.25l1.22-1.66q.2-.28.2-.62v-4.3c0-.57-.45-1.03-1-1.03" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 6h7" }),
          /* @__PURE__ */ jsx(Path, { d: "m18 2 3.82 3.6c.24.22.24.58 0 .8L18 10" })
        ]
      }
    );
  }
);
PhoneForward.displayName = "PhoneForward";
var PhoneIncoming = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7.36 2H3.13a1 1 0 0 0-.96.82C1.1 9.89 4.82 20.15 20.9 21.99a1 1 0 0 0 1.1-1v-5.16c0-.53-.4-.98-.92-1.03l-4.3-.4a1 1 0 0 0-.61.15L14 15.86a.2.2 0 0 1-.18.01 19 19 0 0 1-6.6-5.62l-.28-.39a.2.2 0 0 1 0-.25l1.22-1.66q.2-.28.2-.62v-4.3c0-.57-.45-1.03-1-1.03" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 2v5a1 1 0 0 0 1 1h5" }),
          /* @__PURE__ */ jsx(Path, { d: "m17 7 5-5" })
        ]
      }
    );
  }
);
PhoneIncoming.displayName = "PhoneIncoming";
var PhoneOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10 13.33a19 19 0 0 0 3.9 2.62q.1.04.19 0l2.13-1.28a1 1 0 0 1 .6-.14l4.27.39a1 1 0 0 1 .91 1v5a1 1 0 0 1-1.1.97C14.3 21.15 9.8 19 6.88 16.25" }),
          /* @__PURE__ */ jsx(Path, { d: "m7.76 11-.38-.5-.29-.38a.2.2 0 0 1 0-.24L8.3 8.27a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1H3.3a.95.95 0 0 0-.95.8c-.47 3.08.02 6.8 2.15 10.12" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 22 22 2" })
        ]
      }
    );
  }
);
PhoneOff.displayName = "PhoneOff";
var PhoneOutgoing = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7.36 2H3.13a1 1 0 0 0-.96.82C1.1 9.89 4.82 20.15 20.9 21.99a1 1 0 0 0 1.1-1v-5.16c0-.53-.4-.98-.92-1.03l-4.3-.4a1 1 0 0 0-.61.15L14 15.86a.2.2 0 0 1-.18.01 19 19 0 0 1-6.6-5.62l-.28-.39a.2.2 0 0 1 0-.25l1.22-1.66q.2-.28.2-.62v-4.3c0-.57-.45-1.03-1-1.03" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 8V3a1 1 0 0 0-1-1h-5" }),
          /* @__PURE__ */ jsx(Path, { d: "m21 3-5 5" })
        ]
      }
    );
  }
);
PhoneOutgoing.displayName = "PhoneOutgoing";
var PhoneX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7.5 2.5H3.3a.95.95 0 0 0-.95.8C1.3 10.14 4.98 20.1 20.91 21.9a1 1 0 0 0 1.09-1v-5a1 1 0 0 0-.91-1l-4.26-.38a1 1 0 0 0-.61.14l-2.13 1.28a.2.2 0 0 1-.18 0 18.5 18.5 0 0 1-6.53-5.45l-.29-.38a.2.2 0 0 1 0-.24l1.21-1.6a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 3 6 6" }),
          /* @__PURE__ */ jsx(Path, { d: "m21 3-6 6" })
        ]
      }
    );
  }
);
PhoneX.displayName = "PhoneX";
var Phone = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M7.5 2.5H3.3a.95.95 0 0 0-.95.8C1.3 10.14 4.98 20.1 20.91 21.9a1 1 0 0 0 1.09-1v-5a1 1 0 0 0-.91-1l-4.26-.38a1 1 0 0 0-.61.14l-2.13 1.28a.2.2 0 0 1-.18 0 18.5 18.5 0 0 1-6.53-5.45l-.29-.38a.2.2 0 0 1 0-.24l1.21-1.6a1 1 0 0 0 .2-.6V3.5a1 1 0 0 0-1-1" })
      }
    );
  }
);
Phone.displayName = "Phone";
var PieChart = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M22 13.1A10.8 10.8 0 0 0 10.9 2a.94.94 0 0 0-.9.96V13a1 1 0 0 0 1 1h10.04c.5 0 .94-.38.96-.9" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 17.63A9.82 9.82 0 1 1 6.37 4" })
        ]
      }
    );
  }
);
PieChart.displayName = "PieChart";
var Pin = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6 4c0-1.1.9-2 2-2h8a2 2 0 1 1 0 4 1 1 0 0 0-1 1v2.33a2 2 0 0 0 .4 1.2l2.2 2.94a2 2 0 0 1 .4 1.2V16a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-1.17a2 2 0 0 1 .59-1.42L8.4 11.6a2 2 0 0 0 .6-1.43V7a1 1 0 0 0-1-1 2 2 0 0 1-2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 17v5" })
        ]
      }
    );
  }
);
Pin.displayName = "Pin";
var Pipette = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M13.64 7.26 7.1 14.03l-.15.23L6 18m0 0c-2 2-.35.13 0 0m0 0 4.18-.7a1 1 0 0 0 .32-.2l6.36-6.6" }),
          /* @__PURE__ */ jsx(Path, { d: "m15.31 5.41 2.7-2.7a2.36 2.36 0 0 1 3.27-.1c.92.87.96 2.3.09 3.2l-2.83 2.83" }),
          /* @__PURE__ */ jsx(Path, { d: "M19.07 7.76a2 2 0 0 1-2.83 2.83l-2.83-2.83a2 2 0 0 1 2.83-2.83" })
        ]
      }
    );
  }
);
Pipette.displayName = "Pipette";
var PlaySquare = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9 15.12V8.88c0-.29.3-.47.55-.34l5.25 2.78c.25.13.27.5.03.65l-5.25 3.47a.37.37 0 0 1-.58-.32" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 20V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1" })
        ]
      }
    );
  }
);
PlaySquare.displayName = "PlaySquare";
var Play = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M5 20.15V3.65a1 1 0 0 1 1.46-.88L20.5 10.1a1 1 0 0 1 .08 1.72L6.55 21A1 1 0 0 1 5 20.15" })
      }
    );
  }
);
Play.displayName = "Play";
var PlugZap = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsxs(G, { clipPath: "url(#a)", children: [
            /* @__PURE__ */ jsx(Path, { d: "M5.13 18.77 2.86 21.1m7.65-10.7L7.8 13.19m5.58 0L10.65 16m-6 2.32.96.93a3.3 3.3 0 0 0 4.66 0l1.36-1.4a.66.66 0 0 0-.03-.93l-4.77-4.65a.66.66 0 0 0-.93 0l-1.36 1.4a3.3 3.3 0 0 0 .12 4.65Z" }),
            /* @__PURE__ */ jsx(Path, { d: "m19.75 3-3.67 3.92q-.03.06.04.08h4.76q.08.02.04.08L17.25 11" })
          ] }),
          /* @__PURE__ */ jsx(Defs, { children: /* @__PURE__ */ jsx(ClipPath, { id: "a", children: /* @__PURE__ */ jsx(Rect, { width: 24, height: 24 }) }) })
        ]
      }
    );
  }
);
PlugZap.displayName = "PlugZap";
var Plug = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M11 17h2a5 5 0 0 0 5-5V9a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v3a5 5 0 0 0 5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 17v5" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 2v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 2v6" })
        ]
      }
    );
  }
);
Plug.displayName = "Plug";
var Plus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 5v14" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 12h14" })
        ]
      }
    );
  }
);
Plus.displayName = "Plus";
var PoundSterling = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M18 9V7a4 4 0 0 0-8 0v14" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 21h12" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 14h10" })
        ]
      }
    );
  }
);
PoundSterling.displayName = "PoundSterling";
var PowerOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20.78 15a9 9 0 0 0-2.07-8" }),
          /* @__PURE__ */ jsx(Path, { d: "M5.3 7a9 9 0 1 0 13.42 12" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
PowerOff.displayName = "PowerOff";
var Power = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5.3 7a9 9 0 1 0 13.42 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2v10" })
        ]
      }
    );
  }
);
Power.displayName = "Power";
var QrCode = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 5, height: 5, x: 3, y: 3, rx: 1 }),
          /* @__PURE__ */ jsx(Rect, { width: 5, height: 5, x: 3, y: 16, rx: 1 }),
          /* @__PURE__ */ jsx(Rect, { width: 5, height: 5, x: 16, y: 3, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M21 16h-3a2 2 0 0 0-2 2v3" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 20v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 16z" }),
          /* @__PURE__ */ jsx(Path, { d: "M3.01 12z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 3z" }),
          /* @__PURE__ */ jsx(Path, { d: "M21.01 12H21" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 12h1" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 12h3a2 2 0 0 0 2-2V7" })
        ]
      }
    );
  }
);
QrCode.displayName = "QrCode";
var Radio = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M18 20a9.98 9.98 0 0 0 0-16" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 20A9.98 9.98 0 0 1 6 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.26 16.69a6 6 0 0 1 0-9.38" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.74 7.3a6 6 0 0 1 0 9.4" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4" })
        ]
      }
    );
  }
);
Radio.displayName = "Radio";
var ReceiptText = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 2.72a.5.5 0 0 1 .68-.47l1.77.67q.22.07.42-.03l1.33-.75a.5.5 0 0 1 .49 0l1.29.72a.5.5 0 0 0 .49 0l1.28-.72a.5.5 0 0 1 .5 0l1.28.72a.5.5 0 0 0 .5 0l1.28-.72a.5.5 0 0 1 .5 0l1.32.75a.5.5 0 0 0 .42.03l1.77-.67a.5.5 0 0 1 .68.47V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 9h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 17h5" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 13h8" })
        ]
      }
    );
  }
);
ReceiptText.displayName = "ReceiptText";
var Receipt = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 8v10" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 9h-3.33C9.75 9 9 9.9 9 11s.75 2 1.67 2h2.42" }),
          /* @__PURE__ */ jsx(Path, { d: "M11.36 13h1.97c.92 0 1.67.9 1.67 2s-.75 2-1.67 2H10" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 2.72a.5.5 0 0 1 .68-.47l1.77.67q.22.08.42-.03l1.33-.75a.5.5 0 0 1 .49 0l1.29.72a.5.5 0 0 0 .49 0l1.28-.72a.5.5 0 0 1 .5 0l1.28.72a.5.5 0 0 0 .5 0l1.28-.72a.5.5 0 0 1 .5 0l1.32.75a.5.5 0 0 0 .42.03l1.77-.67a.5.5 0 0 1 .68.47V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z" })
        ]
      }
    );
  }
);
Receipt.displayName = "Receipt";
var Redo2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20 9H9.5a5.5 5.5 0 1 0 0 11H12" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 4 4.86 4.86a.2.2 0 0 1 0 .28L15 14" })
        ]
      }
    );
  }
);
Redo2.displayName = "Redo2";
var RefreshCw = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M19.48 6.77a10.5 10.5 0 0 0-5.94-3.63 9 9 0 0 0-10.48 7.23" }),
          /* @__PURE__ */ jsx(Path, { d: "M20.9 11.61q.05 1-.14 2a9 9 0 0 1-10.48 7.23C7.22 20.28 5.15 17.66 4 15" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 14H3.5a.5.5 0 0 0-.5.5V19" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 3v4.5a.5.5 0 0 1-.5.5H15" })
        ]
      }
    );
  }
);
RefreshCw.displayName = "RefreshCw";
var Repeat1 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 11V9a3 3 0 0 1 3-3h15" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 13v2.04A2.96 2.96 0 0 1 18.04 18H3" }),
          /* @__PURE__ */ jsx(Path, { d: "m18 2 2.64 3.01c.5.57.5 1.41 0 1.98L18 10" }),
          /* @__PURE__ */ jsx(Path, { d: "m6 22-2.64-3.01a1.5 1.5 0 0 1 0-1.98L6 14" }),
          /* @__PURE__ */ jsx(Path, { d: "M10.5 10h1.3q.18.02.2.2V14" })
        ]
      }
    );
  }
);
Repeat1.displayName = "Repeat1";
var Repeat = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 11V9a3 3 0 0 1 3-3h15" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 13v2.04A2.96 2.96 0 0 1 18.04 18H3" }),
          /* @__PURE__ */ jsx(Path, { d: "m18 2 2.64 3.01c.5.57.5 1.41 0 1.98L18 10" }),
          /* @__PURE__ */ jsx(Path, { d: "m6 22-2.64-3.01a1.5 1.5 0 0 1 0-1.98L6 14" })
        ]
      }
    );
  }
);
Repeat.displayName = "Repeat";
var Rewind = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12.73 13.41a1.8 1.8 0 0 1 0-2.78l6.85-5.6a1.5 1.5 0 0 1 2.45 1.15v11.67a1.5 1.5 0 0 1-2.45 1.16z" }),
          /* @__PURE__ */ jsx(Path, { d: "M2.45 13.21a1.5 1.5 0 0 1 0-2.32l7.13-5.83a1.5 1.5 0 0 1 2.45 1.16v11.67a1.5 1.5 0 0 1-2.45 1.16z" })
        ]
      }
    );
  }
);
Rewind.displayName = "Rewind";
var RotateCwSquare = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M15.5 5H17a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-3.25M11 5H7a2 2 0 0 0-2 2v3.25" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 2 2.3 2.3a1 1 0 0 1 0 1.4L9 8" })
        ]
      }
    );
  }
);
RotateCwSquare.displayName = "RotateCwSquare";
var Rows2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12h18" })
        ]
      }
    );
  }
);
Rows2.displayName = "Rows2";
var Rows3 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M3 9h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 15h18" })
        ]
      }
    );
  }
);
Rows3.displayName = "Rows3";
var Save = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 5c0-1.1.9-2 2-2h9.17a2 2 0 0 1 1.42.59L20.4 8.4a2 2 0 0 1 .6 1.43V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 3v4a1 1 0 0 0 1 1h6" })
        ]
      }
    );
  }
);
Save.displayName = "Save";
var ScanBarcode = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 7v10" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 7v10" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 7v10" })
        ]
      }
    );
  }
);
ScanBarcode.displayName = "ScanBarcode";
var ScanFace = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M9.01 9z" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.01 9z" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 14c1.17 1.5 4.4 3.62 8 0" })
        ]
      }
    );
  }
);
ScanFace.displayName = "ScanFace";
var ScanLine = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 12h10" })
        ]
      }
    );
  }
);
ScanLine.displayName = "ScanLine";
var ScanQr = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 8V5a2 2 0 0 0-2-2h-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 16v3a2 2 0 0 1-2 2h-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 16v3c0 1.1.9 2 2 2h3" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 8V5c0-1.1.9-2 2-2h3" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 7v1m-5 9h3a2 2 0 0 0 2-2v-3" }),
          /* @__PURE__ */ jsx(Rect, { width: 6, height: 6, x: 7, y: 7, rx: 1 }),
          /* @__PURE__ */ jsx(Circle, { cx: 7, cy: 17, r: 0.5 })
        ]
      }
    );
  }
);
ScanQr.displayName = "ScanQr";
var Scan = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M3 7V5c0-1.1.9-2 2-2h2M3 17v2c0 1.1.9 2 2 2h2M21 7V5a2 2 0 0 0-2-2h-2m4 14v2a2 2 0 0 1-2 2h-2" })
      }
    );
  }
);
Scan.displayName = "Scan";
var Scissors = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 6, cy: 6, r: 3 }),
          /* @__PURE__ */ jsx(Ellipse, { cx: 2.97, cy: 3, rx: 2.97, ry: 3, transform: "rotate(269.5 11.92 9)skewY(-.02)" }),
          /* @__PURE__ */ jsx(Path, { d: "m8.5 8.5 3 3" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 15 5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.5 15.5 20 4" })
        ]
      }
    );
  }
);
Scissors.displayName = "Scissors";
var SearchMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.95 17.05 21 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 11h6" })
        ]
      }
    );
  }
);
SearchMinus.displayName = "SearchMinus";
var SearchPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16" }),
          /* @__PURE__ */ jsx(Path, { d: "M16.95 17.05 21 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 8v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 11h6" })
        ]
      }
    );
  }
);
SearchPlus.displayName = "SearchPlus";
var Search = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 11, cy: 11, r: 8 }),
          /* @__PURE__ */ jsx(Path, { d: "M16.95 17.05 21 21" })
        ]
      }
    );
  }
);
Search.displayName = "Search";
var Send = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21.7 12.48 2.77 21a.5.5 0 0 1-.7-.57l2.05-8.29v-.24L2.09 3.62a.5.5 0 0 1 .69-.58l18.91 8.53c.4.17.4.73 0 .9Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M4.16 12.02h17.39" })
        ]
      }
    );
  }
);
Send.displayName = "Send";
var ServerCrash = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 10H4a2 2 0 0 1-2-2V4c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 14H4a2 2 0 0 0-2 2v4c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.01 6z" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.01 18z" }),
          /* @__PURE__ */ jsx(Path, { d: "m12.5 8-2.45 3.71q-.03.07.04.08h3.81q.07.02.04.08L11 16" })
        ]
      }
    );
  }
);
ServerCrash.displayName = "ServerCrash";
var ServerOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M8 2h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-4" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 10H4a2 2 0 0 1-2-2V2" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 22H4a2 2 0 0 1-2-2v-4c0-1.1.9-2 2-2h10m5.5 0h.5a2 2 0 0 1 2 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.01 6z" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.01 18z" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
ServerOff.displayName = "ServerOff";
var Server = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 20, height: 8, x: 2, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Rect, { width: 20, height: 8, x: 2, y: 14, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M6.01 6z" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.01 18z" })
        ]
      }
    );
  }
);
Server.displayName = "Server";
var SettingsControl = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M10 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0m0 0h9" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0m0 0H5" })
        ]
      }
    );
  }
);
SettingsControl.displayName = "SettingsControl";
var Settings = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12.8 22h-1.6a1 1 0 0 1-1-1v-1.82a2 2 0 0 0-3.09-1.68l-1.33.87a1 1 0 0 1-1.46-.43l-.94-2.1a1 1 0 0 1 .42-1.29l1.45-.8a2 2 0 0 0 0-3.5l-1.45-.8a1 1 0 0 1-.42-1.29l.94-2.1a1 1 0 0 1 1.46-.43l1.33.87a2 2 0 0 0 3.09-1.68V3a1 1 0 0 1 1-1h1.6a1 1 0 0 1 1 1v1.82a2 2 0 0 0 3.09 1.68l1.33-.87a1 1 0 0 1 1.46.43l.94 2.1a1 1 0 0 1-.42 1.29l-1.45.8a2 2 0 0 0 0 3.5l1.45.8a1 1 0 0 1 .42 1.29l-.94 2.1a1 1 0 0 1-1.46.43l-1.33-.87a2 2 0 0 0-3.09 1.68V21a1 1 0 0 1-1 1" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 3 })
        ]
      }
    );
  }
);
Settings.displayName = "Settings";
var ShieldAlert = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 8v5" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 16, r: 0.5 })
        ]
      }
    );
  }
);
ShieldAlert.displayName = "ShieldAlert";
var ShieldCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 12 1.74 1.63c.22.2.56.17.74-.06L15 9" })
        ]
      }
    );
  }
);
ShieldCheck.displayName = "ShieldCheck";
var ShieldEllipsis = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z" }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 12, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 16, cy: 12, r: 0.5 })
        ]
      }
    );
  }
);
ShieldEllipsis.displayName = "ShieldEllipsis";
var ShieldLock = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z" }),
          /* @__PURE__ */ jsx(Rect, { width: 6, height: 5, x: 9, y: 11, rx: 0.5 }),
          /* @__PURE__ */ jsx(Path, { d: "M14 11v-1a2 2 0 1 0-4 0v1" })
        ]
      }
    );
  }
);
ShieldLock.displayName = "ShieldLock";
var ShieldOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M19.68 14.5q.32-1.22.32-2.53V5.26q-.02-.21-.23-.23a11.5 11.5 0 0 1-6.79-2.3l-.8-.6a.3.3 0 0 0-.35 0l-.81.6q-1 .75-2.13 1.27" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.98 18.1a10.3 10.3 0 0 1-6 3.9A10.3 10.3 0 0 1 4 11.96v-6.7q.02-.21.23-.23.38 0 .77-.03" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
ShieldOff.displayName = "ShieldOff";
var ShieldQuestion = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 5.18q.02-.2.23-.23a11.4 11.4 0 0 0 6.79-2.29l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.22v6.72a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.9z" }),
          /* @__PURE__ */ jsx(Path, { d: "M9.17 9A3 3 0 0 1 15 10c0 1.66-1.34 3.5-3 3.5" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 17, r: 0.5 })
        ]
      }
    );
  }
);
ShieldQuestion.displayName = "ShieldQuestion";
var ShieldUser = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 5.2q.02-.21.23-.23c2.45-.02 4.83-.83 6.79-2.3l.8-.61c.1-.08.25-.08.35 0l.81.6a11.4 11.4 0 0 0 6.8 2.3q.2.01.22.24v6.73A10.3 10.3 0 0 1 11.98 22 10.3 10.3 0 0 1 4 11.93z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.5 18.5c0-2.2-2.74-4.5-5.5-4.5s-5.5 2.3-5.5 4.5" })
        ]
      }
    );
  }
);
ShieldUser.displayName = "ShieldUser";
var ShieldX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z" }),
          /* @__PURE__ */ jsx(Path, { d: "m10 10 4 4" }),
          /* @__PURE__ */ jsx(Path, { d: "m10 14 4-4" })
        ]
      }
    );
  }
);
ShieldX.displayName = "ShieldX";
var Shield = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M4 5.26q.02-.21.23-.23c2.45-.02 4.83-.82 6.79-2.3l.8-.6c.1-.08.25-.08.35 0l.81.6a11.5 11.5 0 0 0 6.8 2.3q.2.02.22.23v6.71a10.3 10.3 0 0 1-8.02 10.02A10.3 10.3 0 0 1 4 11.97z" })
      }
    );
  }
);
Shield.displayName = "Shield";
var ShoppingBagCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M13 22H4a1 1 0 0 1-1-1V6l2.7-3.6a1 1 0 0 1 .8-.4h11a1 1 0 0 1 .8.4L21 6v7m0-7H3" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 10a4 4 0 0 1-8 0" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 19.12 1.98 1.98q.14.12.28 0L22 17" })
        ]
      }
    );
  }
);
ShoppingBagCheck.displayName = "ShoppingBagCheck";
var ShoppingBagPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 13V6l-2.7-3.6a1 1 0 0 0-.8-.4h-11a1 1 0 0 0-.8.4L3 6v15a1 1 0 0 0 1 1h9m8-16H3" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 17v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 19h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 10a4 4 0 0 1-8 0" })
        ]
      }
    );
  }
);
ShoppingBagPlus.displayName = "ShoppingBagPlus";
var ShoppingBag = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m21 6-2.7-3.6a1 1 0 0 0-.8-.4h-11a1 1 0 0 0-.8.4L3 6v15a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1zM3 6h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 10a4 4 0 0 1-8 0" })
        ]
      }
    );
  }
);
ShoppingBag.displayName = "ShoppingBag";
var ShoppingCartPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m4 2 1 5 1.65 7.43A2 2 0 0 0 8.6 16h9.8a2 2 0 0 0 1.95-1.57l1.1-5M5 7h7.25" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 2h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 4v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 6h4" })
        ]
      }
    );
  }
);
ShoppingCartPlus.displayName = "ShoppingCartPlus";
var ShoppingCart = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 7h14.5a2 2 0 0 1 1.96 2.43l-1.11 5A2 2 0 0 1 18.4 16H8.6a2 2 0 0 1-1.95-1.57zm0 0L4 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 2h2" }),
          /* @__PURE__ */ jsx(Circle, { cx: 9, cy: 21, r: 1 }),
          /* @__PURE__ */ jsx(Circle, { cx: 18, cy: 21, r: 1 })
        ]
      }
    );
  }
);
ShoppingCart.displayName = "ShoppingCart";
var Shuffle = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 18h4.93a2 2 0 0 0 1.66-.9l6.82-10.2a2 2 0 0 1 1.66-.9H22" }),
          /* @__PURE__ */ jsx(Path, { d: "M10.1 9.14 8.6 6.89A2 2 0 0 0 6.92 6H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 18h-4.93a2 2 0 0 1-1.66-.9L14 15" }),
          /* @__PURE__ */ jsx(Path, { d: "m19 2 2.92 3.34a1 1 0 0 1 0 1.32L19 10" }),
          /* @__PURE__ */ jsx(Path, { d: "m19 22 2.92-3.34a1 1 0 0 0 0-1.32L19 14" })
        ]
      }
    );
  }
);
Shuffle.displayName = "Shuffle";
var Sigma = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M18 6V5a1 1 0 0 0-1-1H6.9a.5.5 0 0 0-.42.76l4.19 6.71a1 1 0 0 1 0 1.06l-4.2 6.7a.5.5 0 0 0 .43.77H17a1 1 0 0 0 1-1v-1" })
      }
    );
  }
);
Sigma.displayName = "Sigma";
var SimCard = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 4c0-1.1.9-2 2-2h9.35a2 2 0 0 1 1.62.83l4.65 6.42a2 2 0 0 1 .38 1.18V20a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }),
          /* @__PURE__ */ jsx(Rect, { width: 8, height: 9, x: 8, y: 9, rx: 0.5 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 9v2.98q0 .02.02.02H16" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.5 15h3.48q.02 0 .02.02V18" })
        ]
      }
    );
  }
);
SimCard.displayName = "SimCard";
var SirenOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6 22h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 7a5 5 0 0 1 5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 17v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.43 8.5A5 5 0 0 0 7 12v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 12h-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 18v-6" }),
          /* @__PURE__ */ jsx(Path, { d: "m18.5 5.5 1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
SirenOff.displayName = "SirenOff";
var Siren = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M6 22h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 18v-6a5 5 0 0 0-10 0v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 12H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 12h-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 2v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 18v-6" }),
          /* @__PURE__ */ jsx(Path, { d: "m4.5 4.5 1 1" }),
          /* @__PURE__ */ jsx(Path, { d: "m18.5 5.5 1-1" })
        ]
      }
    );
  }
);
Siren.displayName = "Siren";
var SkipBack = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 4v16" }),
          /* @__PURE__ */ jsx(Path, { d: "M7.77 13.38a1.62 1.62 0 0 1 0-2.76L18.8 4.2c.99-.58 2.2.18 2.2 1.38v12.84c0 1.2-1.21 1.96-2.2 1.38z" })
        ]
      }
    );
  }
);
SkipBack.displayName = "SkipBack";
var SkipForward = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsxs(G, { clipPath: "url(#a)", children: [
            /* @__PURE__ */ jsx(Path, { d: "M21 4v16" }),
            /* @__PURE__ */ jsx(Path, { d: "M16.61 10.69a1.5 1.5 0 0 1 0 2.62L5.47 19.44a1.5 1.5 0 0 1-2.22-1.32V5.88a1.5 1.5 0 0 1 2.22-1.32z" })
          ] }),
          /* @__PURE__ */ jsx(Defs, { children: /* @__PURE__ */ jsx(ClipPath, { id: "a", children: /* @__PURE__ */ jsx(Rect, { width: 24, height: 24 }) }) })
        ]
      }
    );
  }
);
SkipForward.displayName = "SkipForward";
var SlidersHorizontal = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 5h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 5V3m0 2v2m0-2h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 12v-2m0 2v2m0-2H3" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12h9" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 19h9" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 19v-2m0 2v2m0-2h5" })
        ]
      }
    );
  }
);
SlidersHorizontal.displayName = "SlidersHorizontal";
var SlidersVertical = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 3v7" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 14v7m0-7H3m2 0h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 8h2m-2 0h-2m2 0V3" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 12v9" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 3v9" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 16h2m-2 0h-2m2 0v5" })
        ]
      }
    );
  }
);
SlidersVertical.displayName = "SlidersVertical";
var Smartphone = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 14, height: 20, x: 5, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 19z" })
        ]
      }
    );
  }
);
Smartphone.displayName = "Smartphone";
var SmilePlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21.95 11q.05.5.05 1a10 10 0 1 1-9-9.95" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 15a6.14 6.14 0 0 0 10 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 2v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 5h6" })
        ]
      }
    );
  }
);
SmilePlus.displayName = "SmilePlus";
var SmileWink = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 15a6.14 6.14 0 0 0 10 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 10.5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 10c.6-.94 1.69-1.68 3 0" })
        ]
      }
    );
  }
);
SmileWink.displayName = "SmileWink";
var Smile = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Path, { d: "M7 15a6.14 6.14 0 0 0 10 0" }),
          /* @__PURE__ */ jsx(Circle, { cx: 8, cy: 10, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 16, cy: 10, r: 0.5 })
        ]
      }
    );
  }
);
Smile.displayName = "Smile";
var SparklesText = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m15.99 6.8-1.96-.83a.05.05 0 0 1 0-.1l1.96-.83a2 2 0 0 0 1.05-1.05l.84-1.96a.05.05 0 0 1 .09 0l.84 1.96a2 2 0 0 0 1.05 1.05l1.96.84c.04.01.04.07 0 .09l-1.96.84a2 2 0 0 0-1.05 1.05l-.84 1.96a.05.05 0 0 1-.1 0l-.83-1.96a2 2 0 0 0-1.05-1.05Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 5h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 9h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 13h15.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 17h12" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 21h17.5" })
        ]
      }
    );
  }
);
SparklesText.displayName = "SparklesText";
var Sparkles = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m10.86 12.08-4.43-1.9a.2.2 0 0 1 0-.36l4.43-1.9a2 2 0 0 0 1.06-1.06l1.9-4.43a.2.2 0 0 1 .36 0l1.9 4.43a2 2 0 0 0 1.06 1.06l4.43 1.9a.2.2 0 0 1 0 .36l-4.43 1.9a2 2 0 0 0-1.06 1.06l-1.9 4.43a.2.2 0 0 1-.36 0l-1.9-4.43a2 2 0 0 0-1.06-1.06" }),
          /* @__PURE__ */ jsx(Path, { d: "m4.06 18.88-1.95-.83a.05.05 0 0 1 0-.1l1.95-.83a2 2 0 0 0 1.06-1.06l.83-1.95a.05.05 0 0 1 .1 0l.83 1.95a2 2 0 0 0 1.06 1.06l1.95.83q.06.05 0 .1l-1.95.83a2 2 0 0 0-1.06 1.06l-.83 1.95a.05.05 0 0 1-.1 0l-.83-1.95a2 2 0 0 0-1.06-1.06" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 2v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 4h4" })
        ]
      }
    );
  }
);
Sparkles.displayName = "Sparkles";
var Speaker = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 20, x: 4, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 6z" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 14z" }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 14, r: 4 })
        ]
      }
    );
  }
);
Speaker.displayName = "Speaker";
var Split = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m4 4 7.32 6.4a2 2 0 0 1 .68 1.5V22" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 8V3.5c0-.28.22-.5.5-.5H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 8V3.5a.5.5 0 0 0-.5-.5H16" }),
          /* @__PURE__ */ jsx(Path, { d: "m20 4-5 4" })
        ]
      }
    );
  }
);
Split.displayName = "Split";
var SquareActivity = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 11.98h1.35q.03 0 .05-.04l1.33-4.9c.01-.05.09-.05.1 0l3.23 9.92c.02.05.09.05.1 0l2.02-4.94q.01-.03.05-.04H17" }),
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 })
        ]
      }
    );
  }
);
SquareActivity.displayName = "SquareActivity";
var SquareArrowDownLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M15 15H9.3a.3.3 0 0 1-.3-.3V9" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.5 9.5 9 15" })
        ]
      }
    );
  }
);
SquareArrowDownLeft.displayName = "SquareArrowDownLeft";
var SquareArrowDownRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M19 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 15h5.7a.3.3 0 0 0 .3-.3V9" }),
          /* @__PURE__ */ jsx(Path, { d: "M9.5 9.5 15 15" })
        ]
      }
    );
  }
);
SquareArrowDownRight.displayName = "SquareArrowDownRight";
var SquareArrowOutUpLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 9V3.5c0-.28.22-.5.5-.5H9" }),
          /* @__PURE__ */ jsx(Path, { d: "m4 4 8 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 13v7.5c0 .28.22.5.5.5h17a.5.5 0 0 0 .5-.5v-17a.5.5 0 0 0-.5-.5H13" })
        ]
      }
    );
  }
);
SquareArrowOutUpLeft.displayName = "SquareArrowOutUpLeft";
var SquareArrowOutUpRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 13v7.5a.5.5 0 0 1-.5.5h-17a.5.5 0 0 1-.5-.5v-17c0-.28.22-.5.5-.5H11" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 3h5.5c.28 0 .5.22.5.5V9" }),
          /* @__PURE__ */ jsx(Path, { d: "m12 12 8-8" })
        ]
      }
    );
  }
);
SquareArrowOutUpRight.displayName = "SquareArrowOutUpRight";
var SquareArrowUpLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m10 10 5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "M20.5 21h-17a.5.5 0 0 1-.5-.5v-17c0-.28.22-.5.5-.5h17c.28 0 .5.22.5.5v17a.5.5 0 0 1-.5.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 15V9.5c0-.28.22-.5.5-.5H15" })
        ]
      }
    );
  }
);
SquareArrowUpLeft.displayName = "SquareArrowUpLeft";
var SquareArrowUpRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9 9h5.7c.17 0 .3.13.3.3V15" }),
          /* @__PURE__ */ jsx(Path, { d: "m9 15 5-5" }),
          /* @__PURE__ */ jsx(Path, { d: "M20.5 21h-17a.5.5 0 0 1-.5-.5v-17c0-.28.22-.5.5-.5h17c.28 0 .5.22.5.5v17a.5.5 0 0 1-.5.5" })
        ]
      }
    );
  }
);
SquareArrowUpRight.displayName = "SquareArrowUpRight";
var SquareChartGantt = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M5 21h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 8h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M8 12h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 16h5" })
        ]
      }
    );
  }
);
SquareChartGantt.displayName = "SquareChartGantt";
var SquareChevronDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m8 10 3.76 3.9c.13.13.35.13.48 0L16 10" }),
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 1.5 })
        ]
      }
    );
  }
);
SquareChevronDown.displayName = "SquareChevronDown";
var SquareChevronLeft = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m14 16-3.65-3.65a.5.5 0 0 1 0-.7L14 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 20V4a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1" })
        ]
      }
    );
  }
);
SquareChevronLeft.displayName = "SquareChevronLeft";
var SquareChevronRight = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m10 16 3.85-3.65c.2-.2.2-.5 0-.7L10 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 20V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1" })
        ]
      }
    );
  }
);
SquareChevronRight.displayName = "SquareChevronRight";
var SquareChevronUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m8 14 3.65-3.65c.2-.2.5-.2.7 0L16 14" }),
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 1 })
        ]
      }
    );
  }
);
SquareChevronUp.displayName = "SquareChevronUp";
var SquareCode = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m14 9 2.97 2.93a.1.1 0 0 1 0 .14L14 15" }),
          /* @__PURE__ */ jsx(Path, { d: "m10 9-2.97 2.93a.1.1 0 0 0 0 .14L10 15" }),
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 })
        ]
      }
    );
  }
);
SquareCode.displayName = "SquareCode";
var SquareSigma = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M16 8.5V8a1 1 0 0 0-1-1H8.1a.05.05 0 0 0-.04.08l3.24 4.63a.5.5 0 0 1 0 .58l-3.24 4.63q-.03.06.04.08H15a1 1 0 0 0 1-1v-.5" })
        ]
      }
    );
  }
);
SquareSigma.displayName = "SquareSigma";
var SquareTerminal = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m7 7 1.98 1.95q.04.05 0 .1L7 11" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 13h4" }),
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 })
        ]
      }
    );
  }
);
SquareTerminal.displayName = "SquareTerminal";
var SquareUser = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 20c0-2.76-2.69-5-6-5s-6 2.24-6 5" }),
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 })
        ]
      }
    );
  }
);
SquareUser.displayName = "SquareUser";
var SquareX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "m9 9 6 6" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 9-6 6" })
        ]
      }
    );
  }
);
SquareX.displayName = "SquareX";
var Square = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M20 3H4a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1" })
      }
    );
  }
);
Square.displayName = "Square";
var Star = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M11.95 2.15a.05.05 0 0 1 .1 0l2.4 7.42q.02.03.06.03h7.8c.05 0 .07.06.03.1l-6.31 4.58-.02.05 2.4 7.42a.05.05 0 0 1-.07.06l-6.31-4.59h-.06l-6.31 4.59a.05.05 0 0 1-.08-.06L8 14.33q0-.03-.02-.05l-6.3-4.59a.05.05 0 0 1 .02-.09h7.8q.04 0 .05-.03z" })
      }
    );
  }
);
Star.displayName = "Star";
var StopCircle = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Rect, { width: 6, height: 6, x: 9, y: 9, rx: 1 })
        ]
      }
    );
  }
);
StopCircle.displayName = "StopCircle";
var SunDim = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8" }),
          /* @__PURE__ */ jsx(Circle, { cx: 4, cy: 12, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 4, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 20, cy: 12, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 20, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 6, cy: 18, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 6, cy: 6, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 18, cy: 6, r: 0.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 18, cy: 18, r: 0.5 })
        ]
      }
    );
  }
);
SunDim.displayName = "SunDim";
var SunMoon = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M9.05 21c3.08 0 5.33-2.26 5.94-5.22.08-.41-.28-.77-.7-.75-5.73.23-5.68-3.17-5.36-5.3.06-.4-.26-.78-.67-.72A6 6 0 0 0 3 14.98 6.04 6.04 0 0 0 9.05 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.97 12C15.8 10 15 8.07 12 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 4V2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 12h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 6.5 19.5 5" })
        ]
      }
    );
  }
);
SunMoon.displayName = "SunMoon";
var Sun = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 4 }),
          /* @__PURE__ */ jsx(Path, { d: "M12 4V2" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 20v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 12H2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 12h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.5 5.5 5 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M17.5 5.5 19 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M18.5 18.5 20 20" }),
          /* @__PURE__ */ jsx(Path, { d: "m4 20 1.5-1.5" })
        ]
      }
    );
  }
);
Sun.displayName = "Sun";
var SwapHorizontal = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M8 3 4.13 6.8c-.17.11-.17.29 0 .4L8 11" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 7h14" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 13 3.65 3.65c.2.2.2.5 0 .7L16 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 17h14" })
        ]
      }
    );
  }
);
SwapHorizontal.displayName = "SwapHorizontal";
var SwapVertical = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 4v14" }),
          /* @__PURE__ */ jsx(Path, { d: "m3 16 3.65 3.65c.2.2.5.2.7 0L11 16" }),
          /* @__PURE__ */ jsx(Path, { d: "m13 8 3.65-3.65c.2-.2.5-.2.7 0L21 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 6v14" })
        ]
      }
    );
  }
);
SwapVertical.displayName = "SwapVertical";
var TableProperties = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 18, height: 18, x: 3, y: 3, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M3 9h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 15h18" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 3v18" })
        ]
      }
    );
  }
);
TableProperties.displayName = "TableProperties";
var Tablet = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 16, height: 20, x: 4, y: 2, rx: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M12.01 19z" })
        ]
      }
    );
  }
);
Tablet.displayName = "Tablet";
var TagCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "m14 10.12 1.98 1.98q.14.12.28 0L20 8" })
        ]
      }
    );
  }
);
TagCheck.displayName = "TagCheck";
var TagMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 11h6" })
        ]
      }
    );
  }
);
TagMinus.displayName = "TagMinus";
var TagPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 8v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 11h6" })
        ]
      }
    );
  }
);
TagPlus.displayName = "TagPlus";
var TagX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m16 6-4.24-3.72a1 1 0 0 0-.69-.28H3a1 1 0 0 0-1 1v8.57a1 1 0 0 0 .31.73l9.49 9.01a1 1 0 0 0 1.41-.04L17.27 17" }),
          /* @__PURE__ */ jsx(Path, { d: "M6.5 7a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "m17 13 4-4" }),
          /* @__PURE__ */ jsx(Path, { d: "m17 9 4 4" })
        ]
      }
    );
  }
);
TagX.displayName = "TagX";
var Tags = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 9.33V2.77c0-.43.34-.77.77-.77h6.18q.3 0 .53.21l7.28 6.92c.3.3.32.78.03 1.08l-6.2 6.55c-.3.3-.78.32-1.08.03l-7.27-6.9A.8.8 0 0 1 7 9.33" }),
          /* @__PURE__ */ jsx(Path, { d: "M10.5 6a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 8v3.17a2 2 0 0 0 .59 1.42l7.4 7.4a2 2 0 0 0 2.3.37L14 20" })
        ]
      }
    );
  }
);
Tags.displayName = "Tags";
var Target = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 10 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 6 }),
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 12, r: 2 })
        ]
      }
    );
  }
);
Target.displayName = "Target";
var Terminal = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m4 5 5.86 5.86a.2.2 0 0 1 0 .28L4 17" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 19h8" })
        ]
      }
    );
  }
);
Terminal.displayName = "Terminal";
var TestTubeDiagonal = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M20.14 7.4 7.4 20.15c-1.07 1.07-2.72 1.14-3.7.17-.98-.98-.9-2.63.16-3.7L16.6 3.87" }),
          /* @__PURE__ */ jsx(Path, { d: "m16.53 2.39 4.95 4.95" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 15h6" })
        ]
      }
    );
  }
);
TestTubeDiagonal.displayName = "TestTubeDiagonal";
var TestTube = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M14.5 3v16.5a2.5 2.5 0 0 1-5 0V3" }),
          /* @__PURE__ */ jsx(Path, { d: "M8.5 2h7" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 14h4" })
        ]
      }
    );
  }
);
TestTube.displayName = "TestTube";
var ThumbsDown = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M17 14h4a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1h-4m0 12h-.26a1 1 0 0 0-.96.7l-2.16 6.93a.4.4 0 0 1-.48.24 4.1 4.1 0 0 1-2.66-3.4l-.4-3.66a.9.9 0 0 0-.9-.81h-6a1 1 0 0 1-.99-1.16l1.67-10A1 1 0 0 1 4.85 2H17m0 12V2" })
      }
    );
  }
);
ThumbsDown.displayName = "ThumbsDown";
var ThumbsUp = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M7 10H3a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h4m0-12h.26a1 1 0 0 0 .96-.7l2.16-6.93c.07-.2.29-.31.48-.24a4.1 4.1 0 0 1 2.66 3.4l.4 3.66a.9.9 0 0 0 .9.81h6a1 1 0 0 1 .99 1.16l-1.67 10a1 1 0 0 1-.99.84H7m0-12v12" })
      }
    );
  }
);
ThumbsUp.displayName = "ThumbsUp";
var Ticket = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 9V7c0-1.1.9-2 2-2h16a2 2 0 0 1 2 2v2M2 15v2c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2v-2" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 15a3 3 0 1 0 0-6" }),
          /* @__PURE__ */ jsx(Path, { d: "M22 15a3 3 0 1 1 0-6" }),
          /* @__PURE__ */ jsx(Path, { d: "M13 5v3m0 11v-2m0-5v1" })
        ]
      }
    );
  }
);
Ticket.displayName = "Ticket";
var TimerOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 6a8 8 0 0 1 8 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 7.75A7.99 7.99 0 0 0 12 22a8 8 0 0 0 6.25-3" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 2h4" }),
          /* @__PURE__ */ jsx(Path, { d: "m12 14 1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
TimerOff.displayName = "TimerOff";
var TimerReset = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4.5 17.5C5.72 20.35 8.7 22 12 22a8 8 0 1 0-7.94-9" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 17H4.5a.5.5 0 0 0-.5.5V22" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 2h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 14v-4" })
        ]
      }
    );
  }
);
TimerReset.displayName = "TimerReset";
var Timer = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 14, r: 8 }),
          /* @__PURE__ */ jsx(Path, { d: "M10 2h4" }),
          /* @__PURE__ */ jsx(Path, { d: "m12 14 3-3" })
        ]
      }
    );
  }
);
Timer.displayName = "Timer";
var Trash2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 6h2m0 0h3M5 6v14c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V6m2 0h-2m0 0h-3M8 6V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2M8 6h8" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 11v6" }),
          /* @__PURE__ */ jsx(Path, { d: "M14 11v6" })
        ]
      }
    );
  }
);
Trash2.displayName = "Trash2";
var Trash = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M3 6h2m16 0h-2M8 6V4c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2M8 6h8M8 6H5m11 0h3M5 6v14c0 1.1.9 2 2 2h10a2 2 0 0 0 2-2V6" })
      }
    );
  }
);
Trash.displayName = "Trash";
var Trophy = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 15a6 6 0 0 1-6-6V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6a6 6 0 0 1-6 6Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 4h1.5a2.5 2.5 0 0 1 0 5H18" }),
          /* @__PURE__ */ jsx(Path, { d: "M6 4H4.5a2.5 2.5 0 0 0 0 5H6" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 22h16" }),
          /* @__PURE__ */ jsx(Path, { d: "M7 22v-2.5c0-.83.67-1.5 1.5-1.5s1.5-.67 1.5-1.5V15" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 22v-2.5c0-.83-.67-1.5-1.5-1.5a1.5 1.5 0 0 1-1.5-1.5V15" })
        ]
      }
    );
  }
);
Trophy.displayName = "Trophy";
var TruckElectric = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 18H4a2 2 0 0 1-2-2v-5m12 7V6a2 2 0 0 0-2-2H8" }),
          /* @__PURE__ */ jsx(Path, { d: "M4 2 2.13 5.74c-.05.1.04.2.14.17l2.51-.84c.1-.03.18.06.16.15L4 8.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 18h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 18h1a2 2 0 0 0 2-2v-3.54a2 2 0 0 0-.65-1.47l-3.78-3.46A2 2 0 0 0 16.22 7H14" })
        ]
      }
    );
  }
);
TruckElectric.displayName = "TruckElectric";
var Truck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 7, cy: 18, r: 2 }),
          /* @__PURE__ */ jsx(Circle, { cx: 17, cy: 18, r: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M5 18H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v12" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 18h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 18h1a2 2 0 0 0 2-2v-3.54a2 2 0 0 0-.65-1.47l-3.78-3.46A2 2 0 0 0 16.22 7H14" })
        ]
      }
    );
  }
);
Truck.displayName = "Truck";
var Tv = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 20, height: 15, x: 2, y: 7, rx: 3 }),
          /* @__PURE__ */ jsx(Path, { d: "m8 2 4 5" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 2-4 5" })
        ]
      }
    );
  }
);
Tv.displayName = "Tv";
var Undo2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M4 9h10.5a5.5 5.5 0 1 1 0 11H12" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 4 4.14 8.86a.2.2 0 0 0 0 .28L9 14" })
        ]
      }
    );
  }
);
Undo2.displayName = "Undo2";
var Unlink = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m16.46 20.21.68 2.13" }),
          /* @__PURE__ */ jsx(Path, { d: "m3.93 7.3-2.11-.75" }),
          /* @__PURE__ */ jsx(Path, { d: "m19.68 17.09 2.1.74" }),
          /* @__PURE__ */ jsx(Path, { d: "m7.15 4.17-.68-2.13" }),
          /* @__PURE__ */ jsx(Path, { d: "M12.95 4.46a5 5 0 1 1 7.07 7.08l-2.83 2.82a5 5 0 0 1-7.07 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M11.54 20.02a5 5 0 1 1-7.08-7.07l2.83-2.83a5 5 0 0 1 7.07 0" })
        ]
      }
    );
  }
);
Unlink.displayName = "Unlink";
var Upload = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M3 14v5c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2v-5" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 8 4.65-4.65c.2-.2.5-.2.7 0L17 8" }),
          /* @__PURE__ */ jsx(Path, { d: "M12 4v11" })
        ]
      }
    );
  }
);
Upload.displayName = "Upload";
var UserCheck = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 10, cy: 8, r: 5 }),
          /* @__PURE__ */ jsx(Path, { d: "M15 14.75A8 8 0 0 0 2 21" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 19.33 1.6 1.34a.5.5 0 0 0 .72-.07L22 16" })
        ]
      }
    );
  }
);
UserCheck.displayName = "UserCheck";
var UserCog = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.15 13.64A8 8 0 0 0 4 21" }),
          /* @__PURE__ */ jsx(Circle, { cx: 19, cy: 19, r: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M19 16v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 21v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 19h1" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 19h1" }),
          /* @__PURE__ */ jsx(Path, { d: "m17 17 .5.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m20.5 20.5.5.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m17 21 .5-.5" }),
          /* @__PURE__ */ jsx(Path, { d: "m20.5 17.5.5-.5" })
        ]
      }
    );
  }
);
UserCog.displayName = "UserCog";
var UserLock = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M11 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.15 12.64A8 8 0 0 0 3 20" }),
          /* @__PURE__ */ jsx(Path, { d: "M21.61 18H15.4c-.22 0-.39.16-.39.36v3.28c0 .2.17.36.39.36h6.22c.22 0 .39-.16.39-.36v-3.28c0-.2-.17-.36-.39-.36Z" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 18v-1.33c0-.92.67-1.67 1.5-1.67s1.5.75 1.5 1.67V18" })
        ]
      }
    );
  }
);
UserLock.displayName = "UserLock";
var UserMinus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.15 13.64A8 8 0 0 0 4 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 19h6" })
        ]
      }
    );
  }
);
UserMinus.displayName = "UserMinus";
var UserPlus = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.15 13.64A8 8 0 0 0 4 21" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 19h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 16v6" })
        ]
      }
    );
  }
);
UserPlus.displayName = "UserPlus";
var UserSearch = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.15 13.64A8 8 0 0 0 4 21" }),
          /* @__PURE__ */ jsx(Circle, { cx: 19, cy: 19, r: 2 }),
          /* @__PURE__ */ jsx(Path, { d: "M20.5 20.5 22 22" })
        ]
      }
    );
  }
);
UserSearch.displayName = "UserSearch";
var UserX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M15.15 13.64A8 8 0 0 0 4 21" }),
          /* @__PURE__ */ jsx(Path, { d: "m17 17 5 5" }),
          /* @__PURE__ */ jsx(Path, { d: "m17 22 5-5" })
        ]
      }
    );
  }
);
UserX.displayName = "UserX";
var User = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 12, cy: 8, r: 5 }),
          /* @__PURE__ */ jsx(Path, { d: "M20 21a8 8 0 1 0-16 0" })
        ]
      }
    );
  }
);
User.displayName = "User";
var UsersShield = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M11 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10" }),
          /* @__PURE__ */ jsx(Path, { d: "M14.15 12.64A8 8 0 0 0 3 20" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 16.12q0-.08.09-.08c.91 0 1.8-.29 2.54-.8l.3-.22q.07-.04.14 0l.3.21c.73.52 1.63.8 2.54.8q.08 0 .09.09v2.36A3.7 3.7 0 0 1 19 22a3.7 3.7 0 0 1-3-3.52z" })
        ]
      }
    );
  }
);
UsersShield.displayName = "UsersShield";
var Users = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Circle, { cx: 10, cy: 8, r: 5 }),
          /* @__PURE__ */ jsx(Path, { d: "M18 21a8 8 0 1 0-16 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 4c.83 1.33 2 4.9 0 8.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 12.5c1.5 1.33 4.4 4.9 4 8.5" })
        ]
      }
    );
  }
);
Users.displayName = "Users";
var Van = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 18H4c-1.1 0-2-.77-2-1.71V7.7C2 6.77 2.9 6 4 6h11.56a2 2 0 0 1 1.9 1.37L19 12" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 18h6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19.55 18H20a2 2 0 0 0 2-2v-.7a3 3 0 0 0-.83-2.08l-.28-.3a3 3 0 0 0-2.17-.92H14a1 1 0 0 1-1-1V6" })
        ]
      }
    );
  }
);
Van.displayName = "Van";
var VideoCamera = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M14.21 7H4.8a.77.77 0 0 0-.79.75v7.5c0 .41.35.75.79.75h9.42c.44 0 .79-.34.79-.75v-7.5a.77.77 0 0 0-.79-.75Z" }),
          /* @__PURE__ */ jsx(Path, { d: "m15 12.1 3.7 1.8c.56.27 1.3-.02 1.3-.5V9.6c0-.48-.74-.77-1.3-.5L15 10.9" }),
          /* @__PURE__ */ jsx(Path, { d: "m7 21 2.14-3.57a1 1 0 0 1 1.72 0L13 21" }),
          /* @__PURE__ */ jsx(Circle, { cx: 6.5, cy: 3.5, r: 1.5 }),
          /* @__PURE__ */ jsx(Circle, { cx: 11.5, cy: 3.5, r: 1.5 })
        ]
      }
    );
  }
);
VideoCamera.displayName = "VideoCamera";
var Video = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 14, height: 12, x: 2, y: 6, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "m16 13 4.45 2.96a1 1 0 0 0 1.55-.83V8.87a1 1 0 0 0-1.55-.83L16 11" })
        ]
      }
    );
  }
);
Video.displayName = "Video";
var Volume1 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 15.57V8.43a1 1 0 0 1 1-1h4.21a1 1 0 0 0 .62-.21l3.36-2.6a.5.5 0 0 1 .81.4V19.1a.5.5 0 0 1-.76.43l-4.55-2.81a1 1 0 0 0-.53-.15H3a1 1 0 0 1-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 7c1.17 1.33 2.8 5.2 0 10" })
        ]
      }
    );
  }
);
Volume1.displayName = "Volume1";
var Volume2 = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 15V9a1 1 0 0 1 1-1h3.67a1 1 0 0 0 .6-.2l2.93-2.2a.5.5 0 0 1 .8.4v12.12a.5.5 0 0 1-.76.43l-4-2.4a1 1 0 0 0-.52-.15H3a1 1 0 0 1-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 9c.83 1 2 3.6 0 6" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 5c2.33 2.33 5.6 8.4 0 14" })
        ]
      }
    );
  }
);
Volume2.displayName = "Volume2";
var VolumeOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M7 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.72a1 1 0 0 1 .52.14l4 2.4a.5.5 0 0 0 .76-.42V12" }),
          /* @__PURE__ */ jsx(Path, { d: "m10 5.75.2-.15a.5.5 0 0 1 .8.4v1" }),
          /* @__PURE__ */ jsx(Path, { d: "M16 9a5 5 0 0 1 1.08 3.5" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 5c1.92 1.92 4.47 6.37 2.2 11" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
VolumeOff.displayName = "VolumeOff";
var VolumeX = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M2 15.57V8.43a1 1 0 0 1 1-1h4.21a1 1 0 0 0 .62-.21l3.36-2.6a.5.5 0 0 1 .81.4V19.1a.5.5 0 0 1-.76.43l-4.55-2.81a1 1 0 0 0-.53-.15H3a1 1 0 0 1-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "m16 9 6 6" }),
          /* @__PURE__ */ jsx(Path, { d: "m22 9-6 6" })
        ]
      }
    );
  }
);
VolumeX.displayName = "VolumeX";
var Volume = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M2 15.57V8.43a1 1 0 0 1 1-1h4.21a1 1 0 0 0 .62-.21l3.36-2.6a.5.5 0 0 1 .81.4V19.1a.5.5 0 0 1-.76.43l-4.55-2.81a1 1 0 0 0-.53-.15H3a1 1 0 0 1-1-1" })
      }
    );
  }
);
Volume.displayName = "Volume";
var WalletCards = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 9H5a2 2 0 1 1 0-4h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 13V9" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 16.63V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 15c0-1.1.9-2 2-2h2.93q.06 0 .07.07v3.86q0 .06-.07.07H19a2 2 0 0 1-2-2" }),
          /* @__PURE__ */ jsx(Path, { d: "m18.5 9.04.26-.26a2 2 0 0 0 0-2.83l-3.53-3.54a2 2 0 0 0-2.83 0L5.8 9" }),
          /* @__PURE__ */ jsx(Path, { d: "m10.59 9.17 5.65-5.66" })
        ]
      }
    );
  }
);
WalletCards.displayName = "WalletCards";
var Wallet = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M21 7h-3m0 0H5a2 2 0 1 1 0-4h11a2 2 0 0 1 2 2z" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 12V7" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 14c0-1.1.9-2 2-2h2.93q.06 0 .07.07v3.86q0 .06-.07.07H19a2 2 0 0 1-2-2" })
        ]
      }
    );
  }
);
Wallet.displayName = "Wallet";
var WandSparkles = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 4, height: 25.5, x: 19.53, y: 1.5, rx: 1, transform: "rotate(45 19.53 1.5)" }),
          /* @__PURE__ */ jsx(Path, { d: "m13 9 2 2" }),
          /* @__PURE__ */ jsx(Path, { d: "M19 14v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 6v4" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 16h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M3 8h4" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 2v2" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 3h2" })
        ]
      }
    );
  }
);
WandSparkles.displayName = "WandSparkles";
var Wand = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m12 12-9 9" }),
          /* @__PURE__ */ jsx(Path, { d: "M10 9H8" }),
          /* @__PURE__ */ jsx(Path, { d: "m12 6-1-1" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 4V2" }),
          /* @__PURE__ */ jsx(Path, { d: "M20 9h2" }),
          /* @__PURE__ */ jsx(Path, { d: "M15 14v2" }),
          /* @__PURE__ */ jsx(Path, { d: "m18 12 1 1" }),
          /* @__PURE__ */ jsx(Path, { d: "m18 6 1-1" }),
          /* @__PURE__ */ jsx(Circle, { cx: 15, cy: 9, r: 0.5 })
        ]
      }
    );
  }
);
Wand.displayName = "Wand";
var WifiOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12.01 20z" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 13a9.7 9.7 0 0 1 5-2.8" }),
          /* @__PURE__ */ jsx(Path, { d: "M17 11.53q1 .6 2 1.47" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 16a5 5 0 0 1 6 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 9c.9-.92 2.27-1.95 4-2.73" }),
          /* @__PURE__ */ jsx(Path, { d: "M11 5.02c3.25-.18 7.05.78 11 3.98" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
WifiOff.displayName = "WifiOff";
var Wifi = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "M12.01 20z" }),
          /* @__PURE__ */ jsx(Path, { d: "M5 13c2.06-2.26 7.74-5.43 14 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M9 16a5 5 0 0 1 6 0" }),
          /* @__PURE__ */ jsx(Path, { d: "M2 9c2.94-3.02 11.06-7.24 20 0" })
        ]
      }
    );
  }
);
Wifi.displayName = "Wifi";
var WindowRestore = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Rect, { width: 14, height: 14, x: 2, y: 8, rx: 1 }),
          /* @__PURE__ */ jsx(Path, { d: "M8 4V3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-1" })
        ]
      }
    );
  }
);
WindowRestore.displayName = "WindowRestore";
var Wrench = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m10.5 10.5-5.72 5.72a1.98 1.98 0 0 0 2.75 2.85l5.97-5.57" }),
          /* @__PURE__ */ jsx(Path, { d: "m18 2.5-2.86 3.22a1.82 1.82 0 0 0 2.65 2.5L21 5" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 2.5a4 4 0 0 0-2-.5 6 6 0 0 0-5.5 8.4" }),
          /* @__PURE__ */ jsx(Path, { d: "M21 5c.56.91 1 1.85 1 3a6 6 0 0 1-8.4 5.5" })
        ]
      }
    );
  }
);
Wrench.displayName = "Wrench";
var X = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m6 6 12 12" }),
          /* @__PURE__ */ jsx(Path, { d: "M18 6 6 18" })
        ]
      }
    );
  }
);
X.displayName = "X";
var ZapOff = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsxs(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: [
          /* @__PURE__ */ jsx(Path, { d: "m18.48 12 1.8-2.1a.5.5 0 0 0-.37-.83h-4.66a.5.5 0 0 1-.5-.52l.2-6.2a.5.5 0 0 0-.86-.36L11.3 5" }),
          /* @__PURE__ */ jsx(Path, { d: "m8 8.55-4.23 4.63a.5.5 0 0 0 .37.84h5.1a.5.5 0 0 1 .5.54l-.6 6.9a.5.5 0 0 0 .87.37l5.45-6.33" }),
          /* @__PURE__ */ jsx(Path, { d: "m2 2 20 20" })
        ]
      }
    );
  }
);
ZapOff.displayName = "ZapOff";
var Zap = forwardRef(
  ({
    size = 24,
    color = "currentColor",
    strokeWidth = 2,
    ...props
  }, ref) => {
    return /* @__PURE__ */ jsx(
      IconBase,
      {
        ref,
        size,
        color,
        strokeWidth,
        ...props,
        children: /* @__PURE__ */ jsx(Path, { d: "M14.09 1.99a.5.5 0 0 1 .86.36l-.2 6.2a.5.5 0 0 0 .5.52h4.66c.43 0 .66.5.38.83L10 21.83a.5.5 0 0 1-.88-.37l.6-6.9a.5.5 0 0 0-.5-.54H4.14a.5.5 0 0 1-.37-.84z" })
      }
    );
  }
);
Zap.displayName = "Zap";

export { Activity, Alert, Anchor, Angry, Annoyed, Anvil, AreaChart, ArrowDown, ArrowDownFromLine, ArrowDownLeft, ArrowDownRight, ArrowDownToLine, ArrowLeft, ArrowLeftFromLine, ArrowLeftToLine, ArrowRight, ArrowRightFromLine, ArrowRightToLine, ArrowUpFromLine, ArrowUpLeft, ArrowUpRight, ArrowUpToLine, Atom, Axe, Backpack, Badge, Banana, BarChart, Barcode, BarcodeRead, Baseline, Battery, BatteryCharging, BatteryLow, BatteryMedium, BatteryWarning, Beaker, Bean, BeanOff, Beer, Bell, BellOff, BellRing, Binoculars, Bird, Bitcoin, Blend, Blocks, Bluetooth, BluetoothConnected, BluetoothOff, BluetoothSearching, Bolt, Bomb, Book, BookBookmark, BookCopy, BookOpen, BookOpenCheck, BookOpenText, BookUp, Bookmark, BookmarkCheck, BookmarkMinus, BookmarkPlus, BookmarkX, BoomBox, Bot, BotOff, BotSmile, Box, Boxes, Braces, BrainCircuit, BrainCog, BrickWall, Briefcase, BriefcaseConveyorBelt, BriefcaseMedical, Brush, Bug, BugOff, BugPlay, Building, Cable, CakeSlice, Calculator, Calculator2, Calendar, CalendarCheck, CalendarClock, CalendarDays, CalendarHeart, CalendarMinus, CalendarMinus2, CalendarPlus, CalendarPlus2, CalendarRange, CalendarSearch, CalendarX, Candy, Cannabis, Captions, CaptionsOff, CarFront, CarTaxiFront, Caravan, Carrot, CassetteTape, Castle, Cat, Cctv, CctvOff, ChartCandlestick, ChartGantt, ChartLine, ChartNetwork, ChartQuadrant, ChartScatter, ChartSpline, Chat, ChatBubbleLeftRight, Check, CheckCheck, ChefHat, Cherry, ChevronDown, ChevronLeft, ChevronRight, ChevronUp, ChevronsDown, ChevronsDownUp, ChevronsLeft, ChevronsLeftRight, ChevronsRight, ChevronsUp, ChevronsUpDown, Cigarette, CigaretteOff, Circle41 as Circle, CircleArrowDown, CircleArrowLeft, CircleArrowOutUpLeft, CircleArrowOutUpRight, CircleArrowRight, CircleArrowUp, CircleCheck, CircleCheckBig, CircleChevronDown, CircleChevronLeft, CircleChevronRight, CircleChevronUp, CircleDollarSign, CircleDot, CircleDotDashed, CircleEqual, CircleFadingArrowUp, CircleFadingPlus, CircleGauge, CircleLetterC, CircleLetterP, CircleLetterPOff, CircleMinus, CirclePause, CirclePercent, CirclePile, CirclePlay, CirclePlus, CirclePower, CircleQuestionMark, CircleSlash, CircleSlash2, CircleUser, CircleX, Citrus, Clapperboard, Clipboard, ClipboardCheck, ClipboardCopy, ClipboardList, ClipboardPaste, ClipboardPen, ClipboardPenLine, ClipboardPlus, ClipboardType, ClipboardX, ClockArrowLeft, Cloud, CloudCog, CloudDownload, CloudDrizzle, CloudFog, CloudHail, CloudLightning, CloudMoon, CloudMoonRain, CloudOff, CloudRain, CloudRainWind, CloudSnow, CloudSun, CloudSunRain, CloudUpload, Clover, Club, Code, CodeXml, CoffeeBean, Cog, Coin, ColumnChart, ColumnChartPlainIncreasing, Columns2, Columns3, Combine, Command, Compass, Component, Computer, ConciergeBell, Cone, Construction, Contact, ContactRound, Cookie, CookingPot, Copy, CopyCheck, CopyMinus, CopyPlus, CopySlash, CopyX, CornerDownLeft, CornerDownRight, CornerLeftDown, CornerLeftUp, CornerRightDown, CornerRightUp, CornerUpLeft, CornerUpRight, Cpu, Cpu2, CpuAi, CreativeCommons, CreditCard, CreditCardDisabled, CreditCardPlus, Croissant, Crosshair, Crown, Crown3, Cuboid, Currency, Cylinder, Dam, Database, DatabaseBackup, DatabaseSearch, DatabaseZap, Delete, Dessert, Diameter, Diamond, DiamondMinus, DiamondPercent, DiamondPlus, Diff, Disc, Divide, Dna, DollarSign, Download, DraftBook, DraftingCompass, Ear, EarOff, Equal, Equalizer, Eraser, Euro, ExternalLink, Eye, EyeClosed, FastForward, File, FileCheck, FileCheck2, FileClock, FileCode, FileCodeCorner, FileDiff, FileInput, FileJson, FileJson2, FileLock, FileMinus, FileMinus2, FileOutput, FilePlus, FilePlus2, FileQuestionMark, FileSearch2, FileSymlink, FileText, FileVolume, FileX, FileX2, Film, FingerPrint, Flame, FlaskConical, FlaskConicalOff, Folder, FolderCheck, FolderDown, FolderHeart, FolderLock, FolderMinus, FolderOpen, FolderPlus, FolderRoot, FolderSearch, FolderSearch2, FolderUp, FolderX, Frown, GalleryHorizontal, GalleryVertical, Gem, GenericLayout, Gift, GitBranch, GitBranchMinus, GitBranchPlus, GitCommitHorizontal, GitCommitVertical, GitCompare, GitCompareArrows, GitFork, GitMerge, GitPullRequest, Globe, GlobeCheck, GlobeLock, GlobeOff, GlobeX, GraduationCap, Grid2x2, Grid2x2Plus, Grid2x2X, Grid3x3, Grid3x3Plus, Hammer, Handbag, Hashtag, HatGlasses, Headphones, Heart, HeartCrack, HeartOff, Home, Hotel, Image, ImageMinus, ImageOff, ImagePlus, Images, Infinity, Info, Key, KeyRound, Laptop, Laugh, LaughWink, Layers, LayoutDashboard, LayoutGrid, LayoutKanban, LayoutList, LayoutPanelLeft, LayoutPanelRight, LayoutPanelTop, LayoutTemplate, Leaf, Link, Link2, Link2Off, LinkOff, List, ListChevronsDownUp, ListChevronsUpDown, ListFilter, ListOrdered, ListTodo, Lock, LockCheck, LockKeyhole, LockOpen, LockOpenKeyhole, LockSquare, LogIn, LogOut, Mail, MailCheck, MailMinus, MailOpen, MailPlus, MailX, Map, MapPin, MapPinCheck, MapPinned, Meh, MehBlank, Menu, MenuHorizontal, MenuVertical, MessageSquare, MessageSquareMore, MessageSquarePlus, MessageSquareText, Mic, MicOff, MicVintage, Minus, Monitor, MonitorPc, Moon, MoonStar, MousePointer, Navigation, Navigation2, Notification, Nut, Package, PackageCheck, PackageMinus, PackageOpen, PackagePlus, PackageX, PaintBucket, Paperclip, PartyPopper, Pause, PauseCircle, PauseSquare, PcCase, PenLine, PenTool, Pencil, Percent, Phone, PhoneCall, PhoneForward, PhoneIncoming, PhoneOff, PhoneOutgoing, PhoneX, PieChart, Pin, Pipette, Play, PlaySquare, Plug, PlugZap, Plus, PoundSterling, Power, PowerOff, QrCode, Radio, Receipt, ReceiptText, Redo2, RefreshCw, Repeat, Repeat1, Rewind, RotateCwSquare, Rows2, Rows3, Save, Scan, ScanBarcode, ScanFace, ScanLine, ScanQr, Scissors, Search, SearchMinus, SearchPlus, Send, Server, ServerCrash, ServerOff, Settings, SettingsControl, Shield, ShieldAlert, ShieldCheck, ShieldEllipsis, ShieldLock, ShieldOff, ShieldQuestion, ShieldUser, ShieldX, ShoppingBag, ShoppingBagCheck, ShoppingBagPlus, ShoppingCart, ShoppingCartPlus, Shuffle, Sigma, SimCard, Siren, SirenOff, SkipBack, SkipForward, SlidersHorizontal, SlidersVertical, Smartphone, Smile, SmilePlus, SmileWink, Sparkles, SparklesText, Speaker, Split, Square, SquareActivity, SquareArrowDownLeft, SquareArrowDownRight, SquareArrowOutUpLeft, SquareArrowOutUpRight, SquareArrowUpLeft, SquareArrowUpRight, SquareChartGantt, SquareChevronDown, SquareChevronLeft, SquareChevronRight, SquareChevronUp, SquareCode, SquareSigma, SquareTerminal, SquareUser, SquareX, Star, StopCircle, Sun, SunDim, SunMoon, SwapHorizontal, SwapVertical, TableProperties, Tablet, TagCheck, TagMinus, TagPlus, TagX, Tags, Target, Terminal, TestTube, TestTubeDiagonal, ThumbsDown, ThumbsUp, Ticket, Timer, TimerOff, TimerReset, Trash, Trash2, Trophy, Truck, TruckElectric, Tv, Undo2, Unlink, Upload, User, UserCheck, UserCog, UserLock, UserMinus, UserPlus, UserSearch, UserX, Users, UsersShield, Van, Video, VideoCamera, Volume, Volume1, Volume2, VolumeOff, VolumeX, Wallet, WalletCards, Wand, WandSparkles, Wifi, WifiOff, WindowRestore, Wrench, X, Zap, ZapOff };
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map