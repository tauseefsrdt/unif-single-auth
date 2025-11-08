import React from "react";
import NewsBox from "./NewsBox";
import { useFetchPublishedNotices } from "@/services/modules/manage-notice.service";
import { Empty, Spin } from "antd";

const AnnoucementBox: React.FC = () => {
  const {
    data: response,
    isFetching,
    isSuccess,
    isError,
  } = useFetchPublishedNotices();

  const notices = response?.data ?? [];
  console.log("notices", notices);

  if (isFetching) {
    return (
      <div className="flex justify-center items-center h-40">
        <Spin tip="Loading notices..." />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex justify-center items-center h-40 text-red-500">
        Failed to load announcements.
      </div>
    );
  }

  if (!isFetching && notices.length === 0) {
    return (
      <div className="flex justify-center items-center h-40">
        <Empty description="No announcements available" />
      </div>
    );
  }

  return <NewsBox annoucements={notices} />;
};

export default AnnoucementBox;
