import styles from "./page.module.css";
import { mockPersons, mockVehicles } from "@/mock/data";
import { VehicleData, VehicleTag } from "../types";
import Badge from "@/components/custom-ui/badge";
import Image from "next/image";

export default function Page({
  searchParams,
}: {
  searchParams: { vehicle_id: string };
}) {
  const { vehicle_id } = searchParams;
  const mockData: VehicleData = mockVehicles[0];
  console.log(mockData);

  return (
    <div>
      <div className={styles.container}>
        <h3>차량 정보</h3>
        <div className={styles.badge_container}>
          {mockData.isFreepass && <Badge type="red">프리패스</Badge>}
          {mockData.isPublic && <Badge type="red">공용</Badge>}
          <Badge
            type={
              mockData.tag === VehicleTag.EMPLOYEE
                ? "blue"
                : mockData.tag === VehicleTag.EXTERNAL_COMPANY
                ? "green"
                : mockData.tag === VehicleTag.VIP
                ? "red"
                : "black"
            }
          >
            {mockData.tag === VehicleTag.EMPLOYEE
              ? "직원"
              : mockData.tag === VehicleTag.EXTERNAL_COMPANY
              ? "외부업체"
              : mockData.tag === VehicleTag.VIP
              ? "VIP"
              : "black"}
          </Badge>
          <Badge
            type={
              mockData.status === "active"
                ? "green"
                : mockData.status === "inactive"
                ? "red"
                : "black"
            }
          >
            {mockData.status === "active"
              ? "활성"
              : mockData.status === "inactive"
              ? "비활성"
              : "차단"}
          </Badge>
        </div>
        <div>
          <Image
            src={mockData.imgUrl || "/mock-car.jpg"}
            alt="차량 이미지"
            width={500}
            height={500}
            className={styles.image_container}
          />
        </div>
        <ul>
          <li>
            <span>차량 번호</span>
            <span>{mockData.plateNumber}</span>
          </li>
          <li>
            <span>차량 종류</span>
            <span>{mockData.vehicleType}</span>
          </li>
          <li>
            <span>차량 상태</span>
            <span>{mockData.status}</span>
          </li>
          <li>
            <span>특이 사항</span>
            <span>{mockData.note}</span>
          </li>
          <li>
            <span>접근 기간</span>
            <span>
              {`${mockData.accessStartTime} - ${mockData.accessEndTime}`}
            </span>
          </li>
        </ul>
      </div>
      <div className={styles.container}>
        <h3>운전자 선택</h3>
        <div>
          {/* <select
            name="person-select"
            id="person-select"
            className={styles.select}
          >
            <option className={styles.option} value="">
              운전자 선택
            </option>
            {mockPersons.map((person: PersonData) => (
              <option
                className={styles.option}
                key={person.id}
                value={person.id}
              >
                {person.name}
              </option>
            ))}
          </select> */}
          <div className={styles.selectBox}>
            <button className={styles.label}>fruits 🍊</button>
            <ul className={styles.optionList}>
              {mockData.drivers?.map((driver) => {
                const person = mockPersons.find(
                  (person) => person.id === driver
                );
                return (
                  <li className={styles.optionItem} key={driver}>
                    {person?.name}
                  </li>
                );
              })}
            </ul>
          </div>
          <button>선택</button>
        </div>
      </div>
    </div>
  );
}
