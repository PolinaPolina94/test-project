import { type FC } from "react";
import { Modal, Button, Typography, Space, Result } from "antd";
import { useFormContext } from "@app/hooks/useFormContext.tsx";

const { Text } = Typography;

interface Props {
  open: boolean;
  onClose: () => void;
}

const SuccessModal: FC<Props> = ({ open, onClose }) => {
  const { formData } = useFormContext();

  if (!formData) return null;

  const { firstName, lastName, loanAmount, loanPeriod } = formData;

  return (
    <Modal open={open} onCancel={onClose} footer={null} centered width={500}>
      <Result
        status="success"
        subTitle={
          <Space orientation="vertical" size="small" style={{ textAlign: "center" }}>
            <Text strong style={{ fontSize: 16 }}>
              Поздравляем, {lastName} {firstName}.
            </Text>

            <Text>
              Вам одобрена <Text strong>${loanAmount}</Text> на <Text strong>{loanPeriod} дней</Text>.
            </Text>
          </Space>
        }
        extra={
          <Button type="primary" onClick={onClose}>
            Закрыть
          </Button>
        }
      />
    </Modal>
  );
};

export default SuccessModal;
