import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
 
// Visual style for each notice tone
const TONES = {
  warning: {
    icon: ErrorOutlineRoundedIcon,
    container:
      "border-[color:var(--color-warning-border)] bg-[var(--color-warning-light)]",
    iconColor: "text-[color:var(--color-warning)]",
  },
  info: {
    icon: InfoOutlinedIcon,
    container:
      "border-[color:var(--color-info-border)] bg-[var(--color-info-light)]",
    iconColor: "text-[color:var(--color-info)]",
  },
};
 
// Message above the login form explaining why the user was redirected
export default function LoginNotice(props) {
  if (!props.notice) return null;
 
  const { icon: Icon, container, iconColor } =
    TONES[props.notice.tone] ?? TONES.info;
 
  return (
    <div
      role="alert"
      className={`mb-5 flex items-start gap-2 rounded-[var(--radius-default)] border px-3 py-2.5 text-[length:var(--font-size-body-sm)] font-[number:var(--font-weight-medium)] text-[color:var(--color-text-secondary)] ${container}`}
    >
      <Icon sx={{ fontSize: 18 }} className={`mt-px shrink-0 ${iconColor}`} />
      <span>{props.notice.message}</span>
    </div>
  );
}
 