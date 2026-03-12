import { Result, Button } from "antd";
import { useNavigate } from "react-router-dom";
import { type FC } from "react";

const NotFoundPage: FC = () => {
  const navigate = useNavigate();

  return (
    <Result
      status="404"
      title="404"
      subTitle="Извините, страница, которую вы ищете, не найдена."
      extra={
        <Button type="primary" onClick={() => navigate("/")}>
          На главную
        </Button>
      }
    />
  );
};

export default NotFoundPage;
