export enum PersonTag {
  GENERAL = "일반",
  EMPLOYEE = "직원",
  EXTERNAL_COMPANY = "외부업체",
  VIP = "VIP",
}

export enum VehicleTag {
  GENERAL = "일반",
  EMPLOYEE = "직원",
  EXTERNAL_COMPANY = "외부업체",
  VIP = "VIP",
}

export enum AccessType {
  IN = "in",
  OUT = "out",
}

interface BaseData {
  id: string;
  note?: string;
  imgUrl?: string;
  status: "active" | "inactive" | "blocked";
  createdAt?: string;
  updatedAt?: string;
}

export interface VehicleData extends BaseData {
  plateNumber: string;
  vehicleType?: string;
  tag: VehicleTag;
  isFreepass: boolean;
  isPublic: boolean;
  publicDepartment?: string;
  accessStartTime?: string;
  accessEndTime?: string;
  drivers?: string[];
}

export interface PersonData extends BaseData {
  name: string;
  tag: PersonTag;
  phoneNumber?: string;
  organization?: string;
  department?: string;
  position?: string;
  orgDepPos?: string;
  vehicles?: string[];
}

export interface AccessLog extends BaseData {
  vehicle: VehicleData;
  person: PersonData;
  accessType: AccessType;
  accessTime: string;
}
