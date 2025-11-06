import { message } from "antd";

export const showMessage = (
  type: "success" | "error",
  content: string,
  duration = 3
) => {
  if (type === "success") {
    message.success(content, duration);
  } else {
    message.error(content, duration);
  }
};
