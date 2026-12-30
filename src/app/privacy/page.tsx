import type { Metadata } from "next";
import Screen from "@/components/Screen";

export const metadata: Metadata = { title: "개인정보처리방침 — SPOTSK8r" };

const CONTACT = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

// ponytail: draft text mirroring PRD §9/§13. Legal review required before public launch (PRD §15).
export default function Privacy() {
  return (
    <Screen title="개인정보처리방침 (초안)" backLabel="뒤로">
      <article className="card flex flex-col gap-3 text-subhead leading-relaxed">

      <h2 className="pt-2 text-headline font-semibold">운영 문의·삭제 요청</h2>
      <p>
        로그인하지 못하는 분도 개인정보·사진 삭제를 요청할 수 있습니다:{" "}
        {CONTACT ? (
          <a className="font-semibold text-link underline" href={`mailto:${CONTACT}`}>
            {CONTACT}
          </a>
        ) : (
          <strong>(출시 전 운영 문의 주소 설정 필요)</strong>
        )}
      </p>

      <h2 className="pt-2 text-headline font-semibold">수집 항목</h2>
      <ul className="list-disc pl-5">
        <li>계정: 이메일 주소(로그인용). 공개 화면에 표시하지 않습니다.</li>
        <li>등록 콘텐츠: 사진(메타데이터 제거 후), 사용자가 확정한 스팟 좌표, 이름·설명·유형.</li>
        <li>즐겨찾기: 계정과 저장한 스팟. 본인에게만 표시되며 해제 또는 회원 탈퇴 시 삭제합니다.</li>
        <li>신고: 사유와 설명. 신고자 정보는 공개하지 않습니다.</li>
      </ul>

      <h2 className="pt-2 text-headline font-semibold">위치 정보</h2>
      <p>
        기기의 현재 위치는 내 위치 보기, 현재 위치 사용, 길찾기처럼 위치가 필요한 기능을 누를 때 브라우저에서 조회합니다. 이 사이트에 위치 권한을 이미
        허용했다면 스팟 상세 화면을 열 때도 자동으로 조회해 거리를 표시합니다. 권한은 브라우저 설정에서 언제든 끌 수 있고, 꺼도 지도와 검색은 쓸 수 있습니다.
      </p>
      <p>지도 이동, 거리 표시, 등록 위치 제안에 쓰는 현재 위치는 SPOTSK8r 서버로 보내지 않습니다. 다만 다음 경우에는 외부로 전달됩니다.</p>
      <ul className="list-disc pl-5">
        <li>
          길찾기를 열면 경로를 계산하기 위해 현재 위치(출발지)와 스팟 좌표를 SPOTSK8r 서버를 거쳐 카카오모빌리티(자동차 경로)와 독일 FOSSGIS e.V.의
          OpenStreetMap 경로 서버(도보·스케이트보드 경로)에 보냅니다. 길찾기를 연 채로 300m 넘게 이동하면 다시 보냅니다. 이름, 이메일, 계정 정보는 함께 보내지
          않으며 SPOTSK8r은 이 위치를 데이터베이스에 저장하지 않습니다.
        </li>
        <li>길안내 시작을 누르면 현재 위치와 스팟 좌표가 카카오맵 또는 네이버 지도로 전달됩니다.</li>
        <li>지도를 표시할 때 화면에 보이는 지역의 지도를 카카오맵에서 불러옵니다.</li>
      </ul>
      <p>외부 서비스가 받은 정보는 각 서비스의 방침에 따라 처리됩니다.</p>
      <p>
        사진의 원본 EXIF 위치는 브라우저에서만 읽고 저장하지 않습니다. 저장되는 좌표는 사용자가 직접 확정한 공개 스팟 좌표뿐입니다. 지역 검색에서 고른 장소의
        최근 기록은 이 기기의 브라우저에만 저장되며, 검색 화면에서 언제든 지울 수 있습니다.
      </p>

      <h2 className="pt-2 text-headline font-semibold">사진</h2>
      <p>
        원본 사진과 메타데이터는 서버에 저장하지 않습니다. 사진의 픽셀에 담긴 얼굴·차량번호 등은 자동으로 가려지지 않으므로 등록 전에 확인해 주세요.
        문제가 있는 사진은 신고하거나 위 주소로 삭제를 요청할 수 있습니다.
      </p>

      <h2 className="pt-2 text-headline font-semibold">보존과 삭제</h2>
      <ul className="list-disc pl-5">
        <li>스팟 삭제·회원 탈퇴 시 즉시 비공개되며 24시간 이내 파일과 기록을 삭제합니다.</li>
        <li>탈퇴 시 제출한 신고는 계정 연결과 설명을 제거한 운영 기록으로만 남습니다.</li>
        <li>베타 분석 원자료는 90일 후 삭제하고 비식별 집계만 유지합니다.</li>
        <li>백업 보존 기간: 출시 전 확정 후 기재합니다.</li>
      </ul>
    </article>
    </Screen>
  );
}
