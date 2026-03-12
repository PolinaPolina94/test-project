import { useState, type FC, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Row, Col, Typography, Card, Space, Slider, Statistic } from "antd";
import { ArrowLeftOutlined, DollarOutlined, CalendarOutlined } from "@ant-design/icons";
import { useForm, useWatch } from "antd/es/form/Form";
import { useFormContext } from "@app/hooks/useFormContext";
import { useSubmitLoan } from "@entities/loan/hooks/useSubmitLoan";
import { Person } from "@entities/person/models/person.model";
import SuccessModal from "@features/success-modal/ui/SuccessModal";

const { Title, Text } = Typography;

const LOAN_AMOUNT = { MIN: 200, MAX: 1000, STEP: 100 };
const LOAN_PERIOD = { MIN: 10, MAX: 30, STEP: 1 };

const LoanForm: FC = () => {
  const navigate = useNavigate();
  const { formData, updateFormData } = useFormContext();
  const [modalOpen, setModalOpen] = useState(false);

  const { mutate, isPending } = useSubmitLoan();

  const [form] = useForm();

  const currentAmount = useWatch("loanAmount", form) || formData?.loanAmount || LOAN_AMOUNT.MIN;

  const currentPeriod = useWatch("loanPeriod", form) || formData?.loanPeriod || LOAN_PERIOD.MIN;

  useEffect(() => {
    form.setFieldsValue({
      loanAmount: formData?.loanAmount,
      loanPeriod: formData?.loanPeriod,
    });
  }, [form, formData]);

  const handleFieldChange = (changedValues: Partial<Person>) => {
    updateFormData(changedValues);
  };

  const onFinish = (values: Person) => {
    const payload = { ...formData, ...values };
    updateFormData(payload);

    mutate(payload, {
      onSuccess: () => {
        setModalOpen(true);
      },
    });
  };

  const handleBack = () => {
    navigate("/address");
  };

  const handleModalClose = () => {
    setModalOpen(false);
  };

  return (
    <>
      <Card variant="outlined" style={{ maxWidth: 600, margin: "0 auto" }}>
        <Title level={3} style={{ textAlign: "center", marginBottom: 32 }}>
          Параметры займа
        </Title>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          onValuesChange={handleFieldChange}
          size="large"
          initialValues={{
            loanAmount: formData?.loanAmount ?? LOAN_AMOUNT.MIN,
            loanPeriod: formData?.loanPeriod ?? LOAN_PERIOD.MIN,
          }}>
          <Row gutter={[24, 24]}>
            <Col span={24}>
              <Card style={{ background: "#f5f5f5" }}>
                <Statistic
                  title="Сумма займа"
                  value={currentAmount}
                  prefix={<DollarOutlined />}
                  suffix="USD"
                  styles={{
                    content: { color: "#1677ff", fontSize: 32 },
                  }}
                />

                <Form.Item name="loanAmount" style={{ marginTop: 16, marginBottom: 8 }}>
                  <Slider
                    min={LOAN_AMOUNT.MIN}
                    max={LOAN_AMOUNT.MAX}
                    step={LOAN_AMOUNT.STEP}
                    tooltip={{ formatter: (v) => `$${v}` }}
                  />
                </Form.Item>

                <Space style={{ width: "100%", justifyContent: "space-between" }}>
                  <Text type="secondary">${LOAN_AMOUNT.MIN}</Text>
                  <Text type="secondary">${LOAN_AMOUNT.MAX}</Text>
                </Space>
              </Card>
            </Col>

            <Col span={24}>
              <Card style={{ background: "#f5f5f5" }}>
                <Statistic
                  title="Срок займа"
                  value={currentPeriod}
                  prefix={<CalendarOutlined />}
                  suffix="дней"
                  styles={{
                    content: { color: "#1677ff", fontSize: 32 },
                  }}
                />

                <Form.Item name="loanPeriod" style={{ marginTop: 16, marginBottom: 8 }}>
                  <Slider
                    min={LOAN_PERIOD.MIN}
                    max={LOAN_PERIOD.MAX}
                    step={LOAN_PERIOD.STEP}
                    marks={{
                      10: "10",
                      20: "20",
                      30: "30",
                    }}
                  />
                </Form.Item>
              </Card>
            </Col>

            <Col span={24}>
              <Form.Item>
                <Space style={{ width: "100%", justifyContent: "space-between" }}>
                  <Button icon={<ArrowLeftOutlined />} size="large" onClick={handleBack}>
                    Назад
                  </Button>

                  <Button type="primary" htmlType="submit" size="large" loading={isPending}>
                    Подать заявку
                  </Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>

      <SuccessModal open={modalOpen} onClose={handleModalClose}/>
    </>
  );
};

export default LoanForm;
