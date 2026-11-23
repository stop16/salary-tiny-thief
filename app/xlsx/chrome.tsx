import { MicrosoftExcelLogo } from "@phosphor-icons/react/dist/ssr";
import { Icon } from "./icons";
import { FILE_NAME } from "./sheet";

// 화면에서 움직이지 않는 부분(타이틀바, 탭, 리본, 시트탭). 계산 진행과 무관해 그대로 그립니다.

export function TitleBar() {
  return (
    <header className="titlebar">
      <div className="tb-left">
        <MicrosoftExcelLogo className="logo" size={22} weight="fill" />
        <div className="autosave">
          자동 저장 <span className="switch">끔</span>
        </div>
        <div className="qat">
          <Icon name="save" />
          <Icon name="undo" />
          <Icon name="car" className="car" />
          <Icon name="redo" />
          <Icon name="car" className="car" />
          <Icon name="qatmore" />
        </div>
        <div className="doc">
          <span className="name">{FILE_NAME}</span>
          <Icon name="shield" className="shield" />
          <span>일반</span>
          <span>•</span>
          <span>저장됨</span>
          <Icon name="chev" style={{ filter: "brightness(0) invert(1)" }} />
        </div>
      </div>
      <div className="tb-mid">
        <div className="search">
          <Icon name="mag" />
          검색
        </div>
      </div>
      <div className="tb-right">
        <div className="avatar">김대</div>
        <Icon name="gem" className="gem" />
        <div className="winbtn">
          <svg viewBox="0 0 10 10">
            <path d="M0 5.5h10" />
          </svg>
        </div>
        <div className="winbtn">
          <svg viewBox="0 0 10 10">
            <rect x=".5" y=".5" width="9" height="9" rx="1" />
          </svg>
        </div>
        <div className="winbtn">
          <svg viewBox="0 0 10 10">
            <path d="m0 0 10 10M10 0 0 10" />
          </svg>
        </div>
      </div>
    </header>
  );
}

export function RibbonTabs() {
  return (
    <nav className="tabsrow">
      <span className="tab">파일</span>
      <span className="tab on">홈</span>
      <span className="tab">삽입</span>
      <span className="tab tabs-extra">그리기</span>
      <span className="tab">페이지 레이아웃</span>
      <span className="tab">수식</span>
      <span className="tab">데이터</span>
      <span className="tab">검토</span>
      <span className="tab">보기</span>
      <span className="tab tabs-extra">자동화</span>
      <span className="tab tabs-extra">도움말</span>
      <span className="tabs-spacer"></span>
      <span className="pill">
        <Icon name="comment" />
        <span>메모</span>
      </span>
      <span className="pill share">
        <Icon name="share" />
        <span>공유</span>
        <Icon name="car" className="car" style={{ filter: "invert(1) brightness(2)" }} />
      </span>
      <Icon name="person" className="person tabs-extra" />
    </nav>
  );
}

export function Ribbon() {
  return (
    <section className="ribbon" aria-hidden>
      <div className="g">
        <div className="gb">
          <div className="btn-l">
            <Icon name="paste" />
            붙여넣기
            <Icon name="car" className="car" />
          </div>
          <div className="col">
            <div className="b">
              <Icon name="cut" />
            </div>
            <div className="b">
              <Icon name="copy" />
              <Icon name="car" className="car" />
            </div>
            <div className="b">
              <Icon name="painter" />
            </div>
          </div>
        </div>
        <div className="gl">
          클립보드
          <Icon name="launch" className="launch" />
        </div>
      </div>

      <div className="g">
        <div className="gb">
          <div className="col">
            <div className="r">
              <div className="combo" style={{ width: "132px" }}>
                맑은 고딕
                <Icon name="car" className="car" />
              </div>
              <div className="combo" style={{ width: "48px", marginLeft: "3px" }}>
                11
                <Icon name="car" className="car" />
              </div>
              <div className="b">
                <Icon name="kgrow" />
              </div>
              <div className="b">
                <Icon name="kshrink" />
              </div>
            </div>
            <div className="r">
              <div className="b">
                <Icon name="kbold" />
              </div>
              <div className="b">
                <Icon name="kitalic" />
              </div>
              <div className="b">
                <Icon name="kunder" />
                <Icon name="car" className="car" />
              </div>
              <span className="vsep"></span>
              <div className="b">
                <Icon name="border" />
                <Icon name="car" className="car" />
              </div>
              <span className="vsep"></span>
              <div className="b">
                <Icon name="fill" />
                <Icon name="car" className="car" />
              </div>
              <div className="b">
                <Icon name="kcolor" />
                <Icon name="car" className="car" />
              </div>
              <span className="vsep"></span>
              <div className="b">
                <Icon name="phonetic" />
                <Icon name="car" className="car" />
              </div>
            </div>
          </div>
        </div>
        <div className="gl">
          글꼴
          <Icon name="launch" className="launch" />
        </div>
      </div>

      <div className="g">
        <div className="gb">
          <div className="col">
            <div className="r">
              <div className="b">
                <Icon name="atop" />
              </div>
              <div className="b on">
                <Icon name="amid" />
              </div>
              <div className="b">
                <Icon name="abot" />
              </div>
              <span className="vsep"></span>
              <div className="b">
                <Icon name="korient" />
                <Icon name="car" className="car" />
              </div>
            </div>
            <div className="r">
              <div className="b">
                <Icon name="aleft" />
              </div>
              <div className="b">
                <Icon name="acenter" />
              </div>
              <div className="b">
                <Icon name="aright" />
              </div>
              <span className="vsep"></span>
              <div className="b">
                <Icon name="indl" />
              </div>
              <div className="b">
                <Icon name="indr" />
              </div>
            </div>
          </div>
          <span className="vsep" style={{ height: "52px", marginTop: "4px" }}></span>
          <div className="col">
            <div className="r">
              <div className="b">
                <Icon name="kwrap" />
              </div>
            </div>
            <div className="r">
              <div className="b">
                <Icon name="kmerge" />
                <Icon name="car" className="car" />
              </div>
            </div>
          </div>
        </div>
        <div className="gl">
          맞춤
          <Icon name="launch" className="launch" />
        </div>
      </div>

      <div className="g">
        <div className="gb">
          <div className="col">
            <div className="r">
              <div className="combo" style={{ width: "140px" }}>
                일반
                <Icon name="car" className="car" />
              </div>
            </div>
            <div className="r">
              <div className="b">
                <Icon name="acct" />
                <Icon name="car" className="car" />
              </div>
              <div className="b">
                <Icon name="pct" />
              </div>
              <div className="b">
                <Icon name="comma" />
              </div>
              <span className="vsep"></span>
              <div className="b">
                <Icon name="incd" />
              </div>
              <div className="b">
                <Icon name="decd" />
              </div>
            </div>
          </div>
        </div>
        <div className="gl">
          표시 형식
          <Icon name="launch" className="launch" />
        </div>
      </div>

      <div className="g">
        <div className="gb">
          <div className="col">
            <div className="b" style={{ justifyContent: "flex-start" }}>
              <Icon name="cf" />
              조건부 서식
              <Icon name="car" className="car" />
            </div>
            <div className="b" style={{ justifyContent: "flex-start" }}>
              <Icon name="ft" />
              표 서식
              <Icon name="car" className="car" />
            </div>
            <div className="b" style={{ justifyContent: "flex-start" }}>
              <Icon name="cs" />
              셀 스타일
              <Icon name="car" className="car" />
            </div>
          </div>
        </div>
        <div className="gl">스타일</div>
      </div>

      <div className="g">
        <div className="gb">
          <div className="col">
            <div className="b" style={{ justifyContent: "flex-start" }}>
              <Icon name="ins" />
              삽입
              <Icon name="car" className="car" />
            </div>
            <div className="b" style={{ justifyContent: "flex-start" }}>
              <Icon name="del" />
              삭제
              <Icon name="car" className="car" />
            </div>
            <div className="b" style={{ justifyContent: "flex-start" }}>
              <Icon name="fmt" />
              서식
              <Icon name="car" className="car" />
            </div>
          </div>
        </div>
        <div className="gl">셀</div>
      </div>

      <div className="g">
        <div className="gb">
          <div className="col">
            <div className="b">
              <Icon name="sigma" />
              <Icon name="car" className="car" />
            </div>
            <div className="b">
              <Icon name="filldown" />
              <Icon name="car" className="car" />
            </div>
            <div className="b">
              <Icon name="eraser" />
              <Icon name="car" className="car" />
            </div>
          </div>
          <div className="col">
            <div className="b">
              <Icon name="sort" />
              <Icon name="car" className="car" />
            </div>
            <div className="b">
              <Icon name="find" />
              <Icon name="car" className="car" />
            </div>
          </div>
        </div>
        <div className="gl">편집</div>
      </div>

      <div className="g">
        <div className="gb">
          <div className="btn-l">
            <Icon name="sens" />
            민감도
            <Icon name="car" className="car" />
          </div>
        </div>
        <div className="gl">민감도</div>
      </div>

      <div className="g">
        <div className="gb">
          <div className="btn-l">
            <Icon name="addins" />
            추가
            <br />
            기능
          </div>
        </div>
        <div className="gl">추가 기능</div>
      </div>

      <div className="g">
        <div className="gb">
          <div className="btn-l">
            <Icon name="analyze" />
            데이터
            <br />
            분석
          </div>
        </div>
        <div className="gl">분석</div>
      </div>

      <Icon name="chevup" className="ribbon-x" />
    </section>
  );
}

export function SheetBar() {
  return (
    <footer className="sheetbar">
      <div className="nav">
        <Icon name="left" />
        <Icon name="right" />
      </div>
      <div className="tabs">
        <span className="stab">요약</span>
        <span className="stab on">지점별</span>
        <span className="stab">매출_원본</span>
        <span className="stab">목표</span>
        <span className="stab">피벗_2026</span>
        <span className="stab">전년대비(수정본)</span>
      </div>
      <div className="add">
        <Icon name="plus" />
      </div>
      <div className="hdots">
        <Icon name="kebab" />
      </div>
      <div className="hscroll">
        <span className="thumb"></span>
      </div>
    </footer>
  );
}
