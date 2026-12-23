import Badge from "@/components/common/Badge";
import { STATUS_STYLE } from "@/lib/constants";

export default function StatusBadge({ status }) {
  return (
    <Badge className={`uppercase ${STATUS_STYLE[status]}`}>{status}</Badge>
  );
}
