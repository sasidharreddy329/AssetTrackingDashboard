export type Asset = {
  id: string;
  name: string;
  category: string;
  location: string;
  custodian: string;
  status: string;
  calibration: string;
};

export const assets: Asset[] = [
  { id: "ACT-00142", name: "Hydraulic Torque Wrench", category: "Power Tools", location: "Bay 04", custodian: "Marcus Chen", status: "Issued", calibration: "18 Nov 2025" },
  { id: "ACT-00139", name: "Digital Multimeter", category: "Test Equipment", location: "Lab 02", custodian: "—", status: "Available", calibration: "04 Dec 2025" },
  { id: "ACT-00131", name: "Fluke Thermal Imager", category: "Inspection", location: "Line B", custodian: "Sofia Reyes", status: "Overdue", calibration: "22 Oct 2025" },
  { id: "ACT-00128", name: "Vernier Caliper 300mm", category: "Measuring", location: "Tool Crib A", custodian: "—", status: "Calibration due", calibration: "28 Oct 2025" },
  { id: "ACT-00117", name: "Portable Gas Detector", category: "Safety", location: "Bay 01", custodian: "Daniel Okafor", status: "Issued", calibration: "12 Jan 2026" },
  { id: "ACT-00108", name: "Impact Driver 18V", category: "Power Tools", location: "Tool Crib B", custodian: "—", status: "Maintenance", calibration: "Not required" },
];

export const transactions = [
  { id: "TXN-9841", asset: "Hydraulic Torque Wrench", operator: "Marcus Chen", type: "Issue", date: "Today, 09:42", due: "28 Oct 2025", status: "Active" },
  { id: "TXN-9840", asset: "Digital Multimeter", operator: "Aisha Patel", type: "Return", date: "Today, 08:17", due: "—", status: "Completed" },
  { id: "TXN-9839", asset: "Fluke Thermal Imager", operator: "Sofia Reyes", type: "Issue", date: "Yesterday, 16:04", due: "22 Oct 2025", status: "Overdue" },
  { id: "TXN-9838", asset: "Portable Gas Detector", operator: "Daniel Okafor", type: "Issue", date: "Yesterday, 13:28", due: "30 Oct 2025", status: "Active" },
  { id: "TXN-9837", asset: "Vernier Caliper 300mm", operator: "Noah Williams", type: "Return", date: "24 Oct, 17:51", due: "—", status: "Completed" },
];

export const operators = [
  { name: "Marcus Chen", id: "OP-1042", role: "Mechanical Technician", department: "Assembly", assets: 4, initials: "MC" },
  { name: "Sofia Reyes", id: "OP-1037", role: "Quality Inspector", department: "Quality", assets: 3, initials: "SR" },
  { name: "Daniel Okafor", id: "OP-1028", role: "Maintenance Engineer", department: "Maintenance", assets: 2, initials: "DO" },
  { name: "Aisha Patel", id: "OP-1019", role: "Electrical Technician", department: "Operations", assets: 1, initials: "AP" },
];

export const alerts = [
  { title: "Asset overdue by 3 days", detail: "Fluke Thermal Imager · ACT-00131 · Assigned to Sofia Reyes", type: "Critical", time: "18 min ago" },
  { title: "Calibration expires in 3 days", detail: "Vernier Caliper 300mm · ACT-00128", type: "Warning", time: "1 hr ago" },
  { title: "Return condition requires review", detail: "Pneumatic Riveter · ACT-00094 · Damage noted", type: "Review", time: "3 hrs ago" },
  { title: "Calibration completed", detail: "Pressure Gauge 0–400 bar · Certificate CAL-4492", type: "Resolved", time: "Yesterday" },
];

export const trendData = [
  { name: "May", issued: 128, returned: 112 },
  { name: "Jun", issued: 146, returned: 139 },
  { name: "Jul", issued: 139, returned: 132 },
  { name: "Aug", issued: 162, returned: 151 },
  { name: "Sep", issued: 174, returned: 167 },
  { name: "Oct", issued: 188, returned: 176 },
];

export const categoryData = [
  { name: "Power tools", value: 34, color: "#17365D" },
  { name: "Measuring", value: 27, color: "#315B82" },
  { name: "Test equipment", value: 20, color: "#5E83A6" },
  { name: "Safety", value: 12, color: "#9DB4C8" },
  { name: "Other", value: 7, color: "#D9E2EA" },
];
