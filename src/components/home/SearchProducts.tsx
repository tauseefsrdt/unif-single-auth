import React from 'react';
import { Button, Input, Space } from 'antd';
import { IoSearchOutline } from "react-icons/io5";

interface SearchLocationProps {
  search: string;
  setSearch: (value: string) => void;
}

const SearchProducts: React.FC<SearchLocationProps> = ({ search, setSearch }) => {
  return (
    <Space className="searchLocation" direction="vertical" size="middle">
      <Space.Compact>
        <Input
          addonBefore={<IoSearchOutline />}
          placeholder="Search Product"
          allowClear
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </Space.Compact>
    </Space>
  );
};

export default SearchProducts;
