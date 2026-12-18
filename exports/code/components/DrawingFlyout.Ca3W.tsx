const P = {
  'trend-line': 'M5.91 18.09 18.09 5.91M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'ray': 'M6.13 17.35 21.5 6.5M2.5 18.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'extended-line': 'M2.5 21.5 7.09 16.91M9.91 14.09 14.09 9.91M16.91 7.09 21.5 2.5M6.5 15.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM13.5 8.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'arrow': 'M5.91 18.09 19.5 4.5M12.5 4.5h7v7M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'horizontal-line': 'M2.5 12H10M14 12h7.5M10 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'horizontal-ray': 'M6.5 12h15M2.5 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'vertical-line': 'M12 2.5V10M12 14v7.5M10 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'cross-line': 'M2.5 12H10M14 12h7.5M12 2.5V10M12 14v7.5M10 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'rectangle': 'M6.5 6H18a1.5 1.5 0 0 1 1.5 1.5V16M17.5 18H6a1.5 1.5 0 0 1-1.5-1.5V8M2.5 6a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 18a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'ellipse': 'M20.21 8.73A9.5 6.5 0 1 1 16.96 6.45M16.72 7.4a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'parallel-channel': 'M6.31 10.65 17.69 5.35M6.31 18.65 17.69 13.35M2.5 11.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 12.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-retracement': 'M6.5 4.5h15M2.5 10h19M2.5 14h19M2.5 19.5h15M2.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-extension': 'M2.5 4h19M2.5 9h19M6.4 18.87 17.6 15.13M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 14.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'long-position': 'M5.5 4.5h16M5.5 13.5h16M5.5 19.5h16M13.5 11V7M11 9.5l2.5-2.5 2.5 2.5M2.5 4.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM2.5 13.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM2.5 19.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'short-position': 'M5.5 19.5h16M5.5 10.5h16M5.5 4.5h16M13.5 13v4M11 14.5l2.5 2.5 2.5-2.5M2.5 19.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM2.5 10.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM2.5 4.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'forecast': 'M8.18 15.82h0M10.72 13.28h0M13.27 10.73h0M15.81 8.19h0M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'measure': 'M16.6 3.2 20.8 7.4 7.4 20.8 3.2 16.6zM6.55 13.25l1.4 1.4M9.9 9.9l1.8 1.8M13.25 6.55l1.4 1.4',
  'price-range': 'M2.5 3.5h19M2.5 20.5h19M12 7v10M9 10l3-3 3 3M9 14l3 3 3-3',
  'date-range': 'M3.5 2.5v19M20.5 2.5v19M7 12h10M10 9l-3 3 3 3M14 9l3 3-3 3',
  'circle': 'M19.25 7.56A8.5 8.5 0 1 1 16.44 4.75M16 6a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'triangle': 'M12.89 6.29 18.61 17.71M17.5 19.5 6.5 19.5M5.39 17.71 11.11 6.29M10 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'polyline': 'M5.33 16.68 8.67 9.32M10.51 9.22 13.49 14.28M15.36 14.19 18.64 7.31M2.5 18.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM7.5 7.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM12.5 16a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 5.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'arc': 'M5.19 14.62A7.69 7.69 0 0 1 10.02 10.76M13.98 10.76A7.69 7.69 0 0 1 18.81 14.62M2.5 16.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM10 10.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 16.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'curve': 'M4.9 17.54C6.5 9.5 11.5 5.5 17.52 4.8M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'rotated-rectangle': 'M5.99 11.67 12.01 6.33M14.83 6.49 19.28 11.5M19.28 11.5 10.28 19.5M10.28 19.5 5.83 14.49M2.5 13a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM11.5 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'double-curve': 'M5.5 10.3C7 5 10 5 12 12s5 7 6.5 1.7M2.5 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'arrow-up': 'M12 3.5l7 7.5h-4v9.5H9V11H5z',
  'arrow-down': 'M12 20.5l7-7.5h-4V3.5H9V13H5z',
  'highlighter': 'M14.5 4.5l5 5-8.5 8.5-5-5zM6 13 4.5 19.5 11 18M13.5 20.5h8',
  'brush': 'M13.5 10.5 20.5 3.5M13.5 10.5c2 2 1.7 5.2-0.6 6.8-2.6 1.8-6 1.2-8.9 2.7 1.5-2.9 0.9-6.3 2.7-8.9 1.6-2.3 4.8-2.6 6.8-0.6z',
  'fib-channel': 'M6.38 9.31 17.62 5.19M2.5 10a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM4.5 15 19.5 9.5M4.5 21 19.5 15.5',
  'fib-time-zone': 'M4.5 2.5v11M4.5 16.5v5M8.5 2.5v5M8.5 10.5v11M13.5 2.5v19M21.5 2.5v19M3 15a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7 9a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'fib-fan': 'M5.91 18.09 18.09 5.91M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM6.29 18.61 21.5 11M6.47 19.15 21.5 16.5',
  'gann-fan': 'M5.91 18.09 21.5 2.5M5.35 17.69 12.5 2.5M6.29 18.61 21.5 11M6.45 19.04 21.5 15.5M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'gann-box': 'M17.5 6.5h-13v9M6.5 17.5h13v-9M4.5 6.5l15 11M6.11 16.32 17.89 7.68M2.5 17.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 6.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'cyclic-lines': 'M4.5 2.5v8M4.5 13.5v8M10 2.5v8M10 13.5v8M15.5 2.5v19M21 2.5v19M3 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM8.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'time-cycles': 'M4.5 15.5A4.5 9 0 0 1 13.5 15.5M13.5 15.5A4.5 9 0 0 1 21.5 9.84M2.5 17.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM11.5 17.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'sine-line': 'M2.5 12c2.1-7.5 4.2-7.5 6.33 0s4.2 7.5 6.33 0 4.2-7.5 6.34 0',
  'text': 'M5 7V4.5h14V7M12 4.5v15M9 19.5h6',
  'path': 'M5.43 17.23 8.57 11.27M10.78 11.04 13.22 13.96M15.59 13.82 21 5.5M16 5.5h5v5M2.5 19a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM7.5 9.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM12.5 15.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'price-label': 'M8 6.5h11a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H8L3 12zM11 12h6',
  'callout': 'M9 3h10.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1 -2 2h-10.5a2 2 0 0 1 -2 -2v-5.5a2 2 0 0 1 2 -2zM9.5 12.5 5.66 17.87M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'flag-mark': 'M5.5 21.5v-18M5.5 4.5h13l-3 4 3 4h-13',
  'note': 'M5 3.5h14a1.5 1.5 0 0 1 1.5 1.5v9.5l-5.5 6H5a1.5 1.5 0 0 1-1.5-1.5V5a1.5 1.5 0 0 1 1.5-1.5zM20.5 14.5h-4a1.5 1.5 0 0 0-1.5 1.5v4.5M7.5 8h9M7.5 12h5',
  'balloon': 'M12 3.5c5 0 9 3.1 9 7s-4 7-9 7c-1 0-2-0.1-2.9-0.4L4.5 20l1.3-4.4C4.1 14.3 3 12.5 3 10.5c0-3.9 4-7 9-7z',
  'comment': 'M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8l-4 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  'signpost': 'M6 3h12a1.5 1.5 0 0 1 1.5 1.5v4a1.5 1.5 0 0 1 -1.5 1.5h-12a1.5 1.5 0 0 1 -1.5 -1.5v-4a1.5 1.5 0 0 1 1.5 -1.5zM12 10v7.5M10 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'price-note': 'M6.5 12h3M11.5 7h8a2 2 0 0 1 2 2v6a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2v-6a2 2 0 0 1 2 -2zM12.5 12h6M2.5 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'table': 'M5 4.5h14a2 2 0 0 1 2 2v11a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2zM3 9.5h18M9 9.5v10M15 9.5v10',
  'arrow-left': 'M3.5 12l7.5-7v4h9.5v6H11v4z',
  'arrow-right': 'M20.5 12l-7.5-7v4H3.5v6H13v4z',
  'disjoint-channel': 'M6.43 5.02 17.57 7.98M6.43 18.98 17.57 16.02M2.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 8.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 15.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'flat-top-bottom': 'M6.5 5h11M2.5 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM4.5 20.5 19.5 12.5',
  'regression-channel': 'M2.5 16 5.63 14.68M8.86 13.32 15.13 10.68M18.35 9.32 21.5 8M2.5 10.5 21.5 2.5M2.5 21.5 21.5 13.5',
  'pitchfork': 'M5 2.5v8h14v-8M12 2.5v15M10 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'schiff-pitchfork': 'M5 2.5v8h14v-8M12 2.5v12h5M17 14.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'modified-schiff-pitchfork': 'M5 2.5v8h14v-8M12 2.5V15M5 10.5 17.32 18.42M17 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'inside-pitchfork': 'M5 2.5v6h14v-6M12 2.5v6M5 8.5 10.93 17.81M19 8.5 13.07 17.81M10 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'info-line': 'M6.21 18.47 17.79 11.53M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 10.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM4 3h7.5a1.5 1.5 0 0 1 1.5 1.5v3.5a1.5 1.5 0 0 1 -1.5 1.5h-7.5a1.5 1.5 0 0 1 -1.5 -1.5v-3.5a1.5 1.5 0 0 1 1.5 -1.5zM5.5 6.25h4.5',
  'trend-angle': 'M6.01 18.19 19.5 6.5M6.5 19.5h13M13.5 19.5A9 9 0 0 0 11.3 13.6M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-extension-two-point': 'M4.5 17.5v-3M6.5 19.5h15M6.5 12.5h15M2.5 8h19M2.5 3.5h19M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM2.5 12.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-speed-resistance-fan': 'M4.5 4.5h13M19.5 6.5v13M5.91 18.09 18.09 5.91M6.29 18.61 19.5 12M5.39 17.71 12 4.5M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'icon-stamp': 'M12 2.5c0.6 5.2 4.3 8.9 9.5 9.5-5.2 0.6-8.9 4.3-9.5 9.5-0.6-5.2-4.3-8.9-9.5-9.5 5.2-0.6 8.9-4.3 9.5-9.5z',
  'trend-fib-time': 'M5.26 17.65 8.24 10.35M9.95 10.26 12.5 15M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM7 8.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM12.5 2.5v19M16.5 2.5v19M21.5 2.5v19',
  'fib-circles': 'M6.5 12a5.5 5.5 0 0 0 11 0a5.5 5.5 0 0 0 -11 0zM2.5 12a9.5 9.5 0 0 0 19 0a9.5 9.5 0 0 0 -19 0zM10 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-speed-resistance-arcs': 'M11.41 12.59 18.59 5.41M3.5 7.5a9 9 0 0 1 13 13M6.5 10.5a4 4 0 0 1 7 7M8 14a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM18 4a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-wedge': 'M7 18h11M6.2 16.4 12.8 7.6M10 18A5 5 0 0 0 8 14M15 18A10 10 0 0 0 11 10M19.87 16.01A15 15 0 0 0 15.52 7.3M3 18a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM18 18a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM12 6a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fib-spiral': 'M9.33 6.12A3 3 0 0 0 7 5 5 5 0 0 0 2 10 8 8 0 0 0 10 18 13 13 0 0 0 22 10M8 8a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'gann-square': 'M17.5 4.5h-13v13M6.5 19.5h13v-13M9.5 4.5v15M14.5 4.5v15M4.5 9.5h15M4.5 14.5h15M5.91 18.09 18.09 5.91M2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'dedekind-tessellation': 'M6.5 4.5h13v13M4.5 6.5v13h13M6.5 4.63A15 15 0 0 1 19.37 17.5M19.5 4.5A15 15 0 0 0 4.5 19.5M4.5 19.5a5 5 0 0 1 10 0M9.5 19.5A5 5 0 0 1 19.1 17.54M12 4.5v15M2.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM17.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'sonic': 'M4 2.5v8M4 13.5v8M12.75 13.48A4.5 4.5 0 0 1 4.25 13.48M4.25 10.52A4.5 4.5 0 0 1 12.75 10.52M4.13 10.51A9 9 0 1 1 4.13 13.49M2.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM11.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'supersonic': 'M18.95 2.5 2.5 12 18.95 21.5M16.51 13.48A4.75 4.75 0 0 1 7.49 13.48M7.49 10.52A4.75 4.75 0 0 1 16.51 10.52M5.75 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM15.25 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'golden-sonic': 'M4 2.5v8M4 13.5v8M14.8 13.49A5.5 5.5 0 0 1 4.2 13.49M4.2 10.51A5.5 5.5 0 0 1 14.8 10.51M4.33 10.54A3.4 3.4 0 1 1 4.33 13.46M2.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM13.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'golden-supersonic': 'M21.5 4.15 2.5 12 21.5 19.85M17.43 13.48A4.2 4.2 0 0 1 9.56 13.48M9.56 10.52A4.2 4.2 0 0 1 17.43 10.52M7.8 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM16.2 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'xabcd-pattern': 'M3.91 17.06 7.34 4.94M8.22 4.93 11.53 15.07M12.59 15.12 15.66 7.88M16.69 7.94 20.06 19.06M2 18.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 16.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 6.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.96 18.16 10.54 16.84M13.36 17.14 19.14 19.86M9.16 4 14.84 6',
  'abcd-pattern': 'M4.17 5.34 8.33 13.66M9.98 13.86 14.02 9.14M15.62 9.36 19.88 18.64M2 4a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7.5 15a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM13.5 8a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.92 4.49 13.58 7.51M10.38 15.6 19.12 19.4',
  'elliott-impulse': 'M4.42 19.32 6.08 17.18M8.14 16.98 9.36 18.02M11.09 17.62 12.91 13.38M14.56 13.06 15.94 14.44M17.99 14.37 19.51 12.63M2 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM5.5 16a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM9 19a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM12 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM15.5 15.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 11.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6 3 7 2 7 7M22 2 19 2 19 4.5 21.5 4.5 22 5 22 6.5 21.5 7 19 7',
  'elliott-correction': 'M4.47 12.65 8.03 16.85M10.25 17.17 13.75 14.83M15.97 15.15 19.53 19.35M2 11.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7.5 18a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM13.5 14a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7.5 7 9 2 10.5 7M8 5.5 10 5.5M22 2 20 2 19 3 19 6 20 7 22 7',
  'elliott-triangle': 'M4.04 12.9 6.46 19.1M7.63 19.14 9.87 14.36M11.17 14.34 12.83 17.66M14.42 17.82 16.08 15.68M18.14 15.48 19.36 16.52M2 11.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM5.5 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM9 13a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM12 19a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM15.5 14.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 17.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM5.5 7 7 2 8.5 7M6 5.5 8 5.5M22 2 19 2 19 7 22 7M19 4.5 21.5 4.5',
  'elliott-double-combo': 'M4.35 13.24 8.15 18.76M9.9 18.8 14.1 13.2M15.85 13.24 19.65 18.76M2 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7.5 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM13.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM7 2 8 7 9 3.5 10 7 11 2M19 2 20.5 4.5 22 2M20.5 4.5 20.5 7',
  'elliott-triple-combo': 'M4.1 13.37 6.4 18.63M7.6 18.63 9.9 13.37M11.03 13.4 12.97 18.6M14.1 18.63 16.4 13.37M17.6 13.37 19.9 18.63M2 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM5.5 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM9 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM12 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM15.5 12a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM5 2 6 7 7 3.5 8 7 9 2M19 2 22 2 19 7 22 7',
  'head-shoulders': 'M2.5 20 5.43 12.89M6.77 12.79 9 16.5M9 16.5 11.65 5.46M12.35 5.46 15 16.5M15 16.5 17.23 12.79M18.57 12.89 21.5 20M2.5 16.5h19M4.5 11.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 4a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM16.5 11.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0z',
  'gartley': 'M3.86 19.04 7.39 4.96M8.29 4.9 11.46 13.1M13.03 13.41 15.22 11.09M17.07 11.26 19.68 15.24M2 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 14.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 10a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 16.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.73 19.63 10.77 15.37M13.46 14.84 19.04 16.16',
  'bat': 'M3.86 19.04 7.39 4.96M8.53 4.78 11.22 9.22M12.87 9.28 15.38 5.72M16.69 5.94 20.06 17.06M2 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 10.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 4.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 18.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.47 19.36 11.03 11.64M13.09 11.53 19.41 17.47',
  'butterfly': 'M3.98 14.58 7.27 4.92M8.34 4.88 11.41 12.12M12.87 12.28 15.38 8.72M16.72 8.93 20.03 19.07M2 16a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 13.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 7.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.94 15.58 10.56 13.92M13.16 14.45 19.34 19.55',
  'crab': 'M4.06 12.61 7.19 4.89M8.67 4.69 11.08 7.81M13.03 7.91 15.22 5.59M16.64 5.95 20.11 19.05M2 14a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 9a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 4.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.79 13.24 10.71 9.76M12.89 10.21 19.61 19.29',
  'shark': 'M3.94 19.06 7.31 7.94M8.62 7.72 11.13 11.28M12.64 11.14 15.61 4.86M16.61 4.96 20.14 19.04M2 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 6.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 12.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.59 19.47 10.91 13.53M13.09 13.53 19.41 19.47',
  'cypher': 'M3.98 19.08 7.27 9.42M8.49 9.31 11.26 14.19M12.5 14.09 15.75 4.91M16.72 4.93 20.03 15.07M2 20.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM6.25 8a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM10.5 15.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM14.75 3.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM19 16.5a1.5 1.5 0 0 0 3 0a1.5 1.5 0 0 0 -3 0zM4.79 19.74 10.71 16.26M13.49 15.68 19.01 16.32',
  'anchored-vwap': 'M10 2.5v1.5M8 4h4v6H8zM10 10v7.5M17.5 3v8M15.5 11h4v6h-4zM17.5 17v2.5M6.5 15.5c3.2 0 4.6-1.2 6.2-4.4s3.6-5.6 8.8-5.6M2.5 15.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'fixed-range-volume-profile': 'M4.5 6.5v11M4.5 7h7v3h-7M4.5 10.5h15.5v3H4.5M4.5 14h10.5v3H4.5M2.5 4.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM2.5 19.5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'cursor': 'M6 3.5v14.5l3.9-3.6 2.6 6.1 2.3-1-2.6-6h5.3z',
  'magnet': 'M5 7.5V12a7 7 0 0 0 14 0V7.5M9 7.5V12a3 3 0 0 0 6 0V7.5M5 3.5h4v4H5zM15 3.5h4v4h-4z',
};

function ToolGlyph({
  name = 'trend-line',
  size = 20,
  color = 'var(--color-dark-text)', style,
}: {
  name?: 'trend-line' | 'ray' | 'extended-line' | 'arrow' | 'horizontal-line' | 'horizontal-ray' | 'vertical-line' | 'cross-line' | 'rectangle' | 'ellipse' | 'parallel-channel' | 'fib-retracement' | 'fib-extension' | 'long-position' | 'short-position' | 'forecast' | 'measure' | 'price-range' | 'date-range' | 'circle' | 'triangle' | 'polyline' | 'arc' | 'curve' | 'rotated-rectangle' | 'double-curve' | 'arrow-up' | 'arrow-down' | 'highlighter' | 'brush' | 'fib-channel' | 'fib-time-zone' | 'fib-fan' | 'gann-fan' | 'gann-box' | 'cyclic-lines' | 'time-cycles' | 'sine-line' | 'text' | 'path' | 'price-label' | 'callout' | 'flag-mark' | 'note' | 'balloon' | 'comment' | 'signpost' | 'price-note' | 'table' | 'arrow-left' | 'arrow-right' | 'disjoint-channel' | 'flat-top-bottom' | 'regression-channel' | 'pitchfork' | 'schiff-pitchfork' | 'modified-schiff-pitchfork' | 'inside-pitchfork' | 'info-line' | 'trend-angle' | 'fib-extension-two-point' | 'fib-speed-resistance-fan' | 'icon-stamp' | 'trend-fib-time' | 'fib-circles' | 'fib-speed-resistance-arcs' | 'fib-wedge' | 'fib-spiral' | 'gann-square' | 'dedekind-tessellation' | 'sonic' | 'supersonic' | 'golden-sonic' | 'golden-supersonic' | 'xabcd-pattern' | 'abcd-pattern' | 'elliott-impulse' | 'elliott-correction' | 'elliott-triangle' | 'elliott-double-combo' | 'elliott-triple-combo' | 'head-shoulders' | 'gartley' | 'bat' | 'butterfly' | 'crab' | 'shark' | 'cypher' | 'anchored-vwap' | 'fixed-range-volume-profile' | 'cursor' | 'magnet';
  /**
   * @unit px
   */
  size?: number;
  /**
   * @control color
   */
  color?: string;
} & { style?: React.CSSProperties }) {
  const d = P[name];
  const line = Math.round((1.3 * 24 * 1000) / size) / 1000;
  return (
    <svg layer-name="Tool glyph" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={line} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>
      {d ? <path d={d} /> : <path d="M4 4h16v16H4z" strokeDasharray="1.5 3.5" />}
    </svg>
  );
}

const P2 = {
  'above-series': 'M3 3h10M8 14V7M5 10l3-3 3 3',
  'account': 'M6 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM3 14a5 4 0 0 1 10 0',
  'autosave': 'M3 8A5 5 0 0 1 12 5M12 2v3H9M13 8A5 5 0 0 1 4 11M4 14v-3h3',
  'axes': 'M3 2v11h11M3 6h2M3 10h2M7 13v-2M11 13v-2',
  'back': 'M2 2h6v5H2zM11 2v12M8 11l3 3 3-3',
  'behind-series': 'M3 13h10M8 2v7M5 6l3 3 3-3',
  'bell': 'M4 11V7a4 4 0 0 1 8 0v4M2 11h12M7 14h2',
  'bell-off': 'M4 11V7a4 4 0 0 1 8 0v4M2 11h12M7 14h2M2 2l12 12',
  'bold': 'M4 2h5a3 3 0 0 1 0 6H4zM4 8h6a3 3 0 0 1 0 6H4z',
  'bracket': 'M2 8h12M4 3h8M4 13h8M8 3v10',
  'brush': 'M14 2 9 7M9 7 7 5M9 7l-2 4-4 2 2-4z',
  'buy': 'M8 3l6 9H2z',
  'calendar': 'M2 4h12v10H2zM2 7h12M6 2v3M10 2v3M5 10h2',
  'camera': 'M2 5h3l1-2h4l1 2h3v8H2zM7 9a1 1 0 0 0 2 0a1 1 0 0 0 -2 0z',
  'capture-grid': 'M2 5 2 2 5 2M11 2 14 2 14 5M14 11 14 14 11 14M5 14 2 14 2 11M6 6h0M10 6h0M6 10h0M10 10h0',
  'chart-area': 'M2 14V10l4-5 3 3 5-6v12z',
  'chart-bar': 'M5 2 5 14M2 5 5 5M5 11 8 11M11 3 11 12M8 9 11 9M11 5 14 5',
  'chart-baseline': 'M2 8h12M2 12 6 4 10 12 14 5',
  'chart-candlestick': 'M5 2 5 5M3 5h4v6H3zM5 11 5 14M12 3 12 13M11 5 11 11M13 5 13 11',
  'chart-column': 'M3 14 3 9M6 14 6 5M9 14 9 8M12 14 12 3',
  'chart-heikin-ashi': 'M3 8h4v6H3zM5 6 5 8M9 4h4v7H9zM11 2 11 4',
  'chart-high-low': 'M4 3 4 11M8 5 8 14M12 2 12 9',
  'chart-histogram': 'M2 8h12M4 8 4 4M7 8 7 2M10 8 10 12M13 8 13 14',
  'chart-hlc-area': 'M2 6 6 4 10 6 14 3V9l-4 3-4-2-4 2z',
  'chart-hollow-candle': 'M5 2 5 4M3 4h4v5H3zM5 9 5 12M11 4 11 7M9 7h4v5H9zM11 12 11 14',
  'chart-kagi': 'M3 13V5h4v6h3V3h3v7',
  'chart-line': 'M2 12 6 6 9 10 14 3',
  'chart-line-break': 'M2 9 6 9 6 14 2 14zM6 4 10 4 10 9 6 9zM10 7 14 7 14 11 10 11z',
  'chart-line-markers': 'M2 10 5 5 10 11 14 4M3 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM8 11a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'chart-point-figure': 'M2 2 6 6M6 2 2 6M2 8 6 12M6 8 2 12M9 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM9 11a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'chart-range-bars': 'M3 9 4 9 4 14 3 14zM7 6 8 6 8 11 7 11zM11 3 12 3 12 8 11 8z',
  'chart-renko': 'M2 10 6 10 6 14 2 14zM6 6 10 6 10 10 6 10zM10 2 14 2 14 6 10 6z',
  'chart-step': 'M2 12h3V8h4v3h3V4h2',
  'chart-volume-candle': 'M4 3 4 13M3 5 3 10M5 5 5 10M8 4h6v7H8zM11 2 11 4M11 11 11 14',
  'check': 'M3 8l4 4 6-8',
  'chevron-down': 'M3 6l5 5 5-5',
  'chevron-left': 'M10 3 5 8l5 5',
  'chevron-right': 'M6 3l5 5-5 5',
  'chevron-up': 'M3 10l5-5 5 5',
  'chevrons-left': 'M8 4 4 8l4 4M12 4 8 8l4 4',
  'chevrons-right': 'M4 4l4 4-4 4M8 4l4 4-4 4',
  'clock': 'M3 8a5 5 0 0 0 10 0a5 5 0 0 0 -10 0zM8 6v2h2',
  'close': 'M3 3l10 10M13 3 3 13',
  'close-position': 'M9 2H2v12h7M6 8h8M11 5l3 3-3 3',
  'compare': 'M2 7 6 3 10 6 14 2M2 14 6 10 10 12 14 8',
  'coordinates': 'M3 2v11h11M10 6h0M3 6h4M10 13v-4',
  'copy': 'M6 6h8v8H6zM10 6V2H2v8h4',
  'crosshair': 'M4 8a4 4 0 0 0 8 0a4 4 0 0 0 -8 0zM8 2 8 4M8 12 8 14M2 8 4 8M12 8 14 8',
  'cursor': 'M4 2v10l3-2 2 4 2-1-2-4h4z',
  'dom-ladder': 'M4 2v12M12 2v12M4 5h8M4 8h8M4 11h8',
  'download': 'M8 2v9M4 7l4 4 4-4M2 14h12',
  'drawing-sync': 'M4 12 12 4M3 12a1 1 0 0 0 2 0a1 1 0 0 0 -2 0zM11 4a1 1 0 0 0 2 0a1 1 0 0 0 -2 0z',
  'duplicate': 'M8 8h6v6H8zM5 2v6M2 5h6',
  'eraser': 'M2 10 8 4l6 6-4 4H6zM5 7l6 6',
  'error': 'M8 2l6 6-6 6-6-6zM8 5v2M8 10h0',
  'eye': 'M2 8c2-3 4-5 6-5s4 2 6 5c-2 3-4 5-6 5s-4-2-6-5zM7 8a1 1 0 0 0 2 0a1 1 0 0 0 -2 0z',
  'eye-off': 'M2 8c2-3 4-5 6-5s4 2 6 5c-2 3-4 5-6 5s-4-2-6-5zM3 3l10 10',
  'fill': 'M8 2l4 6a4 4 0 1 1-8 0z',
  'fit': 'M2 8h12M5 5 2 8l3 3M11 5l3 3-3 3',
  'folder': 'M2 3h4l2 2h6v8H2z',
  'front': 'M2 9h6v5H2zM11 14V2M8 5l3-3 3 3',
  'fullscreen': 'M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4',
  'fullscreen-exit': 'M6 2v4H2M14 6h-4V2M10 14v-4h4M2 10h4v4',
  'globe': 'M2 8a6 6 0 0 0 12 0a6 6 0 0 0 -12 0zM8 2a3 6 0 0 0 0 12a3 6 0 0 0 0-12M2 8h12',
  'grid': 'M2 2h12v12H2zM2 8h12M8 2v12',
  'grip': 'M6 4h0M10 4h0M6 8h0M10 8h0M6 12h0M10 12h0',
  'indicators': 'M4 14V5a2 2 0 0 1 2-2h1M2 7h4M9 8l5 6M14 8l-5 6',
  'info': 'M2 8a6 6 0 0 0 12 0a6 6 0 0 0 -12 0zM8 5h0M8 8v3',
  'italic': 'M7 2h6M3 14h6M10 2 6 14',
  'keyboard': 'M2 3h12v10H2zM5 6h0M8 6h0M11 6h0M5 10h6',
  'layout': 'M2 2 6 2 6 14 2 14zM10 2 14 2 14 6 10 6zM10 10 14 10 14 14 10 14z',
  'legend': 'M2 4h8M2 8h12M2 12h9',
  'line-dashed': 'M3 8h2M11 8h2',
  'line-dotted': 'M2 8h0M6 8h0M10 8h0M14 8h0',
  'line-mixed': 'M2 5h12M3 11h2M11 11h2',
  'link': 'M6 5H5a3 3 0 0 0 0 6h1M10 5h1a3 3 0 0 1 0 6h-1M6 8h4',
  'link-group': 'M2 3h4v10H2zM10 3h4v10h-4zM6 8h4',
  'lock': 'M3 8h10v6H3zM5 8V6a3 3 0 0 1 6 0v2',
  'magnet': 'M4 5v3a4 4 0 0 0 8 0V5M3 2h2v2H3zM11 2h2v2h-2z',
  'market-closed': 'M8 2A4 4 0 1 0 12 6 4 4 0 0 1 8 2zM2 13h12',
  'market-holiday': 'M2 4h12v10H2zM6 2v3M10 2v3M6 8l4 4M10 8l-4 4',
  'market-open': 'M6 8a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM8 2 8 3M2 8 3 8M13 8 14 8M3 3 4 4M13 3 12 4M2 13h12',
  'market-post': 'M2 13h12M6 13a2 2 0 0 1 4 0M8 3v5M5 5l3 3 3-3',
  'market-pre': 'M2 13h12M5 13a3 3 0 0 1 6 0M8 7V2M5 5l3-3 3 3',
  'maximize': 'M10 6 14 2M11 2h3v3M6 10 2 14M2 11v3h3',
  'measure': 'M2 5h12v6H2zM5 5v3M8 5v2M11 5v3',
  'minus': 'M2 8h12',
  'moon': 'M12 11A5 5 0 1 1 5 4a7 7 0 0 0 7 7z',
  'more': 'M8 3h0M8 8h0M8 13h0',
  'news': 'M4 12V3h10v10H3a1 1 0 0 1-1-1V6h2M7 6h4M7 9h4',
  'palette': 'M8 14A6 6 0 1 1 14 8L10 10zM5 8h0M7 5h0M10 5h0',
  'panels': 'M2 3h12v10H2zM2 8h12M7 3v10',
  'paste': 'M3 3h10v11H3zM6 2h4v2H6zM6 8h4M6 11h4',
  'pause': 'M4 3h1v10H4zM11 3h1v10h-1z',
  'pin': 'M5 2h6M6 2v5l-2 3h8l-2-3V2M8 10v4',
  'pin-filled': 'M5 2h6M6 2h4v5l2 3H4l2-3zM8 10v4',
  'play': 'M5 3v10l8-5z',
  'plus': 'M8 2v12M2 8h12',
  'recent': 'M6 12A5 5 0 1 0 4 8M6 6 4 8 2 6M9 6v2h2',
  'record': 'M4 8a4 4 0 0 0 8 0a4 4 0 0 0 -8 0z',
  'redo': 'M13 6H6a4 4 0 0 0 0 8h4M10 3l3 3-3 3',
  'refresh': 'M10 12A5 5 0 1 1 12 8M10 6l2 2 2-2',
  'rename': 'M9 5H2v6h7M12 3v10M10 3h4M10 13h4',
  'replay': 'M8 3v10L2 8zM14 3v10L8 8z',
  'restore': 'M13 3 9 7M12 7H9V4M3 13l4-4M4 9h3v3',
  'reverse': 'M5 13V3M2 6l3-3 3 3M11 3v10M8 10l3 3 3-3',
  'save': 'M2 2h9l3 3v9H2zM5 2v4h5V2M5 14v-4h6v4',
  'save-as': 'M9 14H2V2h9l3 3v4M12 10v4M10 12h4',
  'scale-auto': 'M8 2v12M5 5l3-3 3 3M5 11l3 3 3-3',
  'scale-log': 'M2 2v12h12M4 12C8 11 11 8 13 3',
  'scale-percent': 'M13 3 3 13M2 4a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM10 12a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'search': 'M7 2a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 11l3 3',
  'sell': 'M8 13 2 4h12z',
  'settings': 'M2 5h12M2 11h12M3 5a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM9 11a2 2 0 0 0 4 0a2 2 0 0 0 -4 0z',
  'star': 'M8 2l2 4h4l-3 3 1 5-4-3-4 3 1-5-3-3h4z',
  'star-filled': 'M8 2l4 12-10-8h12L4 14z',
  'step-back': 'M13 3v10L7 8zM4 3v10',
  'step-forward': 'M3 3v10l6-5zM12 3v10',
  'stop': 'M4 4h8v8H4z',
  'sun': 'M6 8a2 2 0 0 0 4 0a2 2 0 0 0 -4 0zM8 2 8 3M8 13 8 14M2 8 3 8M13 8 14 8M3 3 4 4M12 12 13 13M13 3 12 4M3 13 4 12',
  'swap': 'M2 5h11M10 2l3 3-3 3M14 11H3M6 8l-3 3 3 3',
  'template': 'M2 2h12v4H2zM2 9h5v5H2zM10 9h4M10 12h4',
  'text': 'M3 5V3h10v2M8 3v10M6 13h4',
  'time-range': 'M3 4v8M13 4v8M3 8h10',
  'trading': 'M2 11l4-4 3 2 5-5M11 4h3v3M2 14h12',
  'trash': 'M2 4h12M6 4V2h4v2M3 4l1 10h8l1-10',
  'undo': 'M3 6h7a4 4 0 0 1 0 8H6M6 3 3 6l3 3',
  'unlink': 'M6 5H5a3 3 0 0 0 0 6h1M10 5h1a3 3 0 0 1 0 6h-1M8 2v1M8 13v1',
  'unlock': 'M3 8h10v6H3zM8 8V5a3 3 0 0 0-6 0',
  'warning': 'M8 2l6 12H2zM8 7v1M8 11h0',
  'watchlist': 'M3 4h0M3 8h0M3 12h0M6 4h8M6 8h8M6 12h8',
};
const SOLID = { 'star-filled': true, 'pin-filled': true };

// A dot in the source data is a zero-length stroke ("M8 3h0"), which relies
// on a round cap to show. Paper draws those almost invisibly, so every dot is
// drawn as a filled circle 2.6 CSS px across at any size (the weight of the
// lucide dot at 16px), so "more" reads as heavily as "plus".
function dotsOf(d) {
  const out = [];
  const re = /M(-?[\d.]+)[ ,](-?[\d.]+)h0/g;
  let m = re.exec(d);
  while (m) {
    out.push([Number(m[1]), Number(m[2])]);
    m = re.exec(d);
  }
  return out;
}

function Glyph({
  name = 'indicators',
  size = 16,
  color = 'var(--color-dark-text)', style,
}: {
  name?: 'above-series' | 'account' | 'autosave' | 'axes' | 'back' | 'behind-series' | 'bell' | 'bell-off' | 'bold' | 'bracket' | 'brush' | 'buy' | 'calendar' | 'camera' | 'capture-grid' | 'chart-area' | 'chart-bar' | 'chart-baseline' | 'chart-candlestick' | 'chart-column' | 'chart-heikin-ashi' | 'chart-high-low' | 'chart-histogram' | 'chart-hlc-area' | 'chart-hollow-candle' | 'chart-kagi' | 'chart-line' | 'chart-line-break' | 'chart-line-markers' | 'chart-point-figure' | 'chart-range-bars' | 'chart-renko' | 'chart-step' | 'chart-volume-candle' | 'check' | 'chevron-down' | 'chevron-left' | 'chevron-right' | 'chevron-up' | 'chevrons-left' | 'chevrons-right' | 'clock' | 'close' | 'close-position' | 'compare' | 'coordinates' | 'copy' | 'crosshair' | 'cursor' | 'dom-ladder' | 'download' | 'drawing-sync' | 'duplicate' | 'eraser' | 'error' | 'eye' | 'eye-off' | 'fill' | 'fit' | 'folder' | 'front' | 'fullscreen' | 'fullscreen-exit' | 'globe' | 'grid' | 'grip' | 'indicators' | 'info' | 'italic' | 'keyboard' | 'layout' | 'legend' | 'line-dashed' | 'line-dotted' | 'line-mixed' | 'link' | 'link-group' | 'lock' | 'magnet' | 'market-closed' | 'market-holiday' | 'market-open' | 'market-post' | 'market-pre' | 'maximize' | 'measure' | 'minus' | 'moon' | 'more' | 'news' | 'palette' | 'panels' | 'paste' | 'pause' | 'pin' | 'pin-filled' | 'play' | 'plus' | 'recent' | 'record' | 'redo' | 'refresh' | 'rename' | 'replay' | 'restore' | 'reverse' | 'save' | 'save-as' | 'scale-auto' | 'scale-log' | 'scale-percent' | 'search' | 'sell' | 'settings' | 'star' | 'star-filled' | 'step-back' | 'step-forward' | 'stop' | 'sun' | 'swap' | 'template' | 'text' | 'time-range' | 'trading' | 'trash' | 'undo' | 'unlink' | 'unlock' | 'warning' | 'watchlist';
  /**
   * @unit px
   */
  size?: number;
  /**
   * @control color
   */
  color?: string;
} & { style?: React.CSSProperties }) {
  const d = P2[name];
  const line = Math.round((1.3 * 16 * 1000) / size) / 1000;
  const dots = d ? dotsOf(d) : [];
  const rest = d ? d.replace(/M(-?[\d.]+)[ ,](-?[\d.]+)h0/g, '') : '';
  const r = Math.round((1.3 * 16 * 1000) / size) / 1000;
  return (
    <svg layer-name="Glyph" width={size} height={size} viewBox="0 0 16 16" fill="none" stroke={color} strokeWidth={line} strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, ...style }}>
      {d ? (rest !== '' ? <path d={rest} fill={SOLID[name] ? color : 'none'} /> : null) : <path d="M3 3h10v10H3z" strokeDasharray="1 2.5" />}
      {dots.map((p, i) => (
        <circle key={i} layer-name="Dot" cx={p[0]} cy={p[1]} r={r} fill={color} stroke="none" />
      ))}
    </svg>
  );
}

const T = {
  dark: { overlay: 'var(--color-dark-overlay)', pressed: 'var(--color-dark-pressed)', line: 'var(--color-dark-line)', text: 'var(--color-dark-text)', text2: 'var(--color-dark-text-2)', text3: 'var(--color-dark-text-3)', accent: 'var(--color-dark-accent)', accentSoft: 'var(--color-dark-accent-soft)', loss: 'var(--color-dark-loss)', lossSoft: 'var(--color-dark-loss-soft)', shadow: '0 16px 40px rgba(0, 0, 0, 0.6)' },
  light: { overlay: 'var(--color-light-overlay)', pressed: 'var(--color-light-pressed)', line: 'var(--color-light-line)', text: 'var(--color-light-text)', text2: 'var(--color-light-text-2)', text3: 'var(--color-light-text-3)', accent: 'var(--color-light-accent)', accentSoft: 'var(--color-light-accent-soft)', loss: 'var(--color-light-loss)', lossSoft: 'var(--color-light-loss-soft)', shadow: '0 16px 40px rgba(15, 15, 15, 0.14)' },
  analyzer: { overlay: 'var(--color-analyzer-overlay)', pressed: 'var(--color-analyzer-pressed)', line: 'var(--color-analyzer-line)', text: 'var(--color-analyzer-text)', text2: 'var(--color-analyzer-text-2)', text3: 'var(--color-analyzer-text-3)', accent: 'var(--color-analyzer-accent)', accentSoft: 'var(--color-analyzer-accent-soft)', loss: 'var(--color-analyzer-loss)', lossSoft: 'var(--color-analyzer-loss-soft)', shadow: '0 16px 40px rgba(0, 10, 16, 0.6)' },
};

const NAMES = {"trend-line":"Trend Line","ray":"Ray","extended-line":"Extended Line","arrow":"Arrow","horizontal-line":"Horizontal Line","horizontal-ray":"Horizontal Ray","vertical-line":"Vertical Line","cross-line":"Cross Line","rectangle":"Rectangle","ellipse":"Ellipse","parallel-channel":"Parallel Channel","fib-retracement":"Fib Retracement","fib-extension":"Fib Extension","long-position":"Long Position","short-position":"Short Position","forecast":"Forecast","measure":"Measure","price-range":"Price Range","date-range":"Date Range","circle":"Circle","triangle":"Triangle","polyline":"Polyline","arc":"Arc","curve":"Curve","rotated-rectangle":"Rotated Rectangle","double-curve":"Double Curve","arrow-up":"Arrow Up","arrow-down":"Arrow Down","highlighter":"Highlighter","brush":"Brush","fib-channel":"Fib Channel","fib-time-zone":"Fib Time Zone","fib-fan":"Fib Fan","gann-fan":"Gann Fan","gann-box":"Gann Box","cyclic-lines":"Cyclic Lines","time-cycles":"Time Cycles","sine-line":"Sine Line","text":"Text","path":"Path","price-label":"Price Label","callout":"Callout","flag-mark":"Flag Mark","note":"Note","balloon":"Balloon","comment":"Comment","signpost":"Signpost","price-note":"Price Note","table":"Table","arrow-left":"Arrow Left","arrow-right":"Arrow Right","disjoint-channel":"Disjoint Channel","flat-top-bottom":"Flat Top/Bottom","regression-channel":"Regression Channel","pitchfork":"Pitchfork","schiff-pitchfork":"Schiff Pitchfork","modified-schiff-pitchfork":"Modified Schiff Pitchfork","inside-pitchfork":"Inside Pitchfork","info-line":"Info Line","trend-angle":"Trend Angle","fib-extension-two-point":"Fib Extension (Two Point)","fib-speed-resistance-fan":"Fib Speed Resistance Fan","icon-stamp":"Icon Stamp","trend-fib-time":"Trend Fib Time","fib-circles":"Fib Circles","fib-speed-resistance-arcs":"Fib Speed Resistance Arcs","fib-wedge":"Fib Wedge","fib-spiral":"Fib Spiral","gann-square":"Gann Square","dedekind-tessellation":"Dedekind Tessellation","sonic":"Sonic","supersonic":"Supersonic","golden-sonic":"Golden Sonic","golden-supersonic":"Golden Supersonic","xabcd-pattern":"XABCD Pattern","abcd-pattern":"ABCD Pattern","elliott-impulse":"Elliott Impulse","elliott-correction":"Elliott Correction","elliott-triangle":"Elliott Triangle","elliott-double-combo":"Elliott Double Combo","elliott-triple-combo":"Elliott Triple Combo","head-shoulders":"Head and Shoulders","gartley":"Gartley","bat":"Bat","butterfly":"Butterfly","crab":"Crab","shark":"Shark","cypher":"Cypher","anchored-vwap":"Anchored VWAP","fixed-range-volume-profile":"Fixed Range Volume Profile"};

const GROUPS = {
  lines: [['Lines', ['trend-line', 'ray', 'extended-line', 'arrow', 'info-line', 'trend-angle']], ['Horizontal and vertical', ['horizontal-line', 'horizontal-ray', 'vertical-line', 'cross-line']]],
  channels: [['Channels', ['parallel-channel', 'fib-channel', 'disjoint-channel', 'flat-top-bottom', 'regression-channel']], ['Pitchforks', ['pitchfork', 'schiff-pitchfork', 'modified-schiff-pitchfork', 'inside-pitchfork']]],
  fib: [['Fibonacci', ['fib-retracement', 'fib-extension', 'fib-time-zone', 'fib-fan', 'fib-extension-two-point', 'fib-speed-resistance-fan', 'trend-fib-time', 'fib-circles', 'fib-speed-resistance-arcs', 'fib-wedge', 'fib-spiral']], ['Gann', ['gann-fan', 'gann-box', 'gann-square']]],
  shapes: [['Shapes', ['rectangle', 'rotated-rectangle', 'ellipse', 'circle', 'triangle']], ['Paths', ['path', 'polyline', 'arc', 'curve', 'double-curve']]],
  cycles: [['', ['cyclic-lines', 'time-cycles', 'sine-line']]],
  patterns: [['Patterns', ['xabcd-pattern', 'abcd-pattern', 'head-shoulders']], ['Elliott waves', ['elliott-impulse', 'elliott-correction', 'elliott-triangle', 'elliott-double-combo', 'elliott-triple-combo']], ['Harmonic patterns', ['gartley', 'bat', 'butterfly', 'crab', 'shark', 'cypher']]],
  geometry: [['', ['dedekind-tessellation', 'sonic', 'supersonic', 'golden-sonic', 'golden-supersonic']]],
  positions: [['', ['long-position', 'short-position', 'forecast']]],
  volume: [['', ['anchored-vwap', 'fixed-range-volume-profile']]],
  measure: [['', ['price-range', 'date-range', 'measure']]],
  marks: [['Text and notes', ['text', 'price-label', 'callout', 'note', 'balloon', 'comment', 'price-note', 'signpost', 'table']], ['Marks', ['flag-mark', 'icon-stamp']], ['Arrows', ['arrow-up', 'arrow-down', 'arrow-left', 'arrow-right']], ['Brushes', ['brush', 'highlighter']]],
};
const CHORDS = { 'trend-line': 'Alt + T', 'horizontal-line': 'Alt + H', 'vertical-line': 'Alt + V' };

export default function DrawingFlyout({
  theme = 'dark',
  group = 'lines',
  selected = 'trend-line',
  hover = '',
  selection = true,
  drawings = 4,
  modKey = 'Ctrl', style,
}: {
  theme?: 'dark' | 'light' | 'analyzer';
  /** Which rail button's list. A tool group shows section heads, glyph, name and key chord; cursor is the Cursor and Eraser flyout (240 wide); actions is the Drawing actions flyout of the trash button (256 wide). */
  group?: 'lines' | 'channels' | 'fib' | 'shapes' | 'cycles' | 'patterns' | 'geometry' | 'positions' | 'volume' | 'measure' | 'marks' | 'cursor' | 'actions';
  /** Tool id of the tool in hand (drawTools.tsx ids). In the cursor flyout: cursor or eraser. Empty for none. */
  selected?: string;
  /** Row under the pointer: a tool id, or in the cursor and actions flyouts cursor, eraser, hide, lock, delete, select-all, remove-all. Every row hovers on the same neutral ground; Remove all drawings keeps its loss text and glyph on hover (DrawingRail.tsx ROW, text-destructive), it is never tinted loss. */
  hover?: string;
  /** Drawings are selected: the actions flyout leads with Hide selected, Lock selected and Delete selected. */
  selection?: boolean;
  /** Drawings on the chart: the n in Select all drawings (n) and Remove all drawings (n). 0 disables both. */
  drawings?: number;
  /** The modifier the eraser note names. */
  modKey?: 'Ctrl' | 'Cmd';
} & { style?: React.CSSProperties }) {
  const c = T[theme];
  const cursor = group === 'cursor';
  const actions = group === 'actions';
  const tools = !cursor && !actions;
  const width = cursor ? 240 : actions ? 256 : 244;
  const none = drawings === 0;
  const withSelection = selection && !none;
  const actionRow = (id, text, icon, opts) => {
    const o = opts || {};
    const on = o.on === true;
    const bad = o.destructive === true;
    const fg = on ? c.accent : bad ? c.loss : c.text;
    const ic = on ? c.accent : bad ? c.loss : c.text2;
    const bg = on ? c.accentSoft : id === hover && !o.disabled ? c.pressed : 'transparent';
    return (
      <div key={id} layer-name={text + (on ? ', on' : '') + (o.disabled ? ', disabled' : '')} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 32, padding: '0 8px 0 6px', borderRadius: 4, background: bg, opacity: o.disabled ? 0.5 : 1 }}>
        <div layer-name="Glyph box" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, flexShrink: 0 }}>
          {icon === 'tool-cursor' ? <ToolGlyph name="cursor" size={20} color={ic} /> : <Glyph name={icon} size={16} color={ic} />}
        </div>
        <div layer-name="Name" style={{ flex: 1, minWidth: 0, fontSize: 14, lineHeight: '20px', color: fg, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{text}</div>
        {o.chord ? <div layer-name="Key chord" style={{ flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: on ? c.accent : c.text3, whiteSpace: 'nowrap' }}>{o.chord}</div> : null}
      </div>
    );
  };
  return (
    <div layer-name={cursor ? 'Cursor flyout' : actions ? 'Drawing actions flyout' : 'Drawing flyout'} style={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', flexShrink: 0, width, padding: 3, background: c.overlay, border: '1px solid ' + c.line, borderRadius: 8, boxShadow: c.shadow, fontFamily: 'var(--font-sans)', ...style }}>
      {cursor && actionRow('cursor', 'Cursor', 'tool-cursor', { on: selected === 'cursor', chord: 'Esc' })}
      {cursor && actionRow('eraser', 'Eraser', 'eraser', { on: selected === 'eraser' })}
      {cursor && <div layer-name="Note" style={{ padding: '6px 8px 8px', fontSize: 12, lineHeight: '16px', color: c.text3 }}>{'Click a drawing, or drag across several, to delete them. ' + modKey + ' + Z brings them back.'}</div>}
      {actions && withSelection && actionRow('hide', 'Hide selected', 'eye-off')}
      {actions && withSelection && actionRow('lock', 'Lock selected', 'lock')}
      {actions && withSelection && actionRow('delete', 'Delete selected', 'trash', { chord: 'Del' })}
      {actions && withSelection && (
        <div layer-name="Separator" style={{ display: 'flex', padding: '4px 0' }}>
          <div style={{ flex: 1, height: 1, background: c.line }} />
        </div>
      )}
      {actions && actionRow('select-all', 'Select all drawings (' + drawings + ')', 'cursor', { disabled: none })}
      {actions && actionRow('remove-all', 'Remove all drawings (' + drawings + ')', 'trash', { destructive: true, disabled: none })}
      {tools && GROUPS[group].map((s, si) => (
        <div key={si} layer-name={s[0] ? 'Section, ' + s[0] : 'Section'} style={{ display: 'flex', flexDirection: 'column', paddingTop: si > 0 ? 4 : 0 }}>
          {s[0] ? <div layer-name="Section head" style={{ display: 'flex', alignItems: 'center', height: 28, padding: '0 8px', fontSize: 12, lineHeight: '16px', fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase', fontStretch: '90%', color: c.text3, whiteSpace: 'nowrap' }}>{s[0]}</div> : null}
          {s[1].map((id) => {
            const on = id === selected;
            return (
              <div key={id} layer-name={on ? 'Tool row, in hand' : 'Tool row'} style={{ display: 'flex', alignItems: 'center', gap: 8, height: 32, padding: '0 8px 0 6px', borderRadius: 4, background: on ? c.accentSoft : id === hover ? c.pressed : 'transparent' }}>
                <ToolGlyph name={id} size={20} color={on ? c.accent : c.text2} />
                <div layer-name="Name" style={{ flex: 1, minWidth: 0, fontSize: 14, lineHeight: '20px', color: on ? c.accent : c.text, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{NAMES[id]}</div>
                {CHORDS[id] ? <div layer-name="Key chord" style={{ flexShrink: 0, fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: '16px', color: on ? c.accent : c.text3, whiteSpace: 'nowrap' }}>{CHORDS[id]}</div> : null}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
