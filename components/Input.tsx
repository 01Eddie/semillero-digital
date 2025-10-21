import { FC, InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement>;

const Input: FC<Props> = (props) => {
  return <input {...props} />;
};

export default Input;
