import { type FC, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Button, Row, Col, Typography, Card, Space } from "antd";
import { HomeOutlined, ArrowLeftOutlined } from "@ant-design/icons";
import { useForm } from "antd/es/form/Form";
import { useFormContext } from "@app/hooks/useFormContext";
import { Person } from "@entities/person/models/person.model";
import WorkPlaceSelector from "@entities/workplace/ui/WorkplaceSelector";
import { FormRules } from "@utils/form-rules";

const { Title } = Typography;

const AddressForm: FC = () => {
  const navigate = useNavigate();

  const { formData, updateFormData } = useFormContext();

  const [form] = useForm();

  useEffect(() => {
    form.setFieldsValue({
      workplace: formData?.workplace,
      address: formData?.address,
    });
  }, [form, formData]);

  const handleFieldChange = (changedValues: Partial<Person>) => {
    updateFormData(changedValues);
  };

  const onFinish = (values: Person) => {
    updateFormData(values);
    navigate("/loan");
  };

  const handleBack = () => {
    navigate("/personal-info");
  };

  return (
    <Card variant="outlined" style={{ maxWidth: 600, margin: "0 auto" }}>
      <Title level={3} style={{ textAlign: "center", marginBottom: 32 }}>
        Адрес и место работы
      </Title>

      <Form form={form} layout="vertical" onFinish={onFinish} onValuesChange={handleFieldChange} size="large">
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <Form.Item
              label="Место работы"
              name="workplace"
              required
              rules={[FormRules.required("Место работы обязательно для выбора")]}>
              <WorkPlaceSelector />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item
              label="Адрес проживания"
              name="address"
              required
              rules={[FormRules.required("Адрес обязателен для заполнения")]}>
              <Input prefix={<HomeOutlined />} placeholder="Введите ваш адрес" />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item>
              <Space style={{ width: "100%", justifyContent: "space-between" }}>
                <Button icon={<ArrowLeftOutlined />} size="large" onClick={handleBack}>
                  Назад
                </Button>
                <Button type="primary" htmlType="submit" size="large">
                  Далее
                </Button>
              </Space>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Card>
  );
};

export default AddressForm;
