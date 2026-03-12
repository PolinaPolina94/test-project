import { Select } from "antd";
import { ShopOutlined } from "@ant-design/icons";
import { type FC } from "react";
import useWorkplaces from "@entities/workplace/hooks/useWorlplaces.ts";

interface GenderSelectorProps {
  value?: string;
  onChange?: (value: string) => void;
}

const WorkPlaceSelector: FC<GenderSelectorProps> = (props) => {
  const { data: workplaces = [] } = useWorkplaces();

  const workplaceOptions = workplaces.map((wp) => ({
    value: wp.slug,
    label: wp.name,
  }));

  return (
    <Select {...props} placeholder="Выберите место работы" suffixIcon={<ShopOutlined />} options={workplaceOptions} />
  );
};

export default WorkPlaceSelector;
