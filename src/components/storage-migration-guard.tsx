"use client";

import { useEffect } from "react";
import { runStorageMigration } from "@/lib/storage-safe";

export default function StorageMigrationGuard() {
  useEffect(() => {
    runStorageMigration();
  }, []);

  return null;
}
