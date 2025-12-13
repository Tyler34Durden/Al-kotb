import svgPaths from "./svg-uxpem5hjef";

function HomePage() {
  return (
    <div className="absolute h-[31.988px] left-[48px] top-[84px] w-[896px]" data-name="HomePage">
      <p className="absolute font-['Cairo:Medium',_sans-serif] font-medium leading-[32px] left-[448.1px] not-italic text-[#303030] text-[24px] text-center text-nowrap top-[-0.4px] translate-x-[-50%] whitespace-pre" dir="auto">
        نقدم حلولاً شاملة ومتكاملة تلبي احتياجات جميع القطاعات الصناعية والتجارية
      </p>
    </div>
  );
}

function Text() {
  return <div className="absolute bg-amber-500 h-[4px] left-[432px] top-[64px] w-[128px]" data-name="Text" />;
}

function HomePage1() {
  return (
    <div className="absolute h-[60px] left-0 top-0 w-[992px]" data-name="HomePage">
      <p className="absolute font-['Cairo:Black',_sans-serif] font-black leading-[60px] left-[496.15px] not-italic text-[#303030] text-[60px] text-center text-nowrap top-[-0.4px] translate-x-[-50%] whitespace-pre" dir="auto">
        خدماتنا المتميزة
      </p>
      <Text />
    </div>
  );
}

function Container() {
  return (
    <div className="h-[115.988px] relative shrink-0 w-full" data-name="Container">
      <HomePage />
      <HomePage1 />
    </div>
  );
}

function HomePage2() {
  return <div className="absolute bg-amber-500 h-[8px] left-[152px] top-0 w-0" data-name="HomePage" />;
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Icon">
          <path d={svgPaths.p1a298880} id="Vector" stroke="var(--stroke-0, #F59E0B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
          <path d={svgPaths.p3573b4c0} id="Vector_2" stroke="var(--stroke-0, #F59E0B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute bg-[#f6f6f6] box-border content-stretch flex items-center justify-center left-[112px] p-px rounded-[2.68435e+07px] size-[80px] top-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-amber-500 border-solid inset-0 pointer-events-none rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
      <Icon />
    </div>
  );
}

function HomePage3() {
  return (
    <div className="absolute h-[31.988px] left-[40px] top-[152px] w-[224px]" data-name="HomePage">
      <p className="absolute font-['Cairo:Bold',_sans-serif] font-bold leading-[32px] left-[112.5px] not-italic text-[24px] text-amber-500 text-center text-nowrap top-[-0.4px] translate-x-[-50%] whitespace-pre" dir="auto">
        الصيانة والدعم
      </p>
    </div>
  );
}

function HomePage4() {
  return (
    <div className="absolute h-[87.75px] left-[40px] top-[207.99px] w-[224px]" data-name="HomePage">
      <p className="absolute font-['Cairo:Regular',_sans-serif] font-normal leading-[29.25px] left-[112.04px] not-italic text-[#303030] text-[18px] text-center top-[0.6px] translate-x-[-50%] w-[223px]" dir="auto">
        صيانة دورية وطارئة، قطع غيار أصلية، وعقود صيانة شاملة مع فريق فني متخصص
      </p>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-white h-[36px] left-[78.85px] rounded-[6px] top-[356.74px] w-[146.288px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[1.6px] border-amber-500 border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="absolute font-['Cairo:Bold',_sans-serif] font-bold leading-[28px] left-[25.6px] not-italic text-[18px] text-amber-500 text-nowrap top-[3.8px] whitespace-pre" dir="auto">
        تفاصيل أكثر
      </p>
    </div>
  );
}

function CardContent() {
  return (
    <div className="absolute h-[417px] left-[-0.2px] top-[0.41px] w-[304px]" data-name="CardContent">
      <Container1 />
      <HomePage3 />
      <HomePage4 />
      <Button />
    </div>
  );
}

function Card() {
  return (
    <div className="[grid-area:1_/_1] bg-[rgba(255,255,255,0.8)] relative rounded-[12px] shrink-0" data-name="Card">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <HomePage2 />
        <CardContent />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function HomePage5() {
  return <div className="absolute h-[8px] left-[152px] top-0 w-0" data-name="HomePage" />;
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g id="Icon">
          <path d={svgPaths.pb3cc680} id="Vector" stroke="var(--stroke-0, #13499D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
          <path d="M20 36.6667V20" id="Vector_2" stroke="var(--stroke-0, #13499D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
          <path d={svgPaths.p1a5a0b80} id="Vector_3" stroke="var(--stroke-0, #13499D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
          <path d="M12.5 7.1167L27.5 15.7" id="Vector_4" stroke="var(--stroke-0, #13499D)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.33333" />
        </g>
      </svg>
    </div>
  );
}

function Container2() {
  return (
    <div className="absolute bg-[#f6f6f6] box-border content-stretch flex items-center justify-center left-[112px] p-px rounded-[2.68435e+07px] size-[80px] top-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#13499d] border-solid inset-0 pointer-events-none rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
      <Icon1 />
    </div>
  );
}

function HomePage6() {
  return (
    <div className="absolute h-[31.988px] left-[40px] top-[152px] w-[224px]" data-name="HomePage">
      <p className="absolute font-['Cairo:Bold',_sans-serif] font-bold leading-[32px] left-[112.1px] not-italic text-[#13499d] text-[24px] text-center text-nowrap top-[-0.4px] translate-x-[-50%] whitespace-pre" dir="auto">
        أنظمة التخزين
      </p>
    </div>
  );
}

function HomePage7() {
  return (
    <div className="absolute h-[87.75px] left-[40px] top-[207.99px] w-[224px]" data-name="HomePage">
      <p className="absolute font-['Cairo:Regular',_sans-serif] font-normal leading-[29.25px] left-[112.29px] not-italic text-[#303030] text-[18px] text-center top-[0.6px] translate-x-[-50%] w-[202px]" dir="auto">
        رفوف ثابتة ومتحركة، أنظمة تخزين عالية الكثافة، وحلول مخصصة للمستودعات
      </p>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-white h-[36px] left-[79px] rounded-[6px] top-[357px] w-[146.288px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#13499d] border-[1.6px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="absolute font-['Cairo:Bold',_sans-serif] font-bold leading-[28px] left-[25.6px] not-italic text-[#13499d] text-[18px] text-nowrap top-[3.8px] whitespace-pre" dir="auto">
        تفاصيل أكثر
      </p>
    </div>
  );
}

function CardContent1() {
  return (
    <div className="absolute h-[417px] left-[-0.2px] top-[0.41px] w-[304px]" data-name="CardContent">
      <Container2 />
      <HomePage6 />
      <HomePage7 />
      <Button1 />
    </div>
  );
}

function Card1() {
  return (
    <div className="[grid-area:1_/_2] bg-[rgba(255,255,255,0.8)] relative rounded-[12px] shrink-0" data-name="Card">
      <div className="overflow-clip relative rounded-[inherit] size-full">
        <HomePage5 />
        <CardContent1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function HomePage8() {
  return <div className="absolute bg-[#303030] h-[8px] left-[152px] top-0 w-0" data-name="HomePage" />;
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Icon">
      <svg className="block size-full" viewBox="0 0 400 400" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path id="path0" d="M60.547 51.478 C 58.828 52.279,56.297 54.120,54.922 55.569 C 49.742 61.029,50.000 57.024,50.000 131.915 L 50.000 199.818 42.357 200.125 C 29.967 200.623,20.529 206.686,15.189 217.578 L 12.891 222.266 12.649 259.766 C 12.383 301.042,12.405 301.282,17.038 306.421 C 21.050 310.870,24.931 312.462,31.821 312.483 C 37.342 312.500,37.481 312.549,37.946 314.648 C 48.406 361.893,114.094 361.893,124.554 314.648 L 125.030 312.500 162.500 312.500 L 199.970 312.500 200.446 314.648 C 210.906 361.893,276.594 361.893,287.054 314.648 L 287.530 312.500 335.952 312.500 C 394.652 312.500,387.500 315.102,387.500 293.750 C 387.500 272.876,390.508 275.000,360.938 275.000 L 337.500 275.000 337.500 239.063 C 337.500 195.494,339.122 200.000,323.438 200.000 L 312.500 200.000 312.500 142.188 C 312.500 85.417,312.472 84.347,310.938 82.813 C 308.535 80.410,278.965 80.410,276.563 82.813 C 275.025 84.350,275.000 85.417,275.000 148.438 L 275.000 212.500 268.374 212.500 C 262.153 212.500,261.722 212.393,261.313 210.742 C 261.073 209.775,253.703 177.914,244.935 139.940 C 226.014 57.994,226.559 59.460,212.502 52.798 L 207.422 50.391 135.547 50.206 C 66.840 50.030,63.534 50.086,60.547 51.478 M201.651 63.287 C 207.633 64.405,215.625 70.723,215.625 74.334 C 215.625 74.700,181.172 75.000,139.063 75.000 L 62.500 75.000 62.500 72.382 C 62.500 67.985,64.038 64.782,66.707 63.621 C 69.754 62.294,194.690 61.985,201.651 63.287 M75.000 143.750 L 75.000 200.000 68.750 200.000 L 62.500 200.000 62.500 143.750 L 62.500 87.500 68.750 87.500 L 75.000 87.500 75.000 143.750 M228.712 129.101 L 238.282 170.691 231.640 177.333 L 224.998 183.976 212.726 171.704 L 200.454 159.433 206.477 153.243 C 213.270 146.263,214.279 143.011,210.801 139.308 C 206.427 134.652,204.597 135.737,186.480 153.711 C 169.167 170.889,167.430 173.221,168.873 177.361 C 171.133 183.845,176.705 182.949,184.969 174.775 L 190.642 169.163 202.912 181.433 L 215.182 193.704 207.591 201.430 L 200.000 209.156 200.000 223.328 L 200.000 237.500 181.250 237.500 L 162.500 237.500 162.500 213.256 C 162.500 176.070,161.647 175.046,130.664 175.017 L 112.500 175.000 112.483 156.836 C 112.458 130.953,108.814 125.000,92.994 125.000 L 87.500 125.000 87.500 106.250 L 87.500 87.500 153.320 87.505 L 219.141 87.511 228.712 129.101 M300.000 196.875 L 300.000 300.000 293.750 300.000 L 287.500 300.000 287.500 196.875 L 287.500 93.750 293.750 93.750 L 300.000 93.750 300.000 196.875 M95.622 138.588 C 99.658 140.274,100.000 142.303,100.000 164.570 C 100.000 190.172,97.328 187.500,122.930 187.500 C 148.178 187.500,150.000 188.156,150.000 197.241 L 150.000 200.000 118.750 200.000 L 87.500 200.000 87.500 168.750 L 87.500 137.500 90.259 137.500 C 91.777 137.500,94.191 137.990,95.622 138.588 M245.291 201.078 C 247.061 208.753,248.405 215.126,248.278 215.241 C 247.810 215.664,213.281 232.813,212.897 232.813 C 212.679 232.813,212.500 229.037,212.500 224.422 L 212.500 216.031 227.112 201.403 C 235.149 193.358,241.802 186.855,241.898 186.950 C 241.994 187.046,243.521 193.404,245.291 201.078 M89.142 230.273 C 95.640 240.049,101.512 248.486,102.190 249.023 C 103.149 249.783,115.120 250.000,156.013 250.000 L 208.603 250.000 233.594 237.500 L 258.584 225.000 266.792 225.000 L 275.000 225.000 275.000 249.609 C 275.000 273.609,274.789 275.626,272.557 272.918 C 267.841 267.195,254.858 262.500,243.750 262.500 C 222.096 262.500,204.992 276.457,200.429 297.852 L 199.970 300.000 162.500 300.000 L 125.030 300.000 124.554 297.852 C 114.094 250.607,48.406 250.607,37.946 297.852 C 36.948 302.359,27.300 299.930,25.774 294.787 C 24.163 289.357,25.050 228.490,26.797 224.609 C 31.382 214.424,36.215 212.712,60.734 212.586 L 77.327 212.500 89.142 230.273 M150.000 225.000 L 150.000 237.500 130.091 237.500 L 110.181 237.500 102.499 225.977 C 98.274 219.639,94.556 214.014,94.238 213.477 C 93.778 212.703,99.504 212.500,121.829 212.500 L 150.000 212.500 150.000 225.000 M325.000 248.438 C 325.000 283.333,325.045 284.420,326.563 285.938 C 328.056 287.431,329.167 287.500,351.563 287.500 L 375.000 287.500 375.000 293.750 L 375.000 300.000 343.750 300.000 L 312.500 300.000 312.500 256.250 L 312.500 212.500 318.750 212.500 L 325.000 212.500 325.000 248.438 M90.539 277.007 C 116.875 285.435,119.088 322.441,93.960 334.216 C 82.949 339.376,67.455 336.318,59.043 327.326 C 37.640 304.444,60.775 267.483,90.539 277.007 M253.039 277.007 C 279.375 285.435,281.588 322.441,256.460 334.216 C 245.449 339.376,229.955 336.318,221.543 327.326 C 200.140 304.444,223.275 267.483,253.039 277.007 M73.047 288.984 C 58.624 295.676,58.979 317.687,73.608 323.789 C 86.378 329.115,99.966 320.074,99.966 306.250 C 99.966 292.168,85.787 283.073,73.047 288.984 M235.547 288.984 C 221.124 295.676,221.479 317.687,236.108 323.789 C 248.878 329.115,262.466 320.074,262.466 306.250 C 262.466 292.168,248.287 283.073,235.547 288.984 M85.156 302.344 C 86.024 303.212,86.719 304.948,86.719 306.250 C 86.719 307.552,86.024 309.288,85.156 310.156 C 81.775 313.538,75.781 311.040,75.781 306.250 C 75.781 303.243,78.243 300.781,81.250 300.781 C 82.552 300.781,84.288 301.476,85.156 302.344 M247.656 302.344 C 248.524 303.212,249.219 304.948,249.219 306.250 C 249.219 307.552,248.524 309.288,247.656 310.156 C 246.788 311.024,245.052 311.719,243.750 311.719 C 242.448 311.719,240.712 311.024,239.844 310.156 C 238.976 309.288,238.281 307.552,238.281 304.948,238.976 303.212,239.844 302.344 C 240.712 301.476,242.448 300.781,243.750 300.781 C 245.052 300.781,246.788 301.476,247.656 302.344 " fill="#303030" fillRule="evenodd" />
      </svg>
    </div>
  );
}

function Container3() {
  return (
    <div className="absolute bg-[#f6f6f6] box-border content-stretch flex items-center justify-center left-[112px] p-px rounded-[2.68435e+07px] size-[80px] top-[40px]" data-name="Container">
      <div aria-hidden="true" className="absolute border border-[#303030] border-solid inset-0 pointer-events-none rounded-[2.68435e+07px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" />
      <Icon2 />
    </div>
  );
}

function HomePage9() {
  return (
    <div className="absolute h-[31.988px] left-[40px] top-[152px] w-[224px]" data-name="HomePage">
      <p className="absolute font-['Cairo:Bold',_sans-serif] font-bold leading-[32px] left-[112.19px] not-italic text-[#303030] text-[24px] text-center text-nowrap top-[-0.4px] translate-x-[-50%] whitespace-pre" dir="auto">
        معدات المناولة
      </p>
    </div>
  );
}

function HomePage10() {
  return (
    <div className="absolute h-[117px] left-[40px] top-[207.99px] w-[224px]" data-name="HomePage">
      <p className="absolute font-['Cairo:Regular',_sans-serif] font-normal leading-[29.25px] left-[112.49px] not-italic text-[#303030] text-[18px] text-center top-[0.6px] translate-x-[-50%] w-[201px]" dir="auto">
        رافعات شوكية، معدات السحب، ونقالات البضائع من أفضل العلامات التجارية العالمية
      </p>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-white h-[36px] left-[78.85px] rounded-[6px] top-[356.99px] w-[146.288px]" data-name="Button">
      <div aria-hidden="true" className="absolute border-[#303030] border-[1.6px] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <p className="absolute font-['Cairo:Bold',_sans-serif] font-bold leading-[28px] left-[25.6px] not-italic text-[#303030] text-[18px] text-nowrap top-[3.8px] whitespace-pre" dir="auto">
        تفاصيل أكثر
      </p>
    </div>
  );
}

function CardContent2() {
  return (
    <div className="absolute h-[416.988px] left-0 top-0 w-[304px]" data-name="CardContent">
      <Container3 />
      <HomePage9 />
      <HomePage10 />
      <Button2 />
    </div>
  );
}

function Card2() {
  return (
    <div className="[grid-area:1_/_3] bg-[rgba(255,255,255,0.8)] h-[416.988px] relative rounded-[12px] shrink-0" data-name="Card">
      <div className="h-[416.988px] overflow-clip relative rounded-[inherit] w-full">
        <HomePage8 />
        <CardContent2 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#d6d6d6] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Container4() {
  return (
    <div className="gap-[40px] grid grid-cols-[repeat(3,_minmax(0px,_1fr))] grid-rows-[repeat(1,_minmax(0px,_1fr))] h-[416.988px] relative shrink-0 w-full" data-name="Container">
      <Card />
      <Card1 />
      <Card2 />
    </div>
  );
}

function Container5() {
  return (
    <div className="h-[612.975px] relative shrink-0 w-full" data-name="Container">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[80px] h-[612.975px] items-start px-[16px] py-0 relative w-full">
          <Container />
          <Container4 />
        </div>
      </div>
    </div>
  );
}

export default function Section() {
  return (
    <div className="bg-[#f6f6f6] relative size-full" data-name="Section">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col items-start px-[89.2px] py-0 relative size-full">
          <Container5 />
        </div>
      </div>
    </div>
  );
}