import { Badge } from "@/components/ui/badge";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main className={styles.home}>
      <h1 className={styles.title}>Bit-o-Byte</h1>
      <Badge variant="outline">Coming soon</Badge>
    </main>
  );
}
