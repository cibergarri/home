(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,90817,t=>{"use strict";var e=t.i(97053);t.i(61178);var o=t.i(70165),o=o,n=t.i(54048),n=n;let i=e.U.div.withConfig({displayName:"style__ControlsContainer",componentId:"sc-5108faa2-0"})`
  display: flex;
  align-items: center;
  gap: 4px;
  @media (min-width: 768px) {
    gap: 12px;
  }
`,r=e.U.button.withConfig({displayName:"style__IconButton",componentId:"sc-5108faa2-1"})`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: transparent;
  color: var(--c-primary);
  cursor: pointer;
  /* Like the social icons: quick to colour and grow on hover, slow to settle back. */
  transition: all 2s;
  &:hover {
    transition: all 0.3s;
    transform: scale(1.2);
    color: var(--c-secondary);
  }
  &:focus-visible {
    outline: 2px solid var(--c-accent);
    outline-offset: 2px;
  }
`,s=(0,e.U)(o.f).attrs({height:"20px",width:"20px"}).withConfig({displayName:"style__StyledSunIcon",componentId:"sc-5108faa2-2"})`
  fill: currentColor;
`,a=(0,e.U)(n.f).attrs({height:"20px",width:"20px"}).withConfig({displayName:"style__StyledMoonIcon",componentId:"sc-5108faa2-3"})`
  fill: currentColor;
`,l=e.U.button.withConfig({displayName:"style__LanguageSwitch",componentId:"sc-5108faa2-4"})`
  display: inline-flex;
  align-items: center;
  margin: 0;
  padding: 2px;
  border: 1px solid var(--c-line);
  border-radius: 999px;
  background: transparent;
  font: inherit;
  cursor: pointer;
  /* The whole switch reacts to hover, like the other controls in the bar. */
  transition: all 2s;
  &:hover {
    transition: all 0.3s;
    transform: scale(1.2);
    border-color: var(--c-secondary);
  }
  &:focus-visible {
    outline: 2px solid var(--c-accent);
    outline-offset: 2px;
  }
`,c=e.U.span.withConfig({displayName:"style__LanguageOption",componentId:"sc-5108faa2-5"})`
  border-radius: 999px;
  padding: 5px 8px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1;
  color: ${t=>t.$selected?"var(--c-background)":"var(--c-primary)"};
  background: ${t=>t.$selected?"var(--c-primary)":"transparent"};
  transition: background-color 2s, color 2s;
  ${l}:hover & {
    transition: background-color 0.3s, color 0.3s;
    ${t=>t.$selected?"background: var(--c-secondary);":"color: var(--c-secondary);"}
  }
`;t.s(["C",0,i,"_",0,r,"J",0,c,"z",0,l,"e",0,a,"p",0,s],90817)},61178,28686,92921,60023,54048,70165,85521,t=>{"use strict";var e=t.i(43476);t.i(71645),t.s(["f",0,function(t){return(0,e.jsxs)("svg",{viewBox:"0 0 980 980",...t,children:[(0,e.jsx)("circle",{cx:490,cy:490,r:440,fill:"none",stroke:"#000",strokeWidth:100}),(0,e.jsx)("path",{d:"M219 428h131a150 150 0 110 125H219a275 275 0 100-125z"})]})}],28686),t.s(["f",0,function(t){return(0,e.jsx)("svg",{viewBox:"0 0 534 526",...t,children:(0,e.jsx)("path",{d:"M417.221 3.47c-56.509.053-105.7 35.891-139.78 77.469l-39.574 48.283c-.22-6.97-.657-14.571-2-19.363-13.99-49.92-67-86.04-118.69-82.8-38.484 2.4-79.87 19.95-101.08 53.2-23.894 37.46-10.563 85.62 7.609 123.02 34.091 70.179 96.408 119.46 142.6 180.72 28.401 37.662 37.761 84.718 52.678 128.44-.824 12.896 10.965 13.298 6.5 2.07-1.532-21.48 6.07-42.802 12.807-63.047 15.416-46.332 44.051-87.495 81.812-118.5 53.661-44.058 121.05-69.379 168.51-121.26 36.683-40.108 57.984-103.94 27.879-152.12-22.572-36.125-63.911-56.144-99.268-56.11z"})})}],92921),t.s(["f",0,function(t){return(0,e.jsxs)("svg",{viewBox:"0 0 630 630",...t,children:[(0,e.jsx)("path",{fill:"#f7df1e",d:"M0 0h630v630H0z"}),(0,e.jsx)("path",{d:"M423.2 492.19c12.69 20.72 29.2 35.95 58.4 35.95 24.53 0 40.2-12.26 40.2-29.2 0-20.3-16.1-27.49-43.1-39.3l-14.8-6.35c-42.72-18.2-71.1-41-71.1-89.2 0-44.4 33.83-78.2 86.7-78.2 37.64 0 64.7 13.1 84.2 47.4l-46.1 29.6c-10.15-18.2-21.1-25.37-38.1-25.37-17.34 0-28.33 11-28.33 25.37 0 17.76 11 24.95 36.4 35.95l14.8 6.34c50.3 21.57 78.7 43.56 78.7 93 0 53.3-41.87 82.5-98.1 82.5-54.98 0-90.5-26.2-107.88-60.54zm-209.13 5.13c9.3 16.5 17.76 30.45 38.1 30.45 19.45 0 31.72-7.61 31.72-37.2v-201.3h59.2v202.1c0 61.3-35.94 89.2-88.4 89.2-47.4 0-74.85-24.53-88.81-54.075z"})]})}],60023),t.s(["f",0,function(t){return(0,e.jsx)("svg",{width:20,height:20,viewBox:"0 0 20 20",...t,children:(0,e.jsx)("path",{d:"M17.39 15.14A7.33 7.33 0 0111.75 1.6c.23-.11.56-.23.79-.34a8.19 8.19 0 00-5.41.45 9 9 0 107 16.58 8.42 8.42 0 004.29-3.84 5.3 5.3 0 01-1.03.69z"})})}],54048),t.s(["f",0,function(t){return(0,e.jsx)("svg",{viewBox:"0 0 512 512",...t,children:(0,e.jsx)("path",{d:"M377.139 259.492c0 66.637-54.02 120.658-120.658 120.658-66.637 0-120.658-54.021-120.658-120.658s54.02-120.658 120.658-120.658c66.637 0 120.658 54.02 120.658 120.658zM228.352 100.669l30.27-77.906 25.979 77.906zM228.352 411.341l30.27 77.895 25.979-77.895zM100.659 287.601l-77.895-30.29 77.895-25.959zM411.361 287.601l77.875-30.29-77.875-25.959zM126.597 165.703L92.938 89.231l73.442 36.7zM346.276 385.423l76.524 33.639-36.741-73.442zM168.499 388.199l-76.493 33.639 36.72-73.442zM388.199 168.499l33.618-76.513-73.4 36.751z"})})}],70165),t.s(["f",0,t=>(0,e.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",...t,children:(0,e.jsx)("path",{d:"m4.714 15.956 4.718-2.648.079-.23-.08-.128h-.23l-.79-.048-2.695-.073-2.337-.097-2.265-.122-.57-.121-.535-.704.055-.353.48-.321.685.06 1.518.104 2.277.157 1.651.098 2.447.255h.389l.054-.158-.133-.097-.103-.098-2.356-1.596-2.55-1.688-1.336-.972-.722-.491L2 6.223l-.158-1.008.656-.722.88.06.224.061.893.686 1.906 1.476 2.49 1.833.364.304.146-.104.018-.072-.164-.274-1.354-2.446-1.445-2.49-.644-1.032-.17-.619a3 3 0 0 1-.103-.729L6.287.133 6.7 0l.995.134.42.364.619 1.415L9.735 4.14l1.555 3.03.455.898.243.832.09.255h.159V9.01l.127-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.583.28.48.685-.067.444-.286 1.851-.558 2.903-.365 1.942h.213l.243-.242.983-1.306 1.652-2.064.728-.82.85-.904.547-.431h1.032l.759 1.129-.34 1.166-1.063 1.347-.88 1.142-1.263 1.7-.79 1.36.074.11.188-.02 2.853-.606 1.542-.28 1.84-.315.832.388.09.395-.327.807-1.967.486-2.307.462-3.436.813-.043.03.049.061 1.548.146.662.036h1.62l3.018.225.79.522.473.638-.08.485-1.213.62-1.64-.389-3.825-.91-1.31-.329h-.183v.11l1.093 1.068 2.003 1.81 2.508 2.33.127.578-.321.455-.34-.049-2.204-1.657-.85-.747-1.925-1.62h-.127v.17l.443.649 2.343 3.521.122 1.08-.17.353-.607.213-.668-.122-1.372-1.924-1.415-2.168-1.141-1.943-.14.08-.674 7.254-.316.37-.728.28-.607-.461-.322-.747.322-1.476.388-1.924.316-1.53.285-1.9.17-.632-.012-.042-.14.018-1.432 1.967-2.18 2.945-1.724 1.845-.413.164-.716-.37.066-.662.401-.589 2.386-3.036 1.439-1.882.929-1.086-.006-.158h-.055L4.138 18.56l-1.13.146-.485-.456.06-.746.231-.243 1.907-1.312Z"})})],85521),t.s([],61178)}]);