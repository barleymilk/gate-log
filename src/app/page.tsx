"use client";

import styles from "./page.module.css";
import { Search } from "lucide-react";
import Header from "@/components/header";
import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function Page() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState("");

  const plate_number = searchParams.get("plate_number");

  useEffect(() => {
    setSearch(plate_number || "");
  }, [plate_number]);

  const onChangeSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const onSubmit = () => {
    if (!search || plate_number === search) return;
    router.push(`search?plate_number=${search}`);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      onSubmit();
    }
  };

  return (
    <main>
      <div className={styles.search}>
        <input
          placeholder="차량 번호 (숫자만 입력)"
          value={search}
          onChange={onChangeSearch}
        />
        <button>
          <Search className={styles.search_icon} />
        </button>
      </div>
      <div className={styles.calculator}>
        {[7, 8, 9, 4, 5, 6, 1, 2, 3, "기타", 0, "ENTER"].map((item) => {
          return (
            <button
              className={styles.calculator_btn}
              key={item}
              onClick={() => {
                if (typeof item === "number") {
                  setSearch(search + item);
                }
              }}
            >
              {item}
            </button>
          );
        })}
      </div>
    </main>
  );
}
