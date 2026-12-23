"use client";

import { useParams } from "next/navigation";
import PracticeDetailView from "@/components/practice/PracticeDetailView";

export default function AdminPracticeDetailPage() {
  const { id } = useParams();

  return <PracticeDetailView id={id} role="admin" />;
}
