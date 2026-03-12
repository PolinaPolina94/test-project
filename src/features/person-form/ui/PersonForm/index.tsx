import { type ChangeEvent, type FC, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Input, Button, Row, Col, Typography, Card } from "antd";
import { UserOutlined, PhoneOutlined } from "@ant-design/icons";
import { useForm } from "antd/es/form/Form";
import { useFormContext } from "@app/hooks/useFormContext";
import { formatPhoneNumber } from "@utils/formatPhoneNumber";
import { Person } from "@entities/person/models/person.model";
import GenderSelector from "@entities/person/ui/gender-selector/GenderSelector";
import { FormRules } from "@utils/form-rules";

const { Title } = Typography;

const PersonForm: FC = () => {
  const navigate = useNavigate();

  const { formData, updateFormData } = useFormContext();

  const [form] = useForm();

  const [phoneValue, setPhoneValue] = useState(formData?.phone || "");

  useEffect(() => {
    form.setFieldsValue({
      phone: formData?.phone,
      firstName: formData?.firstName,
      lastName: formData?.lastName,
      gender: formData?.gender,
    });
  }, [form, formData]);

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    const formattedNumber = formatPhoneNumber(e.target.value);
    setPhoneValue(formattedNumber);
    form.setFieldValue("phone", formattedNumber);
    updateFormData({ phone: formattedNumber });
  };

  const handleFieldChange = (changedValues: Partial<Person>) => {
    updateFormData(changedValues);
  };

  const onFinish = (values: Person) => {
    updateFormData(values);
    navigate("/address");
  };

  return (
    <Card variant="outlined" style={{ maxWidth: 600, margin: "0 auto" }}>
      <Title level={3} style={{ textAlign: "center", marginBottom: 32 }}>
        Личные данные
      </Title>

      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        onValuesChange={handleFieldChange}
        size="large"
       >
        <Row gutter={[16, 16]}>
          <Col span={24}>
            <Form.Item
              label="Телефон"
              name="phone"
              required
              rules={[
                FormRules.required("Телефон обязателен для заполнения"),
                FormRules.phoneFormat(),
              ]}>
              <Input
                prefix={<PhoneOutlined />}
                placeholder="0XXX XXX XXX"
                onChange={handlePhoneChange}
                value={phoneValue}
                maxLength={12}
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              label="Имя"
              name="firstName"
              required
              rules={[
                FormRules.required("Имя обязательно для заполнения"),
              ]}>
              <Input prefix={<UserOutlined />} />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              label="Фамилия"
              name="lastName"
              required
              rules={[
                FormRules.required("Фамилия обязательна для заполнения"),
              ]}>
              <Input prefix={<UserOutlined />} />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item
              label="Пол"
              name="gender"
              required
              rules={[FormRules.required("Пол обязателен для выбора")]}>
              <GenderSelector />
            </Form.Item>
          </Col>

          <Col span={24}>
            <Form.Item>
              <Button type="primary" htmlType="submit" block size="large">
                Далее
              </Button>
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Card>
  );
};

export default PersonForm;
