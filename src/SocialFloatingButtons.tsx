import React from 'react';

const CIRCLE_COLOR = '#AF8151'; // 드마리스 골드브라운 (원 색)

const LINKS = [
  {
    name: '드마리스 네이버 블로그',
    href: 'https://blog.naver.com/zoocjin99',
    img: 'https://firebasestorage.googleapis.com/v0/b/dmaris-932df.firebasestorage.app/o/dmaris_butten%2F%EB%84%A4%EC%9D%B4%EB%B2%84%EB%B8%94%EB%A1%9C%EA%B7%B8.png?alt=media&token=46e9a5e2-3c55-48a0-8cbd-1d00225c24e4',
    scale: 1,
  },
  {
    name: '드마리스 인스타그램',
    href: 'https://www.instagram.com/dmarisbucheon/',
    img: 'https://firebasestorage.googleapis.com/v0/b/dmaris-932df.firebasestorage.app/o/dmaris_butten%2F%EC%9D%B8%EC%8A%A4%ED%83%80.png?alt=media&token=2c4fdeec-5eaf-4d77-878f-394c43922d0b',
    scale: 1,
  },
  {
    name: '드마리스 네이버 카페',
    href: 'https://cafe.naver.com/032dmaris',
    img: 'https://firebasestorage.googleapis.com/v0/b/dmaris-932df.firebasestorage.app/o/dmaris_butten%2F%EB%84%A4%EC%9D%B4%EB%B2%84%EC%B9%B4%ED%8E%98.png?alt=media&token=683d9380-8ad6-431a-93d1-0997c0b83a11',
    scale: 1.55, // 카페 로고만 1.55배 크게 (인스타 가로 크기와 맞춤)
  },
  {
    name: '드마리스 카카오톡',
    href: 'https://open.kakao.com/o/sh0aVE4h',
    img: 'https://firebasestorage.googleapis.com/v0/b/dmaris-932df.firebasestorage.app/o/dmaris_butten%2F%EC%B9%B4%ED%86%A1.png?alt=media&token=327b848d-c3b3-4cc1-bdb3-c3dc04e95d6c',
    scale: 1,
  },
];

const RISE_START = 0.3; // 페이지 열리고 몇 초 뒤에 올라오기 시작할지
const RISE_GAP = 0.1;   // 버튼끼리 몇 초 간격으로 올라올지

const css = `
.dmb-wrap{position:fixed;right:18px;bottom:24px;z-index:79;display:flex;flex-direction:column;gap:10px}
@media (max-width:1179px){.dmb-wrap{right:14px;bottom:calc(24px + env(safe-area-inset-bottom,0px))}}
.dmb-btn{position:relative;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,.18);transition:transform .2s ease,box-shadow .2s ease;text-decoration:none;animation:dmbRise .6s cubic-bezier(.22,1,.36,1) both}
.dmb-btn:hover,.dmb-btn:focus-visible{transform:translateY(-2px);box-shadow:0 10px 22px rgba(0,0,0,.24)}
.dmb-btn:focus-visible{outline:3px solid #fff;outline-offset:2px}
.dmb-btn img{width:100%;height:100%;object-fit:contain;padding:20%}
@keyframes dmbRise{from{opacity:0;translate:0 40px}to{opacity:1;translate:0 0}}
@media (max-width:760px){.dmb-btn{width:46px;height:46px}}
@media (prefers-reduced-motion:reduce){.dmb-btn{transition:none;animation:none}}
`;

export default function SocialFloatingButtons() {
  return (
    <>
      <style>{css}</style>
      <nav className="dmb-wrap" aria-label="드마리스 SNS 바로가기">
        {LINKS.map((item, index) => (
          <a
            key={item.name}
            className="dmb-btn"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            title={item.name}
            aria-label={`${item.name} (새 창)`}
            style={{
              background: CIRCLE_COLOR,
              animationDelay: `${RISE_START + (LINKS.length - 1 - index) * RISE_GAP}s`,
            }}
          >
            <img
              src={item.img}
              alt=""
              loading="lazy"
              style={{ transform: `scale(${item.scale})` }}
            />
          </a>
        ))}
      </nav>
    </>
  );
}