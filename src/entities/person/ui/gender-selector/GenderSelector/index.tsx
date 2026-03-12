import { Select, Space } from "antd";
import { ManOutlined, WomanOutlined } from "@ant-design/icons";
import { type FC } from "react";

interface GenderSelectorProps {
  value?: string;
  onChange?: (value: string) => void;
}

const GenderSelector: FC<GenderSelectorProps> = (props) => {
  return (
    <Select
      {...props}
      placeholder="Выберите пол"
      options={[
        {
          value: 'male',
          label: (
            <Space>
              <ManOutlined style={{ color: '#1890ff' }} />
              Male
            </Space>
          )
        },
        {
          value: 'female',
          label: (
            <Space>
              <WomanOutlined style={{ color: '#eb2f96' }} />
              Female
            </Space>
          )
        }
      ]}
    />
  );
};

export default GenderSelector;