import styles from "./badge.module.css";

export default function Badge({
  children,
  type,
  className,
}: {
  children: React.ReactNode;
  type: "blue" | "green" | "red" | "black";
  className?: string;
}) {
  return (
    <span className={`${styles.badge} ${styles[type]} ${className}`}>
      {children}
    </span>
  );
}
