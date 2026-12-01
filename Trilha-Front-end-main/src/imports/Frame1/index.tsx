function Group2() {
  return (
    <div className="absolute contents left-[345px] top-[545.82px]">
      <div className="absolute bg-white h-[305.318px] left-[345px] rounded-[40px] top-[545.82px] w-[352px]" />
      <div className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[70.325px] leading-[0] left-[470px] not-italic text-[30px] text-black top-[581px] w-[167.085px]">
        <p className="leading-[normal] mb-0">Imagem</p>
        <p className="leading-[normal]">​</p>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[123.734px] leading-[normal] left-[400.7px] not-italic text-[#474747] text-[40px] top-[759.27px] w-[275.525px]">DESCRIÇÃO</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[731.25px] top-[543px]">
      <div className="absolute bg-white h-[308px] left-[731.25px] rounded-[40px] top-[543px] w-[353.678px]" />
    </div>
  );
}

function Group1() {
  return (
    <div className="[word-break:break-word] absolute contents font-['Inter:Regular',sans-serif] font-normal left-[786.11px] not-italic top-[590px]">
      <div className="absolute h-[39px] leading-[0] left-[856px] text-[30px] text-black top-[590px] w-[146px]">
        <p className="leading-[normal] mb-0">TEXTO</p>
        <p className="leading-[normal]">​</p>
      </div>
      <p className="absolute h-[75.547px] leading-[normal] left-[786.11px] text-[#474747] text-[40px] top-[759.28px] w-[246.538px]">DESCRIÇÃO</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[731.25px] top-[543px]">
      <Group />
      <Group1 />
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[1128.82px] top-[543px]">
      <div className="absolute bg-white h-[308px] left-[1128.82px] rounded-[40px] top-[543px] w-[358.158px]" />
    </div>
  );
}

function Group6() {
  return (
    <div className="[word-break:break-word] absolute contents font-['Inter:Regular',sans-serif] font-normal left-[1189.19px] not-italic top-[590px]">
      <div className="absolute h-[35px] leading-[0] left-[1277px] text-[30px] text-black top-[590px] w-[97px]">
        <p className="leading-[normal] mb-0">LINK</p>
        <p className="leading-[normal]">​</p>
      </div>
      <p className="absolute h-[75.547px] leading-[normal] left-[1189.19px] text-[#474747] text-[40px] top-[752.49px] w-[249.661px]">DESCRIÇÃO</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[1128.82px] top-[543px]">
      <Group5 />
      <Group6 />
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents left-[172px] top-[222px]">
      <div className="absolute h-[81px] left-[172px] top-[222px] w-[82px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="81" preserveAspectRatio="none" viewBox="0 0 82 81" width="82">
          <ellipse cx="41" cy="40.5" fill="#D9D9D9" id="Ellipse 1" rx="41" ry="40.5" />
        </svg>
      </div>
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[39px] leading-[normal] left-[188px] not-italic text-[20px] text-black top-[251px] w-[61px]">LOGO</p>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents left-[1070px] top-[232px]">
      <div className="absolute bg-[#b2b2b2] h-[83.822px] left-[1070px] top-[232px] w-[145.294px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[42.933px] leading-[normal] left-[1086.82px] not-italic text-[20px] text-black top-[256.53px] w-[117.765px]">ENTRE</p>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents left-[1240.88px] top-[232px]">
      <div className="absolute bg-[#b2b2b2] h-[83.822px] left-[1240.88px] top-[232px] w-[266.118px]" />
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal h-[67.467px] leading-[normal] left-[1260.76px] not-italic text-[20px] text-black top-[256.53px] w-[272.235px]">CADASTRE-SE</p>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute h-[81px] left-[177px] top-[801px] w-[82px]">
      <svg className="absolute block inset-0 size-full" fill="none" height="81" preserveAspectRatio="none" viewBox="0 0 82 81" width="82">
        <g id="Group 9">
          <ellipse cx="41" cy="40.5" fill="#D9D9D9" id="Ellipse 1" rx="41" ry="40.5" />
        </g>
      </svg>
    </div>
  );
}

export default function Frame() {
  return (
    <div className="bg-white relative size-full">
      <div className="absolute bg-[#d9d9d9] h-[768px] left-[156px] top-[217px] w-[1366px]" />
      <Group2 />
      <Group3 />
      <Group4 />
      <div className="absolute flex h-[768px] items-center justify-center left-[157px] top-[217px] w-[119px]">
        <div className="-rotate-90 flex-none">
          <div className="bg-[#0c0b0b] h-[119px] relative w-[768px]" />
        </div>
      </div>
      <Group7 />
      <Group8 />
      <Group9 />
      <div className="absolute h-[62px] left-[488px] top-[667px] w-[66px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="62" preserveAspectRatio="none" viewBox="0 0 66 62" width="66">
          <ellipse cx="33" cy="31" fill="#D9D9D9" id="Ellipse 2" rx="33" ry="31" />
        </svg>
      </div>
      <div className="absolute h-[62px] left-[875px] top-[667px] w-[66px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="62" preserveAspectRatio="none" viewBox="0 0 66 62" width="66">
          <ellipse cx="33" cy="31" fill="#D9D9D9" id="Ellipse 2" rx="33" ry="31" />
        </svg>
      </div>
      <div className="absolute h-[62px] left-[1277px] top-[667px] w-[66px]">
        <svg className="absolute block inset-0 size-full" fill="none" height="62" preserveAspectRatio="none" viewBox="0 0 66 62" width="66">
          <ellipse cx="33" cy="31" fill="#D9D9D9" id="Ellipse 2" rx="33" ry="31" />
        </svg>
      </div>
      <Group10 />
      <p className="[word-break:break-word] absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[187px] not-italic text-[20px] text-black top-[823px] whitespace-nowrap">config</p>
    </div>
  );
}