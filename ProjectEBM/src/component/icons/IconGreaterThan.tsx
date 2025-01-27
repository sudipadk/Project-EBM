import { SVGProps } from "react";
import { cns } from "../../utils/classNames";
interface Props extends SVGProps<SVGSVGElement> { }
const IconGreaterThan = ({
  className = "",
  ...props
}: Props) => (
  <svg
    width="1em"
    height="1em"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
    className={cns("icon", className)}
  >
<path d="M9 18L15 12L9 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>
);
export { IconGreaterThan };
