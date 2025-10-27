"use client";

import styles from "./card.module.css";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { VehicleData, VehicleTag } from "../types";
import Badge from "@/components/custom-ui/badge";
import { useState } from "react";

// 접근 기간을 사람이 보기 편한 형식으로 변환하는 함수
function formatAccessTime(timestamp: string | undefined): string {
  if (!timestamp) return "";

  try {
    const date = new Date(timestamp);

    // 한국 시간으로 변환 (UTC+9)
    const koreanTime = new Date(date.getTime() + 9 * 60 * 60 * 1000);

    // 시간과 분만 추출 (HH:MM 형식)
    const hours = koreanTime.getUTCHours().toString().padStart(2, "0");
    const minutes = koreanTime.getUTCMinutes().toString().padStart(2, "0");

    return `${hours}:${minutes}`;
  } catch (error) {
    console.error("시간 변환 오류:", error);
    return timestamp; // 변환 실패 시 원본 반환
  }
}

// 접근 기간 범위를 포맷하는 함수
function formatAccessPeriod(
  startTime: string | undefined,
  endTime: string | undefined
): string {
  if (!startTime || !endTime) return "접근 시간 미설정";

  const start = formatAccessTime(startTime);
  const end = formatAccessTime(endTime);

  // 24시간 접근인지 확인
  if (start === "00:00" && end === "23:59") {
    return "24시간 접근 가능";
  }

  return `${start} ~ ${end}`;
}

export default function Card({
  id,
  plateNumber,
  status,
  isFreepass,
  tag,
  isPublic,
  vehicleType,
  note,
  accessStartTime,
  accessEndTime,
}: VehicleData) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleChevronClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  return (
    <Link href={`/select-person?vehicle_id=${id}`} className={styles.card}>
      <div>
        <button
          className={`${styles.chevron_btn} ${
            isExpanded ? styles.rotated : ""
          }`}
          onClick={handleChevronClick}
        >
          <ChevronDown />
        </button>
      </div>
      <div className={styles.card_body}>
        <div className={styles.card_header}>
          <h3 className={styles.plate_number}>{plateNumber}</h3>
          <div className={styles.badge_container}>
            {isFreepass && <Badge type={"red"}>프리패스</Badge>}
            <Badge
              type={
                tag === VehicleTag.EMPLOYEE
                  ? "blue"
                  : tag === VehicleTag.EXTERNAL_COMPANY
                  ? "green"
                  : tag === VehicleTag.VIP
                  ? "red"
                  : "black"
              }
            >
              {tag === VehicleTag.EMPLOYEE
                ? "직원"
                : tag === VehicleTag.EXTERNAL_COMPANY
                ? "외부업체"
                : tag === VehicleTag.VIP
                ? "VIP"
                : "black"}
            </Badge>
            {isPublic && <Badge type={"blue"}>공용</Badge>}
            <Badge
              type={
                status === "active"
                  ? "black"
                  : status === "inactive"
                  ? "red"
                  : "red"
              }
            >
              {status === "active"
                ? "활성"
                : status === "inactive"
                ? "비활성"
                : "차단"}
            </Badge>
          </div>
        </div>
        <ul className={`${styles.ul} ${isExpanded ? styles.expanded : ""}`}>
          <li className={styles.li}>
            <p className={styles.attribute}>차량 종류</p>{" "}
            <p className={styles.value}>{vehicleType}</p>
          </li>
          <li className={styles.li}>
            <p className={styles.attribute}>특이 사항</p>{" "}
            <p className={styles.value}>{note}</p>
          </li>
          <li className={styles.li}>
            <p className={styles.attribute}>접근 기간</p>{" "}
            <p className={styles.value}>
              {formatAccessPeriod(accessStartTime, accessEndTime)}
            </p>
          </li>
        </ul>
      </div>
    </Link>
  );
}
