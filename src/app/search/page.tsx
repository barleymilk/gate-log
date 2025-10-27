import styles from "./page.module.css";
import { mockVehicles } from "@/mock/data";
import { Plus } from "lucide-react";
import { VehicleData } from "../types";
import Card from "./card";

function VehiclePlusButton() {
  return (
    <button className={styles.plus_btn}>
      <span>새로운 차량 추가</span>
      <Plus className={styles.plus_icon} />
    </button>
  );
}

export default function Page({
  searchParams,
}: {
  searchParams: { plate_number?: string };
}) {
  const { plate_number } = searchParams;
  const mockData: VehicleData[] = mockVehicles;

  return (
    <>
      <div className={styles.searched}>검색한 번호: {plate_number}</div>
      <div>
        <VehiclePlusButton />
        <ul className={styles.list}>
          {mockData.map((data) => (
            <Card key={data.id} {...data} />
          ))}
        </ul>
      </div>
    </>
  );
}
