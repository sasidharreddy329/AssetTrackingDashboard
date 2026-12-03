import { apiClient, hasRemoteApi } from "./client";
import { assets as seedAssets, type Asset } from "../app/data";

export type AssetFilters = {
  search?: string;
  status?: string;
  page: number;
  pageSize: number;
};

export type AssetPage = {
  items: Asset[];
  total: number;
  page: number;
  pageSize: number;
};

export type AssetInput = Pick<Asset, "name" | "category" | "location"> & {
  id?: string;
  serialNumber: string;
  manufacturer: string;
};

let mockAssets = [...seedAssets];
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getAssets(filters: AssetFilters): Promise<AssetPage> {
  if (hasRemoteApi) {
    const { data } = await apiClient.get<AssetPage>("/assets", { params: filters });
    return data;
  }

  await wait(320);
  const search = filters.search?.trim().toLowerCase();
  const filtered = mockAssets.filter((asset) => {
    const matchesSearch = !search || [asset.id, asset.name, asset.category, asset.location]
      .some((value) => value.toLowerCase().includes(search));
    const matchesStatus = !filters.status || filters.status === "All" || asset.status === filters.status;
    return matchesSearch && matchesStatus;
  });
  const start = (filters.page - 1) * filters.pageSize;
  return {
    items: filtered.slice(start, start + filters.pageSize),
    total: filtered.length,
    page: filters.page,
    pageSize: filters.pageSize,
  };
}

export async function saveAsset(input: AssetInput): Promise<Asset> {
  if (hasRemoteApi) {
    const request = input.id
      ? apiClient.patch<Asset>(`/assets/${input.id}`, input)
      : apiClient.post<Asset>("/assets", input);
    return (await request).data;
  }

  await wait(240);
  const existing = input.id ? mockAssets.find((asset) => asset.id === input.id) : undefined;
  const asset: Asset = {
    id: input.id ?? `ACT-${String(150 + mockAssets.length).padStart(5, "0")}`,
    name: input.name,
    category: input.category,
    location: input.location,
    custodian: existing?.custodian ?? "—",
    status: existing?.status ?? "Available",
    calibration: existing?.calibration ?? "Not scheduled",
  };
  mockAssets = existing
    ? mockAssets.map((item) => item.id === asset.id ? asset : item)
    : [asset, ...mockAssets];
  return asset;
}
