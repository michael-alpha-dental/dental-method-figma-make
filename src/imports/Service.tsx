import svgPaths from "./svg-bk6r2c0pav";
import imgImage11 from "figma:asset/fc5ae2a62eca7cb30d61b5db958c4cb104ef3568.png";
import imgImage10 from "figma:asset/0ca28fccf2b3d7e4438b9c9c1fe14ec741665d08.png";
import imgLogo from "figma:asset/6c4769e44e23b3d1e9ebeb4690f20459facd46df.png";
import imgMapLocation from "figma:asset/dcc6eec35833e16db3d0d1b7acf8b203941be7b7.png";

function Frame1() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] content-stretch flex items-center justify-center px-[16px] py-[6px] relative shrink-0">
      <p className="font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-nowrap text-white tracking-[2.4px] whitespace-pre">SERVICES</p>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-center relative shrink-0 text-center">
      <p className="font-['Cormorant_Garamond:SemiBold',sans-serif] leading-[1.1] not-italic relative shrink-0 text-[#c9b37e] text-[60px] tracking-[-1.2px] w-[700px]">Cosmetic Dental Treatments for Your Best Smile</p>
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[1.4] relative shrink-0 text-[16px] text-white w-[600px]">Explore our dental services designed to help you feel more confident in your smile. Whether you’re looking for a brighter appearance, subtle reshaping, or a natural-looking repair, our team at Loop Dental provides personalized care tailored to your needs. Select a treatment below to learn more and get started.</p>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#c9b37e] content-stretch flex items-center justify-center px-[16px] py-[12px] relative shrink-0" data-name="button">
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[16px] text-black text-nowrap whitespace-pre">Book Appointment</p>
    </div>
  );
}

function Call() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="call">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="call">
          <path d={svgPaths.p36fcdc80} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="button">
      <Call />
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Or Call (612) 712-1775</p>
    </div>
  );
}

function CtaButtons() {
  return (
    <div className="content-stretch flex gap-[24px] items-center justify-center relative shrink-0" data-name="cta-buttons">
      <Button />
      <Button1 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-center relative shrink-0">
      <Frame1 />
      <Frame11 />
      <CtaButtons />
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="button">
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#c9b37e] text-[16px] text-nowrap whitespace-pre">{`Learn More >`}</p>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full">
      <p className="font-['Cormorant_Garamond:SemiBold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[48px] text-white w-[min-content]">General Dentistry</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation</p>
      <Button2 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="basis-0 bg-[rgba(201,179,126,0.1)] grow min-h-px min-w-px relative shrink-0">
      <div aria-hidden="true" className="absolute border border-[#c9b37e] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[40px] items-start justify-center p-[40px] relative w-full">
          <div className="relative shrink-0 size-[60px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
              <circle cx="30" cy="30" fill="var(--fill-0, #D9D9D9)" id="Ellipse 1" r="30" />
            </svg>
          </div>
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

function Button3() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="button">
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#c9b37e] text-[16px] text-nowrap whitespace-pre">{`Learn More >`}</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full">
      <p className="font-['Cormorant_Garamond:SemiBold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[48px] text-white w-[min-content]">Cosmetic Dentistry</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation</p>
      <Button3 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="basis-0 bg-[rgba(201,179,126,0.1)] grow min-h-px min-w-px relative shrink-0">
      <div aria-hidden="true" className="absolute border border-[#c9b37e] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[40px] items-start justify-center p-[40px] relative w-full">
          <div className="relative shrink-0 size-[60px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
              <circle cx="30" cy="30" fill="var(--fill-0, #D9D9D9)" id="Ellipse 1" r="30" />
            </svg>
          </div>
          <Frame9 />
        </div>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="button">
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#c9b37e] text-[16px] text-nowrap whitespace-pre">{`Learn More >`}</p>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full">
      <div className="font-['Cormorant_Garamond:SemiBold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[48px] text-white w-[min-content]">
        <p className="mb-0">Implant</p>
        <p>Center</p>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation</p>
      <Button4 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="basis-0 bg-[rgba(201,179,126,0.1)] grow min-h-px min-w-px relative shrink-0">
      <div aria-hidden="true" className="absolute border border-[#c9b37e] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[40px] items-start justify-center p-[40px] relative w-full">
          <div className="relative shrink-0 size-[60px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
              <circle cx="30" cy="30" fill="var(--fill-0, #D9D9D9)" id="Ellipse 1" r="30" />
            </svg>
          </div>
          <Frame13 />
        </div>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="button">
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#c9b37e] text-[16px] text-nowrap whitespace-pre">{`Learn More >`}</p>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0 w-full">
      <div className="font-['Cormorant_Garamond:SemiBold',sans-serif] leading-[normal] min-w-full not-italic relative shrink-0 text-[48px] text-white w-[min-content]">
        <p className="mb-0">TMJ</p>
        <p>Treatment</p>
      </div>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation</p>
      <Button5 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="basis-0 bg-[rgba(201,179,126,0.1)] grow min-h-px min-w-px relative shrink-0">
      <div aria-hidden="true" className="absolute border border-[#c9b37e] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col justify-center size-full">
        <div className="content-stretch flex flex-col gap-[40px] items-start justify-center p-[40px] relative w-full">
          <div className="relative shrink-0 size-[60px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 60 60">
              <circle cx="30" cy="30" fill="var(--fill-0, #D9D9D9)" id="Ellipse 1" r="30" />
            </svg>
          </div>
          <Frame15 />
        </div>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-center flex flex-wrap gap-[40px] items-center justify-center relative shrink-0 w-full">
      <Frame5 />
      <Frame12 />
      <Frame14 />
      <Frame8 />
    </div>
  );
}

function HeroContainer() {
  return (
    <div className="relative shrink-0 w-full" data-name="hero-container">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[80px] items-center px-[100px] py-0 relative w-full">
          <Frame7 />
          <Frame10 />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <div className="bg-[#1a1a1d] content-stretch flex flex-col h-[1400px] items-center justify-center overflow-clip px-0 py-[80px] relative shrink-0 w-full" data-name="hero">
      <HeroContainer />
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-[#c9b37e] content-stretch flex items-center justify-center px-[16px] py-[12px] relative shrink-0" data-name="button">
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[16px] text-black text-nowrap whitespace-pre">Book Appointment</p>
    </div>
  );
}

function Call1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="call">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="call">
          <path d={svgPaths.p36fcdc80} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0" data-name="button">
      <Call1 />
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Or Call (612) 712-1775</p>
    </div>
  );
}

function CtaButtons1() {
  return (
    <div className="content-stretch flex gap-[24px] items-center justify-center relative shrink-0" data-name="cta-buttons">
      <Button6 />
      <Button7 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0">
      <p className="font-['Cormorant_Garamond:SemiBold',sans-serif] leading-[1.1] not-italic relative shrink-0 text-[#c9b37e] text-[60px] tracking-[-1.2px] w-[700px]">How to Choose the Right General Dental Treatment</p>
      <CtaButtons1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-[1320px]">
      <Frame4 />
      <p className="font-['Aileron:Regular',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[16px] text-white w-[600px]">
        Choosing the right general dental treatment starts with knowing what your smile needs most. At Loop Dental in Minneapolis, MN, we recommend beginning with a full dental exam and cleaning — the foundation for understanding your oral health. This helps identify issues like plaque buildup, early decay, or gum inflammation before deciding on next steps.
        <br aria-hidden="true" />
        <br aria-hidden="true" />
        If your teeth and gums are healthy, preventive treatments such as dental sealants or fluoride may be the best way to protect them. However, if we find areas of concern, personalized care — like fillings or gum therapy — ensures those problems don’t progress. The right treatment depends on your dental history, lifestyle, and comfort goals. Through regular visits, open communication, and preventive planning, you can make confident decisions that keep your smile strong, healthy, and bright for years.
      </p>
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-[400px]">
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[normal] relative shrink-0 text-[48px] tracking-[-0.96px] w-full">Step 1</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[16px] w-full">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-[400px]">
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[normal] relative shrink-0 text-[48px] tracking-[-0.96px] w-full">Step 2</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[16px] w-full">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start not-italic relative shrink-0 text-white w-[400px]">
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[normal] relative shrink-0 text-[48px] tracking-[-0.96px] w-full">Step 3</p>
      <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.5] relative shrink-0 text-[16px] w-full">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex gap-[40px] items-center relative shrink-0 w-full">
      <Frame18 />
      <Frame19 />
      <Frame20 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[100px] items-center relative shrink-0">
      <Frame3 />
      <Frame21 />
    </div>
  );
}

function Section() {
  return (
    <div className="bg-[#20232a] content-stretch flex flex-col items-center justify-center overflow-clip px-0 py-[80px] relative shrink-0 w-full" data-name="section">
      <Frame2 />
    </div>
  );
}

function StarIcon() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="star-icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="star-icon">
          <path d={svgPaths.p1bcb1400} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Rating() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="rating">
      {[...Array(5).keys()].map((_, i) => (
        <StarIcon key={i} />
      ))}
    </div>
  );
}

function Top() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="top">
      <div className="h-[24.818px] relative shrink-0 w-[32.832px]" data-name="quote-icon">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 33 25">
          <path d={svgPaths.p184f3a00} fill="var(--fill-0, white)" id="quote-icon" opacity="0.1" />
        </svg>
      </div>
      <p className="font-['Aileron:Italic',sans-serif] leading-[1.6] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">I’ve always been nervous about dental visits, but the team at Cruz Dental Company made me feel completely at ease. My smile has never looked better!</p>
    </div>
  );
}

function Content() {
  return (
    <div className="basis-0 content-stretch flex flex-col grow items-start justify-between min-h-px min-w-px relative shrink-0 w-full" data-name="content">
      <Top />
      <p className="font-['Aileron:Bold',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[14px] text-white w-full">Maria S.</p>
    </div>
  );
}

function Content1() {
  return (
    <div className="backdrop-blur-[20px] backdrop-filter basis-0 bg-[rgba(201,179,126,0.2)] grow h-[300px] min-h-px min-w-px relative rounded-[8px] shrink-0" data-name="content">
      <div aria-hidden="true" className="absolute border border-slate-200 border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="size-full">
        <div className="content-stretch flex flex-col gap-[24px] h-[300px] items-start p-[24px] relative w-full">
          <Rating />
          <Content />
        </div>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-start flex flex-wrap gap-[20px] items-start relative shrink-0 w-full">
      {[...Array(4).keys()].map((_, i) => (
        <Content1 key={i} />
      ))}
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#c9b37e] content-stretch flex items-center justify-center px-[16px] py-[12px] relative shrink-0" data-name="button">
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[16px] text-black text-nowrap whitespace-pre">See More Reviews</p>
    </div>
  );
}

function CtaButtons2() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0" data-name="cta-buttons">
      <Button8 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col gap-[100px] items-center px-[100px] py-0 relative w-full">
          <p className="[text-shadow:rgba(0,0,0,0.5)_0px_8px_12px] font-['Cormorant_Garamond:SemiBold',sans-serif] leading-[1.1] not-italic relative shrink-0 text-[60px] text-center text-white tracking-[-1.2px] w-[700px]">Hear from our clients</p>
          <Frame16 />
          <CtaButtons2 />
        </div>
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="bg-[#20232a] content-stretch flex flex-col gap-[20px] items-center justify-center overflow-clip px-0 py-[80px] relative shrink-0 w-full" data-name="section">
      <div className="absolute h-[1630px] left-1/2 top-[calc(50%+0.5px)] translate-x-[-50%] translate-y-[-50%] w-[2000px]" data-name="image 11">
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-50%-50% object-cover size-full" src={imgImage11} />
          <div className="absolute bg-[rgba(0,0,0,0.8)] inset-0" />
        </div>
      </div>
      <Frame22 />
    </div>
  );
}

function FillerContainer() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="filler-container">
      <div className="h-[700px] relative shrink-0 w-full" data-name="image 10">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgImage10} />
      </div>
    </div>
  );
}

function Filler() {
  return (
    <div className="bg-[#1a1a1d] content-stretch flex flex-col items-center overflow-clip relative shrink-0 w-full" data-name="filler">
      <FillerContainer />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start justify-center relative shrink-0">
      <div className="font-['Cormorant_Garamond:Regular',sans-serif] leading-[1.1] not-italic relative shrink-0 text-[#c9b37e] text-[60px] text-nowrap tracking-[-1.2px] whitespace-pre">
        <p className="mb-0">{`Book an `}</p>
        <p>Appointment Today</p>
      </div>
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[1.4] min-w-full relative shrink-0 text-[16px] text-white tracking-[-0.32px] w-[min-content]">We’re here to make your dental visit easy from the start. Whether you’re a new or existing patient, use the form to book your appointment and we’ll be in touch to confirm. Our team is ready to help you feel comfortable and cared for every step of the way.</p>
    </div>
  );
}

function FieldBox() {
  return (
    <div className="bg-[rgba(201,179,126,0.05)] relative rounded-[4px] shrink-0 w-full" data-name="field-box">
      <div aria-hidden="true" className="absolute border border-[#c9b37e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] py-[8px] relative w-full">
          <p className="font-['Chivo:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.2)] text-nowrap whitespace-pre">e.g. John Smith</p>
        </div>
      </div>
    </div>
  );
}

function InputField() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-start min-h-px min-w-px relative shrink-0" data-name="input-field">
      <p className="font-['Aileron:SemiBold',sans-serif] font-['Chivo:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[0px] text-nowrap text-white whitespace-pre">
        <span className="text-[16px]">{`Full Name `}</span>
        <span className="text-[#db3727] text-[10.32px]">*</span>
      </p>
      <FieldBox />
    </div>
  );
}

function FieldBox1() {
  return (
    <div className="bg-[rgba(201,179,126,0.05)] relative rounded-[4px] shrink-0 w-full" data-name="field-box">
      <div aria-hidden="true" className="absolute border border-[#c9b37e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] py-[8px] relative w-full">
          <p className="font-['Chivo:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.2)] text-nowrap whitespace-pre">e.g. johnsmith@gmail.com</p>
        </div>
      </div>
    </div>
  );
}

function InputField1() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-start min-h-px min-w-px relative shrink-0" data-name="input-field">
      <p className="font-['Aileron:SemiBold',sans-serif] font-['Chivo:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[0px] text-nowrap text-white whitespace-pre">
        <span className="text-[16px]">{`Email Address `}</span>
        <span className="text-[#db3727] text-[10.32px]">*</span>
      </p>
      <FieldBox1 />
    </div>
  );
}

function Row() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-name="row">
      <InputField />
      <InputField1 />
    </div>
  );
}

function FieldBox2() {
  return (
    <div className="bg-[rgba(201,179,126,0.05)] relative rounded-[4px] shrink-0 w-full" data-name="field-box">
      <div aria-hidden="true" className="absolute border border-[#c9b37e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center px-[12px] py-[8px] relative w-full">
          <p className="font-['Chivo:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.2)] text-nowrap whitespace-pre">e.g. 1234567890</p>
        </div>
      </div>
    </div>
  );
}

function InputField2() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-start min-h-px min-w-px relative shrink-0" data-name="input-field">
      <p className="font-['Aileron:SemiBold',sans-serif] font-['Chivo:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[0px] text-nowrap text-white whitespace-pre">
        <span className="text-[16px]">{`Phone Number `}</span>
        <span className="text-[#db3727] text-[10.32px]">*</span>
      </p>
      <FieldBox2 />
    </div>
  );
}

function CalendarMonth() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="calendar_month">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="calendar_month">
          <rect fill="#1A1A1D" height="24" width="24" />
          <path d={svgPaths.p962bd00} fill="var(--fill-0, white)" fillOpacity="0.2" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function FieldBox3() {
  return (
    <div className="bg-[rgba(201,179,126,0.05)] relative rounded-[4px] shrink-0 w-full" data-name="field-box">
      <div aria-hidden="true" className="absolute border border-[#c9b37e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] pr-[8px] py-[8px] relative w-full">
          <p className="font-['Chivo:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.2)] text-nowrap whitespace-pre">MM/DD/YYYY</p>
          <CalendarMonth />
        </div>
      </div>
    </div>
  );
}

function InputField3() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[8px] grow items-start min-h-px min-w-px relative shrink-0" data-name="input-field">
      <p className="font-['Aileron:SemiBold',sans-serif] font-['Chivo:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[0px] text-nowrap text-white whitespace-pre">
        <span className="text-[16px]">{`Preferred Date `}</span>
        <span className="text-[#db3727] text-[10.32px]">*</span>
      </p>
      <FieldBox3 />
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex gap-[24px] items-start relative shrink-0 w-full" data-name="row">
      <InputField2 />
      <InputField3 />
    </div>
  );
}

function FieldBox4() {
  return (
    <div className="bg-[rgba(201,179,126,0.05)] h-[150px] relative rounded-[4px] shrink-0 w-full" data-name="field-box">
      <div aria-hidden="true" className="absolute border border-[#c9b37e] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="size-full">
        <div className="content-stretch flex h-[150px] items-start px-[12px] py-[8px] relative w-full">
          <p className="font-['Chivo:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.2)] text-nowrap whitespace-pre">Type your message here...</p>
        </div>
      </div>
    </div>
  );
}

function InputField4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="input-field">
      <p className="font-['Aileron:SemiBold',sans-serif] font-['Chivo:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[0px] text-nowrap text-white whitespace-pre">
        <span className="text-[16px]">{`How can we help you? `}</span>
        <span className="text-[#db3727] text-[10.32px]">*</span>
      </p>
      <FieldBox4 />
    </div>
  );
}

function Button9() {
  return (
    <div className="bg-[#c9b37e] relative shrink-0 w-full" data-name="button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[16px] py-[12px] relative w-full">
          <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[16px] text-black text-nowrap whitespace-pre">Submit Your Appointment</p>
        </div>
      </div>
    </div>
  );
}

function Form() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-[900px]" data-name="form">
      <Row />
      <Row1 />
      <InputField4 />
      <Button9 />
    </div>
  );
}

function ContactContainer() {
  return (
    <div className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full" data-name="contact-container">
      <Frame17 />
      <Form />
    </div>
  );
}

function SectionWrapper() {
  return (
    <div className="relative shrink-0 w-full" data-name="section-wrapper">
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center px-[100px] py-0 relative w-full">
          <ContactContainer />
        </div>
      </div>
    </div>
  );
}

function Contact() {
  return (
    <div className="bg-[#1a1a1d] content-stretch flex flex-col items-center justify-center overflow-clip px-0 py-[80px] relative shrink-0 w-full" data-name="contact">
      <SectionWrapper />
    </div>
  );
}

function Button10() {
  return (
    <div className="backdrop-blur-[50px] backdrop-filter bg-[rgba(201,179,126,0.2)] content-stretch flex items-center justify-center px-[16px] py-[12px] relative shrink-0" data-name="button">
      <div aria-hidden="true" className="absolute border border-[rgba(201,179,126,0.2)] border-solid inset-0 pointer-events-none" />
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Book Appointment</p>
    </div>
  );
}

function Left() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative self-stretch shrink-0 w-[250px]" data-name="left">
      <div className="h-[96px] relative shrink-0 w-[150px]" data-name="logo">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgLogo} />
      </div>
      <p className="font-['Aileron:Regular',sans-serif] leading-[1.6] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">Exceptional dental care with comfort, clarity, and trust.</p>
      <Button10 />
    </div>
  );
}

function FooterItem() {
  return (
    <div className="content-stretch flex items-center justify-center px-0 py-[8px] relative shrink-0" data-name="footer-item">
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Home</p>
    </div>
  );
}

function FooterItem1() {
  return (
    <div className="content-stretch flex items-center justify-center px-0 py-[8px] relative shrink-0" data-name="footer-item">
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Services</p>
    </div>
  );
}

function FooterItem2() {
  return (
    <div className="content-stretch flex items-center justify-center px-0 py-[8px] relative shrink-0" data-name="footer-item">
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Contact Us</p>
    </div>
  );
}

function Links() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="links">
      <FooterItem />
      <FooterItem1 />
      <FooterItem2 />
    </div>
  );
}

function LinkColumn() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="link-column">
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#c9b37e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Quick Links</p>
      <Links />
    </div>
  );
}

function FooterItem3() {
  return (
    <div className="content-stretch flex items-center justify-center px-0 py-[8px] relative shrink-0" data-name="footer-item">
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">General Dentistry</p>
    </div>
  );
}

function FooterItem4() {
  return (
    <div className="content-stretch flex items-center justify-center px-0 py-[8px] relative shrink-0" data-name="footer-item">
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Cosmetic Dentistry</p>
    </div>
  );
}

function FooterItem5() {
  return (
    <div className="content-stretch flex items-center justify-center px-0 py-[8px] relative shrink-0" data-name="footer-item">
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Implant Center</p>
    </div>
  );
}

function FooterItem6() {
  return (
    <div className="content-stretch flex items-center justify-center px-0 py-[8px] relative shrink-0" data-name="footer-item">
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">TMJ Treatment</p>
    </div>
  );
}

function FooterItem7() {
  return (
    <div className="content-stretch flex items-center justify-center px-0 py-[8px] relative shrink-0" data-name="footer-item">
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">View All Services</p>
    </div>
  );
}

function Links1() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="links">
      <FooterItem3 />
      <FooterItem4 />
      <FooterItem5 />
      <FooterItem6 />
      <FooterItem7 />
    </div>
  );
}

function LinkColumn1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="link-column">
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#c9b37e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Our Services</p>
      <Links1 />
    </div>
  );
}

function FooterItem8() {
  return (
    <div className="content-stretch flex items-center justify-center px-0 py-[8px] relative shrink-0" data-name="footer-item">
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Privacy Policy</p>
    </div>
  );
}

function FooterItem9() {
  return (
    <div className="content-stretch flex items-center justify-center px-0 py-[8px] relative shrink-0" data-name="footer-item">
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">Accessibility</p>
    </div>
  );
}

function FooterItem10() {
  return <div className="content-stretch flex items-center justify-center px-0 py-[8px] shrink-0" data-name="footer-item" />;
}

function Links2() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-name="links">
      <FooterItem8 />
      <FooterItem9 />
      <FooterItem10 />
    </div>
  );
}

function LinkColumn2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="link-column">
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#c9b37e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Legal</p>
      <Links2 />
    </div>
  );
}

function LinksContent() {
  return (
    <div className="content-stretch flex gap-[64px] items-start justify-center relative shrink-0" data-name="links-content">
      <LinkColumn />
      <LinkColumn1 />
      <LinkColumn2 />
    </div>
  );
}

function Phone() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="phone">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="phone">
          <path d={svgPaths.p32526b80} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Phone1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="phone">
      <Phone />
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">(123) 4567890</p>
    </div>
  );
}

function LocationOn() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="location_on">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="location_on">
          <g id="Vector">
            <path d={svgPaths.p3f21ce00} fill="var(--fill-0, white)" />
            <path d={svgPaths.p2bdcd800} fill="var(--fill-0, white)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Location() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="location">
      <LocationOn />
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">123 Main Street, Anytown, CA 91234</p>
    </div>
  );
}

function MailOutline() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="mail_outline">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="mail_outline">
          <path d={svgPaths.p4fc6440} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Email() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="email">
      <MailOutline />
      <p className="font-['Chivo:Light',sans-serif] font-light leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre">email@company.com</p>
    </div>
  );
}

function AccessTime() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="access_time">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="access_time">
          <path d={svgPaths.p27518b00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Copy() {
  return (
    <div className="content-stretch flex flex-col font-['Chivo:Light',sans-serif] font-light gap-[4px] items-start justify-center leading-[normal] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre" data-name="copy">
      <p className="relative shrink-0">Monday to Thursday: 9:00 AM - 4:00 PM</p>
      <p className="relative shrink-0">Friday to Sunday: Closed</p>
    </div>
  );
}

function Hours() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0" data-name="hours">
      <AccessTime />
      <Copy />
    </div>
  );
}

function Details() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="details">
      <Phone1 />
      <Location />
      <Email />
      <Hours />
    </div>
  );
}

function Details1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0" data-name="details">
      <p className="font-['Cormorant_Garamond:Medium',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#c9b37e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Stay in the loop</p>
      <Details />
    </div>
  );
}

function Content2() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="content">
      <Left />
      <LinksContent />
      <Details1 />
    </div>
  );
}

function Copy1() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="copy">
      <p className="font-['Aileron:Regular',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">© 2025 The Dental Method</p>
      <div className="flex h-[20px] items-center justify-center relative shrink-0 w-0" style={{ "--transform-inner-width": "20", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <div className="h-0 relative w-[20px]">
            <div className="absolute bottom-0 left-0 right-0 top-[-2px]" style={{ "--stroke-0": "rgba(226, 232, 240, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 2">
                <line id="Line 1" stroke="var(--stroke-0, #E2E8F0)" strokeWidth="2" x2="20" y1="1" y2="1" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="font-['Aileron:Regular',sans-serif] leading-[1.6] not-italic relative shrink-0 text-[16px] text-center text-nowrap text-white whitespace-pre">Powered by Alpha Dental Solutions</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p387adf00} fill="var(--fill-0, #C9B37E)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame23() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p3c96ba80} fill="var(--fill-0, #C9B37E)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame24() {
  return (
    <div className="relative shrink-0 size-[22px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="Frame">
          <path d={svgPaths.p258b2c80} fill="var(--fill-0, #C9B37E)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame25() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Frame">
          <path clipRule="evenodd" d={svgPaths.p5015d00} fill="var(--fill-0, #C9B37E)" fillRule="evenodd" id="Vector" />
          <path d="M7.2 8.809H4V19.5H7.2V8.809Z" fill="var(--fill-0, #C9B37E)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Socials() {
  return (
    <div className="content-stretch flex gap-[8px] items-center overflow-clip px-[7px] py-[2px] relative shrink-0" data-name="socials">
      <Frame />
      <Frame23 />
      <Frame24 />
      <Frame25 />
    </div>
  );
}

function Bottom() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="bottom">
      <Copy1 />
      <Socials />
    </div>
  );
}

function FooterWrapper() {
  return (
    <div className="content-stretch flex flex-col gap-[64px] h-full items-center px-[24px] py-[40px] relative shrink-0 w-[1440px]" data-name="footer-wrapper">
      <Content2 />
      <Bottom />
    </div>
  );
}

function FooterContainer() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 w-full" data-name="footer-container">
      <div className="flex flex-row items-center self-stretch">
        <FooterWrapper />
      </div>
    </div>
  );
}

function SectionWrapper1() {
  return (
    <div className="bg-[#1a1a1d] content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="section-wrapper">
      <FooterContainer />
    </div>
  );
}

function Footer() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="footer">
      <SectionWrapper1 />
    </div>
  );
}

function NavMenuItem() {
  return (
    <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative shrink-0" data-name="nav-menu__item">
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">HOME</p>
    </div>
  );
}

function NavMenuItem1() {
  return (
    <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative shrink-0" data-name="nav-menu__item">
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">SERVICES</p>
    </div>
  );
}

function NavMenuItem2() {
  return (
    <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative shrink-0" data-name="nav-menu__item">
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[12px] text-nowrap text-white whitespace-pre">CONTACT US</p>
    </div>
  );
}

function MainMenu() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0" data-name="main-menu">
      <NavMenuItem />
      <NavMenuItem1 />
      <NavMenuItem2 />
    </div>
  );
}

function NavMenuCtaBtn() {
  return (
    <div className="bg-[#c9b37e] content-stretch flex items-center justify-center px-[12px] py-[8px] relative shrink-0" data-name="nav-menu__cta-btn">
      <p className="font-['Chivo:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#1a1a1d] text-[12px] text-nowrap whitespace-pre">BOOK WITH US</p>
    </div>
  );
}

function NavMenu() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shadow-[0px_0px_40px_0px_rgba(0,0,0,0.5)] shrink-0" data-name="nav-menu">
      <MainMenu />
      <NavMenuCtaBtn />
    </div>
  );
}

function Navbar() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-0 overflow-clip px-[40px] py-[20px] top-0 w-[1728px]" data-name="navbar">
      <div className="h-[64px] relative shrink-0 w-[100px]" data-name="logo">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgLogo} />
      </div>
      <NavMenu />
    </div>
  );
}

function PageWrapper() {
  return (
    <div className="basis-0 bg-white content-stretch flex flex-col grow h-full items-center min-h-px min-w-px overflow-clip relative shrink-0" data-name="page-wrapper">
      <Hero />
      <Section />
      <Section1 />
      <Filler />
      <Contact />
      <div className="h-[600px] relative shrink-0 w-full" data-name="map-location">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgMapLocation} />
      </div>
      <Footer />
      <Navbar />
    </div>
  );
}

export default function Service() {
  return (
    <div className="bg-white content-stretch flex items-center relative size-full" data-name="Service">
      <div className="basis-0 flex flex-row grow items-center self-stretch shrink-0">
        <PageWrapper />
      </div>
    </div>
  );
}