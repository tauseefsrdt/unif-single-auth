import React, { useMemo, useState } from "react";
import hrmsPIK from "@/assets/home/campusmgmt.png";
import crmPIK from "@/assets/home/Frame 1707486341.png";
import Alumni from "@/assets/home/alumni.png";
import MYGuruji from "@/assets/home/myguruji.png";
import DMS from "@/assets/home/dms.png";
import Placement from "@/assets/home/placement.png";
import TravelDesk from "@/assets/home/traveldesk.png";
import CampusMgmt from "@/assets/home/campusmgmt.png";
import FacilityMgmt from "@/assets/home/facilitymgmt.png";

import { Product } from "../../types/cient-type";
import Products from "./Products";
import { useGetClientAccessByClientId } from "@/services/modules/client-access.service";
import SearchProducts from "./SearchProducts";

const appIconMap: Record<string, string> = {
  HRMS: hrmsPIK,
  CRM: crmPIK,
  Alumni: Alumni,
  "MY Guruji": MYGuruji,
  DMS: DMS,
  Placement: Placement,
  "Travel Desk": TravelDesk,
  "Campus Management": CampusMgmt,
  "Facility Management": FacilityMgmt,
};

const ApplicationCards: React.FC = () => {
  const [search, setSearch] = useState("");
  const clientId = 1;

  // ✅ Hooks must always be called unconditionally
  const { data, isFetching, isError } = useGetClientAccessByClientId(clientId);

  // ✅ Compute mapped data once per API change
  const products: Product[] = useMemo(() => {
    if (!data?.data) return [];
    return data.data.flatMap((client) =>
      client.apps.map((app) => ({
        id: app.appId,
        image: appIconMap[app.appName] || hrmsPIK,
        title: app.appName,
        description: app.appDescription,
        appUrl: app.appUrl,
      }))
    );
  }, [data]);

  //  Filter products
  const filteredProducts = useMemo(
    () => products.filter((p) => p.title?.toLowerCase().includes(search.toLowerCase())),
    [products, search]
  );

  //  Conditional UI (after all hooks)
  if (isFetching) return <p>Loading applications...</p>;
  if (isError) return <p>Failed to load client applications.</p>;

  return (
    <>
      <SearchProducts search={search} setSearch={setSearch} />
      <Products products={filteredProducts} isClickable />
    </>
  );
};

export default ApplicationCards;
